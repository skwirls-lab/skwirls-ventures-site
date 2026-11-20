// Consultation form handler. Framework-free so it can be unit tested;
// index.ts adapts it to a Cloud Functions HTTP request.
import { getConfirmationEmail, getLeadNotificationEmail, SITE_URL } from "./emails.js";
import { MAX_CONSULT_BODY_BYTES, safeEmailSubject, validateConsultForm } from "./validation.js";

export const PROJECT_ID = "skwirls-ventures-llc-website";
const OWNER_EMAIL = "john@skwirls.com";

export interface ConsultRequest {
  method: string;
  /** Lower-cased header names. */
  headers: Record<string, string | undefined>;
  rawBody: string;
}

export interface ConsultResponse {
  status: number;
  body: Record<string, unknown>;
}

export type SendEmail = (to: string, subject: string, html: string, replyTo?: string) => Promise<void>;

// Pages are served by Firebase Hosting, which forwards /api/consult here, so a
// browser submission's Origin is the site's own host. Hosting passes that host
// on as X-Forwarded-Host; the explicit list also covers the default domains and
// preview channels (<project>--<channel>.web.app).
function isAllowedOrigin(origin: string, headers: ConsultRequest["headers"]): boolean {
  let host: string;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }

  const forwardedHost = headers["x-forwarded-host"]?.split(",")[0].trim();
  if (forwardedHost && host === forwardedHost) return true;

  const allowed = new Set([`${PROJECT_ID}.web.app`, `${PROJECT_ID}.firebaseapp.com`]);
  try {
    const siteHost = new URL(SITE_URL).host;
    allowed.add(siteHost);
    allowed.add(siteHost.replace(/^www\./, ""));
  } catch {
    // ignore an invalid SITE_URL
  }
  if (allowed.has(host)) return true;
  if (new RegExp(`^${PROJECT_ID}--[a-z0-9-]+\\.web\\.app$`).test(host)) return true;

  // Local Firebase emulator suite.
  if (process.env.FUNCTIONS_EMULATOR === "true" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return true;

  return false;
}

export async function handleConsult(
  request: ConsultRequest,
  sendEmail: SendEmail | null
): Promise<ConsultResponse> {
  if (request.method !== "POST") {
    return { status: 405, body: { error: "Method not allowed." } };
  }

  const origin = request.headers["origin"];
  if (origin && !isAllowedOrigin(origin, request.headers)) {
    return { status: 403, body: { error: "Origin not allowed." } };
  }

  if (Buffer.byteLength(request.rawBody, "utf8") > MAX_CONSULT_BODY_BYTES) {
    return { status: 413, body: { error: "Request is too large." } };
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(request.rawBody);
  } catch {
    return { status: 400, body: { error: "Request body must be valid JSON." } };
  }

  const validation = validateConsultForm(parsedBody);
  if (!validation.ok) {
    return { status: 400, body: { error: validation.error } };
  }
  const data = validation.data;

  const subjectName = safeEmailSubject(data.name);
  if (!subjectName) {
    return { status: 400, body: { error: "Please provide a valid name." } };
  }

  if (!sendEmail) {
    console.error("Consultation form unavailable: RESEND_API_KEY is not configured.");
    return {
      status: 503,
      body: { error: "The contact form is temporarily unavailable. Please try again later." },
    };
  }

  try {
    // Send both emails in parallel
    await Promise.all([
      sendEmail(OWNER_EMAIL, `🚨 New Consultation Request - ${subjectName}`, getLeadNotificationEmail(data), data.email),
      sendEmail(data.email, "Consultation Request Received | Skwirls Ventures", getConfirmationEmail(data)),
    ]);
  } catch (error) {
    console.error("Consultation form error:", error);
    return { status: 500, body: { error: "Failed to send message. Please try again later." } };
  }

  return { status: 200, body: { success: true, message: "Thank you! Your message has been sent." } };
}

// Send email via Resend
export function createResendSender(apiKey: string): SendEmail {
  return async (to, subject, html, replyTo) => {
    const payload: Record<string, unknown> = { from: OWNER_EMAIL, to, subject, html };
    if (replyTo) payload.reply_to = replyTo;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Resend API error: ${response.status} - ${error}`);
    }
  };
}

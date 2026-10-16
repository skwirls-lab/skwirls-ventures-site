import { NextRequest, NextResponse } from "next/server";
import {
  escapeHtml,
  MAX_CONSULT_BODY_BYTES,
  safeEmailSubject,
  validateConsultForm,
  type ConsultForm,
} from "../../../lib/consult-validation";

const serviceLabels: Record<string, string> = {
  reach: "REACH - Get Found Online",
  optimize: "OPTIMIZE - Website & Conversion",
  operate: "OPERATE - Business Automation",
  full: "Full ROOT Framework Implementation",
  other: "Other / Not Sure Yet",
};

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.skwirls.com";

// Behind a proxy (e.g. Firebase App Hosting / Cloud Run) the server may see an
// internal host and plain http, so compare the Origin's host against the
// forwarded host, the Host header, and the configured public site host.
function getAllowedHosts(request: NextRequest): Set<string> {
  const hosts = new Set<string>([request.nextUrl.host]);
  const forwardedHost = request.headers.get("x-forwarded-host");
  if (forwardedHost) hosts.add(forwardedHost.split(",")[0].trim());
  const hostHeader = request.headers.get("host");
  if (hostHeader) hosts.add(hostHeader);
  try {
    hosts.add(new URL(BASE_URL).host);
  } catch {
    // ignore invalid NEXT_PUBLIC_SITE_URL
  }
  return hosts;
}

function getSameOriginHeaders(request: NextRequest): Record<string, string> | null {
  const origin = request.headers.get("origin");
  if (!origin) return {};

  try {
    const originUrl = new URL(origin);
    if (!getAllowedHosts(request).has(originUrl.host)) {
      return null;
    }
    return { "Access-Control-Allow-Origin": origin };
  } catch {
    return null;
  }
}

// HTML Email Template for Lead Notification (to you)
const getLeadNotificationEmail = (data: ConsultForm) => {
  const serviceLabel = escapeHtml(serviceLabels[data.service] || data.service);
  const timestamp = new Date().toLocaleString("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return `<!DOCTYPE html>
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0b0d0e; font-family:Arial, Helvetica, sans-serif; padding:30px 0;">
  <tr>
    <td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background:#060708; border:1px solid #1f2a2d; border-radius:16px; padding:24px;">
        <tr>
          <td style="font-size:20px; font-weight:700; color:#ffffff; padding-bottom:10px;">
            New Consultation Request
          </td>
        </tr>
        <tr>
          <td style="font-size:14px; color:#56c7cf; padding-bottom:16px;">
            ${serviceLabel}
          </td>
        </tr>
        <tr>
          <td style="height:2px; background:linear-gradient(to right,#56c7cf,#e1ad3d); font-size:0;"></td>
        </tr>
        <tr>
          <td style="padding-top:18px; font-size:14px; color:#d7dbdd; line-height:24px;">
            <strong style="color:#ffffff;">Name:</strong> ${escapeHtml(data.name)}<br/>
            <strong style="color:#ffffff;">Email:</strong> ${escapeHtml(data.email)}<br/>
            <strong style="color:#ffffff;">Phone:</strong> ${escapeHtml(data.phone || "Not provided")}<br/>
            <strong style="color:#ffffff;">Business:</strong> ${escapeHtml(data.businessName || "Not provided")}<br/>
            <strong style="color:#ffffff;">Service:</strong> ${serviceLabel}<br/>
            <strong style="color:#ffffff;">Time:</strong> ${timestamp}
          </td>
        </tr>
        <tr>
          <td style="padding-top:18px;">
            <div style="background:#0f1315; border:1px solid #1f2a2d; border-radius:10px; padding:16px; font-size:14px; color:#d7dbdd; line-height:22px;">
              ${escapeHtml(data.message).replace(/\n/g, "<br/>")}
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding-top:24px;"></td>
        </tr>
        <tr>
          <td>
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; font-family:Arial, Helvetica, sans-serif; width:100%;">
              <tr>
                <td style="background-color:#060708; border:1px solid #1f2a2d; border-radius:16px; padding:18px 20px;">
                  <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                    <tr>
                      <td style="width:138px; vertical-align:top; padding-right:16px;">
                        <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                          <tr>
                            <td align="center" style="padding-bottom:12px;">
                              <div style="width:88px; height:88px; border-radius:44px; overflow:hidden; border:2px solid #56c7cf; background-color:#0d1113;">
                                <img src="${BASE_URL}/images/headshot.png" alt="John Crowley" width="88" style="display:block; width:88px; height:auto; border:0;"/>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td align="center">
                              <img src="${BASE_URL}/images/logo-white.png" alt="Skwirls Ventures LLC" width="116" style="display:block; width:116px; height:auto; border:0;"/>
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td style="width:1px; vertical-align:top; font-size:0; line-height:0; background:linear-gradient(to bottom, #56c7cf 0%, #2b373a 55%, #e1ad3d 100%);">&nbsp;</td>
                      <td style="vertical-align:top; padding-left:16px;">
                        <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                          <tr>
                            <td style="padding-bottom:3px; font-size:23px; line-height:27px; font-weight:700; color:#ffffff;">
                              John "Skwirls" Crowley
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-bottom:5px; font-size:13px; line-height:19px; color:#d2d6d8;">
                              Founder &amp; President
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-bottom:10px; font-size:13px; line-height:20px; color:#56c7cf; font-weight:700;">
                              Digital Growth <span style="color:#5f6b70; font-weight:400;">|</span> Technology <span style="color:#5f6b70; font-weight:400;">|</span> Creative
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-bottom:12px;">
                              <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                                <tr>
                                  <td style="height:2px; font-size:0; line-height:0; background:linear-gradient(to right, #56c7cf 0%, #39979f 45%, #5a6a59 70%, #e1ad3d 100%);">&nbsp;</td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-bottom:12px;">
                              <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                                <tr>
                                  <td style="vertical-align:top; width:48%; padding-right:6px; font-size:13px; line-height:22px; color:#d7dbdd;">
                                    <span style="color:#56c7cf; font-weight:700;">C</span>
                                    <span style="color:#667277;">&nbsp;|&nbsp;</span>
                                    <a href="tel:+13027240347" style="color:#d7dbdd; text-decoration:none;">+1.302.724.0347</a><br/>
                                    <span style="color:#56c7cf; font-weight:700;">GV</span>
                                    <span style="color:#667277;">&nbsp;|&nbsp;</span>
                                    <a href="tel:+17267594757" style="color:#d7dbdd; text-decoration:none;">+1.726.759.4757</a>
                                  </td>
                                  <td style="vertical-align:top; width:52%; padding-left:6px; font-size:13px; line-height:22px; color:#d7dbdd;">
                                    <span style="color:#56c7cf; font-weight:700;">E</span>
                                    <span style="color:#667277;">&nbsp;|&nbsp;</span>
                                    <a href="mailto:john@skwirls.com" style="color:#d7dbdd; text-decoration:none;">john@skwirls.com</a><br/>
                                    <span style="color:#56c7cf; font-weight:700;">W</span>
                                    <span style="color:#667277;">&nbsp;|&nbsp;</span>
                                    <a href="https://www.skwirls.com" style="color:#d7dbdd; text-decoration:none;">www.skwirls.com</a>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding-bottom:12px;">
                              <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                                <tr>
                                  <td style="padding-right:10px;">
                                    <a href="https://www.linkedin.com/in/skwirls/" style="text-decoration:none;">
                                      <img src="${BASE_URL}/images/icon-linkedin.png" alt="LinkedIn" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                                    </a>
                                  </td>
                                  <td style="padding-right:10px;">
                                    <a href="https://instagram.com/skwirls" style="text-decoration:none;">
                                      <img src="${BASE_URL}/images/icon-instagram.png" alt="Instagram" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                                    </a>
                                  </td>
                                  <td>
                                    <a href="https://discord.com/invite/dRQpBjWZ3W" style="text-decoration:none;">
                                      <img src="${BASE_URL}/images/icon-discord.png" alt="Discord" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                                    </a>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                          <tr>
                            <td style="font-size:14px; line-height:20px; font-style:italic;">
                              <span style="color:#e1ad3d;">Stay rooted. Keep climbing.</span>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
};

// HTML Email Template for Confirmation (to submitter)
const getConfirmationEmail = (data: ConsultForm) => {
  const serviceLabel = escapeHtml(serviceLabels[data.service] || data.service);

  return `<!DOCTYPE html>
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0b0d0e; font-family:Arial, Helvetica, sans-serif; padding:30px 0;">
  <tr>
    <td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background:#060708; border:1px solid #1f2a2d; border-radius:16px; padding:24px;">
        <tr>
          <td style="font-size:22px; font-weight:700; color:#ffffff; padding-bottom:10px;">
            You're In 👍
          </td>
        </tr>
        <tr>
          <td style="font-size:15px; color:#d7dbdd; line-height:24px; padding-bottom:14px;">
            Hey ${escapeHtml(data.name)},<br/><br/>
            Thanks for reaching out — I've received your request and I'll personally review it shortly.
          </td>
        </tr>
        <tr>
          <td style="padding-bottom:14px;">
            <div style="background:#0f1315; border:1px solid #1f2a2d; border-radius:10px; padding:14px; font-size:14px; color:#56c7cf;">
              Interest Area: <strong>${serviceLabel}</strong>
            </div>
          </td>
        </tr>
        <tr>
          <td style="height:2px; background:linear-gradient(to right,#56c7cf,#e1ad3d); font-size:0;"></td>
        </tr>
        <tr>
          <td style="padding-top:16px; font-size:14px; color:#d7dbdd; line-height:24px;">
            Here's what happens next:
            <ul style="padding-left:18px; margin:10px 0;">
              <li>I review your current request and online presence</li>
              <li>I identify growth opportunities for discussion</li>
              <li>I follow up within <strong>1–2 business days</strong></li>
            </ul>
            If anything urgent comes up, feel free to reply directly to this email.
          </td>
        </tr>
        <tr>
          <td style="padding-top:18px; font-size:14px; color:#d7dbdd;">
            Looking forward to connecting,<br/><br/>
          </td>
        </tr>
        <tr>
          <td style="padding-top:24px;"></td>
        </tr>
        <tr>
          <td>
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; font-family:Arial, Helvetica, sans-serif; width:620px; max-width:620px;">
  <tr>
    <td style="background-color:#060708; border:1px solid #1f2a2d; border-radius:16px; padding:18px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
        <tr>
          <td style="width:138px; vertical-align:top; padding-right:16px;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
              <tr>
                <td align="center" style="padding-bottom:12px;">
                  <div style="width:88px; height:88px; border-radius:44px; overflow:hidden; border:2px solid #56c7cf; background-color:#0d1113;">
                    <img src="${BASE_URL}/images/headshot.png" alt="John Crowley" width="88" style="display:block; width:88px; height:auto; border:0;"/>
                  </div>
                </td>
              </tr>
              <tr>
                <td align="center">
                  <img src="${BASE_URL}/images/logo-white.png" alt="Skwirls Ventures LLC" width="116" style="display:block; width:116px; height:auto; border:0;"/>
                </td>
              </tr>
            </table>
          </td>
          <td style="width:1px; vertical-align:top; font-size:0; line-height:0; background:linear-gradient(to bottom, #56c7cf 0%, #2b373a 55%, #e1ad3d 100%);">&nbsp;</td>
          <td style="vertical-align:top; padding-left:16px;">
            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
              <tr>
                <td style="padding-bottom:3px; font-size:23px; line-height:27px; font-weight:700; color:#ffffff;">
                  John "Skwirls" Crowley
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:5px; font-size:13px; line-height:19px; color:#d2d6d8;">
                  Founder &amp; President
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:10px; font-size:13px; line-height:20px; color:#56c7cf; font-weight:700;">
                  Digital Growth <span style="color:#5f6b70; font-weight:400;">|</span> Technology <span style="color:#5f6b70; font-weight:400;">|</span> Creative
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:12px;">
                  <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                    <tr>
                      <td style="height:2px; font-size:0; line-height:0; background:linear-gradient(to right, #56c7cf 0%, #39979f 45%, #5a6a59 70%, #e1ad3d 100%);">&nbsp;</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:12px;">
                  <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; width:100%;">
                    <tr>
                      <td style="vertical-align:top; width:48%; padding-right:6px; font-size:13px; line-height:22px; color:#d7dbdd;">
                        <span style="color:#56c7cf; font-weight:700;">C</span>
                        <span style="color:#667277;">&nbsp;|&nbsp;</span>
                        <a href="tel:+13027240347" style="color:#d7dbdd; text-decoration:none;">+1.302.724.0347</a><br/>
                        <span style="color:#56c7cf; font-weight:700;">GV</span>
                        <span style="color:#667277;">&nbsp;|&nbsp;</span>
                        <a href="tel:+17267594757" style="color:#d7dbdd; text-decoration:none;">+1.726.759.4757</a>
                      </td>
                      <td style="vertical-align:top; width:52%; padding-left:6px; font-size:13px; line-height:22px; color:#d7dbdd;">
                        <span style="color:#56c7cf; font-weight:700;">E</span>
                        <span style="color:#667277;">&nbsp;|&nbsp;</span>
                        <a href="mailto:john@skwirls.com" style="color:#d7dbdd; text-decoration:none;">john@skwirls.com</a><br/>
                        <span style="color:#56c7cf; font-weight:700;">W</span>
                        <span style="color:#667277;">&nbsp;|&nbsp;</span>
                        <a href="https://www.skwirls.com" style="color:#d7dbdd; text-decoration:none;">www.skwirls.com</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:12px;">
                  <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                    <tr>
                      <td style="padding-right:10px;">
                        <a href="https://www.linkedin.com/in/skwirls/" style="text-decoration:none;">
                          <img src="${BASE_URL}/images/icon-linkedin.png" alt="LinkedIn" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                        </a>
                      </td>
                      <td style="padding-right:10px;">
                        <a href="https://instagram.com/skwirls" style="text-decoration:none;">
                          <img src="${BASE_URL}/images/icon-instagram.png" alt="Instagram" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                        </a>
                      </td>
                      <td>
                        <a href="https://discord.com/invite/dRQpBjWZ3W" style="text-decoration:none;">
                          <img src="${BASE_URL}/images/icon-discord.png" alt="Discord" width="20" height="20" style="display:block; width:20px; height:20px; border:0;"/>
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="font-size:14px; line-height:20px; font-style:italic;">
                  <span style="color:#e1ad3d;">Stay rooted. Keep climbing.</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
};

// Send email via Resend
async function sendEmail(to: string, subject: string, htmlBody: string, replyTo?: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const payload: Record<string, unknown> = {
    from: "john@skwirls.com",
    to,
    subject,
    html: htmlBody,
  };

  if (replyTo) {
    payload.reply_to = replyTo;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Resend API error: ${response.status} - ${error}`);
  }

  return await response.json();
}

export async function OPTIONS(request: NextRequest) {
  const headers = getSameOriginHeaders(request);
  if (!headers) return new NextResponse(null, { status: 403 });
  return new NextResponse(null, {
    status: 204,
    headers: { ...headers, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" },
  });
}

export async function POST(request: NextRequest) {
  const responseHeaders = getSameOriginHeaders(request);
  if (!responseHeaders) {
    return NextResponse.json({ error: "Origin not allowed." }, { status: 403 });
  }
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_CONSULT_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413, headers: responseHeaders }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_CONSULT_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413, headers: responseHeaders }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Request body must be valid JSON." },
        { status: 400, headers: responseHeaders }
      );
    }

    const validation = validateConsultForm(parsedBody);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400, headers: responseHeaders }
      );
    }
    const data: ConsultForm = validation.data;

    const subjectName = safeEmailSubject(data.name);
    if (!subjectName) {
      return NextResponse.json(
        { error: "Please provide a valid name." },
        { status: 400, headers: responseHeaders }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("Consultation form unavailable: RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { error: "The contact form is temporarily unavailable. Please try again later." },
        { status: 503, headers: responseHeaders }
      );
    }


    // Send both emails in parallel
    await Promise.all([
      sendEmail(
        "john@skwirls.com",
        `🚨 New Consultation Request - ${subjectName}`,
        getLeadNotificationEmail(data),
        data.email
      ),
      sendEmail(
        data.email,
        "Consultation Request Received | Skwirls Ventures",
        getConfirmationEmail(data)
      ),
    ]);

    return NextResponse.json(
      { success: true, message: "Thank you! Your message has been sent." },
      { headers: responseHeaders }
    );
  } catch (error) {
    console.error("Consultation form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500, headers: responseHeaders }
    );
  }
}

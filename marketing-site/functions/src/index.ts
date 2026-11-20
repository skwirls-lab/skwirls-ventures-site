import { defineSecret } from "firebase-functions/params";
import { onRequest } from "firebase-functions/v2/https";
import { createResendSender, handleConsult } from "./consult.js";

// Stored in Cloud Secret Manager:
//   firebase functions:secrets:set RESEND_API_KEY --project skwirls-ventures-llc-website
const resendApiKey = defineSecret("RESEND_API_KEY");

// POST /api/consult (Firebase Hosting rewrites that path to this function).
export const consult = onRequest(
  {
    region: "us-central1",
    secrets: [resendApiKey],
    // Scale to zero when idle; cap instances to bound cost if traffic spikes.
    minInstances: 0,
    maxInstances: 2,
    // Public so the site's form (via the Hosting rewrite) can call it. This needs
    // the project's iam.allowedPolicyMemberDomains exception (FIREBASE_SETUP.md).
    invoker: "public",
    memory: "256MiB",
    timeoutSeconds: 30,
  },
  async (req, res) => {
    const apiKey = resendApiKey.value();
    const headers: Record<string, string | undefined> = {};
    for (const [name, value] of Object.entries(req.headers)) {
      headers[name.toLowerCase()] = Array.isArray(value) ? value.join(",") : value;
    }

    const result = await handleConsult(
      {
        method: req.method,
        headers,
        rawBody: req.rawBody ? req.rawBody.toString("utf8") : "",
      },
      apiKey ? createResendSender(apiKey) : null
    );

    res.set("Cache-Control", "no-store");
    res.status(result.status).json(result.body);
  }
);

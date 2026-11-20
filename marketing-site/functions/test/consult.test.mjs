import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, validateConsultForm } from "../lib/validation.js";
import { handleConsult } from "../lib/consult.js";

const validBody = JSON.stringify({ name: "Casey <b>Client</b>", email: "casey@example.com", service: "reach", message: "Hi" });

function request(overrides = {}) {
  return { method: "POST", headers: { origin: "https://www.skwirls.com" }, rawBody: validBody, ...overrides };
}

function recordingSender() {
  const sent = [];
  const send = async (to, subject, html, replyTo) => { sent.push({ to, subject, html, replyTo }); };
  return { sent, send };
}

test("accepts and trims a valid consultation request", () => {
  assert.deepEqual(
    validateConsultForm({
      name: "  Casey Client  ",
      email: " casey@example.com ",
      service: "reach",
      message: "  I need help getting found.  ",
      businessName: "  Example Co  ",
      phone: " 555-0100 ",
    }),
    {
      ok: true,
      data: {
        name: "Casey Client",
        email: "casey@example.com",
        service: "reach",
        message: "I need help getting found.",
        businessName: "Example Co",
        phone: "555-0100",
      },
    }
  );
});

test("rejects malformed fields, unknown services and oversized fields", () => {
  assert.equal(validateConsultForm({ name: "", email: "bad", service: "admin", message: "hi" }).ok, false);
  assert.equal(validateConsultForm(null).ok, false);
  assert.equal(validateConsultForm({ name: "n".repeat(201), email: "a@example.com", service: "reach", message: "ok" }).ok, false);
});

test("escapes HTML special characters in user-provided values", () => {
  assert.equal(escapeHtml(`<script a="b">'&</script>`), "&lt;script a=&quot;b&quot;&gt;&#39;&amp;&lt;/script&gt;");
});

test("sends the lead notification and confirmation emails", async () => {
  const { sent, send } = recordingSender();
  const res = await handleConsult(request(), send);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 2);
  const lead = sent.find((m) => m.to === "john@skwirls.com");
  assert.equal(lead.replyTo, "casey@example.com");
  assert.ok(lead.html.includes("Casey &lt;b&gt;Client&lt;/b&gt;"));
  assert.ok(lead.html.includes("https://www.skwirls.com/images/headshot.png"));
  assert.ok(sent.some((m) => m.to === "casey@example.com"));
});

test("allows the site's own hosts and preview channels", async () => {
  for (const origin of [
    "https://www.skwirls.com",
    "https://skwirls.com",
    "https://skwirls-ventures-llc-website.web.app",
    "https://skwirls-ventures-llc-website.firebaseapp.com",
    "https://skwirls-ventures-llc-website--pr12-abc123.web.app",
  ]) {
    const res = await handleConsult(request({ headers: { origin } }), recordingSender().send);
    assert.equal(res.status, 200, origin);
  }
  const forwarded = await handleConsult(
    request({ headers: { origin: "https://new.example.org", "x-forwarded-host": "new.example.org" } }),
    recordingSender().send
  );
  assert.equal(forwarded.status, 200);
});

test("rejects other origins without sending email", async () => {
  const { sent, send } = recordingSender();
  for (const origin of ["https://evil.example", "https://skwirls.com.evil.example", "not a url"]) {
    const res = await handleConsult(request({ headers: { origin, "x-forwarded-host": "www.skwirls.com" } }), send);
    assert.equal(res.status, 403, origin);
  }
  assert.equal(sent.length, 0);
});

test("rejects non-POST, bad JSON, invalid fields and oversized bodies", async () => {
  const send = recordingSender().send;
  assert.equal((await handleConsult(request({ method: "GET" }), send)).status, 405);
  assert.equal((await handleConsult(request({ rawBody: "{" }), send)).status, 400);
  assert.equal((await handleConsult(request({ rawBody: JSON.stringify({ name: "x" }) }), send)).status, 400);
  assert.equal((await handleConsult(request({ rawBody: "x".repeat(20_000) }), send)).status, 413);
});

test("returns 503 when the Resend key is missing and 500 when sending fails", async () => {
  assert.equal((await handleConsult(request(), null)).status, 503);
  const failing = async () => { throw new Error("boom"); };
  assert.equal((await handleConsult(request(), failing)).status, 500);
});

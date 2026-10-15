import test from "node:test";
import assert from "node:assert/strict";
import { writeFile, unlink } from "node:fs/promises";
import { escapeHtml, validateConsultForm } from "../lib/consult-validation.ts";
import { getAllPosts } from "../lib/blog.ts";

const blogDir = new URL("../content/blog/", import.meta.url);

test("lists published MDX metadata and ignores scheduled suffixes", async () => {
  const publishedUrl = new URL("acorn-test-fixture.mdx", blogDir);
  const scheduledUrl = new URL("acorn-test-fixture.mdx.schedule", blogDir);
  await writeFile(publishedUrl, `---
title: Fixture Post
date: '2026-10-15'
excerpt: Test excerpt
category: tech
---
Body text`);
  await writeFile(scheduledUrl, `---
title: Scheduled Post
---
Not published`);
  try {
    const posts = await getAllPosts();
    assert.ok(posts.some((post) => post.slug === "acorn-test-fixture" && post.title === "Fixture Post" && post.category === "tech"));
    assert.ok(!posts.some((post) => post.slug === "acorn-test-fixture.mdx.schedule"));
  } finally {
    await Promise.all([unlink(publishedUrl), unlink(scheduledUrl)]);
  }
});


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

test("rejects malformed fields and unknown services", () => {
  assert.equal(validateConsultForm({ name: "", email: "bad", service: "admin", message: "hi" }).ok, false);
  assert.equal(validateConsultForm(null).ok, false);
});

test("escapes HTML special characters in user-provided values", () => {
  assert.equal(escapeHtml(`<script a="b">'&</script>`), "&lt;script a=&quot;b&quot;&gt;&#39;&amp;&lt;/script&gt;");
});

test("rejects oversized request fields", () => {
  assert.equal(validateConsultForm({ name: "n".repeat(201), email: "a@example.com", service: "reach", message: "ok" }).ok, false);
});


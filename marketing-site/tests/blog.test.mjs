import test from "node:test";
import assert from "node:assert/strict";
import { writeFile, unlink } from "node:fs/promises";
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


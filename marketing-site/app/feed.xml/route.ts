import { getAllPosts } from "../../lib/blog";

// RSS feed of journal posts, generated at build time and served at /feed.xml.
export const dynamic = "force-static";

const SITE_URL = "https://www.skwirls.com";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Post dates are YYYY-MM-DD; noon UTC keeps the day stable across time zones.
function toRssDate(date: string): string {
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T12:00:00Z` : date);
  return (Number.isNaN(parsed.getTime()) ? new Date() : parsed).toUTCString();
}

export async function GET() {
  const posts = await getAllPosts();

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${toRssDate(post.date)}</pubDate>`,
        post.excerpt ? `      <description>${escapeXml(post.excerpt)}</description>` : null,
        ...(post.tags ?? []).map((tag) => `      <category>${escapeXml(tag)}</category>`),
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Skwirls Ventures Journal</title>
    <link>${SITE_URL}/blog</link>
    <description>Life, work, projects, and everything in between, from John “Skwirls” Crowley.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${posts.length > 0 ? `    <lastBuildDate>${toRssDate(posts[0].date)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

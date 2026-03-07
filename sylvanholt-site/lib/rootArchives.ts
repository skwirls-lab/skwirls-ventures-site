import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type ArchiveCollection = {
  id: string;
  title: string;
  description?: string;
};

export type ArchiveEntryListItem = {
  collection: string;
  slug: string;
  title: string;
  frontmatter: Record<string, unknown>;
};

export type ArchiveEntry = {
  collection: string;
  slug: string;
  title: string;
  content: string;
  frontmatter: Record<string, unknown>;
};

export type ArchiveSearchResult = {
  collection: string;
  collectionTitle: string;
  slug: string;
  title: string;
  excerpt?: string;
  frontmatter: Record<string, unknown>;
};

const WORLD_DIR = path.join(process.cwd(), "sylvanholt-world");

function stripLikelyFrontmatter(raw: string): string {
  if (!raw.startsWith("---")) return raw;
  const match = raw.match(/^---\s*[\r\n]+[\s\S]*?[\r\n]+---\s*[\r\n]+/);
  if (!match) return raw;
  return raw.slice(match[0].length);
}

function safeMatter(raw: string, filePath: string): { data: Record<string, unknown>; content: string } {
  try {
    const parsed = matter(raw);
    return { data: parsed.data as Record<string, unknown>, content: parsed.content };
  } catch (err) {
    console.warn(`Failed to parse frontmatter: ${filePath}`);
    return { data: {}, content: stripLikelyFrontmatter(raw) };
  }
}

function titleFromId(id: string): string {
  return id
    .replace(/^\d{2}-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}

async function pathExists(p: string): Promise<boolean> {
  try {
    await fs.stat(p);
    return true;
  } catch {
    return false;
  }
}

function extractH1(markdown: string): string | undefined {
  const lines = markdown.split(/\r?\n/);
  const h1 = lines.find(l => l.trim().startsWith("# "));
  return h1 ? h1.replace(/^#\s+/, "").trim() : undefined;
}

function firstParagraph(markdown: string): string | undefined {
  const withoutH1 = markdown
    .split(/\r?\n/)
    .filter(l => !l.trim().startsWith("# "))
    .join("\n")
    .trim();

  const para = withoutH1.split(/\n\s*\n/).map(p => p.trim()).find(Boolean);
  return para ? para.replace(/\s+/g, " ") : undefined;
}

function inferTitle(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}

function normalizeQuery(q: string): string[] {
  return q
    .toLowerCase()
    .split(/\s+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function tagsFromFrontmatter(frontmatter: Record<string, unknown>): string[] {
  const tags = frontmatter.tags;
  if (Array.isArray(tags)) return tags.map(t => String(t)).filter(Boolean);
  if (typeof tags === "string") return tags.split(/[,\s]+/).map(t => t.trim()).filter(Boolean);
  return [];
}

export async function getCollections(): Promise<ArchiveCollection[]> {
  const dirents = await fs.readdir(WORLD_DIR, { withFileTypes: true });
  const ids = dirents
    .filter(d => d.isDirectory() && /^\d{2}-/.test(d.name))
    .map(d => d.name)
    .sort();

  const collections = await Promise.all(
    ids.map(async id => {
      const indexPath = path.join(WORLD_DIR, id, "_index.md");
      let title = titleFromId(id);
      let description: string | undefined;

      if (await pathExists(indexPath)) {
        const raw = await fs.readFile(indexPath, "utf8");
        const parsed = safeMatter(raw, indexPath);
        if (typeof parsed.data.title === "string" && parsed.data.title.trim()) {
          title = parsed.data.title.trim();
        } else {
          title = extractH1(parsed.content) ?? title;
        }
        description = firstParagraph(parsed.content);
      }

      return { id, title, description };
    })
  );

  return collections;
}

export async function getCollection(collection: string): Promise<ArchiveCollection | null> {
  const collections = await getCollections();
  return collections.find(c => c.id === collection) ?? null;
}

export async function getCollectionIndexMarkdown(collection: string): Promise<string | null> {
  const indexPath = path.join(WORLD_DIR, collection, "_index.md");
  if (!(await pathExists(indexPath))) return null;
  const raw = await fs.readFile(indexPath, "utf8");
  const parsed = safeMatter(raw, indexPath);
  return parsed.content.trim();
}

export async function getEntries(collection: string): Promise<ArchiveEntryListItem[]> {
  const collectionDir = path.join(WORLD_DIR, collection);
  const dirents = await fs.readdir(collectionDir, { withFileTypes: true });

  const slugs = dirents
    .filter(d => d.isFile() && d.name.endsWith(".md") && d.name !== "_index.md")
    .map(d => d.name.replace(/\.md$/, ""))
    .sort();

  const entries = await Promise.all(
    slugs.map(async slug => {
      const filePath = path.join(collectionDir, `${slug}.md`);
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = safeMatter(raw, filePath);

      const title =
        (typeof parsed.data.title === "string" && parsed.data.title.trim())
          ? parsed.data.title.trim()
          : extractH1(parsed.content) ?? inferTitle(slug);

      return {
        collection,
        slug,
        title,
        frontmatter: parsed.data as Record<string, unknown>
      };
    })
  );

  return entries.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getEntry(collection: string, slug: string): Promise<ArchiveEntry | null> {
  const filePath = path.join(WORLD_DIR, collection, `${slug}.md`);
  if (!(await pathExists(filePath))) return null;

  const raw = await fs.readFile(filePath, "utf8");
  const parsed = safeMatter(raw, filePath);

  const title =
    (typeof parsed.data.title === "string" && parsed.data.title.trim())
      ? parsed.data.title.trim()
      : extractH1(parsed.content) ?? inferTitle(slug);

  return {
    collection,
    slug,
    title,
    content: parsed.content.trim(),
    frontmatter: parsed.data as Record<string, unknown>
  };
}

export async function getAllTags(): Promise<string[]> {
  const collections = await getCollections();
  const allEntries = await Promise.all(collections.map(c => getEntries(c.id)));
  const tagSet = new Set<string>();

  for (const entries of allEntries) {
    for (const e of entries) {
      for (const t of tagsFromFrontmatter(e.frontmatter)) {
        tagSet.add(t);
      }
    }
  }

  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export async function searchArchive({
  query,
  tag,
  limit = 50
}: {
  query?: string;
  tag?: string;
  limit?: number;
}): Promise<ArchiveSearchResult[]> {
  const q = typeof query === "string" ? query.trim() : "";
  const tagQuery = typeof tag === "string" ? tag.trim() : "";

  if (!q && !tagQuery) return [];

  const collections = await getCollections();
  const collectionTitleById = new Map(collections.map(c => [c.id, c.title] as const));

  const entryLists = await Promise.all(collections.map(c => getEntries(c.id)));
  const candidates = entryLists.flat();

  const filtered = candidates.filter(e => {
    if (!tagQuery) return true;
    const tags = tagsFromFrontmatter(e.frontmatter).map(t => t.toLowerCase());
    return tags.includes(tagQuery.toLowerCase());
  });

  const terms = q ? normalizeQuery(q) : [];

  const enriched = await Promise.all(
    filtered.map(async e => {
      const full = terms.length > 0 ? await getEntry(e.collection, e.slug) : null;
      const content = full?.content ?? "";
      const haystack = (
        `${e.title}\n${content}\n${JSON.stringify(e.frontmatter)}`
      ).toLowerCase();

      let score = 0;
      if (terms.length === 0) {
        score = 1;
      } else {
        for (const term of terms) {
          if (e.title.toLowerCase().includes(term)) score += 4;
          else if (haystack.includes(term)) score += 1;
        }
      }

      const matched = terms.length === 0 ? true : score > 0;

      const excerpt = full ? firstParagraph(full.content)?.slice(0, 220) : undefined;
      return {
        matched,
        score,
        result: {
          collection: e.collection,
          collectionTitle: collectionTitleById.get(e.collection) ?? titleFromId(e.collection),
          slug: e.slug,
          title: e.title,
          excerpt,
          frontmatter: e.frontmatter
        } satisfies ArchiveSearchResult
      };
    })
  );

  return enriched
    .filter(r => r.matched)
    .sort((a, b) => b.score - a.score || a.result.title.localeCompare(b.result.title))
    .slice(0, limit)
    .map(r => r.result);
}

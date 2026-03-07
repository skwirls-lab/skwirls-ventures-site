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

const WORLD_DIR = path.join(process.cwd(), "sylvanholt-world");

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
        const parsed = matter(raw);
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
  const parsed = matter(raw);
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
      const parsed = matter(raw);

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
  const parsed = matter(raw);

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

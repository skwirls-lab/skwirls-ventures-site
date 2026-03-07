import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { getCollection, getEntry } from "@/lib/rootArchives";

function formatValue(value: unknown): string {
  if (Array.isArray(value)) return value.map(v => String(v)).join(", ");
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export default async function EntryPage({ params }: { params: { collection: string; slug: string } }) {
  const [collection, entry] = await Promise.all([
    getCollection(params.collection),
    getEntry(params.collection, params.slug)
  ]);

  if (!collection || !entry) notFound();

  const metaEntries = Object.entries(entry.frontmatter)
    .filter(([k, v]) => k !== "title" && v !== undefined && v !== null && formatValue(v) !== "")
    .sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div className="space-y-8">
      <nav className="archives-breadcrumbs">
        <Link href="/archives">The Root Archives</Link>
        <span className="mx-2">/</span>
        <Link href={`/archives/${collection.id}`}>{collection.title}</Link>
        <span className="mx-2">/</span>
        <span className="text-parchment">{entry.title}</span>
      </nav>

      <header className="space-y-2">
        <p className="kicker">Archive Entry</p>
        <h1 className="h1">{entry.title}</h1>
        <div className="h-px resonance-accent opacity-40 rounded-full" />
      </header>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        {metaEntries.length > 0 && (
          <aside className="codex p-6 md:p-8 lg:sticky lg:top-24 order-1 lg:order-2">
            <h2 className="text-lg font-display text-ink mb-4">Classification</h2>
            <div className="h-px resonance-accent opacity-25 rounded-full mb-4" />
            <dl className="space-y-3">
              {metaEntries.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-3">
                  <dt className="text-xs tracking-widest uppercase text-ink/70">{k.replace(/_/g, " ")}</dt>
                  <dd className="text-sm text-ink/90">{formatValue(v)}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}

        <article className="codex p-6 md:p-10 order-2 lg:order-1">
          <Markdown markdown={entry.content} assetBasePath={collection.id} />
        </article>
      </div>
    </div>
  );
}

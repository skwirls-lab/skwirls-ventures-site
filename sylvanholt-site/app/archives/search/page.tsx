import Link from "next/link";
import { getAllTags, searchArchive } from "@/lib/rootArchives";

export default async function ArchivesSearchPage({
  searchParams
}: {
  searchParams: { q?: string; tag?: string };
}) {
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const tag = typeof searchParams.tag === "string" ? searchParams.tag : "";

  const [tags, results] = await Promise.all([
    getAllTags(),
    searchArchive({ query: q, tag })
  ]);

  return (
    <div className="space-y-8">
      <nav className="archives-breadcrumbs">
        <Link href="/archives">The Root Archives</Link>
        <span className="mx-2">/</span>
        <span className="text-parchment">Search</span>
      </nav>

      <header className="space-y-2">
        <p className="kicker">Archive Function</p>
        <h1 className="h1">Search</h1>
        <div className="h-px resonance-accent opacity-40 rounded-full" />
        <p className="text-parchment/80 max-w-2xl">
          Query the Root Archives by name, excerpt, or classification tags.
        </p>
      </header>

      <form action="/archives/search" className="codex p-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-[1fr_220px_auto] items-end">
          <label className="block">
            <div className="text-xs tracking-widest uppercase text-ink/70 mb-2">Query</div>
            <input
              name="q"
              defaultValue={q}
              placeholder="Search the roots…"
              className="w-full rounded-xl border border-ink/15 bg-parchment px-4 py-3 text-ink placeholder:text-ink/45 focus:outline-none focus:ring-2 focus:ring-songBlue/40"
            />
          </label>

          <label className="block">
            <div className="text-xs tracking-widest uppercase text-ink/70 mb-2">Tag</div>
            <select
              name="tag"
              defaultValue={tag}
              className="w-full rounded-xl border border-ink/15 bg-parchment px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-songBlue/40"
            >
              <option value="">Any</option>
              {tags.map(t => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="root-cta w-full md:w-auto">
            Search
          </button>
        </div>
      </form>

      {results.length > 0 ? (
        <section className="grid md:grid-cols-2 gap-4">
          {results.map(r => (
            <Link
              key={`${r.collection}/${r.slug}`}
              href={`/archives/${r.collection}/${r.slug}`}
              className="codex p-5 md:p-6 hover:-translate-y-0.5"
            >
              <p className="kicker mb-2">{r.collectionTitle}</p>
              <h2 className="text-xl font-display text-ink">{r.title}</h2>
              {r.excerpt && <p className="mt-2 text-ink/80 leading-relaxed">{r.excerpt}</p>}
            </Link>
          ))}
        </section>
      ) : q || tag ? (
        <section className="codex p-6 md:p-8">
          <h2 className="h2 mb-2">No matches</h2>
          <p className="text-ink/80 leading-relaxed">
            Try a shorter query, or remove the tag filter.
          </p>
        </section>
      ) : (
        <section className="codex p-6 md:p-8">
          <h2 className="h2 mb-2">Begin a query</h2>
          <p className="text-ink/80 leading-relaxed">
            Enter a name (e.g. “Liora”), a place, or select a tag.
          </p>
        </section>
      )}
    </div>
  );
}

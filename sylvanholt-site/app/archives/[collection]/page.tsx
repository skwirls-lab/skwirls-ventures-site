import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import {
  getCollection,
  getCollectionIndexMarkdown,
  getEntries
} from "@/lib/rootArchives";

export default async function CollectionPage({ params }: { params: { collection: string } }) {
  const collection = await getCollection(params.collection);
  if (!collection) notFound();

  const [indexMarkdown, entries] = await Promise.all([
    getCollectionIndexMarkdown(collection.id),
    getEntries(collection.id)
  ]);

  return (
    <div className="space-y-8">
      <nav className="archives-breadcrumbs">
        <Link href="/archives">The Root Archives</Link>
        <span className="mx-2">/</span>
        <span className="text-parchment">{collection.title}</span>
      </nav>

      <header className="space-y-2">
        <p className="kicker">Archive Branch</p>
        <h1 className="h1">{collection.title}</h1>
        <div className="h-px resonance-accent opacity-40 rounded-full" />
      </header>

      {indexMarkdown && (
        <section className="codex p-6 md:p-8">
          <Markdown markdown={indexMarkdown} assetBasePath={collection.id} />
        </section>
      )}

      <section className="grid md:grid-cols-2 gap-4">
        {entries.map(e => (
          <Link
            key={e.slug}
            href={`/archives/${collection.id}/${e.slug}`}
            className="codex p-5 md:p-6 transition hover:-translate-y-0.5"
          >
            <h2 className="text-xl font-display text-ink">{e.title}</h2>
            {typeof e.frontmatter.type === "string" && (
              <p className="mt-1 text-sm text-ink/70">{e.frontmatter.type}</p>
            )}
          </Link>
        ))}
      </section>
    </div>
  );
}

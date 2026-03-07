import Link from "next/link";
import { getCollections } from "@/lib/rootArchives";

export default async function ArchivesHome() {
  const collections = await getCollections();

  return (
    <div className="space-y-10">
      <header className="text-center space-y-4">
        <p className="kicker">The Root Archives</p>
        <h1 className="h1 sacred-phrase">Shae Ul&apos;Kel. Il&apos;Aelin.</h1>
        <p className="max-w-2xl mx-auto text-parchment/85">
          The roots remember. The song endures.
        </p>

        <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
          <Link href="/archives/search" className="root-cta">
            Search the Archives
          </Link>
        </div>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        {collections.map(c => (
          <Link
            key={c.id}
            href={`/archives/${c.id}`}
            className="codex p-6 md:p-8 transition hover:-translate-y-0.5"
          >
            <p className="kicker mb-2">Archive Branch</p>
            <h2 className="h2 mb-3">{c.title}</h2>
            {c.description && (
              <p className="text-ink/80 leading-relaxed line-clamp-3">{c.description}</p>
            )}
          </Link>
        ))}
      </section>
    </div>
  );
}

import LoreCard from "@/components/LoreCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="text-center space-y-5">
        <div className="kicker">Sylvanholt</div>
        <p className="font-display tracking-wide text-ember/95 sacred-phrase">
          Shae Ul&apos;Kel. Il&apos;Aelin.
        </p>
        <h1 className="h1">The Roots Remember. The Song Endures.</h1>
        <p className="max-w-2xl mx-auto text-parchment/85">
          Beneath the First Oak lies a living archive—memory carried through root and resonance.
          Step softly. Read what the roots preserved.
        </p>

        <div className="pt-2">
          <Link href="/archives" className="root-cta">
            Enter the Root Archives
          </Link>
        </div>
      </header>

      <section className="space-y-4">
        <header className="text-center space-y-2">
          <p className="kicker">Within the Archives</p>
          <h2 className="h2">Sample Branches</h2>
          <p className="text-parchment/75 max-w-2xl mx-auto">
            A few threads to begin your descent.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <LoreCard href="/archives/01-lore" eyebrow="Archive Branch" title="Lore">
            <p>Origins, echoes, and the silence that followed.</p>
          </LoreCard>
          <LoreCard href="/archives/02-tribes" eyebrow="Archive Branch" title="Tribes">
            <p>Children of the First Oak—cultures, clans, and the marks they carry.</p>
          </LoreCard>
          <LoreCard href="/archives/06-locations" eyebrow="Archive Branch" title="Locations">
            <p>Glades, warrens, holds, and places where the root-network thins.</p>
          </LoreCard>
        </div>
      </section>
    </div>
  );
}

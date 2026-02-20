import LoreCard from "@/components/LoreCard";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="text-center space-y-3">
        <div className="kicker">Sylvanholt</div>
        <h1 className="h1">Where the First Song once echoed</h1>
        <p className="max-w-2xl mx-auto text-parchment/80">
          Explore the realms, tribes, and histories that shape <em>The Burrowed Crown</em>.
          This is the living codex—built as the world grows.
        </p>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <LoreCard eyebrow="Cosmology" title="The First Song">
          <p>Before crowns and kingdoms, there was the Song—binding light to life.</p>
        </LoreCard>
        <LoreCard eyebrow="Peoples" title="The Tribes">
          <p>From the Skwirl of the high boughs to the Mycen below—meet the Children of the First Oak.</p>
        </LoreCard>
        <LoreCard eyebrow="History" title="The River Wars">
          <p>When rivers ran red and treaties broke—how the lowlands were lost.</p>
        </LoreCard>
      </div>
    </div>
  );
}

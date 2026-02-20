import LoreCard from "@/components/LoreCard";

export default function Lore() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="kicker">Lore</div>
        <h1 className="h1">The First Song</h1>
        <p className="text-parchment/80">Origins, echoes, and the silence that followed.</p>
      </header>

      <LoreCard title="Origins">
        <p>Short intro here… (fill with real lore later)</p>
      </LoreCard>
      <LoreCard title="The Children of the First Oak">
        <p>Overview of tribes…</p>
      </LoreCard>
    </div>
  );
}

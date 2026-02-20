import LoreCard from "@/components/LoreCard";

export default function Tribes() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="kicker">Tribes</div>
        <h1 className="h1">Children of the First Oak</h1>
        <p className="text-parchment/80">A living index of cultures and clans.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <LoreCard title="Skwirl"><p>High boughs, quick wit, watchful hearts.</p></LoreCard>
        <LoreCard title="Mycen"><p>Low caverns, quiet memory, patient craft.</p></LoreCard>
        {/* Add more tribes as you expand */}
      </div>
    </div>
  );
}

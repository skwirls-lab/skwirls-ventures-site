export default function VideoGameProjectPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="kicker">Video Game Project</p>
        <h1 className="h1">Interactive descent into Sylvanholt</h1>
        <p className="text-parchment/80 max-w-2xl">
          This page will document the game vision—core mechanics, art direction, and dev updates.
        </p>
      </header>

      <section className="codex p-6 md:p-8 space-y-3">
        <h2 className="h2">In development</h2>
        <p className="text-ink/80 leading-relaxed">
          As prototypes take shape, this will become the central log for progress and playable milestones.
        </p>
      </section>
    </div>
  );
}

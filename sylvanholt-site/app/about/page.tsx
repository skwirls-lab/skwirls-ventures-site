export default function AboutPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="kicker">About</p>
        <h1 className="h1">The world behind the archive</h1>
        <p className="text-parchment/80 max-w-2xl">
          A home for author notes, project intentions, and how the Root Archives are maintained.
        </p>
      </header>

      <section className="codex p-6 md:p-8 space-y-3">
        <h2 className="h2">Read-only canon</h2>
        <p className="text-ink/80 leading-relaxed">
          The Root Archives render markdown from the world bible directory as read-only source.
        </p>
      </section>
    </div>
  );
}

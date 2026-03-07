type Props = { eyebrow?: string; title: string; children: React.ReactNode };

export default function LoreCard({ eyebrow, title, children }: Props) {
  return (
    <section className="codex p-6 md:p-8">
      {eyebrow && <p className="kicker mb-2">{eyebrow}</p>}
      <h2 className="h2 mb-3">{title}</h2>
      <div className="prose prose-sm max-w-none prose-stone prose-headings:font-display prose-p:leading-relaxed">
        {children}
      </div>
    </section>
  );
}

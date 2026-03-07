import Link from "next/link";

type Props = { eyebrow?: string; title: string; children: React.ReactNode; href?: string };

export default function LoreCard({ eyebrow, title, children, href }: Props) {
  const inner = (
    <>
      {eyebrow && <p className="kicker mb-2">{eyebrow}</p>}
      <h2 className="h2 mb-3">{title}</h2>
      <div className="prose prose-sm max-w-none prose-stone prose-headings:font-display prose-p:leading-relaxed">
        {children}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="block codex p-6 md:p-8 hover:-translate-y-0.5">
        {inner}
      </Link>
    );
  }

  return (
    <section className="codex p-6 md:p-8">
      {inner}
    </section>
  );
}

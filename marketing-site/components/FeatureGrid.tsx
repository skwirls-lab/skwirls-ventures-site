import Link from "next/link";

type Card = { title: string; desc: string; href: string; accent: "creative" | "tech" };
const cards: Card[] = [
  { title: "The Burrowed Crown", desc: "Epic fantasy trilogy — start with Heir of the First Song.", href: "/creative", accent: "creative" },
  { title: "The Skwirls Nest", desc: "Streams & videos with my sons — watch on Twitch & YouTube.", href: "/creative", accent: "creative" },
  { title: "AI & Tech Solutions", desc: "Workshops, architectures, and practical playbooks.", href: "/tech", accent: "tech" },
  { title: "SQRL App", desc: "A productivity app we’re building in the open.", href: "/tech", accent: "tech" },
  { title: "Blog", desc: "Public essays at the crossroads of art and engineering.", href: "/blog", accent: "creative" },
];

export default function FeatureGrid() {
  return (
    <section id="learn" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((c) => (
        <Link key={c.title} href={c.href} className="section section-pad hover:border-neutral-600 transition">
          <div className={`h-1 rounded-full mb-4 ${c.accent === "creative" ? "bg-ember" : "bg-mist"}`} />
          <h3 className="h3 mb-1">{c.title}</h3>
          <p className="text-neutral-300 text-sm">{c.desc}</p>
        </Link>
      ))}
    </section>
  );
}

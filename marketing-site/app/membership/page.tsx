import Button from "../../components/Button";

type Card = {
  title: "Creators" | "Builders" | "Explorers";
  desc: string;
  accent: "creative" | "tech" | "dual";
  cta: string;
  href: string;
};

export default function Membership() {
  const cards: Card[] = [
    {
      title: "Creators",
      desc: "Creative tutorials, behind-the-scenes notes, and creator Q&As.",
      accent: "creative",
      cta: "Join as a Creator",
      href: "/login",
    },
    {
      title: "Builders",
      desc: "AI / web / DRE guides, templates, and implementation notes.",
      accent: "tech",
      cta: "Join as a Builder",
      href: "/login",
    },
    {
      title: "Explorers",
      desc: "Full access to both creative and technical content in one plan.",
      accent: "dual",
      cta: "Get Full Access",
      href: "/login",
    },
  ];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="h1 font-[var(--font-playfair)]">Membership</h1>
        <p className="lead">Choose the access that matches your path — creative, technical, or both.</p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.title} className="section section-pad relative overflow-hidden">
            {/* Accent bar per card */}
            {c.accent === "creative" && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-ember" />
            )}
            {c.accent === "tech" && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-mist" />
            )}
            {c.accent === "dual" && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ember to-mist" />
            )}

            <h2 className="h3 mb-1 mt-4">{c.title}</h2>
            <p className="text-neutral-300 text-sm">{c.desc}</p>

            <div className="mt-4">
              <Button
                href={c.href}
                variant={c.accent === "creative" ? "creative" : c.accent === "tech" ? "tech" : "dual"}
                className="w-full"
              >
                {c.cta}
              </Button>
            </div>
          </div>
        ))}
      </section>

      <p className="text-neutral-400 text-sm">Payment & account management powered by Stripe (coming soon).</p>
    </div>
  );
}

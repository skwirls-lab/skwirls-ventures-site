// app/membership/page.tsx
import Button from "../../components/Button";

export const metadata = {
  title: "Membership — Skwirls Ventures",
  description: "Choose your access level: Creators, Builders, or Explorers.",
};

export default function Membership() {
  return (
    <div className="space-y-10">
      {/* HEADER */}
      <header className="space-y-3">
        <h1 className="h1 font-[var(--font-playfair)]">Membership</h1>
        <p className="lead text-neutral-300">
          Choose the access that fits your path — creative, technical, or both.
        </p>
      </header>

      {/* GRID */}
      <section className="grid md:grid-cols-3 gap-6">
        {/* CREATOR CARD */}
        <div className="section section-pad relative overflow-hidden border border-barkSurface bg-bark/60 rounded-2xl shadow-glowNeutral">
          <div className="absolute top-0 left-0 right-0 h-1 bg-ember" />
          <h2 className="h3 mb-1 mt-4">Creators</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Unlock my creative process — from storytelling and streaming to content creation
            and production strategy. Learn what goes into bringing ideas to life across mediums.
          </p>

          {/* Placeholder pricing row */}
          <div className="mt-2 mb-3">
            <span className="text-3xl font-semibold">$X</span>
            <span className="text-neutral-400">/mo</span>
          </div>

          <ul className="mt-2 space-y-2 text-neutral-200 list-disc pl-5">
            <li>Behind-the-scenes writing & worldbuilding notes</li>
            <li>Streaming & content creation tutorials</li>
            <li>Creative workflow insights & Q&A sessions</li>
            <li>Exclusive Creator Discord channel</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/checkout/creator" variant="creative" className="w-full">
              Join as a Creator
            </Button>
            <Button href="/membership#explorer" variant="dual" className="w-full">
              Get Full Access
            </Button>
          </div>
        </div>

        {/* BUILDER CARD */}
        <div
          id="builder"
          className="section section-pad relative overflow-hidden border border-barkSurface bg-bark/60 rounded-2xl shadow-glowNeutral"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-mist" />
          <h2 className="h3 mb-1 mt-4">Builders</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Go behind the curtain of my consulting world — practical AI, technical marketing,
            and workflow design insights that help you make tech work for you.
          </p>

          {/* Placeholder pricing row */}
          <div className="mt-2 mb-3">
            <span className="text-3xl font-semibold">$Y</span>
            <span className="text-neutral-400">/mo</span>
          </div>

          <ul className="mt-2 space-y-2 text-neutral-200 list-disc pl-5">
            <li>Quick AI prompts for everyday use</li>
            <li>Guides to context engineering & “vibe coding”</li>
            <li>Behind-the-scenes access to my DRE processes</li>
            <li>Tech industry trend insights & tool roundups</li>
            <li>Private Builder Discord channel</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/checkout/builder" variant="tech" className="w-full">
              Join as a Builder
            </Button>
            <Button href="/membership#explorer" variant="dual" className="w-full">
              Get Full Access
            </Button>
          </div>
        </div>

        {/* EXPLORER CARD */}
        <div className="section section-pad relative overflow-hidden border border-barkSurface bg-bark/60 rounded-2xl shadow-glowNeutral">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ember to-mist" />
          <h2 className="h3 mb-1 mt-4">Explorers</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Get everything in one plan — creative and technical access combined.
            Explore every corner of my process and stay ahead of the curve.
          </p>

          {/* Placeholder pricing row */}
          <div className="mt-2 mb-3">
            <span className="text-3xl font-semibold">$Z</span>
            <span className="text-neutral-400">/mo</span>
          </div>

          <ul className="mt-2 space-y-2 text-neutral-200 list-disc pl-5">
            <li>All Creator and Builder benefits</li>
            <li>Private Explorer Q&A sessions</li>
            <li>Early access to new resources & features</li>
            <li>Exclusive Explorer Discord channel</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/checkout/explorer" variant="dual" className="w-full">
              Get Full Access
            </Button>
          </div>
        </div>
      </section>

      <p className="text-neutral-400 text-sm">
        Payment &amp; account management powered by Stripe (coming soon).
      </p>
    </div>
  );
}

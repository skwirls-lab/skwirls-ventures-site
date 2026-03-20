// app/membership/page.tsx
import Button from "../../components/Button";

export const metadata = {
  title: "Membership — Skwirls Ventures",
  description: "Join the Climb - Behind-the-scenes access coming soon.",
};

export default function Membership() {
  return (
    <div className="space-y-10 relative">
      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-bark/90 backdrop-blur-md rounded-2xl">
        <div className="text-center space-y-4 px-6">
          <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-playfair)] bg-gradient-to-r from-ember to-mist bg-clip-text text-transparent">
            Behind the Scenes
          </h2>
          <p className="text-xl md:text-2xl text-neutral-300">
            Memberships Coming Soon
          </p>
          <p className="text-neutral-400 max-w-md mx-auto">
            Get exclusive access to the tools, systems, and ideas I use — from AI workflows to creative projects.
          </p>
        </div>
      </div>
      {/* HEADER */}
      <header className="space-y-3 animate-fade-in">
        <h1 className="h1 font-[var(--font-playfair)]">Membership</h1>
        <p className="lead text-neutral-300">
          Choose the access that fits your path — creative, technical, or both.
        </p>
      </header>

      {/* GRID */}
      <section className="grid md:grid-cols-3 gap-6 animate-on-scroll" style={{ animationDelay: '0.1s' }}>
        {/* CREATOR CARD - COMMENTED OUT FOR FUTURE USE */}
        {/*
        <div className="section section-pad relative overflow-hidden border border-barkSurface bg-bark/60 rounded-2xl shadow-glowNeutral">
          <div className="absolute top-0 left-0 right-0 h-1 bg-ember" />
          <h2 className="h3 mb-1 mt-4">Creators</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Unlock my creative process — from storytelling and streaming to content creation
            and production strategy. Learn what goes into bringing ideas to life across mediums.
          </p>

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
          </div>
        </div>
        */}

        {/* BUILDER CARD - COMMENTED OUT FOR FUTURE USE */}
        {/*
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

          <div className="mt-2 mb-3">
            <span className="text-3xl font-semibold">$Y</span>
            <span className="text-neutral-400">/mo</span>
          </div>

          <ul className="mt-2 space-y-2 text-neutral-200 list-disc pl-5">
            <li>Quick AI prompts for everyday use</li>
            <li>Guides to context engineering & "vibe coding"</li>
            <li>Behind-the-scenes access to my DRE processes</li>
            <li>Tech industry trend insights & tool roundups</li>
            <li>Private Builder Discord channel</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/checkout/builder" variant="tech" className="w-full">
              Join as a Builder
            </Button>
          </div>
        </div>
        */}

        {/* JOIN THE CLIMB CARD */}
        <div className="section section-pad card-hover relative overflow-hidden border border-barkSurface bg-bark/60 rounded-2xl shadow-glowNeutral md:col-start-2">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ember to-mist" />
          <h2 className="h3 mb-1 mt-4">Join the Climb</h2>
          <p className="text-neutral-300 text-sm mb-4">
            Get behind-the-scenes access to the tools, systems, and ideas I use — from AI workflows to creative projects — so you can learn, apply, and grow alongside me.
          </p>

          {/* Placeholder pricing row */}
          <div className="mt-2 mb-3">
            <span className="text-3xl font-semibold">$Z</span>
            <span className="text-neutral-400">/mo</span>
          </div>

          <ul className="mt-2 space-y-2 text-neutral-200 list-disc pl-5">
            <li>Behind-the-scenes access to creative and technical workflows</li>
            <li>Exclusive community Discord access</li>
            <li>AI prompts, guides, and practical resources</li>
            <li>Early access to new content and features</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/checkout/climb" variant="dual" className="w-full">
              Join the Climb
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

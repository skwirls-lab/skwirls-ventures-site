import Button from "../../components/Button";

export default function Tech() {
  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <div className="kicker">Technology</div>
        <h1 className="h1 font-[var(--font-playfair)]">The Tech Path</h1>
        <p className="lead">
          Practical AI and web development: data strategy, DRE lead-gen, and clean architectures.
          Real-world lessons from federal and private work — translated into clear playbooks.
        </p>
      </header>

      {/* Section 1 — AI & Data Strategy */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">AI & Data Strategy</h2>
            <p className="text-neutral-300 mt-3">
              Workshops, roadmaps, and secure-by-design patterns for adopting AI responsibly.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/membership" variant="tech">Join as a Builder</Button>
              <Button href="/membership" variant="neutral">Get Full Access</Button>
            </div>
          </div>
          <div className="aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
        </div>
      </section>

      {/* Section 2 — Web & DRE */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
          <div className="order-1 md:order-2">
            <h2 className="h2">Web & DRE</h2>
            <p className="text-neutral-300 mt-3">
              Lead-gen sites, SEO, and performance-first builds that actually convert.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/membership" variant="tech">Start Learning</Button> {/* membership-style CTA */}
              <Button href="/contact" variant="neutral">Work With Me</Button>   {/* black */}
            </div>
          </div>
        </div>
      </section>

      {/* App placeholder */}
      <section className="section">
        <div className="section-pad">
          <h2 className="h2">The App (coming soon)</h2>
          <p className="text-neutral-300 mt-3">
            A practical companion app for members. Track content, save resources, and get timely nudges.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="#" variant="neutral">Join the Waitlist</Button>     {/* not membership → black */}
            <Button href="/membership" variant="tech">Become an Explorer</Button> {/* if you prefer dual-accent here, say the word */}
          </div>
        </div>
      </section>

      {/* CTA — Builder + Full Access (dual accent) */}
      <section className="section">
        <div className="section-pad">
          <h2 className="h2">Why join as a <span className="text-mist">Builder</span>?</h2>
          <p className="text-neutral-300 mt-3">
            Step-by-step guides, starter repos, and templates — learn by building real things.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/membership" variant="tech">Join as a Builder</Button>
            <Button href="/membership" variant="dual">Get Full Access</Button>  
          </div>
        </div>
      </section>
    </div>
  );
}

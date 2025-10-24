// app/tech/page.tsx
import Button from "../../components/Button";

export const metadata = {
  title: "Tech — Skwirls Ventures",
  description:
    "Practical AI workflows and technical marketing that help people find you.",
};

export default function TechPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-3">
        <div className="kicker">Tech</div>
        <h1 className="h1 font-[var(--font-playfair)]">The Technical Side</h1>
        <p className="lead text-neutral-300">
          Technology shouldn’t feel out of reach. I help creators, entrepreneurs,
          and teams use it with purpose — from practical AI to modern marketing that
          turns attention into outcomes.
        </p>
      </header>

      {/* Section 1 — Practical AI (image on right) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">AI Strategy & Everyday Workflows</h2>
            <p className="text-neutral-300 mt-3">
              I don’t build AI — I <em>use</em> it every day to write better, plan
              smarter, and automate the boring stuff. I teach teams and individuals
              how to do the same: practical prompt craft, context strategies, and
              workflow design that actually sticks.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Tailored AI use cases mapped to your real workflows</li>
              <li>Prompt engineering &amp; ethics training for teams</li>
              <li>AI for writing, brainstorming, and research</li>
              <li>
                “Vibe coding”: using AI to help you shape your own tools (no heavy
                code required)
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="mailto:contact@skwirls.com?subject=Consulting%20Inquiry%20—%20AI%20Workflows"
                variant="tech"
              >
                Book a Consult
              </Button>
              <Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>
            </div>
          </div>
          {/* Placeholder image (swap for <Image /> later) */}
          <div className="aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
        </div>
      </section>

      {/* Section 2 — Technical Marketing (image on left) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          {/* Placeholder image */}
          <div className="order-2 md:order-1 aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
          <div className="order-1 md:order-2">
            <h2 className="h2">Technical Marketing & Lead Generation</h2>
            <p className="text-neutral-300 mt-3">
              Having a great idea isn’t enough — people need to <em>see</em> it. I
              blend storytelling, analytics, and SEO to grow your presence, from
              refined messaging to lead-generation sites that convert.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>SEO and analytics setup</li>
              <li>Technical marketing &amp; content audits</li>
              <li>Lead-generation website development</li>
              <li>AI-assisted content &amp; ad ideation</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="mailto:contact@skwirls.com?subject=Consulting%20Inquiry%20—%20Technical%20Marketing"
                variant="tech"
              >
                Book a Consult
              </Button>
              <Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section">
        <div className="section-pad text-center">
          <h2 className="h2">Ready to work smarter?</h2>
          <p className="text-neutral-300 mt-3">
            Start with a short consult or get behind-the-scenes access to my
            playbooks in the Builder membership.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button
              href="mailto:contact@skwirls.com?subject=Consulting%20Inquiry"
              variant="tech"
            >
              Book a Consult
            </Button>
            <Button href="/membership#builder" variant="dual">
              Join as a Builder
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// app/tech/page.tsx
import Button from "../../components/Button";

export const metadata = {
  title: "Skwirls Ventures - Business & Technology",
  description:
    "Skwirls Ventures LLC is focused on digital growth, business automation, and technology strategy.",
};

export default function TechPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-3">
        <div className="kicker">Skwirls Ventures LLC</div>
        <h1 className="h1 font-[var(--font-playfair)]">Digital Growth & Automation</h1>
        <p className="lead text-neutral-300">
          Most small business owners didn’t start their business to manage marketing, admin, and tech. 
          They started it to do the work they care about and to make a living doing it. 
          We help you get found online, bring in new customers, and handle the behind-the-scenes work so you can focus on what you do best. 
        </p>
      </header>

      {/* Section 1 — Practical AI (image on right) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">Get Found Online</h2>
            <p className="text-neutral-300 mt-3">
              If customers can’t find you, they can’t hire you. Showing up online isn’t just having a website or a Google listing anymore.
              Search today depends on how your business is structured, written, and connected — from keywords and site performance to reviews, 
              backlinks, and even how AI tools like ChatGPT and Google interpret your content. I help you show up where it matters so your 
              business gets seen first.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Google Business Profile optimization & management</li>
              <li>Local Search Engine Optimization (SEO)</li>
              <li>Answer Engine Optimization (SEO) (AI Optimization)</li>
              <li>Search visibility & repuatation audits</li>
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

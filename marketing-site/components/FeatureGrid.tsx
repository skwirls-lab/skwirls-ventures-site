// components/FeatureGrid.tsx
import Button from "./Button";

export default function FeatureGrid() {
  return (
    <div className="space-y-12">
      {/* CREATIVE SPOTLIGHT (image on right) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker text-ember">For storytellers & makers</div>
            <h2 className="h2">The Creative Side</h2>
            <p className="text-neutral-300 mt-3">
              Books set in Sylvanholt, family-friendly streams and videos with my boys,
              and a growing slate of studio-made content. If you love stories, video games, and cozy
              communities, this is your stop.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li><em>The Burrowed Crown</em> Trilogy (Book I out; Book II drafted)</li>
              <li>Family-friendly gaming streams, highlights, and VODs</li>
              <li>Behind-the-scenes studio craft for podcasts & videos</li>
              <li>A welcoming community focused on creativity and kindness</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/creative" variant="creative">Visit Creative</Button>
              <Button href="/membership" variant="neutral">Join as a Creator</Button>
            </div>
          </div>

          {/* Placeholder image (swap for <Image /> later) */}
          <div className="aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
        </div>
      </section>

      {/* TECH SPOTLIGHT (image on left) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          {/* Placeholder image */}
          <div className="order-2 md:order-1 aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />

          <div className="order-1 md:order-2">
            <div className="kicker text-mist">For builders & teams</div>
            <h2 className="h2">The Technical Side</h2>
            <p className="text-neutral-300 mt-3">
              Consulting services across practical AI and technical marketing. I help
              translate ideas into clear workflows, stronger web presence, and lead
              generation that actually converts.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Practical AI: prompt craft, context strategies, everyday automation</li>
              <li>Technical marketing: SEO, analytics, content systems</li>
              <li>Lead-generation sites & audience growth fundamentals</li>
              <li>Clarity-first consulting: outcomes over buzzwords</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/tech" variant="tech">Visit Tech</Button>
              <Button href="/membership#builder" variant="neutral">Join as a Builder</Button>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY / MEMBERSHIP CTA */}
      <section className="section">
        <div className="section-pad text-center">
          <h2 className="h2">Join the community</h2>
          <p className="text-neutral-300 mt-3 max-w-2xl mx-auto">
            Get behind-the-scenes access to both worlds — creative and technical. Members
            receive templates, prompts, and practical guides to help you build with momentum.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button href="/membership" variant="dual">View Membership Options</Button>
            {/* Optional: add your Discord invite when ready */}
            {/* <Button href="https://discord.gg/your-invite" variant="neutral">Join Discord</Button> */}
          </div>
        </div>
      </section>
    </div>
  );
}

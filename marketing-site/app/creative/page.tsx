// app/creative/page.tsx
import Button from "../../components/Button";

export const metadata = {
  title: "Creative — Skwirls Ventures",
  description:
    "Writing, worldbuilding, streaming, and the studio craft behind it.",
};

export default function Creative() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-3">
        <div className="kicker">Creative</div>
        <h1 className="h1 font-[var(--font-playfair)]">The Creative Path</h1>
        <p className="lead">
          Storytelling is my first love — from building Sylvanholt in{" "}
          <em>The Burrowed Crown</em> to streaming with my sons. This page is
          your guide to my creative world.
        </p>
      </header>

      {/* Section 1 — Writing & Worldbuilding (image on right) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">Writing &amp; Worldbuilding</h2>
            <p className="text-neutral-300 mt-3">
              <em>The Burrowed Crown</em> began as a promise to finally tell the
              stories I carried for years. Book I is out; Book II is drafted.
              Along the way I built the Sylvanholt — cultures, timelines, and a
              lore bible that keeps characters and places consistent.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Series planning: premise, arcs, scene beats, and revision</li>
              <li>Worldbuilding systems that don’t bury the story</li>
              <li>Lightweight lore-bible workflow (Notion/Sheets templates)</li>
              <li>Publishing notes: formatting, ISBNs, storefronts, launch</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://www.amazon.com" variant="neutral">
                Read More (text tbd)
              </Button>
              <Button href="/membership" variant="creative">
                Join as a Creator
              </Button>
            </div>
          </div>
          {/* Placeholder image (swap for <Image /> later) */}
          <div className="aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
        </div>
      </section>

      {/* Section 2 — Streaming & The Skwirls Nest (image on left) */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          {/* Placeholder image */}
          <div className="order-2 md:order-1 aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
          <div className="order-1 md:order-2">
            <h2 className="h2">Streaming &amp; The Skwirls Nest</h2>
            <p className="text-neutral-300 mt-3">
              I started streaming from hotel rooms. Now I run a home studio for
              live streams, podcasts, and music. I teach the practical side —
              gear that matters, the stuff that doesn’t, and how to build a
              workflow you’ll actually use.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>OBS scene setups &amp; hotkeys I rely on</li>
              <li>Audio chain: mic → interface → DAW/plug-ins → stream</li>
              <li>Lighting/camera that work in real rooms</li>
              <li>Editing pipeline: rough cut → polish → publish</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://twitch.tv" variant="neutral">
                Twitch
              </Button>
              <Button href="https://youtube.com" variant="neutral">
                YouTube
              </Button>
              <Button href="/membership" variant="creative">
                Join as a Creator
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — Creator + Full Access (dual accent) */}
      <section className="section">
        <div className="section-pad text-center">
          <h2 className="h2">
            Why join as a <span className="text-ember">Creator</span>?
          </h2>
          <p className="text-neutral-300 mt-3">
            Practical walkthroughs, gear breakdowns, and behind-the-scenes notes
            on writing, streaming, and editing — in one cozy place.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            <Button href="/membership" variant="creative">
              Join as a Creator
            </Button>
            <Button href="/membership#explorer" variant="dual">
              Get Full Access
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

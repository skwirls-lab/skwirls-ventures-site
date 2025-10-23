import Button from "../../components/Button";

export default function Creative() {
  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <div className="kicker">Creative</div>
        <h1 className="h1 font-[var(--font-playfair)]">The Creative Path</h1>
        <p className="lead">
          Storytelling is my first love — from building Sylvanholt in <em>The Burrowed Crown</em>
          to streaming with my sons. This page is your guide to my creative world.
        </p>
      </header>

      {/* Section 1 — Writing */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">Writing & Worldbuilding</h2>
            <p className="text-neutral-300 mt-3">
              Dive into Sylvanholt. Start with <em>Heir of the First Song</em>, explore lore,
              and see what’s next for the trilogy.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://www.amazon.com" variant="neutral">Read More (text tbd)</Button>
              <Button href="/membership" variant="creative">Join as a Creator</Button>
            </div>
          </div>
          <div className="aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
        </div>
      </section>

      {/* Section 2 — Streaming */}
      <section className="section">
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 aspect-16/9 rounded-xl bg-barkSurface/70 border border-barkSurface" />
          <div className="order-1 md:order-2">
            <h2 className="h2">Streaming & The Skwirls Nest</h2>
            <p className="text-neutral-300 mt-3">
              Creator life with my boys — VODs, highlights, and livestreams.
              Watch on Twitch or YouTube, and catch behind-the-scenes on membership.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://twitch.tv" variant="neutral">Twitch</Button>
              <Button href="https://youtube.com" variant="neutral">YouTube</Button>
              <Button href="/membership" variant="creative">Join as a Creator</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — Creator + Full Access (dual accent) */}
      <section className="section">
        <div className="section-pad">
          <h2 className="h2">Why join as a <span className="text-ember">Creator</span>?</h2>
          <p className="text-neutral-300 mt-3">
            Practical walkthroughs, gear breakdowns, and behind-the-scenes notes on writing,
            streaming, and editing — in one cozy place.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/membership" variant="creative">Join as a Creator</Button>
            <Button href="/membership" variant="dual">Get Full Access</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

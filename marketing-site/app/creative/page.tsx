// app/creative/page.tsx
import Button from "../../components/Button";
import Image from "next/image";

export const metadata = {
  title: "Skwirls - The Creative Hub",
  description:
    "Gaming, streaming, writing, worldbuilding, and the studio craft behind it.",
};

export default function Creative() {
  return (
    <div className="space-y-12 bg-creative-animated">
      {/* Header */}
      <header className="space-y-3 animate-fade-in">
        <div className="kicker">Skwirls</div>
        <h1 className="h1 font-[var(--font-playfair)]">The Creative Hub</h1>
        <p className="lead">
          Stories, streams, podcasts, and more — built around family, creativity, and community. 
          This is where I create, share, and hang out with the people who’ve been along for the ride.
        </p>
      </header>

      {/* Section 1 — Who I am (image on right) */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.1s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">More Than A Gamer Nerd</h2>
            <p className="text-neutral-300 mt-3">
              If you've been around for a while, you probably know me from gaming, streaming, or YouTube.
              That's where a lot of this started — and I still love doing it when I'm able.
            </p>
            <p className="text-neutral-300 mt-3">
              <span className="text-ember"><b>But over time, things have grown.</b></span>
            </p>
            <p className="text-neutral-300 mt-3">
              What started as creating content with friends turned into building my own channels, communities, and projects — 
              and eventually creating alongside my kids. Along the way, I've explored music, podcasts, and now storytelling and worldbuilding.
            </p>
            <p className="text-neutral-300 mt-3">
              I've never really stayed in one lane.
              I've just kept building, learning, and creating — while staying grounded in the things that matter most.
            </p>
            <ul className="list-none pl-0 mt-3 text-neutral-300 space-y-2">
              <li className="flex items-start gap-2"><span className="text-ember text-xl">▸</span><span>Gaming, streaming, and content creation across multiple platforms</span></li>
              <li className="flex items-start gap-2"><span className="text-ember text-xl">▸</span><span>Building and growing channels with my kids (BlvePhoenix & Redwyng)</span></li>
              <li className="flex items-start gap-2"><span className="text-ember text-xl">▸</span><span>Podcasts, conversations, and new formats still evolving</span></li>
              <li className="flex items-start gap-2"><span className="text-ember text-xl">▸</span><span>Music writing and recording projects</span></li>
              <li className="flex items-start gap-2"><span className="text-ember text-xl">▸</span><span>Storytelling and worldbuilding in Sylvanholt</span></li>
            </ul>
            <p className="text-neutral-300 mt-3">
              <span className="text-ember"><em>Stay rooted in who you are. Keep climbing into what you’re becoming.</em></span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/membership" variant="dual">
                Join the Climb
              </Button>
              {/*<Button href="https://www.amazon.com" variant="neutral">
                Read More (text tbd)
              </Button>*/}
            </div>
          </div>
          {/* Section 1 Image */}
          <div className="relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/creative_section1.webp"
              alt="More Than A Gamer Nerd"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Section 2 — The Burrow & What's Next (image on left) */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.2s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          {/* Section 2 Image */}
          <div className="order-2 md:order-1 relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/creative_section2.webp"
              alt="The Burrow & What's Next"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="h2">Streaming &amp; The Burrow & What's Next</h2>
            <p className="text-neutral-300 mt-3">
              Streaming is where a lot of this grew — but things are evolving.
            </p>
            <p className="text-neutral-300 mt-3">
              These days, most of what I'm building is centered around The Burrow — creating alongside my boys, exploring new ideas, and building projects together.
              From gaming content and experiments to podcasts and future builds tied to Sylvanholt, this is where the next chapter is taking shape.
            </p>
            <p className="text-neutral-300 mt-3">
              You might still catch the occasional stream, but this is where things are headed.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>The Burrow: a shared creative space with BlvePhoenix & Redwyng</li>
              <li>Gaming content and collaborative builds</li>
              <li>Sylvanholt Minecraft mod and world experiments</li>
              <li>A new podcast series with Redwyng</li>
              <li>Occasional streams and updates across platforms</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://youtube.com/@theburrowyt" target="_blank" rel="noopener noreferrer" variant="creative">
                The Burrow YT
              </Button>
              <Button href="https://youtube.com/@skwirls" target="_blank" rel="noopener noreferrer" variant="creative">
                My YouTube
              </Button>
              <Button href="https://twitch.tv/skwirls_" target="_blank" rel="noopener noreferrer" variant="creative">
                My Twitch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Sylvanholt (image on right) */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.1s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="h2">The World of Sylvanholt</h2>
            <p className="text-neutral-300 mt-3">
              At the center of everything I'm building right now is Sylvanholt, a growing world of stories, characters, and ideas that started with The Burrowed Crown.
            </p>
            <p className="text-neutral-300 mt-3">
              What began as a single story has expanded into something much bigger — a world I'm continuing to develop through writing, games, and interactive projects.
            </p>
            <p className="text-neutral-300 mt-3">
              It's still growing, and you're seeing it come together in real time.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>The Burrowed Crown trilogy (currently in development)</li>
              <li>A Sylvanholt game project being built alongside my kids</li>
              <li>A growing world with expanding lore, characters, and history</li>
              <li>A live wiki where you can explore the world in detail</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              {/*<Button href="/membership" variant="dual">
                Join the Climb
              </Button>*/}
              <Button href="https://www.amazon.com" target="_blank" rel="noopener noreferrer" variant="creative">
                Read Book I
              </Button>
              <Button href="https://sylvanholt.skwirls.com" target="_blank" rel="noopener noreferrer" variant="creative">
                Explore the World
              </Button>
            </div>
          </div>
          {/* Section 3 Image */}
          <div className="relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/creative_section3.webp"
              alt="The World of Sylvanholt"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* CTA — Join the Climb (dual accent) */}
      <section className="section card-hover animate-on-scroll relative" style={{ borderTop: '2px solid rgba(230, 169, 58, 0.4)', animationDelay: '0.3s' }}>
        <div className="section-pad text-center">
          <h2 className="h2">
            Already part of the Burrow? Go deeper.
          </h2>
          <p className="text-neutral-300 mt-3">
            If you want a closer look at how all of this comes together — from the ideas and builds to the tools and behind-the-scenes process — there's more to explore.
          </p>
          <p className="text-neutral-300 mt-3">
            Stay rooted in what you love. Keep climbing into what's next.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            {/*<Button href="/membership" variant="creative">
              Join as a Creator
            </Button>*/}
            <Button href="/membership#explorer" variant="dual">
              Join the Climb
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

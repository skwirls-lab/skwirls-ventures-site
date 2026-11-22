import Image from "next/image";
import Link from "next/link";
import Button from "../../components/Button";
import { links } from "../../lib/site";

export const metadata = {
  title: "Projects — Skwirls Ventures",
  description:
    "Apps, games and channels from Skwirls Ventures: TCGTempo, Undercroft, The Burrowed Crown companion game, The Burrow and more.",
};

type App = {
  name: string;
  status: string;
  summary: string;
  features: string[];
  href?: string;
  cta?: string;
  note?: string;
};

const apps: App[] = [
  {
    name: "TCGTempo",
    status: "Live",
    summary:
      "A life tracker for trading card games with chess-clock style timers. The timers are the heart of it.",
    features: [
      "Advanced timers: initiative-swapping clocks, global clocks for certain actions, and delays on turn change",
      "Saved profiles and decks, plus match history and stats",
      "Magic: The Gathering, Pokémon, Yu-Gi-Oh!, Final Fantasy TCG, Disney Lorcana and more",
      "Fully custom games for anything that isn’t built in",
    ],
    href: links.tcgTempo,
    cta: "Open TCGTempo",
  },
  {
    name: "Undercroft",
    status: "Live",
    summary: "A Magic: The Gathering Commander simulator that runs entirely in your web browser.",
    features: [
      "Bring your own decks, with deck verification",
      "AI help for building decks and thinking through turns",
      "AI opponents to play against",
      "Lessons for players who are new to Commander",
    ],
    href: links.undercroft,
    cta: "Open Undercroft",
  },
  {
    name: "TKDDemoFlow",
    status: "In use",
    summary:
      "A planning app for taekwondo demonstration teams, built for a studio’s instructors.",
    features: [
      "Plan rehearsals and practices",
      "Build and organize routines",
      "Track attendance",
    ],
    note: "Built for one studio so far. If your studio could use it, get in touch.",
  },
];

export default function Projects() {
  return (
    <div className="space-y-20">
      {/* Header */}
      <header className="max-w-3xl animate-fade-in">
        <div className="kicker">Games, apps &amp; channels</div>
        <h1 className="h1 mt-3">Things I’m building</h1>
        <p className="lead mt-5">
          I’ve never really stayed in one lane. These are the apps, games and channels that have
          come out of that, some built for fun, some for clients, most of them a bit of both.
        </p>
      </header>

      {/* Apps */}
      <section id="apps" className="scroll-mt-24">
        <div className="kicker text-mist">Apps</div>
        <h2 className="h2 mt-2">Built and shipped</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {apps.map((app) => (
            <article key={app.name} className="section flex flex-col p-6 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl text-cream">{app.name}</h3>
                <span className="tag border-mist/40 text-mist">{app.status}</span>
              </div>
              <p className="mt-3 text-neutral-200">{app.summary}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-neutral-300">
                {app.features.map((f) => (
                  <li key={f} className="flex gap-2"><span className="text-mist">▸</span><span>{f}</span></li>
                ))}
              </ul>
              {app.href && app.cta && (
                <div className="mt-6">
                  <Button href={app.href} target="_blank" rel="noopener noreferrer" variant="tech" className="font-semibold">
                    {app.cta}
                  </Button>
                </div>
              )}
              {app.note && <p className="mt-6 text-sm text-neutral-400">{app.note}</p>}
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-neutral-500">
          TCGTempo and Undercroft are independent fan projects and are not affiliated with or endorsed
          by the publishers of the games they support.
        </p>
      </section>

      {/* Game */}
      <section className="section relative overflow-hidden">
        <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-ember to-mist" />
        <div className="section-pad grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="kicker text-ember">Game in development</div>
            <h2 className="h2 mt-2">The Burrowed Crown companion game</h2>
            <p className="mt-4 text-neutral-300">
              A video game set in the world of my novels, built with my sons. We’re developing it with
              AI agent workflows on a Dell GB10, Blender and the Godot engine.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/sylvanholt#game" variant="creative" className="font-semibold">More about the game</Button>
              <Button href="/sylvanholt" variant="outline">The world of Sylvanholt</Button>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-xl border border-barkLine">
            <Image src="/images/creative_section3.webp" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* The Burrow & channels */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-2xl border border-barkLine">
          <Image src="/images/creative_section2.webp" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        <div>
          <div className="kicker text-ember">Channels</div>
          <h2 className="h2 mt-2">The Burrow, streaming and what’s next</h2>
          <p className="mt-4 text-neutral-300">
            If you’ve been around for a while, you probably know me from gaming, streaming or YouTube.
            That’s where a lot of this started, and I still love doing it when I’m able.
          </p>
          <p className="mt-4 text-neutral-300">
            These days most of it is centered on The Burrow: creating alongside my boys, BlvePhoenix
            and Redwyng, with gaming content, experiments, a new podcast series with Redwyng, and a
            Sylvanholt Minecraft mod.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="https://youtube.com/@theburrowyt" target="_blank" rel="noopener noreferrer" variant="creative">The Burrow YT</Button>
            <Button href="https://youtube.com/@skwirls" target="_blank" rel="noopener noreferrer" variant="outline">My YouTube</Button>
            <Button href="https://twitch.tv/skwirls_" target="_blank" rel="noopener noreferrer" variant="outline">My Twitch</Button>
          </div>
        </div>
      </section>

      {/* Music */}
      <section className="section">
        <div className="section-pad max-w-3xl">
          <div className="kicker">Music</div>
          <h2 className="h2 mt-2">Still writing, still playing</h2>
          <p className="mt-4 text-neutral-300">
            Music was the first thing I ever built. I’ve led bands, gigged as a solo musician and
            released music online, and I still write and record when I can.
          </p>
          <div className="mt-5">
            <Link href="/about" className="text-link">The longer story</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <h2 className="h2">Want something like this built for your business?</h2>
        <p className="lead mx-auto mt-4">
          The same tools and habits behind these projects are what I bring to client work.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/services" variant="outline">See my services</Button>
          <Button href="/consult" variant="creative" className="font-semibold">Book a free consult</Button>
        </div>
      </section>
    </div>
  );
}

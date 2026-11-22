import Image from "next/image";
import Button from "../../components/Button";
import { links } from "../../lib/site";

export const metadata = {
  title: "The World of Sylvanholt — Skwirls Ventures",
  description:
    "Sylvanholt is a growing fantasy world by John “Skwirls” Crowley: The Burrowed Crown trilogy, a companion video game, and a wiki to explore.",
};

export default function Sylvanholt() {
  return (
    <div className="space-y-16">
      {/* Header */}
      <header className="relative overflow-hidden rounded-2xl border border-barkLine">
        <div className="absolute inset-0">
          <Image src="/images/creative_section3.webp" alt="" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-barkDeep via-barkDeep/85 to-barkDeep/30" />
        </div>
        <div className="relative max-w-2xl p-8 md:p-14 animate-fade-in">
          <div className="kicker text-ember">Stories &amp; worlds</div>
          <h1 className="h1 mt-3">The World of Sylvanholt</h1>
          <p className="lead mt-5">
            A fantasy world of stories, characters and history that started with one book and keeps
            growing: through the novels, a video game I’m building with my sons, and a wiki you can
            wander through today.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={links.bookOne} target="_blank" rel="noopener noreferrer" variant="creative" className="font-semibold">
              Read Book I
            </Button>
            <Button href={links.wiki} target="_blank" rel="noopener noreferrer" variant="outline">
              Explore the wiki
            </Button>
          </div>
        </div>
      </header>

      {/* Definitive Edition */}
      <section className="relative overflow-hidden rounded-2xl border border-ember/40 bg-ember/[0.06]">
        <div className="section-pad">
          <span className="inline-flex items-center rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase tracking-wider text-bark">
            Coming soon
          </span>
          <h2 className="h2 mt-4">
            Heir of the First Song: <span className="italic text-ember">The Definitive Edition</span>
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-neutral-200">
            I’m rewriting and expanding Book I of The Burrowed Crown into the version I always wanted
            it to be. This will be the best way to start the series.
          </p>
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <div className="rounded-xl border border-barkLine bg-bark/70 p-4">
              <dt className="kicker">What it is</dt>
              <dd className="mt-2 text-neutral-200">A better, expanded telling of the first book</dd>
            </div>
            <div className="rounded-xl border border-barkLine bg-bark/70 p-4">
              <dt className="kicker">Status</dt>
              <dd className="mt-2 text-neutral-200">Being written now</dd>
            </div>
            <div className="rounded-xl border border-barkLine bg-bark/70 p-4">
              <dt className="kicker">Planned release</dt>
              <dd className="mt-2 text-neutral-200">Around the new year</dd>
            </div>
          </dl>
          <p className="mt-6 max-w-3xl text-sm text-neutral-400">
            Can’t wait? The original edition is available on Amazon today.
          </p>
          <div className="mt-4">
            <Button href={links.bookOne} target="_blank" rel="noopener noreferrer" variant="outline">
              Get the original edition
            </Button>
          </div>
        </div>
      </section>

      {/* The books */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="kicker">The books</div>
          <h2 className="h2 mt-2">The Burrowed Crown trilogy</h2>
          <p className="mt-4 text-neutral-300">
            I had always wanted to write a fantasy story with themes that reflect my faith. That
            became <em>Heir of the First Song</em>, the first book of The Burrowed Crown, and the
            beginning of Sylvanholt.
          </p>
          <p className="mt-4 text-neutral-300">
            What began as a single story has grown into a trilogy, with the world expanding in every
            direction as I write.
          </p>
          <ul className="mt-5 space-y-2 text-neutral-200">
            <li className="flex gap-2"><span className="text-ember">▸</span><span><strong>Book I:</strong> Heir of the First Song. Out now; Definitive Edition on the way.</span></li>
            <li className="flex gap-2"><span className="text-ember">▸</span><span><strong>Books II and III:</strong> in development.</span></li>
          </ul>
        </div>
        <div className="section relative overflow-hidden p-8 md:p-10">
          <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-ember to-mist" />
          <div className="kicker text-ember">The Burrowed Crown · Book I</div>
          <p className="mt-4 font-display text-4xl italic leading-tight text-cream md:text-5xl">Heir of the First Song</p>
          <p className="mt-5 text-sm text-neutral-300">
            Original edition available now on Amazon. Definitive Edition planned for release
            around the new year.
          </p>
          <div className="mt-6">
            <Button href={links.bookOne} target="_blank" rel="noopener noreferrer" variant="creative" className="font-semibold">
              View on Amazon
            </Button>
          </div>
        </div>
      </section>

      {/* The game */}
      <section id="game" className="section scroll-mt-24">
        <div className="section-pad">
          <div className="max-w-3xl">
            <div className="kicker text-mist">The game</div>
            <h2 className="h2 mt-2">A companion video game, built with my boys</h2>
            <p className="mt-4 text-neutral-300">
              My sons and I are building a video game set in the world of The Burrowed Crown. It’s a
              family project and a studio project at the same time, developed under Skwirls Ventures.
            </p>
            <p className="mt-4 text-neutral-300">
              We’re building it with AI agent workflows running on a Dell GB10, alongside Blender and
              the Godot engine. I’ll share the process in the journal as it comes together.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="tag">In development</span>
              <span className="tag">Godot</span>
              <span className="tag">Blender</span>
              <span className="tag">AI agent workflows</span>
            </div>
          </div>
        </div>
      </section>

      {/* The wiki */}
      <section className="text-center">
        <div className="kicker">The world bible</div>
        <h2 className="h2 mt-2">Explore Sylvanholt in detail</h2>
        <p className="lead mx-auto mt-4">
          Characters, creatures, places and history, all in a live wiki that grows as the world does.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href={links.wiki} target="_blank" rel="noopener noreferrer" variant="creative" className="font-semibold">
            Open the Sylvanholt wiki
          </Button>
        </div>
      </section>
    </div>
  );
}

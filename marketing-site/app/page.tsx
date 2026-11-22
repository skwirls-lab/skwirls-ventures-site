import Image from "next/image";
import Link from "next/link";
import Button from "../components/Button";
import { getAllPosts } from "../lib/blog";
import { links } from "../lib/site";

const doors = [
  {
    href: "/sylvanholt",
    kicker: "Stories & worlds",
    title: "The World of Sylvanholt",
    body: "A growing fantasy world that began with The Burrowed Crown. Books, a companion video game, and a wiki you can explore.",
    cta: "Enter Sylvanholt",
    image: "/images/creative_section3.webp",
  },
  {
    href: "/projects",
    kicker: "Games, apps & channels",
    title: "Things I’m Building",
    body: "TCGTempo, Undercroft, The Burrow with my boys, and whatever I’m tinkering with this month.",
    cta: "See the projects",
    image: "/images/creative_section2.webp",
  },
  {
    href: "/services",
    kicker: "For small businesses",
    title: "Get Found. Run Smoother.",
    body: "I help small businesses show up online, turn visitors into customers, and automate the busywork behind the scenes.",
    cta: "How I can help",
    image: "/images/tech_reach.webp",
  },
];

const building = [
  {
    label: "Writing",
    title: "The Definitive Edition of Book I",
    body: "An expanded, rewritten edition of Heir of the First Song, planned for release around the new year.",
    href: "/sylvanholt",
  },
  {
    label: "Game dev",
    title: "The Burrowed Crown companion game",
    body: "Built with my sons using AI agent workflows, Blender and the Godot engine.",
    href: "/sylvanholt#game",
  },
  {
    label: "Apps",
    title: "TCGTempo and Undercroft",
    body: "A life tracker with chess-clock timers for card games, and a Commander simulator that runs in your browser.",
    href: "/projects#apps",
  },
  {
    label: "Client work",
    title: "Websites, search and automation",
    body: "Helping local organizations get found online and cut down their back-office work.",
    href: "/services",
  },
];

export default async function Home() {
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="pt-10 text-center md:pt-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/skwirls-icon.svg"
          alt="Skwirls Ventures"
          width={128}
          height={128}
          className="mx-auto h-28 w-28 animate-fade-in md:h-32 md:w-32"
        />
        <h1 className="h1 mt-6 animate-fade-in md:text-7xl" style={{ animationDelay: "0.1s" }}>
          <span className="text-mist">Stay rooted.</span>{" "}
          <span className="italic text-ember">Keep climbing.</span>
        </h1>
        <p className="lead mx-auto mt-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          I’m John “Skwirls” Crowley. I build fantasy worlds, games, apps, and the systems that help
          small businesses grow. It’s one studio, usually with my family somewhere in the room.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Button href="/consult" variant="creative" className="px-5 py-2.5 font-semibold">
            Book a free consult
          </Button>
          <Button href="#explore" variant="outline" className="px-5 py-2.5">
            Look around
          </Button>
        </div>
      </section>

      {/* Three doors */}
      <section id="explore" className="scroll-mt-24">
        <div className="grid gap-6 md:grid-cols-3">
          {doors.map((door, i) => (
            <Link
              key={door.href}
              href={door.href}
              className="section card-hover group flex flex-col overflow-hidden no-underline animate-on-scroll"
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={door.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bark via-bark/30 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="kicker">{door.kicker}</div>
                <h2 className="mt-2 font-display text-2xl text-cream">{door.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">{door.body}</p>
                <span className="mt-5 text-sm font-semibold text-ember">
                  {door.cta} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What I'm building now */}
      <section>
        <div className="kicker">Right now</div>
        <h2 className="h2 mt-2">What I’m building</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-barkLine bg-barkLine md:grid-cols-2">
          {building.map((item) => (
            <Link key={item.title} href={item.href} className="group bg-bark p-6 no-underline transition-colors hover:bg-barkSurface md:p-8">
              <span className="tag">{item.label}</span>
              <h3 className="h3 mt-4 group-hover:text-ember">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{item.body}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Book callout */}
      <section className="section relative overflow-hidden">
        <div className="accent-rule" />
        <div className="section-pad grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="kicker">The Burrowed Crown · Book I</div>
            <h2 className="h2 mt-2">Heir of the First Song</h2>
            <p className="mt-4 text-neutral-300">
              The story that started Sylvanholt. The original edition is on Amazon now, and a
              Definitive Edition, expanded and rewritten, is planned for release around the new year.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={links.bookOne} target="_blank" rel="noopener noreferrer" variant="creative">
                Read Book I
              </Button>
              <Button href="/sylvanholt" variant="outline">About the Definitive Edition</Button>
            </div>
          </div>
          <div className="relative hidden h-56 overflow-hidden rounded-xl border border-barkLine md:block">
            <Image src="/images/creative_section3.webp" alt="" fill className="object-cover" sizes="33vw" />
          </div>
        </div>
      </section>

      {/* Journal */}
      {posts.length > 0 && (
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="kicker">Journal</div>
              <h2 className="h2 mt-2">Latest posts</h2>
            </div>
            <Link href="/blog" className="text-link text-sm">All posts</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="section card-hover group block p-6 no-underline">
                <time dateTime={post.date} className="text-xs text-neutral-400">
                  {new Date(post.date + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </time>
                <h3 className="h3 mt-2 group-hover:text-ember">{post.title}</h3>
                {post.excerpt && <p className="mt-2 text-sm leading-relaxed text-neutral-300">{post.excerpt}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      <section className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="relative mx-auto h-64 w-52 overflow-hidden rounded-2xl border border-barkLine md:mx-0">
          <Image src="/images/headshot-2026.webp" alt="John “Skwirls” Crowley" fill className="object-cover object-top" sizes="208px" />
        </div>
        <div>
          <div className="kicker">The person behind it</div>
          <h2 className="h2 mt-2">I’m not just one thing</h2>
          <p className="mt-4 max-w-2xl text-neutral-300">
            Technologist, writer, musician, husband and dad. Skwirls is what people have called me for
            years, and this site is where all of it lives together: the business, the creative work,
            and the life that shaped both.
          </p>
          <div className="mt-6">
            <Link href="/about" className="text-link">Read my story</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

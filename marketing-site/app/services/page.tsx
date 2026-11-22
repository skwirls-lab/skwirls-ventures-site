import Image from "next/image";
import Link from "next/link";
import Button from "../../components/Button";
import { links } from "../../lib/site";

export const metadata = {
  title: "Services for Small Businesses — Skwirls Ventures",
  description:
    "Skwirls Ventures helps small businesses get found online, turn visitors into customers, and automate the work behind the scenes.",
};

const root = [
  { letter: "R", word: "each", text: "Show up where customers are already searching." },
  { letter: "O", word: "ptimize", text: "Turn that visibility into real customers with a website that builds trust and guides people to the next step." },
  { letter: "O", word: "perate", text: "Put systems in place behind the scenes so your business can grow without eating all your time." },
  { letter: "T", word: "hrive", text: "Grow your business, support your livelihood, and keep doing the work you actually enjoy." },
];

const steps = [
  {
    id: "reach",
    label: "Reach",
    title: "Get found online",
    image: "/images/tech_reach.webp",
    body: "If customers can’t find you, they can’t hire you. Showing up online is more than having a website or a Google listing. It depends on how your business is described and connected across platforms, from keywords and site speed to reviews, content, and how search engines and AI tools like ChatGPT read your business.",
    points: [
      "Google Business Profile setup and local search visibility",
      "Search engine optimization (SEO), plus answer engine optimization (AEO) for AI tools",
      "Content that answers real customer questions: FAQs, blog posts and guides",
      "Social media and YouTube presence to widen your reach",
      "Optional ad campaigns to speed things up",
    ],
  },
  {
    id: "optimize",
    label: "Optimize",
    title: "Turn visibility into customers",
    image: "/images/tech_optimize.webp",
    body: "Getting found is half the job. What happens next is what grows your business. I build and tune websites that guide people to act, whether that’s calling you, walking through your door or booking your service.",
    points: [
      "Websites built to support your search rankings",
      "Pages structured around keywords, FAQs and real customer questions",
      "Clear paths to calls, bookings and walk-ins",
      "Analytics and performance tracking, with plain-language reports",
    ],
  },
  {
    id: "operate",
    label: "Operate",
    title: "Run your business smarter",
    image: "/images/tech_operate.webp",
    body: "As a business grows, so does everything behind the scenes: messages, scheduling, follow-ups, admin. That’s where most owners start to feel buried. I help you put the right systems in place, done for you or taught to you.",
    points: [
      "Automated lead intake, follow-ups and scheduling",
      "Less day-to-day admin and fewer repetitive tasks",
      "Tools and systems that talk to each other",
      "AI-powered workflows and custom apps built for your business",
      "Ongoing support or hands-on training, your choice",
    ],
  },
];

const work = [
  {
    name: "Southside Baptist Church",
    href: links.southside,
    tags: ["Website", "Google Business Profile", "YouTube"],
    body: "I help with the church’s website and manage its Google Business Profile and YouTube channels.",
  },
  {
    name: "The Coastal Nerds",
    href: links.coastalNerds,
    tags: ["Social media", "Content"],
    body: "I’ve managed social media campaigns and content for their Instagram and Facebook pages.",
  },
  {
    name: "A taekwondo studio",
    tags: ["Custom app", "Automation"],
    body: "I built TKDDemoFlow, an app their demonstration team instructors use to plan rehearsals, build routines and track attendance. We’re now working on streamlining the studio’s back-office workflows.",
  },
  {
    name: "My own products",
    internal: "/projects#apps",
    tags: ["Web apps", "AI features"],
    body: "TCGTempo and Undercroft are live apps I designed, built and run myself, including AI-assisted features. This site, its contact form and its automated deploys are my work too.",
  },
];

export default function Services() {
  return (
    <div className="space-y-20">
      {/* Header */}
      <header className="grid items-start gap-10 md:grid-cols-[1.3fr_1fr] animate-fade-in">
        <div>
          <div className="kicker text-mist">For small businesses</div>
          <h1 className="h1 mt-3">Get found. Win customers. Run smoother.</h1>
          <p className="lead mt-5">
            Most small business owners didn’t start a business to manage marketing, admin and tech.
            They started it to do work they care about. I help you get found online, bring in new
            customers, and take care of the behind-the-scenes work so you can focus on what you do best.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/consult" variant="tech" className="px-5 py-2.5 font-semibold">Book a free consult</Button>
            <Button href="#work" variant="outline" className="px-5 py-2.5">See recent work</Button>
          </div>
        </div>

        <div className="section p-6 md:p-8">
          <div className="kicker">How I work</div>
          <h2 className="mt-2 font-display text-2xl text-cream">The ROOT Framework</h2>
          <ol className="mt-5 space-y-4">
            {root.map((r, i) => (
              <li key={i} className="flex gap-3 text-sm text-neutral-300">
                <span className="font-display text-2xl leading-none text-mist">{r.letter}</span>
                <span><strong className="text-cream">{r.letter}{r.word}.</strong> {r.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </header>

      {/* Reach / Optimize / Operate */}
      {steps.map((step, i) => (
        <section key={step.id} id={step.id} className="grid scroll-mt-24 items-center gap-10 md:grid-cols-2">
          <div className={i % 2 === 1 ? "md:order-last" : ""}>
            <div className="kicker text-mist">{step.label}</div>
            <h2 className="h2 mt-2">{step.title}</h2>
            <p className="mt-4 text-neutral-300">{step.body}</p>
            <ul className="mt-5 space-y-2 text-neutral-200">
              {step.points.map((p) => (
                <li key={p} className="flex gap-2"><span className="text-mist">▸</span><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <div className="relative h-80 overflow-hidden rounded-2xl border border-barkLine md:h-[26rem]">
            <Image src={step.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </section>
      ))}

      {/* Thrive */}
      <section className="section relative overflow-hidden">
        <div className="absolute left-0 right-0 top-0 h-[2px] bg-mist/60" />
        <div className="section-pad text-center">
          <div className="kicker text-mist">Thrive</div>
          <h2 className="h2 mt-2">Do more of what you love</h2>
          <p className="lead mx-auto mt-4">
            When everything behind the scenes is working, your business stops feeling overwhelming.
            You get back to the work you started it for.
          </p>
        </div>
      </section>

      {/* Recent work */}
      <section id="work" className="scroll-mt-24">
        <div className="kicker">Recent work</div>
        <h2 className="h2 mt-2">Who I’ve been helping</h2>
        <p className="lead mt-4">
          Skwirls Ventures is a young business, so here is the work itself.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {work.map((w) => (
            <article key={w.name} className="section p-6 md:p-8">
              <h3 className="font-display text-2xl text-cream">{w.name}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {w.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <p className="mt-4 text-neutral-300">{w.body}</p>
              {w.href && (
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="text-link mt-4 inline-block text-sm">
                  Visit {w.href.replace("https://", "")}
                </a>
              )}
              {w.internal && (
                <Link href={w.internal} className="text-link mt-4 inline-block text-sm">See the apps</Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* About me */}
      <section className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="relative mx-auto h-64 w-52 overflow-hidden rounded-2xl border border-barkLine md:mx-0">
          <Image src="/images/headshot-2026.webp" alt="John Crowley" fill className="object-cover object-top" sizes="208px" />
        </div>
        <div>
          <div className="kicker">Who you’ll work with</div>
          <h2 className="h2 mt-2">One person, start to finish</h2>
          <p className="mt-4 max-w-2xl text-neutral-300">
            I’m John Crowley. My career is in enterprise technology, where I’ve spent years explaining
            complicated things simply. Skwirls Ventures is how I bring that to small businesses. When
            you work with me, you talk to me, and I do the work.
          </p>
          <div className="mt-5">
            <Link href="/about" className="text-link">More about me</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section relative overflow-hidden">
        <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-ember to-mist" />
        <div className="section-pad text-center">
          <h2 className="h2">Let’s talk about your business</h2>
          <p className="lead mx-auto mt-4">
            Tell me what you’re working on. The first conversation is free, and you’ll leave with
            ideas you can use whether or not we work together.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/consult" variant="tech" className="px-6 py-3 font-semibold">Book a free consult</Button>
          </div>
          <p className="mt-6 font-display text-lg italic text-neutral-400">Stay rooted. Keep climbing.</p>
        </div>
      </section>
    </div>
  );
}

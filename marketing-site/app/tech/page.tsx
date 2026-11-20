// app/tech/page.tsx
import Button from "../../components/Button";
import Image from "next/image";

export const metadata = {
  title: "Skwirls Ventures - Business & Technology",
  description:
    "Skwirls Ventures LLC is focused on digital growth, business automation, and technology strategy.",
};

export default function TechPage() {
  return (
    <div className="space-y-12 bg-tech-animated">
      {/* Header */}
      <header className="space-y-3 animate-fade-in">
        <div className="kicker">Skwirls Ventures LLC</div>
        <h1 className="h1 font-[var(--font-playfair)]">Digital Growth & Automation</h1>
        <p className="lead text-neutral-300">
          Most small business owners didn’t start their business to manage marketing, admin, and tech. 
          They started it to do the work they care about and to make a living doing it. 
          We help you get found online, bring in new customers, and handle the behind-the-scenes work so you can focus on what you do best. 
        </p>
        <p className="lead text-neutral-300">
          I use a repeatable approach I call the <span className="text-mist"><b>ROOT Framework</b></span> — a simple system for growing your business while staying rooted in what makes it yours.
        </p>
        <ol className="list-none pl-0 mt-3 text-neutral-300 space-y-2">
          <li className="flex items-start gap-2"><span className="text-mist text-xl">▸</span><span><span className="text-mist"><b>R</b></span>each - Show up where customers are already searching.</span></li>
          <li className="flex items-start gap-2"><span className="text-mist text-xl">▸</span><span><span className="text-mist"><b>O</b></span>ptimize - Turn that visibility into real customers with a website that builds trust and guides them to take the next step.</span></li>
          <li className="flex items-start gap-2"><span className="text-mist text-xl">▸</span><span><span className="text-mist"><b>O</b></span>perate - Put systems in place behidn the scenes so your business can grow without overwhelming your time.</span></li>
          <li className="flex items-start gap-2"><span className="text-mist text-xl">▸</span><span><span className="text-mist"><b>T</b></span>hrive - Grow your business, support your livelihood, and keep doing the work you actually enjoy.</span></li>
        </ol>
        <p className="lead text-neutral-300">
          <span className="text-mist"><em>Stay rooted. Keep climbing.</em></span>
        </p>
      </header>

      {/* Section 1 — REACH */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.1s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker"><span className="text-mist">Reach</span></div>
            <h2 className="h2">Get Found Online</h2>
            <p className="text-neutral-300 mt-3">
              If customers can’t find you, they can’t hire you. Showing up online isn’t just having a website or a Google listing anymore.
              Search today depends on how your business is structured, written, and connected across platforms — from keywords and site performance to reviews, 
              content, and how search engines and AI tools like ChatGPT and Google interpret your business. Skwirls Ventures helps you show up where it matters so your 
              you get the visibility you deserve.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Google Business Profile (GBP) optimization & local search visibility</li>
              <li>Search Engine Optimization (SEO) & Answer Enginer Optimization (AEO) for search & AI tools</li>
              <li>Content strategy including FAQs, blogs, and customer-focused answers</li>
              <li>Social media & YouTube presence to expand reach</li>
              <li>Optional ad campaigns to support and accelerate visibility</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="/consult"
                variant="tech"
              >
                Book a Consult
              </Button>
              {/*<Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>*/}
            </div>
          </div>
          <div className="relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/tech_reach.webp"
              alt="Get Found Online"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Section 2 — OPTIMIZE */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.2s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/tech_optimize.webp"
              alt="Turn Visibility Into Customers"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="kicker"><span className="text-mist">Optimize</span></div>
            <h2 className="h2">Turn Visibility Into Customers</h2>
            <p className="text-neutral-300 mt-3">
              Getting found online is only half the battle. What happens next is what actually grows your business.
              Skwirls Ventures builds and optimizes websites that guide people to take action. Whether that’s calling you, walking 
              through your doors, or booking your services, so your business benefits from simply doing what it does best.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Websites built to reinforce search visibility and rankings</li>
              <li>Content structured for keywords, FAQs, and real customer questions</li>
              <li>Optimization for search engines and AI-driven results (AEO)</li>
              <li>Clear paths that drive calls, bookings, and walk-ins</li>
              <li>Analytics and performance tracking with ongoing insights</li>

            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="/consult"
                variant="tech"
              >
                Book a Consult
              </Button>
              {/*<Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>*/}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — OPERATE */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.3s' }}>
        <div className="section-pad grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker"><span className="text-mist">Operate</span></div>
            <h2 className="h2">Run Your Business Smarter</h2>
            <p className="text-neutral-300 mt-3">
              As your business grows, so does everything behind the scenes — messages, scheduling, follow-ups, admin work. 
              That’s where most businesses start to feel overwhelmed. I help you put the right systems in place to handle that 
              growth, whether you want it done for you or want to learn how to run it yourself.
            </p>
            <ul className="list-disc pl-5 mt-3 text-neutral-300 space-y-2">
              <li>Automate lead intake, follow-ups, and scheduling</li>
              <li>Streamline day-to-day admin and repetitive tasks</li>
              <li>Integrate tools and systems that work together</li>
              <li>Ongoing support or hands-on training — your choice</li>
              <li>AI-powered workflows built for your specific business</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="/consult"
                variant="tech"
              >
                Book a Consult
              </Button>
              {/*<Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>*/}
            </div>
          </div>
          <div className="relative h-96 md:h-[28rem] rounded-xl overflow-hidden border border-barkSurface shadow-2xl group">
            <Image
              src="/images/tech_operate.webp"
              alt="Run Your Business Smarter"
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Section 4 - THRIVE */}
      <section className="section card-hover animate-on-scroll" style={{ animationDelay: '0.4s' }}>
        <div className="section-pad text-center">
          <div className="kicker"><span className="text-mist">Thrive</span></div>
          <h2 className="h2">Do More of What You Love</h2>
          <p className="text-neutral-300 mt-3">
            When everything is working behind the scenes, your business stops feeling overwhelming. 
            You get to focus on what you love — and why you started in the first place.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button
              href="/consult"
              variant="tech"
            >
              Book a Consult
            </Button>
            {/*<Button href="/membership#builder" variant="neutral">
                See Behind the Scenes
              </Button>*/}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section card-hover animate-on-scroll relative" style={{ borderTop: '2px solid rgba(78, 177, 176, 0.4)', animationDelay: '0.5s' }}>
        <div className="section-pad text-center">
          <h2 className="h2">Go Behind the Scenes</h2>
          <p className="text-neutral-300 mt-3">
            Want to see how this all actually works? <br />
            Members get behind-the-scenes access to the tools, systems, and ideas I use — from AI workflows to creative projects — so you can learn,
            apply, and grow alongside me.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {/*<Button
              href="mailto:contact@skwirls.com?subject=Consulting%20Inquiry"
              variant="tech"
            >
              Book a Consult
            </Button>*/}
            <Button href="/membership" variant="dual">
              Join the Climb
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

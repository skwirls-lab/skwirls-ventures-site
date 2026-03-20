import Button from "./Button";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="kicker text-center animate-fade-in">Skwirls</div>
      <div className="text-center space-y-6">
        <h1 className="h1 font-[var(--font-playfair)] animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="text-mist">Stay rooted.</span> <span className="text-ember">Keep climbing.</span>
        </h1>
        <p className="lead mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
          I’m John “Skwirls” Crowley, a technology consultant and content creator. <br />
          I believe in staying rooted in who we are while continuing to grow in every direction.<br />
          And I pride myself on helping others do the same.
        </p>
        <div className="flex items-center justify-center gap-12 pt-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {/* Business & Tech Section */}
          <div className="flex flex-col items-center gap-4 group">
            <Link href="/tech" className="flex items-center justify-center h-20 transition-transform duration-300 ease-out group-hover:scale-105">
              <Image
                src="/brand/skwirls-logo-white.png"
                alt="Skwirls Business & Tech"
                width={140}
                height={35}
                unoptimized
                className="h-10 w-auto transition-all duration-300 ease-out group-hover:brightness-110 group-hover:[filter:drop-shadow(0_0_20px_rgba(94,234,212,0.9))]"
              />
            </Link>
            <Button href="/tech" variant="tech">Business & Tech</Button>
          </div>

          {/* Creator Hub Section */}
          <div className="flex flex-col items-center gap-4 group">
            <Link href="/creative" className="flex items-center justify-center h-20 transition-transform duration-300 ease-out group-hover:scale-105">
              <Image
                src="/brand/skwirls_creative_Logo.png"
                alt="Skwirls Creative"
                width={240}
                height={60}
                unoptimized
                className="h-20 w-auto transition-all duration-300 ease-out group-hover:brightness-110 group-hover:[filter:drop-shadow(0_0_16px_rgba(251,146,60,0.45))]"
              />
            </Link>
            <Button href="/creative" variant="creative">Creator Hub</Button>
          </div>
        </div>
        {/* 
        <div className="text-neutral-400 text-sm">
          or <Button variant="ghost">learn more</Button>
        </div>
        */}
      </div>
    </section>
  );
}

import Button from "./Button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="text-center space-y-6">
        <h1 className="h1 font-[var(--font-playfair)]">
          Where <span className="text-ember">creativity</span> meets <span className="text-mist">technology</span>
        </h1>
        <p className="lead mx-auto">
          I’m John “Skwirls” Crowley — author, creator, and technologist. Choose your path below.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button href="/creative" variant="creative">I’m here for the Creative side</Button>
          <Button href="/tech" variant="tech">I’m here for the Tech side</Button>
        </div>
        <div className="text-neutral-400 text-sm">
          or <Button variant="ghost">learn more</Button>
        </div>
      </div>
    </section>
  );
}

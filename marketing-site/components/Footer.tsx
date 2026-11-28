import Link from "next/link";
import { navLinks, socialLinks } from "../lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-barkLine/80 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/skwirls-ventures-logo.svg" alt="Skwirls Ventures" width={150} height={60} className="h-14 w-auto" />
          <p className="font-display text-xl italic text-neutral-300">
            <span className="text-mist">Stay rooted.</span> <span className="text-ember">Keep climbing.</span>
          </p>
        </div>

        <nav aria-label="Site" className="text-sm">
          <h2 className="kicker mb-3">Explore</h2>
          <ul className="space-y-2 text-neutral-300">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link">{l.label}</Link>
              </li>
            ))}
            <li><Link href="/consult" className="nav-link">Book a consult</Link></li>
            <li><Link href="/membership" className="nav-link">Membership</Link></li>
            <li><a href="/feed.xml" className="nav-link">Journal RSS feed</a></li>
          </ul>
        </nav>

        <nav aria-label="Community" className="text-sm">
          <h2 className="kicker mb-3">Join the community</h2>
          <ul className="space-y-2 text-neutral-300">
            {socialLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="nav-link">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} Skwirls Ventures, LLC • Architected with Context Engineering, fine-tuned with love
      </div>
    </footer>
  );
}

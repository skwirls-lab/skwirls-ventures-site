"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const getSloganColor = () => {
    if (pathname.startsWith("/tech")) return "text-mist";
    if (pathname.startsWith("/creative")) return "text-ember";
    return "text-neutral-300";
  };

  return (
    <footer className="px-6 py-12 border-t border-barkSurface/80 mt-16">
      {!isHomePage && (
        <div className="max-w-6xl mx-auto text-center mb-8">
          <p className={`text-lg font-[var(--font-playfair)] italic ${getSloganColor()}`}>
            Stay rooted. Keep climbing.
          </p>
        </div>
      )}
      <div className="max-w-6xl mx-auto text-sm text-neutral-400">
        <span className="text-xs uppercase tracking-wide">Join the community - |
        <a href="https://discord.gg/invite/dRQpBjWZ3W" className="nav-link" aria-label="Discord"> Discord </a>| 
        <a href="https://youtube.com/@theburrowYT" className="nav-link" aria-label="YouTube"> The Burrow YouTube </a>| 
        <a href="https://youtube.com/@skwirls" className="nav-link" aria-label="YouTube"> Skwirls YouTube </a>| 
        <a href="https://twitch.tv/skwirls_" className="nav-link" aria-label="Twitch"> Twitch </a>| 
        <a href="https://instagram.com/skwirls" className="nav-link" aria-label="Instagram"> Instagram </a></span>|
      </div>
      <div className="max-w-6xl mx-auto text-sm text-neutral-400">
        © {new Date().getFullYear()} Skwirls Ventures, LLC • Architected with Context Engineering, fine-tuned with love
      </div>
    </footer>
  );
}

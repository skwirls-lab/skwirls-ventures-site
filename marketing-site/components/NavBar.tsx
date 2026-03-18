"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Portal from "./Portal";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on ESC
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
  if (open) document.body.classList.add("overflow-hidden");
  else document.body.classList.remove("overflow-hidden");
  return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  const links = [
    { href: "/creative", label: "Creative" },
    { href: "/tech", label: "Tech" },
    { href: "/blog", label: "Blog" },
    { href: "/membership", label: "Membership" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-bark/70 border-b border-barkSurface">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Skwirls Ventures home"
        >
          <Image
            src="/brand/Skwirls_general_logo_white--large.png"
            alt="Skwirls Ventures"
            width={160}
            height={40}
            unoptimized
            className="h-8 w-auto md:h-9 lg:h-10 logo-glow transition duration-300 ease-out group-hover:brightness-110"
            sizes="(max-width: 480px) 120px, (max-width: 768px) 150px, 160px"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-5 text-sm text-neutral-300">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-neutral-700 hover:border-neutral-500 transition"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {/* Hamburger icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {/* Mobile sheet */}
        {open && (
        <Portal>
            <div className="md:hidden" role="dialog" aria-modal="true">
            {/* Full-screen solid overlay above everything */}
            <div className="fixed inset-0 z-[100] bg-black/90" onClick={() => setOpen(false)} aria-hidden="true" />

            {/* Menu content */}
            <div
                className="
                fixed inset-0 z-[110] text-neutral-100
                p-6 flex flex-col
                bg-[#0b0c10]  /* solid, not translucent */
                "
            >
                <div className="flex items-center justify-between">
                <span className="text-neutral-400 text-xs uppercase tracking-wide">Menu</span>
                <button
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-neutral-700 hover:border-neutral-500 transition"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </button>
                </div>

                <nav className="mt-4 flex flex-col">
                {links.map((l) => (
                    <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="py-4 text-xl border-b border-neutral-800 hover:text-white nav-link"
                    >
                    {l.label}
                    </Link>
                ))}
                </nav>
            </div>
            </div>
        </Portal>
        )}
    </header>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-bark/70 backdrop-blur border-b border-black/30">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/sylvanholt-mark.svg" alt="Sylvanholt" width={28} height={28} />
          <span className="font-display tracking-wide text-parchment">Sylvanholt</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/lore" className="nav-link">Lore</Link>
          <Link href="/tribes" className="nav-link">Tribes</Link>
          <Link href="/" className="nav-link">Map</Link>
        </div>

        <button
          className="md:hidden text-parchment/80"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-black/30">
          <div className="px-6 py-4 flex flex-col gap-2 bg-bark">
            <Link href="/lore" className="nav-link" onClick={() => setOpen(false)}>Lore</Link>
            <Link href="/tribes" className="nav-link" onClick={() => setOpen(false)}>Tribes</Link>
            <Link href="/" className="nav-link" onClick={() => setOpen(false)}>Map</Link>
          </div>
        </div>
      )}
    </header>
  );
}

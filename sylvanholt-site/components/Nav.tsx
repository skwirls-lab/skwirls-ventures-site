"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-bark/70 backdrop-blur border-b border-black/30">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-display tracking-wide text-parchment">Sylvanholt</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/archives" className="nav-link">The Root Archives</Link>
          <Link href="/burrowed-crown" className="nav-link">The Burrowed Crown</Link>
          <Link href="/video-game-project" className="nav-link">Video Game Project</Link>
          <Link href="/about" className="nav-link">About</Link>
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
            <Link href="/archives" className="nav-link" onClick={() => setOpen(false)}>The Root Archives</Link>
            <Link href="/burrowed-crown" className="nav-link" onClick={() => setOpen(false)}>The Burrowed Crown</Link>
            <Link href="/video-game-project" className="nav-link" onClick={() => setOpen(false)}>Video Game Project</Link>
            <Link href="/about" className="nav-link" onClick={() => setOpen(false)}>About</Link>
          </div>
        </div>
      )}
    </header>
  );
}

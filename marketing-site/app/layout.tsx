import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Skwirls Ventures — John Crowley",
  description: "Where creativity meets technology.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen text-neutral-100">
        <header className="sticky top-0 z-40 backdrop-blur bg-bark/70 border-b border-barkSurface">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-3 group shrink-0"  // ← don’t let flex shrink the logo
              aria-label="Skwirls Ventures home"
            >
              <Image
                src="/brand/skwirls-logo-white.png"
                alt="Skwirls Ventures"
                width={160}
                height={40}
                unoptimized
                // Keep aspect ratio: height controlled by CSS, width auto
                className="h-8 w-auto md:h-9 lg:h-10 logo-glow transition duration-300 ease-out group-hover:brightness-110"
                sizes="(max-width: 480px) 120px, (max-width: 768px) 150px, 160px"
                priority
              />
            </Link>
            <div className="flex-1" />
            <div className="space-x-5 text-sm text-neutral-300 flex items-center flex-wrap justify-end max-w-full">
              {/* add overflow protection on very small widths */}
              <span className="hidden sm:inline"><Link href="/creative" className="nav-link">Creative</Link></span>
              <span className="hidden sm:inline"><Link href="/tech" className="nav-link">Tech</Link></span>
              <span className="hidden sm:inline"><Link href="/blog" className="nav-link">Blog</Link></span>
              <Link href="/membership" className="nav-link">Membership</Link>
              <span className="hidden sm:inline"><Link href="/about" className="nav-link">About</Link></span>
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="px-6 py-12 border-t border-barkSurface/80 mt-16">
          <div className="max-w-6xl mx-auto text-sm text-neutral-400">
            © {new Date().getFullYear()} Skwirls Ventures, LLC • Built with Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}

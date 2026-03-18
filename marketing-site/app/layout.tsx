import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import NavBar from "../components/NavBar"; // ← add this

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Skwirls Ventures — John Crowley",
  description: "John “Skwirls” Crowley is a technology consultant and content creator helping businesses grow online while building creative projects, streams, and digital experiences.",
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen text-neutral-100">
        <NavBar />
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="px-6 py-12 border-t border-barkSurface/80 mt-16">
          <div className="max-w-6xl mx-auto text-sm text-neutral-400">
            <span className="text-xs uppercase tracking-wide">Join the community
            <a href="https://discord.gg/your-invite" className="nav-link" aria-label="Discord"> Discord </a> 
            <a href="https://youtube.com/@yourchannel" className="nav-link" aria-label="YouTube">YouTube </a> 
            <a href="https://twitch.tv/yourchannel" className="nav-link" aria-label="Twitch">Twitch </a> 
            <a href="https://instagram.com/yourhandle" className="nav-link" aria-label="Instagram">Instagram</a></span>
            {/* Swap text with SVG icons later if you want; the classes will glow nicely already */}
          </div>
          <div className="max-w-6xl mx-auto text-sm text-neutral-400">
            © {new Date().getFullYear()} Skwirls Ventures, LLC • Architected with Context Engineering, fine-tuned with love
          </div>
        </footer>
      </body>
    </html>
  );
}

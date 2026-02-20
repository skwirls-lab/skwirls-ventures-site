import "./../styles/globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Sylvanholt — The Burrowed Crown",
  description: "Explore the lore of Sylvanholt: the First Song, the tribes, and the world of The Burrowed Crown."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
          {children}
        </main>
        <footer className="px-6 py-12 border-t border-black/30 text-parchment/70">
          <div className="max-w-6xl mx-auto text-sm">
            © {new Date().getFullYear()} Sylvanholt • A world by John “Skwirls” Crowley
          </div>
        </footer>
      </body>
    </html>
  );
}

import "./../styles/globals.css";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { Cinzel, Lora } from "next/font/google";

const fontDisplay = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"]
});

const fontBody = Lora({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Sylvanholt — The Root Archives",
  description: "Enter the Root Archives: a living record of the First Oak, the Song, and the world of Sylvanholt."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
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

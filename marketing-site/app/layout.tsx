import "./globals.css";
import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// The logo's typefaces: DM Serif Display for headings, Manrope for everything else.
const display = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skwirls.com"),
  title: "Skwirls Ventures — John “Skwirls” Crowley",
  description:
    "Skwirls Ventures is the studio of John “Skwirls” Crowley: the world of Sylvanholt, games and apps, and hands-on help for small businesses that want to get found online and run smoother.",
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: "Skwirls Ventures Journal" }] },
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen font-sans text-neutral-100">
        <NavBar />
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Display face for the hero headline ("Your life, leveled up.").
 * Bricolage Grotesque Variable — free Google Font, geometric display sans
 * with an `opsz` optical-size axis that lets us drive the same family
 * from body to display sizes without changing weights. Display ceiling stays
 * at 600 per Apple/Vercel brand rules.
 */
const bricolageDisplay = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  // Brand rule: display-weight ceiling is 600. Loading 700 is forbidden.
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Questfolio — Your Life, Leveled Up.",
  description:
    "Questfolio transforms real-world accomplishments into an interactive, gamified profile where you earn trophies, AI-verified certificates, XP, and personalized quests that drive lifelong growth.",
  openGraph: {
    title: "Questfolio — Your Life, Leveled Up.",
    description:
      "The Operating System for Lifelong Achievement. Transform your accomplishments into an interactive, gamified profile.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Questfolio — Your Life, Leveled Up.",
    description:
      "The Operating System for Lifelong Achievement. Transform your accomplishments into an interactive, gamified profile.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolageDisplay.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg-deep text-text-primary">
        {children}
      </body>
    </html>
  );
}

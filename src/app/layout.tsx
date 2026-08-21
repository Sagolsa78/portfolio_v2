import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Load fonts via next/font (optimal: self-hosted, no CLS, no render-blocking)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohit Sahani | Software Developer",
  description:
    "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations. I build scalable products and AI agents.",
  metadataBase: new URL("https://sagolsa78.vercel.app"),
  openGraph: {
    title: "Mohit Sahani | Software Developer",
    description:
      "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations.",
    url: "https://sagolsa78.vercel.app",
    siteName: "Mohit Sahani Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Sahani | Software Developer",
    description:
      "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations.",
    creator: "@Sagolsa78",
  },
  other: {
    "theme-color": "#06070a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased selection:bg-violet-500/30 selection:text-white`}
        style={{
          fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {/* Skip to content — a11y */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <div className="dot-grid" />
        <div className="noise-overlay" />
        
        <Navbar />
        <main id="main-content" className="relative z-10 flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

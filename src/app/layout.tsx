import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Load fonts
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
  openGraph: {
    title: "Mohit Sahani | Software Developer",
    description:
      "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations.",
    url: "https://mohitsahani.dev", // Update with actual domain
    siteName: "Mohit Sahani Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Sahani | Software Developer",
    description:
      "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations.",
    creator: "@mohitsahanii",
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
      >
        <div className="dot-grid" />
        <div className="noise-overlay" />
        
        <Navbar />
        <main className="relative z-10 flex flex-col min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

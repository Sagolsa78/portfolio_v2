"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#06070a]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-main relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="text-[8rem] sm:text-[12rem] font-black leading-none tracking-tighter mb-4"
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              WebkitTextStroke: "2px rgba(139, 92, 246, 0.4)",
              color: "transparent",
            }}
          >
            404
          </h1>
          <h2
            className="text-2xl sm:text-3xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Page not found
          </h2>
          <p
            className="text-base max-w-md mx-auto mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            The page you're looking for doesn't exist or has been moved.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <Home size={16} />
              <span>Go Home</span>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span>Go Back</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

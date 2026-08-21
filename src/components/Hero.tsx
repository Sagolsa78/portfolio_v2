"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, FileText } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import Link from "next/link";
import { siteConfig, socialLinks } from "@/lib/data";

/* ── Blinking Developer Cursor ──────────────────────────────────────────── */
const BlinkingCursor = () => {
  const [isBlock, setIsBlock] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setIsBlock((b) => !b), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="inline-block ml-1 animate-cursor-blink"
      style={{
        width: isBlock ? "0.55em" : "3px",
        height: "0.9em",
        verticalAlign: "text-bottom",
        backgroundColor: isBlock ? "#f0f2f5" : "#8b5cf6",
      }}
    />
  );
};

/* ── Ease constant (reused) ─────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── Hero Section ───────────────────────────────────────────────────────── */
export default function Hero() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -120]);
  const heroOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* ── 0.0s — MS Logo Flash ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.85] }}
        transition={{ duration: 0.9, times: [0, 0.2, 0.75, 1] }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
      >
        <span
          className="text-4xl font-bold tracking-[0.25em]"
          style={{ fontFamily: "Space Grotesk, sans-serif", color: "white" }}
        >
          MS
        </span>
      </motion.div>

      {/* ── Portrait — Oversized Right-Side Reveal ─────────────────────── */}
      <motion.div
        className="absolute right-0 top-0 w-[55vw] max-w-[800px] h-full pointer-events-none hidden lg:block z-[1]"
        initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
        animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
        transition={{ delay: 2.4, duration: 1.4, ease: EASE_OUT }}
      >
        <div
          className="w-full h-full relative"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
          }}
        >
          {/* Photo layer — monochrome, subtle */}
          <div
            className="absolute inset-0 bg-cover bg-[center_15%] grayscale"
            style={{
              backgroundImage: "url('/portrait.jpg')",
              opacity: 0.2,
              mixBlendMode: "lighten",
            }}
          />
          {/* Violet tint overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.06) 0%, transparent 60%)",
              mixBlendMode: "screen",
            }}
          />
          {/* Top + bottom fade to bg */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-[var(--bg-primary)]/70" />
          {/* Left fade to bg */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)]/40 to-transparent" />
        </div>
      </motion.div>

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="container-main relative z-10 w-full py-28 sm:py-32"
      >
        {/* ── Name — slides in from opposite sides ──────────────────── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-baseline gap-2 sm:gap-5 mb-8">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ x: "-110%" }}
              animate={{ x: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: EASE_OUT }}
              className="font-black tracking-tighter leading-[0.9]"
              style={{
                fontSize: "clamp(3.5rem, 8vw, 8rem)",
                WebkitTextStroke: "1.5px rgba(255,255,255,0.7)",
                color: "transparent",
              }}
            >
              MOHIT
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ x: "110%" }}
              animate={{ x: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: EASE_OUT }}
              className="font-black tracking-tighter text-white leading-[0.9]"
              style={{ fontSize: "clamp(3.5rem, 8vw, 8rem)" }}
            >
              SAHANI
            </motion.h1>
          </div>
        </div>

        {/* ── Everything below the name lives in a max-width box ────── */}
        <div className="max-w-2xl">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="inline-flex items-center gap-2 mb-6 w-max"
            style={{
              padding: "5px 14px",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
              borderRadius: "var(--radius-full)",
              fontSize: "0.8rem",
              color: "var(--accent-emerald)",
              fontWeight: 500,
            }}
          >
            <span className="status-dot" />
            Available for opportunities
          </motion.div>

          {/* ── Headline — line-by-line reveal ──────────────────────── */}
          <div
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold mb-5 flex flex-col gap-1"
            style={{ lineHeight: 1.25, letterSpacing: "-0.02em" }}
          >
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.2, duration: 0.65, ease: EASE_OUT }}
              >
                I build full-stack products
              </motion.div>
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.45, duration: 0.65, ease: EASE_OUT }}
                className="flex items-center flex-wrap gap-x-[0.35em]"
              >
                <span>&amp;</span>
                {/* AI agents — white → gradient color wipe */}
                <span className="relative inline-block">
                  <span className="invisible">AI agents</span>
                  <motion.span
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ delay: 1.7, duration: 0.35 }}
                    className="absolute inset-0 text-white"
                  >
                    AI agents
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.7, duration: 0.35 }}
                    className="absolute inset-0 gradient-text"
                  >
                    AI agents
                  </motion.span>
                </span>
                <span>that ship.</span>
                <BlinkingCursor />
              </motion.div>
            </div>
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.9 }}
            className="text-[0.95rem] md:text-base max-w-xl mb-3 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {siteConfig.subheadline}
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 2.05 }}
            className="flex items-center gap-1.5 mb-7"
            style={{ color: "var(--text-tertiary)", fontSize: "0.85rem" }}
          >
            <MapPin size={13} />
            <span>{siteConfig.location}</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.2 }}
            className="flex flex-wrap items-center gap-4 mb-7"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>View My Work</span>
              <ArrowDown
                size={15}
                style={{ position: "relative", zIndex: 1 }}
              />
            </motion.a>

            <motion.a
              href={`mailto:${siteConfig.email}`}
              className="btn-secondary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Say Hello
            </motion.a>

            <Link
              href="/resume"
              className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
              style={{ color: "var(--text-secondary)" }}
            >
              <FileText size={15} />
              <span>View Resume</span>
            </Link>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2.35 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: FaGithub, href: socialLinks.github, label: "GitHub" },
              {
                icon: FaLinkedin,
                href: socialLinks.linkedin,
                label: "LinkedIn",
              },
              { icon: FaTwitter, href: socialLinks.twitter, label: "Twitter" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center justify-center"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-secondary)",
                  color: "var(--text-tertiary)",
                  transition: "all 0.3s var(--ease-out-expo)",
                }}
                whileHover={{
                  scale: 1.1,
                  borderColor: "var(--accent-violet)",
                  color: "var(--accent-violet-light)",
                  backgroundColor: "var(--accent-violet-dim)",
                }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={17} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll Indicator ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 z-20"
      >
        <span
          className="text-[0.65rem] font-mono uppercase tracking-[0.2em]"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={12} style={{ color: "var(--text-muted)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

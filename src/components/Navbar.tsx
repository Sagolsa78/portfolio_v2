"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Track active section
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3"
            : "py-5"
        }`}
        style={{
          background: isScrolled ? "rgba(6, 7, 10, 0.85)" : "transparent",
          backdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(255, 255, 255, 0.06)"
            : "1px solid transparent",
        }}
      >
        <div className="container-main flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="relative flex items-center gap-3 text-lg font-bold tracking-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif", color: "var(--text-primary)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span
              className="flex items-center justify-center text-sm font-bold shrink-0"
              style={{
                width: 32,
                height: 32,
                background: "linear-gradient(135deg, var(--accent-violet), var(--accent-blue))",
                color: "white",
                borderRadius: "var(--radius-md)",
              }}
            >
              MS
            </span>
            <div className="hidden sm:block overflow-hidden relative h-6 w-48">
              <AnimatePresence mode="wait">
                {!isScrolled ? (
                  <motion.span
                    key="name"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center"
                  >
                    {siteConfig.name}
                  </motion.span>
                ) : (
                  <motion.span
                    key="section"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center gap-2 text-[var(--accent-violet-light)]"
                  >
                    <span className="font-mono text-sm font-medium tracking-widest uppercase">
                      {activeSection === "hero" || !activeSection 
                        ? "01 / HOME" 
                        : `0${navLinks.findIndex(l => l.href.replace("#", "") === activeSection) + 2} / ${activeSection}`}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="relative px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  color:
                    activeSection === link.href.replace("#", "")
                      ? "var(--accent-violet-light)"
                      : "var(--text-secondary)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "var(--radius-full)",
                }}
                whileHover={{ color: "var(--text-primary)" }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSection === link.href.replace("#", "") && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "var(--accent-violet-dim)",
                      border: "1px solid rgba(139, 92, 246, 0.2)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </motion.button>
            ))}

            {/* Resume Link */}
            <Link
              href="/resume"
              className="relative px-4 py-2 text-sm font-medium flex items-center gap-1.5 transition-colors"
              style={{
                color: "var(--text-secondary)",
                borderRadius: "var(--radius-full)",
              }}
            >
              <FileText size={14} />
              <span>Resume</span>
            </Link>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="btn-primary hidden md:inline-flex"
              style={{ padding: "8px 20px", fontSize: "0.85rem" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Get in Touch</span>
            </motion.a>

            <motion.button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-primary)",
                cursor: "pointer",
              }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden"
            style={{
              background: "rgba(6, 7, 10, 0.95)",
              backdropFilter: "blur(20px)",
              paddingTop: 80,
            }}
          >
            <div className="container-main flex flex-col gap-2 pt-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-4 text-xl font-semibold"
                  style={{
                    color: "var(--text-primary)",
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--border-subtle)",
                    cursor: "pointer",
                    fontFamily: "Space Grotesk, sans-serif",
                  }}
                >
                  {link.label}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
              >
                <Link
                  href="/resume"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center gap-2 text-left py-4 text-xl font-semibold"
                  style={{
                    color: "var(--text-primary)",
                    borderBottom: "1px solid var(--border-subtle)",
                    fontFamily: "Space Grotesk, sans-serif",
                  }}
                >
                  <FileText size={20} />
                  Resume
                </Link>
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href={`mailto:${siteConfig.email}`}
                className="btn-primary mt-6 justify-center"
              >
                <span>Get in Touch</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

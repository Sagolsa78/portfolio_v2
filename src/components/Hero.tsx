"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { siteConfig, socialLinks } from "@/lib/data";

const BlinkingCursor = () => {
  const [isBlock, setIsBlock] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlock((b) => !b);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.span
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      className={`inline-block ml-2 ${isBlock ? "text-white" : "text-[#8b5cf6]"}`}
      style={{ 
        width: isBlock ? "0.6em" : "0.15em", 
        height: "1em",
        verticalAlign: "middle",
        backgroundColor: "currentColor",
        transform: "translateY(-0.1em)"
      }}
    />
  );
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  
  // Hero text compresses and moves up on scroll
  const heroY = useTransform(scrollY, [0, 400], [0, -150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#06070a]"
      style={{ paddingTop: "10vh" }}
    >
      {/* 0.0s: Tiny MS logo appears then disappears */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 0.8] }}
        transition={{ duration: 1, times: [0, 0.2, 0.8, 1] }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
      >
        <span className="text-3xl font-bold tracking-widest text-white">MS</span>
      </motion.div>

      <motion.div style={{ y: heroY, opacity: heroOpacity }} className="container-main relative z-10 w-full flex flex-col md:flex-row justify-between items-center h-full">
        
        {/* Left Content */}
        <div className="w-full relative z-20 flex flex-col justify-center pt-20 pb-10">
          
          {/* Name Animation: MOHIT -> <- SAHANI */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-8 mt-12 overflow-visible whitespace-nowrap">
            <motion.h1
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-black tracking-tighter leading-none"
              style={{ 
                fontSize: "clamp(4rem, 9vw, 9rem)",
                WebkitTextStroke: "2px rgba(255,255,255,0.8)", 
                color: "transparent"
              }}
            >
              MOHIT
            </motion.h1>
            <motion.h1
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-black tracking-tighter text-white leading-none"
              style={{ fontSize: "clamp(4rem, 9vw, 9rem)" }}
            >
              SAHANI
            </motion.h1>
          </div>

          <div className="max-w-3xl">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="inline-flex items-center gap-2 mb-8 w-max"
              style={{
                padding: "6px 16px",
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                borderRadius: "var(--radius-full)",
                fontSize: "0.85rem",
                color: "var(--accent-emerald)",
                fontWeight: 500,
              }}
            >
              <span className="status-dot" />
              Available for opportunities
            </motion.div>

            {/* Headline - Line by Line */}
            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 flex flex-col gap-2" style={{ lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              <div className="overflow-hidden py-1">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  I build full-stack products
                </motion.div>
              </div>
              
              <div className="overflow-hidden py-1 flex items-center flex-wrap">
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 1.45, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center flex-wrap gap-x-3"
                >
                  <span>&</span>
                  <span className="relative inline-block">
                    <span className="opacity-0">AI agents</span>
                    <motion.span
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ delay: 1.7, duration: 0.4 }}
                      className="absolute inset-0 text-white"
                    >
                      AI agents
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.7, duration: 0.4 }}
                      className="absolute inset-0 gradient-text"
                    >
                      AI agents
                    </motion.span>
                  </span>
                  <span className="flex items-center">
                    that ship.
                    <BlinkingCursor />
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.9 }}
              className="text-lg md:text-xl max-w-2xl mb-4"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
            >
              {siteConfig.subheadline}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.1 }}
              className="flex items-center gap-1.5 mb-10"
              style={{ color: "var(--text-tertiary)", fontSize: "0.9rem" }}
            >
              <MapPin size={14} />
              <span>{siteConfig.location}</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.25 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>View My Work</span>
                <ArrowDown size={16} style={{ position: "relative", zIndex: 1 }} />
              </motion.a>

              <motion.a
                href={`mailto:${siteConfig.email}`}
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Say Hello
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.4 }}
              className="flex items-center gap-3"
            >
              {[
                { icon: FaGithub, href: socialLinks.github, label: "GitHub" },
                { icon: FaLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
                { icon: FaTwitter, href: socialLinks.twitter, label: "Twitter" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center hover-glow"
                  style={{
                    width: 42,
                    height: 42,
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
                  <social.icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Right Content - Oversized Portrait Reveal */}
        <motion.div 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[50vw] max-w-[700px] h-[90vh] pointer-events-none hidden lg:block z-0"
          initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
          animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          transition={{ delay: 2.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-full h-full relative" style={{ maskImage: "linear-gradient(to right, transparent, black 20%)", WebkitMaskImage: "linear-gradient(to right, transparent, black 20%)" }}>
             <div className="absolute inset-0 bg-[url('/portrait.jpg')] bg-cover bg-center grayscale opacity-30 mix-blend-lighten" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-transparent to-[#06070a]" />
             <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#06070a]" />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-20"
      >
        <span
          className="text-xs font-mono uppercase tracking-widest"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} style={{ color: "var(--text-muted)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

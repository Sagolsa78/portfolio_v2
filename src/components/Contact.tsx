"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowRight, Copy, Check } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section relative" ref={ref}>
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-main relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="glass-card max-w-4xl mx-auto p-8 sm:p-12 md:p-16 text-center border-violet-500/20"
          style={{ background: "rgba(13, 16, 23, 0.9)" }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-500/10 text-violet-400 mb-8 mx-auto">
            <Mail size={32} />
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Let's build something <span className="gradient-text">together</span>.
          </h2>

          <p
            className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I'm currently looking for new opportunities. Whether you have a question, 
            a project in mind, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-primary w-full sm:w-auto justify-center group"
            >
              <span>Send me an email</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={handleCopy}
              className="btn-secondary w-full sm:w-auto justify-center group flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check size={18} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

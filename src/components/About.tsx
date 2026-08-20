"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Zap, Globe, GitBranch } from "lucide-react";
import { aboutData } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

const highlightIcons = [Sparkles, Zap, Globe, GitBranch];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container-main">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
        >
          <div className="section-heading">
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent-violet-light)" }}
            >
              About Me
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Building at the{" "}
            <span className="gradient-text">intersection</span>
            <br />
            of code & intelligence.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 mt-8">
          {/* Summary */}
          <motion.div
            className="md:col-span-3"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={1}
          >
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: "var(--text-secondary)" }}
            >
              {aboutData.summary}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "3+", label: "Projects Shipped" },
                { value: "2", label: "Internships" },
                { value: "AI", label: "Agent Systems" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={i + 2}
                  className="glass-card text-center"
                  style={{ padding: "20px 12px" }}
                >
                  <div
                    className="text-2xl md:text-3xl font-bold gradient-text mb-1"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-mono uppercase tracking-wider"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Highlights */}
          <motion.div
            className="md:col-span-2 flex flex-col gap-4"
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={2}
          >
            <h3
              className="text-sm font-mono uppercase tracking-widest mb-2"
              style={{ color: "var(--text-tertiary)" }}
            >
              What Sets Me Apart
            </h3>

            {aboutData.highlights.map((highlight, i) => {
              const Icon = highlightIcons[i % highlightIcons.length];
              const [title, ...rest] = highlight.split(" — ");
              const description = rest.join(" — ");
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={i + 3}
                  className="glass-card flex gap-4"
                  style={{ padding: "16px 20px" }}
                >
                  <div
                    className="flex-shrink-0 flex items-center justify-center rounded-lg"
                    style={{
                      width: 36,
                      height: 36,
                      background: "var(--accent-violet-dim)",
                      color: "var(--accent-violet-light)",
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div>
                    <div
                      className="text-sm font-semibold mb-1"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {title}
                    </div>
                    <div
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {description}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

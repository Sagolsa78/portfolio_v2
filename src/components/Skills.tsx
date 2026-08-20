"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Brain,
  Database,
  Plug,
  Cloud,
} from "lucide-react";
import { skillCategories } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  code: Code2,
  layout: Layout,
  server: Server,
  brain: Brain,
  database: Database,
  plug: Plug,
  cloud: Cloud,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="section" ref={ref}>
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
              Technical Skills
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            My <span className="gradient-text">tech stack</span>.
          </h2>
          <p
            className="max-w-xl mb-12"
            style={{ color: "var(--text-secondary)" }}
          >
            Tools and technologies I use to bring ideas to life — from frontend
            interfaces to AI agent pipelines.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skillCategories.map((category, catIdx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                custom={catIdx + 1}
                className="glass-card group"
                style={{ padding: "24px" }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="flex items-center justify-center rounded-lg transition-all duration-300"
                    style={{
                      width: 36,
                      height: 36,
                      background: `${category.color}15`,
                      color: category.color,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3
                    className="text-sm font-semibold uppercase tracking-wider"
                    style={{
                      color: "var(--text-primary)",
                      fontFamily: "Space Grotesk, sans-serif",
                    }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skill.name}
                      className="tag"
                      style={{
                        fontSize: "0.7rem",
                        padding: "3px 10px",
                      }}
                      whileHover={{
                        borderColor: category.color,
                        color: category.color,
                        backgroundColor: `${category.color}15`,
                        y: -2,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.8 }
                      }
                      transition={{
                        delay: catIdx * 0.1 + skillIdx * 0.04 + 0.3,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

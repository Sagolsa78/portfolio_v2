"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section" ref={ref}>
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
              Featured Work
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Things I've <span className="gradient-text">built</span>.
          </h2>
          <p
            className="max-w-xl mb-12"
            style={{ color: "var(--text-secondary)" }}
          >
            A selection of projects that showcase my full-stack capabilities and
            experience with AI systems.
          </p>
        </motion.div>

        {/* Projects List */}
        <div className="flex flex-col gap-12 sm:gap-16">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                custom={index + 1}
                className="group relative"
              >
                {/* Background Glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${project.gradient})`,
                    filter: "blur(20px)",
                    transform: "scale(0.95)",
                    zIndex: -1,
                  }}
                />

                <div
                  className={`glass-card flex flex-col ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } overflow-hidden`}
                >
                  {/* Visual/Image Mockup Area */}
                  <div
                    className="w-full md:w-5/12 p-8 flex items-center justify-center relative overflow-hidden"
                    style={{
                      borderRight: isEven
                        ? "1px solid var(--border-subtle)"
                        : "none",
                      borderLeft: !isEven
                        ? "1px solid var(--border-subtle)"
                        : "none",
                      background: "rgba(0, 0, 0, 0.2)",
                    }}
                  >
                    {/* Abstract Representation */}
                    <div className="w-full h-full min-h-[250px] relative rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm p-4 flex flex-col justify-between group-hover:scale-[1.02] transition-transform duration-500">
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                          APP WINDOW
                        </span>
                      </div>
                      
                      <div className="flex-1 rounded-lg bg-black/40 border border-white/5 flex items-center justify-center overflow-hidden relative">
                         <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
                         <span className="font-mono text-xl font-bold tracking-tighter opacity-80"
                               style={{ background: `linear-gradient(135deg, ${project.gradient})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                             {project.title.substring(0,2).toUpperCase()}
                         </span>
                      </div>
                      
                      {/* Decorative code lines */}
                      <div className="mt-4 space-y-1.5">
                        <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
                        <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
                      </div>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="w-full md:w-7/12 p-6 sm:p-8 flex flex-col justify-center">
                    <h3
                      className="text-2xl sm:text-3xl font-bold mb-3"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <p
                      className="text-sm sm:text-base leading-relaxed mb-6"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {project.longDescription}
                    </p>

                    {/* Highlights */}
                    <ul className="flex flex-col gap-2 mb-8">
                      {project.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          <ChevronRight
                            size={16}
                            className="mt-0.5 shrink-0"
                            style={{ color: "var(--accent-violet-light)" }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action Links */}
                    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <FaGithub size={18} />
                        <span>Source Code</span>
                      </a>
                      
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <ExternalLink size={18} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

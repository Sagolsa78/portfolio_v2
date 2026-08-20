"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";
import { experiences } from "@/lib/data";
import { fadeUp } from "@/lib/animations";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section" ref={ref}>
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
              Career
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Work <span className="gradient-text">Experience</span>.
          </h2>
          <p
            className="max-w-xl mb-12"
            style={{ color: "var(--text-secondary)" }}
          >
            My professional journey building real-world applications and working
            with modern tech stacks.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div
            className="absolute left-[20px] top-4 bottom-4 w-px bg-white/10 md:left-1/2 md:-ml-px hidden sm:block"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={index + 1}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Dot (Desktop) */}
                  <div className="absolute left-[16px] md:left-1/2 md:-translate-x-1/2 mt-6 w-3 h-3 rounded-full bg-violet-500 ring-4 ring-violet-500/20 z-10 hidden sm:block" />

                  {/* Content Container */}
                  <div
                    className={`w-full sm:w-[calc(100%-40px)] md:w-[calc(50%-30px)] pl-12 sm:pl-0 ${
                      !isEven ? "md:ml-auto" : ""
                    }`}
                  >
                    <div
                      className="glass-card p-6 sm:p-8 group hover:border-violet-500/30 transition-colors"
                      style={{
                        position: "relative",
                      }}
                    >
                      {/* Arrow pointer for desktop */}
                      <div
                         className={`hidden md:block absolute top-6 w-4 h-4 bg-[#0d1017] border-t border-r border-white/10 transform ${
                            isEven 
                            ? "-right-2 rotate-45 border-l-0 border-b-0 group-hover:border-violet-500/30" 
                            : "-left-2 -rotate-[135deg] border-t-0 border-r-0 group-hover:border-violet-500/30"
                         }`}
                         style={{ zIndex: -1 }}
                      />
                      
                      <div className="flex flex-col gap-1 mb-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                           <h3 className="text-xl font-bold text-white">
                             {exp.role}
                           </h3>
                           <div className="flex items-center gap-1.5 text-xs font-mono text-violet-400 bg-violet-500/10 px-2 py-1 rounded">
                             <Calendar size={12} />
                             {exp.period}
                           </div>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 font-medium">
                          <Briefcase size={16} />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="flex flex-col gap-2 mb-6">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-gray-500"
                          >
                            <ChevronRight
                              size={16}
                              className="mt-0.5 shrink-0 text-violet-400"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

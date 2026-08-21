"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  Mail,
  MapPin,
  Phone,
  Calendar,
  ExternalLink,
  Award,
  GraduationCap,
  Globe,
  BadgeCheck,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import Link from "next/link";
import {
  siteConfig,
  socialLinks,
  experiences,
  skillCategories,
  projects,
  education,
  achievements,
  certifications,
} from "@/lib/data";
import { fadeUp } from "@/lib/animations";

export default function ResumeContent() {
  return (
    <div className="min-h-screen mt-20 bg-[#06070a]">
      {/* Top Bar — hidden in print */}
      <div className="print:hidden sticky top-0 z-50 border-b border-white/5 bg-[#06070a]/90 backdrop-blur-xl">
        <div className="container-main flex items-center justify-between py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>

          <a
            href="/Mohit_Sahani_Resume.pdf"
            download="Mohit_Sahani_Resume.pdf"
            className="btn-primary flex items-center gap-2"
            style={{ padding: "8px 20px", fontSize: "0.85rem", textDecoration: "none" }}
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume Document */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={0}
        className="container-main py-12 print:py-0"
      >
        <div
          className="max-w-4xl mt-10 mx-auto bg-[#0c0e14] border border-white/5 rounded-2xl overflow-hidden print:bg-white print:border-none print:rounded-none print:shadow-none"
        >
          {/* Header */}
          <div
            className="relative px-8 sm:px-12 py-10 sm:py-14 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(6, 182, 212, 0.03) 100%)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-[0.03] print:hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start gap-6">
              <div>
                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2 print:text-black"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {siteConfig.name}
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={1}
                  className="text-lg font-medium gradient-text print:text-gray-600 print:bg-none"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {siteConfig.title}
                </motion.p>
              </div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="flex flex-col gap-2 text-sm shrink-0 print:text-black"
                style={{ color: "var(--text-secondary)" }}
              >
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors print:text-black"
                >
                  <Mail size={14} className="shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 hover:text-white transition-colors print:text-black"
                >
                  <Phone size={14} className="shrink-0" />
                  <span>{siteConfig.phone}</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0" />
                  <span>{siteConfig.location}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 print:hidden">
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={16} />
                  </a>
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={16} />
                  </a>
                </div>
                {/* Portfolio URL — visible in print */}
                <a
                  href={siteConfig.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors print:text-blue-700"
                >
                  <Globe size={14} className="shrink-0" />
                  <span>{siteConfig.portfolioUrl.replace("https://", "")}</span>
                </a>
              </motion.div>
            </div>
          </div>

          {/* Body */}
          <div className="px-8 sm:px-12 py-10 sm:py-12 space-y-10 print:text-black">
            {/* Summary */}
            <ResumeSection title="Summary" index={1}>
              <p
                className="text-sm leading-relaxed print:text-gray-700"
                style={{ color: "var(--text-secondary)" }}
              >
                {siteConfig.resumeSummary}
              </p>
            </ResumeSection>

            {/* Experience */}
            <ResumeSection title="Experience" index={2}>
              <div className="space-y-8">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={i + 3}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-1 mb-2">
                      <div>
                        <h3 className="text-base font-bold text-white print:text-black">
                          {exp.role}
                        </h3>
                        <p
                          className="text-sm font-medium print:text-gray-600"
                          style={{ color: "var(--accent-violet-light)" }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <span
                        className="flex items-center gap-1.5 text-xs font-mono whitespace-nowrap mt-1 sm:mt-0 print:text-gray-500"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                    </div>
                    <p
                      className="text-sm mb-3 print:text-gray-600"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="text-sm flex items-start gap-2 print:text-gray-700"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <span
                            className="mt-2 w-1 h-1 rounded-full shrink-0 print:bg-gray-400"
                            style={{ background: "var(--accent-violet)" }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded print:border print:border-gray-300 print:text-gray-600"
                          style={{
                            background: "var(--accent-violet-dim)",
                            color: "var(--accent-violet-light)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ResumeSection>

            {/* Projects */}
            <ResumeSection title="Projects" index={4}>
              <div className="space-y-6">
                {projects.map((project, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={i + 5}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold text-white print:text-black">
                        {project.title}
                      </h3>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs shrink-0 hover:text-white transition-colors print:text-blue-600"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <ExternalLink size={12} />
                        <span>GitHub</span>
                      </a>
                    </div>
                    <p
                      className="text-sm mb-2 print:text-gray-600"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {project.description}
                    </p>
                    <ul className="space-y-1">
                      {project.highlights.map((h, j) => (
                        <li
                          key={j}
                          className="text-sm flex items-start gap-2 print:text-gray-700"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <span
                            className="mt-2 w-1 h-1 rounded-full shrink-0 print:bg-gray-400"
                            style={{ background: "var(--accent-violet)" }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded print:border print:border-gray-300 print:text-gray-600"
                          style={{
                            background: "var(--bg-tertiary)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ResumeSection>

            {/* Skills */}
            <ResumeSection title="Technical Skills" index={6}>
              <div className="grid sm:grid-cols-2 gap-4">
                {skillCategories.map((cat) => (
                  <div key={cat.title} className="flex items-start gap-3">
                    <span
                      className="text-sm font-semibold shrink-0 w-28 print:text-black"
                      style={{
                        color: "var(--text-primary)",
                        fontFamily: "Space Grotesk, sans-serif",
                      }}
                    >
                      {cat.title}
                    </span>
                    <span
                      className="text-sm print:text-gray-600"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {cat.skills.map((s) => s.name).join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* Education */}
            <ResumeSection title="Education" index={7}>
              <div className="space-y-5">
                {/* B.Tech */}
                <div className="flex items-start gap-3">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 print:hidden"
                    style={{
                      background: "var(--accent-violet-dim)",
                      color: "var(--accent-violet-light)",
                    }}
                  >
                    <GraduationCap size={16} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white print:text-black">
                      {education.degree}
                    </h3>
                    <p
                      className="text-sm print:text-gray-600"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {education.university}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <span
                        className="text-xs font-mono flex items-center gap-1.5 print:text-gray-500"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        <Calendar size={12} />
                        {education.period}
                      </span>
                      {education.cgpa && (
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded print:border print:border-gray-300 print:text-gray-600"
                          style={{
                            background: "var(--accent-violet-dim)",
                            color: "var(--accent-violet-light)",
                          }}
                        >
                          CGPA: {education.cgpa}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Secondary */}
                {education.secondary && (
                  <div className="flex items-start gap-3">
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 print:hidden"
                      style={{
                        background: "rgba(52, 211, 153, 0.1)",
                        color: "#34d399",
                      }}
                    >
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white print:text-black">
                        {education.secondary}
                      </h3>
                      {education.secondaryBoard && (
                        <p
                          className="text-sm print:text-gray-600"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {education.secondaryBoard}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        {education.secondaryPeriod && (
                          <span
                            className="text-xs font-mono flex items-center gap-1.5 print:text-gray-500"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            <Calendar size={12} />
                            {education.secondaryPeriod}
                          </span>
                        )}
                        {education.secondaryScore && (
                          <span
                            className="text-xs font-mono px-2 py-0.5 rounded print:border print:border-gray-300 print:text-gray-600"
                            style={{
                              background: "rgba(52, 211, 153, 0.08)",
                              color: "#34d399",
                            }}
                          >
                            Score: {education.secondaryScore}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ResumeSection>

            {/* Achievements */}
            <ResumeSection title="Achievements" index={8}>
              <div className="space-y-4">
                {achievements.map((ach, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 print:hidden"
                      style={{
                        background: "rgba(251, 191, 36, 0.1)",
                        color: "#fbbf24",
                      }}
                    >
                      <Award size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white print:text-black">
                          {ach.title}
                        </h3>
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded print:text-gray-500"
                          style={{
                            background: "var(--bg-tertiary)",
                            color: "var(--text-tertiary)",
                          }}
                        >
                          {ach.event}
                        </span>
                      </div>
                      <p
                        className="text-sm mt-0.5 print:text-gray-600"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {ach.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* Certifications — only renders if array is populated */}
            {certifications.length > 0 && (
              <ResumeSection title="Certifications" index={9}>
                <div className="space-y-3">
                  {certifications.map((cert, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div
                        className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 print:hidden"
                        style={{
                          background: "rgba(56, 189, 248, 0.1)",
                          color: "#38bdf8",
                        }}
                      >
                        <BadgeCheck size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-bold text-white print:text-black">
                            {cert.title}
                          </h3>
                          {cert.url && (
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-xs hover:text-white transition-colors print:text-blue-600"
                              style={{ color: "var(--text-tertiary)" }}
                            >
                              <ExternalLink size={11} />
                              Verify
                            </a>
                          )}
                        </div>
                        <p
                          className="text-xs mt-0.5 print:text-gray-600"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {cert.issuer} &middot; {cert.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ResumeSection>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Resume Section wrapper ─────────────────────────────── */
function ResumeSection({
  title,
  index,
  children,
}: {
  title: string;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={index}
    >
      <div className="flex items-center gap-3 mb-5">
        <h2
          className="text-xs font-mono uppercase tracking-[0.2em] font-bold print:text-black"
          style={{ color: "var(--accent-violet-light)" }}
        >
          {title}
        </h2>
        <div
          className="flex-1 h-px print:bg-gray-200"
          style={{ background: "var(--border-subtle)" }}
        />
      </div>
      {children}
    </motion.section>
  );
}

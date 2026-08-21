import type { Metadata } from "next";
import ResumeContent from "./ResumeContent";

export const metadata: Metadata = {
  title: "Resume | Mohit Sahani — Software Developer",
  description:
    "View the professional resume of Mohit Sahani — Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations.",
  openGraph: {
    title: "Resume | Mohit Sahani",
    description:
      "Full-stack developer resume — React, Next.js, AI agents, and production-grade SaaS applications.",
  },
};

export default function ResumePage() {
  return <ResumeContent />;
}

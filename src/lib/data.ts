// ── Resume Data ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Mohit Sahani",
  title: "Software Developer",
  headline: "I build full-stack products & AI agents that ship.",
  subheadline:
    "Full-stack developer specializing in React, Next.js, Node.js, and AI/LangGraph integrations. I turn complex problems into clean, scalable software.",
  resumeSummary:
    "Final-year B.Tech (CSE) student graduating Aug 2026, with hands-on internship experience building production-grade full-stack and AI agent systems. Specializes in the MERN stack, Next.js, FastAPI, and LangGraph multi-agent pipelines. Proven ability to ship end-to-end features — from database design to pixel-perfect frontends — in fast-paced startup environments.",
  email: "sahanimohit5ed@gmail.com",
  phone: "+91 9369477629",
  location: "Lucknow, Uttar Pradesh",
  portfolioUrl: "https://sagolsa78.vercel.app",
  resumeUrl: "/resume",
};

export const socialLinks = {
  github: "https://github.com/sagolsa78",
  linkedin: "https://www.linkedin.com/in/sahani78/",
  twitter: "https://x.com/Sagolsa78",
};

export const aboutData = {
  summary: `Full-stack developer with hands-on experience in MERN and Next.js stacks, AI agent systems, and real estate/SaaS platforms. Proven expertise in building scalable REST APIs, multi-tenant authentication systems, and AI-driven content automation.`,
  highlights: [
    "AI Agent Systems — Built production LangGraph pipelines that crawl, generate, and publish content autonomously",
    "Full-Stack Depth — End-to-end ownership from database design to pixel-perfect frontends",
    "SaaS Architecture — Multi-tenant auth, real-time updates, and scalable API design",
    "Open Source — GSSoC 2024 contributor and hackathon finalist",
  ],
};

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    color: "#60a5fa",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Frontend",
    icon: "layout",
    color: "#a78bfa",
    skills: [
      { name: "React.js" },
      { name: "Next.js 14" },
      { name: "Tailwind CSS" },
      { name: "Chakra UI" },
      { name: "Framer Motion" },
      { name: "Fabric.js" },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    color: "#34d399",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "REST APIs" },
      { name: "JWT" },
      { name: "OAuth 2.0" },
    ],
  },
  {
    title: "AI / Agents",
    icon: "brain",
    color: "#f472b6",
    skills: [
      { name: "LangGraph" },
      { name: "LangChain" },
      { name: "Playwright" },
      { name: "OpenAI API" },
      { name: "Hugging Face" },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    color: "#fbbf24",
    skills: [
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "Supabase" },
    ],
  },
  {
    title: "APIs & Integrations",
    icon: "plug",
    color: "#fb923c",
    skills: [
      { name: "Instagram Graph API" },
      { name: "Meta Business OAuth" },
      { name: "Google Maps API" },
      { name: "Socket.IO" },
    ],
  },
  {
    title: "DevOps",
    icon: "cloud",
    color: "#38bdf8",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "AWS (EC2, S3)" },
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  live?: string;
  highlights: string[];
  gradient: string;
}

export const projects: Project[] = [
  {
    title: "Plug and Play Agents",
    description:
      "AI SaaS that generates 30 Instagram posts per batch from any brand URL.",
    longDescription:
      "End-to-end pipeline: Playwright crawler → LangGraph multi-agent orchestration → AI content generation → Fabric.js canvas rendering → Meta API auto-publishing. Built for brands that want to automate their entire social media content pipeline.",
    tech: [
      "Next.js 14",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "Supabase",
      "Fabric.js",
    ],
    github: "https://github.com/sagolsa78/plug-and-play-agents",
    highlights: [
      "30 posts generated per batch from a single URL",
      "Multi-agent LangGraph pipeline with autonomous decision-making",
      "Playwright web crawler for brand data extraction",
      "Meta API integration for one-click publishing",
    ],
    gradient: "from-violet-500/20 via-fuchsia-500/20 to-pink-500/20",
  },
  {
    title: "PayMe",
    description:
      "Full-stack digital wallet with secure transactions and comprehensive API testing.",
    longDescription:
      "A production-grade digital wallet application with complete money transfer capabilities, transaction history, and bank-level security. Features 8+ REST API endpoints with JWT/OAuth 2.0 authentication and extensive Postman test coverage.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/sagolsa78/payme",
    highlights: [
      "8+ RESTful API endpoints",
      "JWT & OAuth 2.0 security implementation",
      "100+ simulated transactions for load testing",
      "30+ Postman automated test cases",
    ],
    gradient: "from-emerald-500/20 via-teal-500/20 to-cyan-500/20",
  },
  {
    title: "FunPlanner",
    description:
      "Event discovery SPA with geolocation, RBAC, and budget-based recommendations.",
    longDescription:
      "A feature-rich event discovery platform that helps users find events based on location, budget, and interests. Built with 20+ reusable components, role-based access control, and smooth animations for an engaging user experience.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/sagolsa78/funplanner",
    highlights: [
      "20+ reusable UI components",
      "Role-based access control (RBAC)",
      "Geolocation-based event discovery",
      "Budget-aware recommendation engine",
    ],
    gradient: "from-amber-500/20 via-orange-500/20 to-red-500/20",
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    role: "Software Developer Intern",
    company: "BhuExpert",
    period: "Feb – Apr 2026",
    description:
      "Full-stack real estate platform with AI-powered content pipelines and multi-tenant architecture.",
    highlights: [
      "Built MERN full-stack platform with Google Maps integration",
      "Implemented multi-tenant JWT/OAuth authentication system",
      "Developed LangGraph AI pipeline for automated property content",
      "Created Fabric.js canvas editor with Meta API publishing",
    ],
    tech: [
      "MERN",
      "Google Maps",
      "JWT/OAuth",
      "LangGraph",
      "Fabric.js",
      "Meta API",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Kweesha",
    period: "Aug – Sep 2025",
    description:
      "Marketing agency website with responsive design and optimized workflows.",
    highlights: [
      "Built responsive Next.js website with Tailwind CSS",
      "Created reusable component library for agency pages",
      "Implemented contact form workflows with email integration",
      "Deployed and optimized for production on Vercel",
    ],
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  university: "Dr. Shakuntala Misra National Rehabilitation University",
  period: "Sep 2022 – Aug 2026",
  cgpa: "7.1 / 10", // TODO: update with your actual CGPA
  secondary: "Senior Secondary (XII) — PCM + Computer Science",
  secondaryBoard: "CBSE", // TODO: update if different (CBSE, ISC, etc.)
  secondaryPeriod: "2020 – 2022",
  secondaryScore: "78%", // TODO: update with your actual score/percentage
};

export const achievements = [
  {
    title: "Hackathon Runner-Up",
    event: "Ingenuity 2024",
    description:
      "2nd place out of all participating teams. Built a magnetometer-based indoor navigation system that provides GPS-free positioning inside buildings using sensor fusion and a custom calibration algorithm.",
  },
  {
    title: "Open Source Contributor",
    event: "GSSoC 2024",
    description:
      "Contributed to GirlScript Summer of Code 2024 — submitted multiple accepted PRs across open-source repositories, including bug fixes, feature additions, and documentation improvements.",
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

// TODO: Add your actual certifications below
export const certifications: Certification[] = [
  // Example:
  // {
  //   title: "AWS Certified Developer – Associate",
  //   issuer: "Amazon Web Services",
  //   date: "Jan 2025",
  //   url: "https://...",
  // },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

/* ============================================================
   CONTENT DATA — Abhi Pandey
   ============================================================ */

export const PROFILE = {
  name: "ABHI PANDEY",
  role: "Agentic AI Engineer",
  focus: "Healthcare Systems",
  tagline: "Engineering agentic AI for the future of healthcare.",
  location: "India · Remote",
  email: "pandeyabhi142002@gmail.com",
  phone: "+91 80020 78895",
  links: {
    github: "https://github.com/abhipandey1402",
    linkedin: "https://www.linkedin.com/in/abhipandey1402/",
    portfolio: "https://heyabhi.in",
    clinizy: "https://clinizy.in",
    prepforge: "https://prepforge.space",
    resume: "/Abhi_Pandey_Resume.pdf",
  },
};

export const ABOUT_STATS = [
  { value: "3+", label: "Years shipping production systems" },
  { value: "4", label: "AI-driven platforms architected" },
  { value: "99.9%", label: "Real-time sync uptime delivered" },
];

export const EXPERIENCE = [
  {
    id: "csw",
    company: "Cloud Security Web",
    role: "Software Engineer",
    period: "02/2026 — PRESENT",
    place: "Arizona, USA · Remote",
    status: "ACTIVE",
    domain: "HEALTHCARE AI",
    summary:
      "Leading Aperio — an AI-powered product inside the Echopad platform — building agentic clinical workflows for healthcare.",
    points: [
      "Own development of Aperio: AI transcription, automated SOAP-note generation, e-prescriptions, and referral management.",
      "Design and ship AI agent systems that automate clinical workflows and drive intelligent decision-making.",
      "Architect secure REST APIs and backend services on the MERN stack for scale and maintainability.",
      "Deploy, monitor, and observe on Microsoft Azure; drive engineering excellence via PR reviews and mentoring.",
    ],
    stack: ["MERN", "AI Agents", "Azure", "REST", "LLMs"],
  },
  {
    id: "automate",
    company: "Automate Accounts",
    role: "Software Developer",
    period: "09/2025 — 02/2026",
    place: "Ontario, CA · Remote",
    status: "PAST",
    domain: "INSURTECH AUTOMATION",
    summary:
      "Built scalable, modular features for Automate Insurance and agent-based automation across legacy systems.",
    points: [
      "Developed performance-focused TypeScript features with a modular architecture.",
      "Integrated CSIO, ARS, Google services and legacy insurance systems for seamless data exchange.",
      "Built automation workflows and robust API + data-transformation layers for interoperability.",
      "Contributed AI-driven, agent-based workflows to streamline business logic.",
    ],
    stack: ["TypeScript", "Integrations", "Automation", "AI Agents"],
  },
  {
    id: "regor",
    company: "Regor Software Labs · RegorTalent",
    role: "Software Development Engineer",
    period: "07/2023 — 09/2025",
    place: "Delhi, India",
    status: "PAST",
    domain: "AI RECRUITMENT",
    summary:
      "Spearheaded the frontend of RegorTalent, an AI-driven recruitment platform, and led Atlassian support tooling.",
    points: [
      "Built RegorTalent's React + Redux + Tailwind frontend for a high-performance, responsive UX.",
      "Led Atlassian support system development — cut resolution time 30% and costs 70%.",
      "Engineered reusable components that reduced code 25% and post-deploy issues 20%.",
      "Integrated REST APIs with Axios interceptors for auth and resilient error handling.",
    ],
    stack: ["React", "Redux", "Tailwind", "Atlassian API"],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    period: "12/2022 — 09/2023",
    place: "India",
    status: "PAST",
    domain: "FULL-STACK",
    summary:
      "Delivered end-to-end MERN solutions, adapting fast to evolving requirements and exceeding client expectations.",
    points: [
      "Shipped robust backends paired with refined front-end designs across varied projects.",
      "Integrated MongoDB, Express, React and Node.js to solve complex product challenges.",
      "Met deadlines consistently in fast-moving, client-facing engagements.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
];

export const PRODUCTS = [
  {
    id: "clinizy",
    name: "Clinizy",
    kind: "FLAGSHIP · HOSPITAL MANAGEMENT SYSTEM",
    tagline: "A full hospital operating system for India's digital health stack.",
    href: "https://clinizy.in",
    hrefLabel: "clinizy.in",
    repo: "github.com/abhipandey1402/Caresync-hms",
    accent: "var(--orange)",
    glyph: "clinic",
    description:
      "My own product: an end-to-end HMS running real clinics. OPD/IPD, billing, clinical catalogs, e-prescriptions and audit logging — wired into India's ABDM health network and WhatsApp Business API for patient communication.",
    features: [
      "ABDM (Ayushman Bharat Digital Mission) integration",
      "WhatsApp Business API patient messaging",
      "OPD / IPD, billing & clinical catalog modules",
      "JWT auth, audit logs, AWS SSM-secured secrets",
    ],
    stack: ["Node.js", "Express", "React", "MongoDB", "AWS", "Docker", "Zod"],
  },
  {
    id: "aperio",
    name: "Aperio · Echopad",
    kind: "PRODUCT LEAD · CLOUD SECURITY WEB",
    tagline: "Agentic clinical intelligence inside the Echopad platform.",
    href: "https://heyabhi.in",
    hrefLabel: "in development",
    repo: null,
    accent: "var(--orange)",
    glyph: "agent",
    description:
      "The AI product I lead at Cloud Security Web. Agent systems turn raw clinical conversation into structured care: live transcription, automated SOAP notes, prescriptions, and a referral-management engine — all on a scalable MERN core.",
    features: [
      "AI medical transcription → structured SOAP notes",
      "Automated e-prescription generation",
      "Referral management system for care coordination",
      "Multi-agent workflow automation on Azure",
    ],
    stack: ["MERN", "AI Agents", "LLMs", "Azure", "REST"],
  },
  {
    id: "prepforge",
    name: "Prepforge",
    kind: "FOUNDER · AI LEETCODE COMPANION",
    tagline: "A multi-agent system that coaches your coding practice.",
    href: "https://prepforge.space",
    hrefLabel: "prepforge.space",
    repo: null,
    accent: "var(--orange)",
    glyph: "graph",
    description:
      "An AI tool that ingests your entire LeetCode history and returns LLM-driven insight — strengths, weak areas, and the next 3–5 problems to solve. Built on a LangGraph multi-agent pipeline with 99.9% real-time sync.",
    features: [
      "LangGraph + LangChain + OpenAI multi-agent engine",
      "Recommends targeted next problems from your history",
      "AWS SQS pipeline, 99.9% real-time sync uptime",
      "React + TypeScript dashboard with heatmaps & stats",
    ],
    stack: ["LangGraph", "LangChain", "OpenAI", "React", "TypeScript", "AWS SQS"],
  },
];

export const SKILLS = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java"] },
  { group: "AI & Orchestration", items: ["LangGraph", "LangChain", "OpenAI API", "LLM Agent Systems", "Workflow Automation"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind", "Material UI"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.io"] },
  { group: "Databases", items: ["MongoDB", "MySQL"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2 · S3 · SQS)", "Microsoft Azure", "Docker", "CI/CD", "Linux", "Git"] },
];

export const CERTS = [
  {
    title: "Code for GovTech — Dedicated Mentoring Program 2025",
    issuer: "Team C4GT",
    date: "OCT 2025",
    note: "Contributed to open-source projects strengthening India's Digital Public Infrastructure.",
    href: "https://dway.io/b/7fa4b077-d1e1-496b-9312-d9f1cb5e1629?pdf=1",
  },
  {
    title: "SSOC Season 2 — Social Summer of Code",
    issuer: "Social (formerly Script Foundation)",
    date: "MAY 2023",
    note: "Open-source contribution program. Credential ID 4d9f3376.",
    href: "https://certificate.givemycertificate.com/c/4d9f3376-010e-4c79-b536-5ed99c8e5de3",
  },
];

export const EDUCATION = [
  { school: "Chandigarh University", degree: "MCA — Artificial Intelligence", period: "2025 — Present" },
  { school: "Acciojob", degree: "Full-Stack Web Development Bootcamp", period: "2022 — 2023" },
  { school: "DDU Gorakhpur University", degree: "B.Com", period: "2020 — 2023" },
];

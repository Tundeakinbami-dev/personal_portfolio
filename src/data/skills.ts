export interface SkillCategory {
  id: string;
  title: string;
  disciplineBridge: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    disciplineBridge:
      "Core languages used across backend services, web interfaces, data scripts, and systems tooling.",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Go (Learning)"],
  },
  {
    id: "frontend-development",
    title: "Frontend & Desktop",
    disciplineBridge:
      "Component-driven web, desktop, and mobile interfaces with accessible structure and clear state handling.",
    items: ["React", "Next.js", "Electron", "Jetpack Compose", "HTML5", "CSS3"],
  },
  {
    id: "backend-engineering",
    title: "Backend, APIs & Practices",
    disciplineBridge:
      "Typed API boundaries, schema validation, structured persistence, and cross-functional delivery practices.",
    items: [
      "FastAPI",
      "REST APIs",
      "API Integration",
      "Pydantic",
      "SQLAlchemy",
      "Git & GitHub",
      "Linux (Ubuntu)",
      "Testing & Debugging",
    ],
  },
  {
    id: "databases",
    title: "Databases & Cloud",
    disciplineBridge:
      "Relational modelling, analytical querying, object storage, and ORM-backed application schemas.",
    items: ["SQL", "SQLite", "Prisma", "Firebase", "Cloudflare R2"],
  },
  {
    id: "artificial-intelligence",
    title: "Applied AI & RAG",
    disciplineBridge:
      "Practical AI systems combining retrieval pipelines, structured prompting, and workflow automation.",
    items: [
      "LLM Application Integration",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI-Assisted Automation",
      "Gemini",
      "Firebase AI Logic",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    disciplineBridge:
      "Network analysis, vulnerability assessment, and application security testing fundamentals.",
    items: [
      "Nmap",
      "Wireshark",
      "Suricata",
      "OWASP ZAP",
      "Vulnerability Assessment",
      "Networking Fundamentals",
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering & Tools",
    disciplineBridge:
      "Core engineering practices, environments, and collaboration workflows supporting maintainable digital products.",
    items: [
      "Git & GitHub",
      "Linux (Ubuntu)",
      "Windows",
      "Software Testing",
      "Debugging",
      "Technical Documentation",
      "Cross-Functional Collaboration",
    ],
  },
  {
    id: "data-and-domain",
    title: "Data & Domain Expertise",
    disciplineBridge:
      "Analytical decision support grounded in environmental science and built-environment technology.",
    items: [
      "Data Cleaning",
      "SQL Analysis",
      "Python (Pandas)",
      "KPI Reporting",
      "Dashboards & Visualisation",
      "Google Sheets",
      "Environmental Science",
      "PropTech & Construction Tech",
    ],
  },
];

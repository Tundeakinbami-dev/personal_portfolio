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
    items: ["Python", "JavaScript", "TypeScript", "Go"],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    disciplineBridge:
      "Component-driven user interfaces with accessible structure, responsive grids, and clear state handling.",
    items: ["React", "HTML5", "CSS3"],
  },
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    disciplineBridge:
      "Typed API boundaries, schema validation, and structured persistence layers.",
    items: ["FastAPI", "REST API Development", "Pydantic", "SQLAlchemy"],
  },
  {
    id: "databases",
    title: "Databases",
    disciplineBridge:
      "Relational modelling, analytical querying, and ORM-backed application schemas.",
    items: ["SQLite", "SQL", "Prisma"],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    disciplineBridge:
      "Practical AI systems combining retrieval pipelines, structured prompting, and workflow automation.",
    items: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "AI Application Development",
      "AI Agent Workflows",
      "Gemini",
      "AI Integration",
      "Intelligent Automation",
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    disciplineBridge:
      "Foundational engineering practices supporting maintainable, testable digital products.",
    items: [
      "Git and GitHub",
      "API Integration",
      "Application Architecture",
      "Database Modelling",
      "Software Testing",
      "Debugging",
      "Product Development",
    ],
  },
  {
    id: "technical-design",
    title: "Technical Design",
    disciplineBridge:
      "Precision drafting and spatial interpretation bridging architectural plans with digital workflows.",
    items: [
      "AutoCAD",
      "Computer-Aided Design (CAD)",
      "Technical Draughtsmanship",
      "Engineering Drawing",
    ],
  },
  {
    id: "data-and-domain",
    title: "Data & Domain Expertise",
    disciplineBridge:
      "Analytical decision support grounded in environmental science and built-environment technology.",
    items: [
      "Data Analysis",
      "Data Visualisation",
      "Operational Reporting",
      "Environmental Science",
      "Resource Management",
      "Sustainability",
      "Construction Technology",
      "PropTech",
    ],
  },
];

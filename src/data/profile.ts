export interface ProfessionalDimension {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  domain: string;
  summary: string;
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  primaryTitle: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  availability: {
    enabled: boolean;
    label: string;
    detail: string;
  };
  avatar: {
    imageSrc: string | null;
    alt: string;
    initials: string;
  };
  aboutParagraphs: string[];
  dimensions: ProfessionalDimension[];
  journeyTimeline: JourneyMilestone[];
  contact: {
    email: string;
    linkedin: string;
    githubUsername: string;
    githubUrl: string;
    xUrl: string | null;
    xHandle: string | null;
    phone: {
      enabled: boolean;
      value: string;
    };
    locationLabel: string;
    cadServiceUrl: string;
  };
  resume: {
    pdfPath: string;
    fileName: string;
    lastUpdated: string;
  };
  siteUrl: string;
}

export const profileData: ProfileConfig = {
  name: "Babatunde Abidemi Akinbami",
  shortName: "Babatunde Akinbami",
  primaryTitle:
    "Full-Stack Developer | Applied AI & Software Engineer | AutoCAD Technical Draughtsman",
  tagline:
    "Building practical AI-powered applications and intelligent technology solutions for real-world problems.",
  heroHeadline:
    "I Build Intelligent Software Solutions That Turn Ideas Into Real-World Impact.",
  heroDescription:
    "I design and develop full-stack applications, integrate AI into practical products, and explore technology-driven solutions across software, construction, property, and sustainability.",
  availability: {
    enabled: true,
    label: "Open to Engineering & Applied AI Collaborations",
    detail:
      "Editable collaboration indicator — configure role availability or consulting focus in src/data/profile.ts.",
  },
  avatar: {
    imageSrc: null, // Drop a real portrait into /public/images/profile.jpg and set "/images/profile.jpg" here.
    alt: "Portrait of Babatunde Abidemi Akinbami",
    initials: "BA",
  },
  aboutParagraphs: [
    "I am a Full-Stack Developer and Applied AI enthusiast passionate about designing, developing, and building practical technology solutions that address real-world challenges.",
    "My technical journey spans frontend and backend development, artificial intelligence, API integration, database systems, and intelligent automation.",
    "Beyond software engineering, I bring experience in AutoCAD and technical draughtsmanship, data analytics, and an academic foundation in Environmental Science and Resource Management.",
    "I am particularly interested in the intersection of AI, construction, architecture, property development, and sustainability, where technology can improve operational efficiency, transparency, and decision-making.",
    "I enjoy taking ideas from concept to implementation, understanding complex problems, designing technical solutions, and developing functional digital products.",
    "My goal is to continue growing as an engineering professional while contributing to innovative products that create meaningful impact.",
  ],
  dimensions: [
    {
      id: "software-engineering",
      title: "Software Engineering & Full-Stack Development",
      subtitle: "End-to-End Application Architecture",
      description:
        "Designing structured frontend interfaces, typed REST APIs, relational data models, and desktop or mobile software built for maintainability and clarity.",
      highlights: [
        "React, TypeScript, Next.js & Electron",
        "FastAPI, Pydantic, SQLAlchemy & Prisma",
        "API integration, testing & debugging",
      ],
    },
    {
      id: "applied-ai",
      title: "Applied AI & Intelligent Applications",
      subtitle: "LLMs, RAG & On-Device Inference",
      description:
        "Integrating language models, retrieval pipelines, and hybrid local/cloud AI architectures with explicit safety boundaries and user privacy controls.",
      highlights: [
        "Retrieval-Augmented Generation (RAG)",
        "Gemini Nano local inference & cloud fallback",
        "AI agent workflows & intelligent automation",
      ],
    },
    {
      id: "cad-built-environment",
      title: "Technical Draughtsmanship & Built Environment",
      subtitle: "AutoCAD & Construction Technology",
      description:
        "Combining AutoCAD technical drawing and architectural workflow comprehension with PropTech software designed to improve project accountability.",
      highlights: [
        "AutoCAD & engineering drawing interpretation",
        "Construction progress assurance concepts",
        "PropTech & remote investor visibility",
      ],
    },
    {
      id: "data-sustainability",
      title: "Data Analytics & Environmental Sustainability",
      subtitle: "Evidence-Driven Resource Decisions",
      description:
        "Applying SQL, Python, operational KPI tracking, and a B.Sc. in Environmental Science to translate raw operational records into actionable decisions.",
      highlights: [
        "SQL & Python reporting pipelines",
        "Agricultural & enterprise KPI analysis",
        "Environmental resource management grounding",
      ],
    },
  ],
  journeyTimeline: [
    {
      period: "2018 – 2022",
      title: "STEM Instruction, Mentoring & Environmental Science Foundation",
      domain: "Education & Environmental Science",
      summary:
        "Completed B.Sc. Environmental Science and Resource Management at NOUN (2014 – 2022) while teaching Mathematics & Physics, developing learning materials, and mentoring students at Dannycare Schools (2018 – 2021).",
    },
    {
      period: "2021 – 2023",
      title: "Operational Data Analysis & Stakeholder Communication",
      domain: "Agricultural Operations & Client Service",
      summary:
        "Managed farm analytics, feed conversion tracking, and digital operational records at Olu-mercy Farms while handling remote client communications and CRM workflows at Transquisite Consulting (Jun – Dec 2023).",
    },
    {
      period: "2024 – 2025",
      title: "Enterprise Data Analytics & Reporting Systems",
      domain: "SQL, Python & BI Reporting",
      summary:
        "Cleaned datasets, built SQL and Python dashboards, tracked KPIs, and partnered with product and operations teams at Softcom Limited.",
    },
    {
      period: "2026 – Present",
      title: "Full-Stack Software Engineering, Applied AI & PropTech",
      domain: "Software Architecture, AI & Technical Training",
      summary:
        "Building applied AI, HealthTech, cybersecurity, and PropTech software prototypes while completing peer-to-peer Software Engineering Training at 01 Edu / Learn2Earn NG (2026 – Present) and uniting software engineering with AutoCAD drafting.",
    },
  ],
  contact: {
    email: "akinbamiabidemi1@gmail.com",
    linkedin: "https://www.linkedin.com/in/akinbamitunde/",
    githubUsername: "Tundeakinbami-dev",
    githubUrl: "https://github.com/Tundeakinbami-dev",
    xUrl: null, // Optional: add your verified X profile URL when ready.
    xHandle: null,
    phone: {
      enabled: false, // Intentionally disabled by default to protect personal privacy.
      value: "",
    },
    locationLabel: "Lagos, Nigeria · Open to Remote & International Collaboration",
    cadServiceUrl: "https://higracearch.onrender.com",
  },
  resume: {
    pdfPath: "/resume/Babatunde-Abidemi-Akinbami-Resume.pdf",
    fileName: "Babatunde-Abidemi-Akinbami-Resume.pdf",
    lastUpdated: "2026",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://babatundeakinbami.dev",
};

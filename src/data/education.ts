export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  field: string;
  period: string;
  statusNote?: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  verificationUrl: string | null;
  note?: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: "noun-environmental-science",
    institution: "National Open University of Nigeria (NOUN)",
    qualification: "Bachelor of Science (B.Sc.)",
    field: "Environmental Science and Resource Management",
    period: "2014 – 2022",
    statusNote:
      "Academic foundation in environmental systems, sustainability, and resource management.",
  },
];

export const certificationEntries: CertificationEntry[] = [
  {
    id: "intro-python",
    name: "Introduction to Python",
    issuer: "DataCamp (Aug 2026)",
    verificationUrl: null,
  },
  {
    id: "prompt-engineering-basics",
    name: "Prompt Engineering Basics",
    issuer: "Coursera (2025)",
    verificationUrl: null,
  },
  {
    id: "networking-basics",
    name: "Networking Basics",
    issuer: "Cisco (Dec 2024)",
    verificationUrl: null,
  },
  {
    id: "cybersecurity-analyst",
    name: "Cybersecurity Analyst",
    issuer: "TedPrime Hub (Dec 2024)",
    verificationUrl: null,
  },
  {
    id: "intro-cybersecurity",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco (Sep 2024)",
    verificationUrl: null,
  },
  {
    id: "foundations-data",
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google / Coursera (Feb 2024)",
    verificationUrl: null,
  },
  {
    id: "google-ai-essentials",
    name: "Google AI Essentials",
    issuer: "Google",
    verificationUrl: null,
  },
];

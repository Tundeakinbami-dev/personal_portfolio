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
    field: "Environmental Science",
    period: "2020",
    statusNote:
      "Academic foundation in environmental systems, sustainability, and resource management.",
  },
];

export const certificationEntries: CertificationEntry[] = [
  {
    id: "intro-python",
    name: "Introduction to Python",
    issuer: "Coursework Certificate (Verification URL Configurable)",
    verificationUrl: null,
    note: "Add certificate verification URL in src/data/education.ts when ready.",
  },
  {
    id: "google-ai-essentials",
    name: "Google AI Essentials",
    issuer: "Google",
    verificationUrl: null,
    note: "Add certificate verification URL in src/data/education.ts when ready.",
  },
  {
    id: "foundations-data",
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google / Coursera",
    verificationUrl: null,
    note: "Add certificate verification URL in src/data/education.ts when ready.",
  },
];

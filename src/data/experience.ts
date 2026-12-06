export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  domainTag: string;
  responsibilities: string[];
  contextNote?: string;
  overlapVerificationNote?: string;
}

export const experienceMeta = {
  overlappingDatesNotice:
    "Note: Displays verified employment history only, preserving supplied employment periods as recorded on CV (some dates overlap chronologically and remain editable in src/data/experience.ts pending final verification). Structured training programmes such as Learn2Earn NG are listed separately under Professional Development & Technical Training.",
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "softcom-limited",
    organization: "Softcom Limited",
    role: "Data Analyst",
    period: "January 2024 – November 2025",
    location: "Nigeria",
    domainTag: "Enterprise Data Analytics",
    overlapVerificationNote:
      "Chronologically overlaps with Olu-mercy Farms engagement as supplied.",
    responsibilities: [
      "Collected, cleaned, and analysed datasets.",
      "Generated business insights for decision-making.",
      "Built and maintained dashboards and reports using SQL and Python.",
      "Tracked key performance indicators.",
      "Collaborated with product and operations teams.",
      "Documented data processes and findings.",
      "Used data visualisation to communicate findings to non-technical stakeholders.",
    ],
  },
  {
    id: "olumericy-farms",
    organization: "Olu-mercy Farms",
    role: "Farm Data Analyst",
    period: "October 2021 – March 2026",
    location: "Nigeria",
    domainTag: "Agricultural Data & Operations",
    overlapVerificationNote:
      "Chronologically overlaps with Softcom Limited and Transquisite Consulting dates as supplied.",
    responsibilities: [
      "Analysed feeding patterns, growth rates, and water quality.",
      "Evaluated feed conversion ratios.",
      "Recommended operational adjustments to improve cost efficiency.",
      "Designed and maintained digital operational records.",
      "Analysed sales and customer demand.",
      "Monitored disease patterns and biosecurity risks.",
      "Supported sustainability planning and production forecasting.",
      "Collaborated on technology-driven operational improvements.",
    ],
  },
  {
    id: "transquisite-consulting",
    organization: "Transquisite Consulting",
    role: "Customer Service Assistant",
    period: "June 2023 – December 2023",
    location: "Nigeria",
    domainTag: "Client Operations & CRM",
    responsibilities: [
      "Managed customer inquiries through email and live chat.",
      "Maintained a reported 95%+ customer satisfaction rate.",
      "Resolved complaints and escalated complex cases.",
      "Maintained CRM records.",
      "Identified recurring customer pain points.",
      "Recommended service improvement opportunities.",
    ],
  },
  {
    id: "dannycare-schools",
    organization: "Dannycare Schools",
    role: "Subject Teacher",
    period: "September 2018 – September 2021",
    location: "Nigeria",
    domainTag: "Instruction, Mentoring & Knowledge Transfer",
    contextNote:
      "Demonstrates structured communication, mentoring, analytical problem-solving, and technical knowledge transfer.",
    responsibilities: [
      "Delivered subject instruction.",
      "Developed supplemental learning materials.",
      "Introduced interactive problem-solving sessions.",
      "Mentored students.",
      "Supported examination preparation.",
      "Contributed to improved student performance.",
    ],
  },
];

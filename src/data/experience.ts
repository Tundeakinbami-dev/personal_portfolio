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
    "Note: Displays verified employment history as recorded on CV (Transquisite Consulting's June–December 2023 engagement overlaps chronologically with Olu-mercy Farms). Structured training programmes such as 01 Edu / Learn2Earn NG are listed separately under Professional Development & Technical Training.",
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "softcom-limited",
    organization: "Softcom Limited",
    role: "Data Analyst",
    period: "January 2024 – December 2025",
    location: "Nigeria",
    domainTag: "Enterprise Data Analytics",
    responsibilities: [
      "Collected, cleaned, and analysed datasets to produce actionable business insights.",
      "Built SQL- and Python-based reports and dashboards to monitor KPIs.",
      "Documented analytical methods and presented findings to non-technical product and operations stakeholders.",
      "Generated business insights supporting operational and product decision-making.",
    ],
  },
  {
    id: "olumericy-farms",
    organization: "Olu-mercy Farms",
    role: "Farm Manager",
    period: "October 2021 – December 2023",
    location: "Nigeria",
    domainTag: "Agricultural Operations & Analytics",
    overlapVerificationNote:
      "Chronologically overlaps with Transquisite Consulting engagement (Jun – Dec 2023) as supplied.",
    responsibilities: [
      "Analysed feeding patterns, growth rates, water quality, and feed-conversion trends to support production decisions and cost control.",
      "Maintained digital stock, sales, and operational records.",
      "Supported harvest planning, production forecasting, and biosecurity monitoring.",
      "Evaluated operational performance and collaborated on technology-driven improvements.",
    ],
  },
  {
    id: "transquisite-consulting",
    organization: "Transquisite Consulting",
    role: "Remote Customer Care Virtual Assistant",
    period: "June 2023 – December 2023",
    location: "Remote · Nigeria",
    domainTag: "Client Operations & CRM",
    responsibilities: [
      "Managed email and live-chat enquiries, maintaining a reported customer satisfaction rate above 95%.",
      "Resolved and escalated complex customer complaints.",
      "Maintained CRM records and prepared structured follow-ups.",
      "Identified recurring service issues and recommended improvement opportunities.",
    ],
  },
  {
    id: "dannycare-schools",
    organization: "Dannycare Schools",
    role: "Subject Teacher (Mathematics and Physics)",
    period: "September 2018 – September 2021",
    location: "Nigeria",
    domainTag: "STEM Instruction & Mentoring",
    contextNote:
      "Demonstrates structured communication, mentoring, analytical problem-solving, and technical knowledge transfer.",
    responsibilities: [
      "Delivered Mathematics and Physics instruction and developed supplementary learning materials.",
      "Led interactive problem-solving sessions.",
      "Mentored learners and supported examination preparation.",
      "Contributed to improved student academic performance.",
    ],
  },
];

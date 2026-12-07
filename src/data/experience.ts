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
    "Note: Displays verified employment history as recorded on CV. Structured training programmes such as 01 Edu / Learn2Earn NG are listed separately under Professional Development & Technical Training.",
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "olumericy-farms",
    organization: "Olu-mercy Farms",
    role: "Farm Manager",
    period: "October 2021 – December 2025",
    location: "Nigeria",
    domainTag: "Agricultural Operations & Analytics",
    responsibilities: [
      "Analysed feeding patterns, growth rates, water quality, and feed-conversion trends to support production decisions and cost control.",
      "Maintained digital stock, sales, and operational records.",
      "Supported harvest planning, production forecasting, and biosecurity monitoring.",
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
    ],
  },
];

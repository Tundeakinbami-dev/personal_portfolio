export interface TrainingEntry {
  id: string;
  organization: string;
  programme: string;
  period: string;
  category: string;
  description: string;
  integrityNote: string;
}

export const trainingSectionMeta = {
  eyebrow: "07 // Professional Development & Technical Training",
  title: "Professional Development & Technical Training",
  description:
    "Structured software engineering training and hands-on technical development distinct from formal employment history.",
};

export const trainingEntries: TrainingEntry[] = [
  {
    id: "learn2earn-ng-training",
    organization: "Learn2Earn NG",
    programme: "Software Engineering Training",
    period: "February 2026 – Present",
    category: "Learning Academy · Structured Technical Development",
    description:
      "Structured software engineering learning and practical technical development focused on strengthening software design, engineering fundamentals, and applied project implementation.",
    integrityNote:
      "Presented strictly as structured learning and technical training—not as employment, a job title, or an awarded academy certification.",
  },
];

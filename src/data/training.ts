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
  eyebrow: "06 // Professional Development & Technical Training",
  title: "Professional Development & Technical Training",
  description:
    "Structured software engineering training and hands-on technical development distinct from formal employment history.",
};

export const trainingEntries: TrainingEntry[] = [
  {
    id: "learn2earn-ng-training",
    organization: "01 Edu / Learn2Earn NG",
    programme: "Software Engineering Training",
    period: "2026 – Present",
    category: "Peer-to-Peer Academy · Project-Based Training",
    description:
      "Peer-to-peer, project-based software engineering programme covering Go, algorithms, systems programming, and collaborative development.",
    integrityNote:
      "Presented strictly as structured professional training—not as employment, a job title, or an awarded academy certification.",
  },
];

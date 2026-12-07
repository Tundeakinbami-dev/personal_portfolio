export type CadCategory =
  | "All"
  | "Architectural Drawings"
  | "Floor Plans"
  | "Technical Drawings"
  | "CAD Screenshots"
  | "Engineering Drawing Samples";

export interface CadDrawingItem {
  id: string;
  title: string;
  category: Exclude<CadCategory, "All">;
  description: string;
  workflowTools: string[];
  imageSrc: string | null;
  fullSizeSrc: string | null;
  status: "Supplied" | "Awaiting Supplied Asset";
  scaleOrMetadata: string;
}

export interface CadCapability {
  title: string;
  description: string;
}

export const cadConfig = {
  sectionTitle: "Technical Draughtsmanship & CAD Design",
  serviceWebsiteUrl: "https://higracearch.onrender.com",
  serviceCtaLabel: "Request Architectural & CAD Services",
  serviceDescription:
    "Explore architectural drafting services or submit a project brief through the dedicated architectural portal.",
  authenticityNotice:
    "Authentic Asset Policy: All drawings displayed below are genuine AutoCAD architectural sheets supplied by Babatunde Abidemi Akinbami, exported from original DWG/PDF project plots.",
};

export const cadCapabilities: CadCapability[] = [
  {
    title: "AutoCAD Drafting",
    description:
      "2D technical drafting with structured layer conventions, dimensioning, and annotation clarity.",
  },
  {
    title: "Computer-Aided Design (CAD)",
    description:
      "Translating spatial briefs and architectural requirements into precise digital drawings.",
  },
  {
    title: "Technical Drawing & Representation",
    description:
      "Producing clean engineering and architectural representations suitable for review and coordination.",
  },
  {
    title: "Drawing Interpretation",
    description:
      "Reading floor plans, sections, and technical sheets to bridge physical construction with software tools.",
  },
  {
    title: "CAD-Based Design Workflows",
    description:
      "Organising revisions, title blocks, plot layouts, and multidisciplinary handoff packages.",
  },
];

export const cadCategories: CadCategory[] = [
  "All",
  "Floor Plans",
  "Architectural Drawings",
  "Technical Drawings",
];

export const cadGalleryItems: CadDrawingItem[] = [
  {
    id: "residential-first-floor-2026",
    title: "Proposed Residential Building — First Floor Plan",
    category: "Floor Plans",
    description:
      "Detailed first-floor architectural plan drafted in AutoCAD featuring three bedrooms, en-suite WC & baths, gym, private lounge, upper lobby, verandahs, sectional callouts (M-M, N-N), and full millimeter dimensioning.",
    workflowTools: [
      "AutoCAD",
      "Floor Plan Drafting",
      "Millimeter Dimensioning",
      "Section Callouts",
    ],
    imageSrc: "/images/cad/residential-first-floor-2026.png",
    fullSizeSrc: "/images/cad/residential-first-floor-2026.png",
    status: "Supplied",
    scaleOrMetadata: "Scale 1:100 · Sheet 04/16 · Sept 2026",
  },
  {
    id: "commercial-floor-plan-2021",
    title: "Proposed Commercial Building — Multi-Shop Floor Plan",
    category: "Architectural Drawings",
    description:
      "Commercial retail layout prepared for HG & Tee Architectural Designs & Constructions showing three shop bays, shared toilet facility, front and side terraces, external stairwell, structural column grid, and cross-section lines.",
    workflowTools: [
      "AutoCAD",
      "Commercial Layout",
      "Column Grid & Hatching",
      "PDF Plot Layout",
    ],
    imageSrc: "/images/cad/commercial-floor-plan-2021.png",
    fullSizeSrc: "/images/cad/commercial-floor-plan-2021.png",
    status: "Supplied",
    scaleOrMetadata: "Scale 1:100 · Sheet 04/10 · Nov 2021",
  },
  {
    id: "typical-first-floor-2022",
    title: "Typical First Floor Plan (Units A–D) — Sections X-X & Y-Y",
    category: "Technical Drawings",
    description:
      "Multi-unit typical upper floor drawing featuring paired en-suite bedrooms with walk-in closets, private lounge, library, stair hall, verandah head-beam annotation, and orthogonal X-X / Y-Y section references.",
    workflowTools: [
      "AutoCAD",
      "Technical Drafting",
      "Layer Standards",
      "Title Block & Notes",
    ],
    imageSrc: "/images/cad/typical-first-floor-2022.png",
    fullSizeSrc: "/images/cad/typical-first-floor-2022.png",
    status: "Supplied",
    scaleOrMetadata: "Scale 1:100 · Sheet 05/16 · Aug 2022",
  },
];

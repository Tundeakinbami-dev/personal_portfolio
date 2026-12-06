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
    "Authentic Asset Policy: Only genuine drawings supplied by Babatunde Abidemi Akinbami are displayed here. Until original CAD exports or drawing images are placed in public/images/cad/ and linked in src/data/cad.ts, slots clearly indicate that original assets are pending upload.",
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
  "Architectural Drawings",
  "Floor Plans",
  "Technical Drawings",
  "CAD Screenshots",
  "Engineering Drawing Samples",
];

export const cadGalleryItems: CadDrawingItem[] = [
  {
    id: "slot-architectural-elevation",
    title: "Architectural Drawing Slot",
    category: "Architectural Drawings",
    description:
      "Reserved slot for supplied architectural elevation or site layout drawing. Add your exported PNG/JPG/WebP in public/images/cad/ and configure src/data/cad.ts.",
    workflowTools: ["AutoCAD", "Layer Management", "Plot Layout"],
    imageSrc: null,
    fullSizeSrc: null,
    status: "Awaiting Supplied Asset",
    scaleOrMetadata: "Slot 01 · Architectural Sheet",
  },
  {
    id: "slot-floor-plan",
    title: "Floor Plan Layout Slot",
    category: "Floor Plans",
    description:
      "Reserved slot for supplied residential or commercial floor plan with room scheduling and dimensional annotations.",
    workflowTools: ["AutoCAD", "Dimensioning", "Spatial Planning"],
    imageSrc: null,
    fullSizeSrc: null,
    status: "Awaiting Supplied Asset",
    scaleOrMetadata: "Slot 02 · Floor Plan",
  },
  {
    id: "slot-technical-detail",
    title: "Technical Detail Drawing Slot",
    category: "Technical Drawings",
    description:
      "Reserved slot for supplied construction detail, section callout, or technical specification drawing.",
    workflowTools: ["AutoCAD", "Technical Drafting", "Standards"],
    imageSrc: null,
    fullSizeSrc: null,
    status: "Awaiting Supplied Asset",
    scaleOrMetadata: "Slot 03 · Detail Sheet",
  },
  {
    id: "slot-cad-workspace",
    title: "CAD Workspace & Layer Structure Slot",
    category: "CAD Screenshots",
    description:
      "Reserved slot for an authentic AutoCAD viewport screenshot demonstrating layer organization and drafting discipline.",
    workflowTools: ["AutoCAD", "CAD Workflow", "Revision Control"],
    imageSrc: null,
    fullSizeSrc: null,
    status: "Awaiting Supplied Asset",
    scaleOrMetadata: "Slot 04 · Workspace Capture",
  },
  {
    id: "slot-engineering-sample",
    title: "Engineering Drawing Sample Slot",
    category: "Engineering Drawing Samples",
    description:
      "Reserved slot for supplied engineering geometry, orthographic projection, or schematic layout drawing.",
    workflowTools: ["Engineering Drawing", "CAD", "Annotation"],
    imageSrc: null,
    fullSizeSrc: null,
    status: "Awaiting Supplied Asset",
    scaleOrMetadata: "Slot 05 · Engineering Sheet",
  },
];

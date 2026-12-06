export interface ArchitectureDiagramStep {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  category: string;
  summary: string;
  practices: string[];
}

export const ragPipelineSteps: ArchitectureDiagramStep[] = [
  {
    id: "upload",
    title: "Document Upload",
    subtitle: "Ingestion & Validation",
    detail: "Type checks, file size bounds, and source metadata capture.",
  },
  {
    id: "extract",
    title: "Text Extraction",
    subtitle: "Parser Layer",
    detail: "Extracts structured text from PDFs, docs, and notes.",
  },
  {
    id: "clean",
    title: "Cleaning",
    subtitle: "Normalization",
    detail: "Removes noise, fixes encoding, and preserves section headers.",
  },
  {
    id: "chunk",
    title: "Chunking",
    subtitle: "Semantic Splits",
    detail: "Overlapping token windows with document and page metadata.",
  },
  {
    id: "embed",
    title: "Embeddings",
    subtitle: "Vector Encoding",
    detail: "Maps text chunks into dense semantic vectors.",
  },
  {
    id: "vectordb",
    title: "Vector Database",
    subtitle: "Indexed Store",
    detail: "Stores chunk vectors alongside filterable source attributes.",
  },
  {
    id: "retrieve",
    title: "Similarity Retrieval",
    subtitle: "Top-K Search",
    detail: "Matches query vector to highest-relevance document passages.",
  },
  {
    id: "context",
    title: "Context Assembly",
    subtitle: "Prompt Grounding",
    detail: "Orders retrieved chunks within token limits with source tags.",
  },
  {
    id: "llm",
    title: "LLM",
    subtitle: "Grounded Synthesis",
    detail: "Generates an answer constrained to supplied context.",
  },
  {
    id: "response",
    title: "Response",
    subtitle: "Verified Output",
    detail: "Returns answer with traceable citations and fallback handling.",
  },
];

export const fullStackFlowSteps: ArchitectureDiagramStep[] = [
  {
    id: "ui",
    title: "User Interface",
    subtitle: "React / Next.js / TypeScript",
    detail: "Accessible components, client validation, optimistic feedback, and theme-aware layouts.",
  },
  {
    id: "api",
    title: "API Layer",
    subtitle: "FastAPI / Next.js Routes",
    detail: "Schema-validated endpoints (Pydantic / Zod), auth checks, rate awareness, and clean error contracts.",
  },
  {
    id: "logic",
    title: "Business Logic",
    subtitle: "Domain & AI Services",
    detail: "Deterministic safety rules, AI orchestration, permission checks, and workflow state transitions.",
  },
  {
    id: "data",
    title: "Database / External Services",
    subtitle: "SQL / Prisma / R2 / LLMs",
    detail: "Relational persistence (SQLite/SQL), object storage (Cloudflare R2), and model providers.",
  },
  {
    id: "response",
    title: "Response",
    subtitle: "Typed Payload & Observability",
    detail: "Predictable JSON contracts, graceful degradation, and structured status reporting.",
  },
];

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    id: "frontend-backend",
    title: "Frontend & Backend Separation",
    category: "Application Architecture",
    summary:
      "Clear interface contracts between UI state and backend domain logic so features remain testable and independent.",
    practices: [
      "Strict TypeScript across UI components and API payloads",
      "Server-side schema validation with Pydantic or Zod",
      "Predictable error envelopes instead of silent failures",
    ],
  },
  {
    id: "rest-api-db",
    title: "REST API Design & Database Modelling",
    category: "Backend & Persistence",
    summary:
      "Resource-oriented endpoints paired with normalized relational schemas using SQLAlchemy, Prisma, and SQL.",
    practices: [
      "Explicit foreign-key integrity and audit timestamps",
      "Clear separation of DTO schemas from persistence models",
      "Indexed lookup paths for operational reporting queries",
    ],
  },
  {
    id: "ai-rag-llm",
    title: "AI Application & RAG Architecture",
    category: "Applied AI",
    summary:
      "Treating LLMs as bounded components inside deterministic software pipelines rather than unguarded black boxes.",
    practices: [
      "Decoupled ingestion, chunking, retrieval, and generation stages",
      "Hybrid local inference (Gemini Nano) with consented cloud fallback",
      "Deterministic safety checks executed independently of LLM output",
    ],
  },
  {
    id: "auth-storage-security",
    title: "Auth, Cloud Storage & Privacy Controls",
    category: "Security & Trust",
    summary:
      "Role-based access boundaries, environment-isolated secrets, and consent-first handling of media and health telemetry.",
    practices: [
      "RBAC scoping for multi-party platforms like ProjiVue",
      "Signed object storage workflows (Cloudflare R2)",
      "Zero client-exposed API keys and explicit Privacy Centre controls",
    ],
  },
  {
    id: "data-testing-scale",
    title: "Data Workflows, Testing & Maintainable Growth",
    category: "Quality & Evolution",
    summary:
      "Building clean data pipelines and modular codebases that validate assumptions early without premature over-engineering.",
    practices: [
      "SQL & Python data cleaning and KPI verification",
      "Input validation, edge-case guards, and systematic debugging",
      "Modular architecture ready to scale incrementally when validated",
    ],
  },
];

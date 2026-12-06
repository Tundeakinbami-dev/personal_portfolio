export type ProjectClassification =
  | "Personal Project"
  | "Learning & R&D Project"
  | "Product Concept"
  | "Experimental Prototype";

export type ProjectCategoryFilter =
  | "All"
  | "Applied AI"
  | "Desktop & Systems"
  | "HealthTech & Mobile"
  | "PropTech & Construction"
  | "Workflow Automation"
  | "RAG & Document AI";

export interface ProjectLink {
  label: string;
  url: string | null;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export interface ArchitectureNode {
  layer: string;
  component: string;
  responsibility: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  filterGroups: Exclude<ProjectCategoryFilter, "All">[];
  classification: ProjectClassification;
  status: string;
  shortDescription: string;
  problemStatement: string;
  targetUsers: string[];
  proposedSolution: string;
  role: string;
  technicalArchitectureSummary: string;
  architectureFlow: ArchitectureNode[];
  techStack: string[];
  implementedFeatures: string[];
  plannedFeatures: string[];
  engineeringChallenges: string[];
  implementationDecisions: string[];
  privacyAndSafetyNotes?: string[];
  screenshotNote: string;
  mockupVariant: "focustellisense" | "telehealth" | "projivue" | "autosettle" | "rag";
  github: ProjectLink;
  liveDemo: ProjectLink;
  lessonsLearned: string[];
  futureImprovements: string[];
  featured: boolean;
}

export interface AdditionalProjectItem {
  id: string;
  name: string;
  category: string;
  classification: ProjectClassification;
  status: string;
  summary: string;
  focusAreas: string[];
  techNotes: string;
  repositoryPlaceholder: string;
}

export const projectFilterCategories: ProjectCategoryFilter[] = [
  "All",
  "Applied AI",
  "Desktop & Systems",
  "HealthTech & Mobile",
  "PropTech & Construction",
  "Workflow Automation",
  "RAG & Document AI",
];

export const featuredProjects: ProjectItem[] = [
  {
    slug: "focustellisense-ai",
    name: "FocusTellisense AI",
    category: "AI | Desktop Software | Personal Wellbeing | Safety Technology",
    filterGroups: ["Applied AI", "Desktop & Systems"],
    classification: "Personal Project",
    status: "In Active Development (Desktop Core Implemented; Python Backend Planned)",
    shortDescription:
      "A hybrid personal wellbeing and safety desktop application helping users monitor relevant physiological signals, maintain deep focus, and access safety-related check-in assistance.",
    problemStatement:
      "Knowledge workers and solo operators often use fragmented timers, wellness prompts, and safety tools that either harvest sensitive telemetry in the cloud or lack structured check-in safeguards.",
    targetUsers: [
      "Remote professionals and software engineers managing sustained deep-work sessions",
      "Individuals seeking structured wellbeing awareness alongside personal safety check-ins",
      "Privacy-conscious desktop users requiring transparent local control over sensor data",
    ],
    proposedSolution:
      "An Electron + React + TypeScript desktop workspace combining focus cadence management (FocusSense), automated safety check-ins (Sentinel), physiological signal integration (SmartSense via SmartSpectra Node SDK), and an explicit Privacy Centre.",
    role: "Creator, Product Architect & Full-Stack Desktop Developer — responsible for application architecture, React/TypeScript UI workflows, IPC design, SDK integration exploration, and privacy controls.",
    technicalArchitectureSummary:
      "Desktop shell powered by Electron separating renderer UI (React + TypeScript) from privileged main-process bridges and SmartSpectra Node SDK hooks, with a planned Python sidecar/service for extended signal analytics and hybrid local/cloud AI orchestration.",
    architectureFlow: [
      {
        layer: "Desktop Renderer (UI)",
        component: "React + TypeScript Workspace",
        responsibility:
          "FocusSense timer, Sentinel check-in states, SmartSense live indicators, and Privacy Centre toggles.",
      },
      {
        layer: "Electron Preload & Main",
        component: "Context-Isolated IPC Bridge",
        responsibility:
          "Enforces least-privilege access between UI controls, local storage, and native/SDK integrations.",
      },
      {
        layer: "Physiological SDK Layer",
        component: "SmartSpectra Node SDK",
        responsibility:
          "Captures and exposes breathing and cardiovascular metric streams subject to user consent.",
      },
      {
        layer: "Planned AI & Analytics Service",
        component: "Python Backend + Hybrid AI (Planned)",
        responsibility:
          "Future local/cloud inference pipeline for adaptive focus insights and anomaly-aware check-in prompts.",
      },
    ],
    techStack: [
      "Electron",
      "React",
      "TypeScript",
      "SmartSpectra Node SDK",
      "Python (Planned Backend)",
      "Hybrid Local / Cloud AI (Evolving)",
    ],
    implementedFeatures: [
      "Desktop application shell and modular UI views (FocusSense, Sentinel, SmartSense, Privacy Centre)",
      "FocusSense session timer and structured work/rest cadence workflows",
      "Sentinel safety check-in interface and escalation workflow structure",
      "Privacy Centre controls governing sensor permissions and telemetry boundaries",
      "SmartSpectra Node SDK integration groundwork for breathing and cardiovascular metrics",
    ],
    plannedFeatures: [
      "Dedicated Python backend service integration for signal post-processing and trend analysis",
      "Evolving hybrid local and cloud AI insight generation",
      "Automated multi-channel Sentinel alert dispatch after missed check-ins",
    ],
    engineeringChallenges: [
      "Maintaining responsive desktop UI while isolating native SDK calls across Electron main/renderer boundaries",
      "Designing consent-first physiological telemetry flows so monitoring never runs opaquely",
      "Balancing low-overhead local execution with future Python service communication",
    ],
    implementationDecisions: [
      "Chose Electron + TypeScript to deliver a cohesive cross-platform desktop UI alongside Node-compatible SDK integration.",
      "Built the Privacy Centre as a first-class architectural module rather than an afterthought settings page.",
      "Separated the planned Python intelligence layer behind explicit service contracts so desktop core features stay usable independently.",
    ],
    privacyAndSafetyNotes: [
      "All physiological signal monitoring is gated by explicit user consent inside the Privacy Centre.",
      "Clearly separates implemented desktop workflows from planned Python and AI capabilities.",
    ],
    screenshotNote:
      "Interactive system architecture & desktop interface wireframe preview rendered below; real application screenshots can be attached via public/images/projects/.",
    mockupVariant: "focustellisense",
    github: {
      label: "GitHub Repository",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Repository link placeholder — configure in src/data/projects.ts when public.",
    },
    liveDemo: {
      label: "Desktop Release",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Desktop build in active development — release link pending.",
    },
    lessonsLearned: [
      "Strict Electron IPC boundaries prevent fragile coupling between UI state and hardware/SDK modules.",
      "Separating implemented features from roadmap capabilities builds trust with technical reviewers.",
    ],
    futureImprovements: [
      "Complete Python FastAPI/IPC sidecar integration for historical physiological trend summaries",
      "Add end-to-end automated tests for Sentinel timeout and recovery state machines",
    ],
    featured: true,
  },
  {
    slug: "focus-telehealth-ai",
    name: "Focus Telehealth AI",
    category: "AI | HealthTech | Android Development",
    filterGroups: ["Applied AI", "HealthTech & Mobile"],
    classification: "Product Concept",
    status: "Architecture & Mobile Prototype Concept (Non-Diagnostic)",
    shortDescription:
      "An Android-based AI-assisted health technology concept exploring accessible health information, physiological measurement interpretation, and responsible guidance with on-device inference.",
    problemStatement:
      "Many mobile health assistants transmit sensitive user symptoms directly to remote cloud LLMs without clear safety guardrails, offline resilience, or deterministic emergency red-flag handling.",
    targetUsers: [
      "Individuals seeking accessible, understandable summaries of personal health context",
      "Users in bandwidth-constrained environments who benefit from on-device AI capability",
      "Health-tech product teams exploring responsible, non-diagnostic AI guardrails",
    ],
    proposedSolution:
      "A native Kotlin & Jetpack Compose Android architecture combining SmartSpectra physiological inputs, Gemini Nano on-device inference via Firebase AI Logic, structured cloud fallback (Gemini 2.5 Flash), user-consented summaries, and deterministic emergency red-flag detection independent of AI output.",
    role: "Mobile Product Architect & Android Developer — designing the Kotlin/Compose flows, local-first AI routing strategy, consent summaries, and deterministic safety boundary layer.",
    technicalArchitectureSummary:
      "Privacy-first Android pipeline: physiological signals and user queries first pass through a deterministic emergency red-flag rule engine before any generative model invocation, then route to on-device Gemini Nano with optional consented Gemini 2.5 Flash cloud fallback.",
    architectureFlow: [
      {
        layer: "Android UI Layer",
        component: "Kotlin + Jetpack Compose",
        responsibility:
          "Accessible triage intake, consent prompts, SmartSpectra capture UI, and structured summary cards.",
      },
      {
        layer: "Deterministic Safety Layer",
        component: "Independent Red-Flag Guardrail",
        responsibility:
          "Evaluates critical symptom indicators deterministically outside the LLM to surface urgent care guidance immediately.",
      },
      {
        layer: "Primary Local AI",
        component: "Gemini Nano (On-Device)",
        responsibility:
          "Handles private, low-latency, offline-capable interpretation without sending raw context off-device.",
      },
      {
        layer: "Consented Cloud Fallback",
        component: "Firebase AI Logic + Gemini 2.5 Flash",
        responsibility:
          "Activated only with explicit user consent when deeper reasoning exceeds on-device model capacity.",
      },
    ],
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase AI Logic",
      "Gemini Nano",
      "Gemini 2.5 Flash",
      "SmartSpectra SDK",
    ],
    implementedFeatures: [
      "Native Android UI concept in Kotlin and Jetpack Compose",
      "Privacy-first local vs. cloud inference routing design",
      "User-consented health summary workflow structure",
      "Deterministic red-flag safety boundary architecture independent of LLM responses",
    ],
    plannedFeatures: [
      "Full clinical usability review and structured evaluation datasets",
      "Expanded SmartSpectra measurement calibration and longitudinal history export",
    ],
    engineeringChallenges: [
      "Ensuring probabilistic LLM output can never suppress or delay urgent emergency care directives",
      "Handling device capability variance for Gemini Nano on-device inference",
      "Communicating model limitations clearly so users never mistake educational guidance for diagnosis",
    ],
    implementationDecisions: [
      "Placed deterministic red-flag rules upstream of AI inference so emergency escalation is 100% independent of model behavior.",
      "Prioritized Gemini Nano local inference by default, requiring explicit consent before engaging cloud Gemini 2.5 Flash fallback.",
    ],
    privacyAndSafetyNotes: [
      "IMPORTANT: Focus Telehealth AI is an exploratory health technology concept and is NOT a clinically validated diagnostic product or medical device.",
      "Emergency red-flag handling operates deterministically and independently of generative AI responses.",
      "Cloud fallback requires explicit user consent.",
    ],
    screenshotNote:
      "Mobile architecture & safety boundary flow illustrated below; prototype screens configurable in src/data/projects.ts.",
    mockupVariant: "telehealth",
    github: {
      label: "GitHub Repository",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Repository link placeholder — configure in src/data/projects.ts when published.",
    },
    liveDemo: {
      label: "Concept Preview",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Exploratory Android concept — not deployed for public clinical use.",
    },
    lessonsLearned: [
      "Safety-critical domains require deterministic logic around AI systems, not prompts alone.",
      "Hybrid local/cloud inference aligns privacy protection with mobile connectivity realities.",
    ],
    futureImprovements: [
      "Add structured FHIR-compatible export formatting for user-consented summaries",
      "Benchmark on-device inference latency across mid-range Android devices",
    ],
    featured: true,
  },
  {
    slug: "projivue",
    name: "ProjiVue",
    category: "PropTech | Construction Technology | AI",
    filterGroups: ["PropTech & Construction", "Applied AI"],
    classification: "Personal Project",
    status: "In Development (Architecture & Core Workflows Defined)",
    shortDescription:
      "A construction assurance platform helping diaspora and remote property investors monitor construction progress, verify site evidence, and strengthen accountability with contractors.",
    problemStatement:
      "Diaspora and remote property investors frequently fund residential or commercial builds from afar, relying on informal messaging apps, undated photos, and opaque expense summaries—leading to mistrust, budget drift, and unverifiable project milestones.",
    targetUsers: [
      "Diaspora and remote property owners financing construction projects",
      "Site engineers, quantity surveyors, and contractors submitting milestone proof",
      "Project supervisors reviewing expenses against physical site progress",
    ],
    proposedSolution:
      "A web-based construction assurance system combining timestamped and geotagged site evidence stored in Cloudflare R2, structured milestone tracking, expense logs, role-based access control, and AI-assisted evidence analysis.",
    role: "Founder & Full-Stack Product Engineer — bridging domain understanding from AutoCAD/built-environment workflows with web architecture, object storage, and AI verification concepts.",
    technicalArchitectureSummary:
      "Role-scoped web client communicating with a structured API layer that validates milestone submissions, stores immutable site media in Cloudflare R2 object storage, logs financial disbursements, and runs AI-assisted analysis on uploaded progress evidence.",
    architectureFlow: [
      {
        layer: "Role-Based Web Client",
        component: "Owner / Contractor / Reviewer Portals",
        responsibility:
          "Separates contractor evidence uploads from investor milestone approvals and expense audits.",
      },
      {
        layer: "API & RBAC Layer",
        component: "Milestone & Ledger Endpoints",
        responsibility:
          "Enforces role permissions, links expenses to milestones, and validates geolocation/timestamp metadata.",
      },
      {
        layer: "Media Object Storage",
        component: "Cloudflare R2",
        responsibility:
          "Stores high-resolution site photos, inspection media, and technical drawings via signed upload URLs.",
      },
      {
        layer: "AI Evidence Assistant",
        component: "Vision / Multimodal AI Integration",
        responsibility:
          "Assists owners by summarizing stage progress and flagging inconsistencies between claimed milestones and visual evidence.",
      },
    ],
    techStack: [
      "Web Application Technologies (React / TypeScript / Next.js)",
      "Cloudflare R2",
      "Role-Based Access Control (RBAC)",
      "AI Integration",
      "Relational Data Modelling",
    ],
    implementedFeatures: [
      "Domain data model covering projects, milestones, evidence records, and expense tracking",
      "Role-based access structure separating investor, contractor, and supervisor responsibilities",
      "Cloudflare R2 media storage integration pattern for construction photos and documents",
      "Timestamped and geotagged evidence verification workflow design",
    ],
    plannedFeatures: [
      "Automated AI-assisted visual progress comparison across milestone snapshots",
      "CAD drawing overlay / floor-plan pin mapping for site inspection photos",
      "Multi-currency milestone ledger export for diaspora owners",
    ],
    engineeringChallenges: [
      "Preventing stale or recycled photos from passing as new milestone evidence without harming field usability on slow networks",
      "Designing clear, tamper-evident audit trails linking financial expenses to physical construction stages",
    ],
    implementationDecisions: [
      "Selected Cloudflare R2 for cost-predictable media storage without punitive egress fees for image-heavy construction logs.",
      "Structured all expenses around explicit construction milestones rather than generic flat spreadsheets.",
    ],
    screenshotNote:
      "PropTech construction assurance workflow illustrated below; product screenshots can be added in src/data/projects.ts.",
    mockupVariant: "projivue",
    github: {
      label: "GitHub Repository",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Repository link placeholder — configure in src/data/projects.ts.",
    },
    liveDemo: {
      label: "Live Platform",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Platform currently in development — no public production deployment claimed.",
    },
    lessonsLearned: [
      "Domain insight from technical draughtsmanship directly sharpens how construction milestones and evidence should be structured in software.",
    ],
    futureImprovements: [
      "Offline-first mobile upload queue for low-connectivity construction sites",
      "Integration with AutoCAD sheet references so site photos tie to specific drawing zones",
    ],
    featured: true,
  },
  {
    slug: "autosettle-ai",
    name: "AutoSettle AI",
    category: "Applied AI | Intelligent Automation | Workflow Concept",
    filterGroups: ["Applied AI", "Workflow Automation"],
    classification: "Product Concept",
    status: "Concept & Active Exploration (Architecture Defined; Implementation Configurable)",
    shortDescription:
      "An applied AI and intelligent automation concept exploring structured settlement, verification, and exception-handling workflows with auditable human-in-the-loop checkpoints.",
    problemStatement:
      "Multi-party operational and financial settlement workflows often rely on manual spreadsheet reconciliation and ad-hoc message threads, creating delays, inconsistent audit trails, and avoidable human errors.",
    targetUsers: [
      "Operations teams and coordinators reconciling multi-step obligations or milestones",
      "Technical builders exploring deterministic rule engines paired with AI-assisted document matching",
    ],
    proposedSolution:
      "A structured workflow engine separating deterministic validation rules and ledger state transitions from optional AI-assisted document parsing and discrepancy flagging, ensuring every automated step remains inspectable.",
    role: "Product Concept Architect & Full-Stack Builder — defining system boundaries, state transition rules, audit logging structure, and editable specification.",
    technicalArchitectureSummary:
      "Layered workflow pipeline combining typed API ingestion, deterministic state validation, AI-assisted classification/matching (proposed), and immutable audit logging with human sign-off gates.",
    architectureFlow: [
      {
        layer: "1. Event & Record Intake",
        component: "Typed Schema Validator",
        responsibility:
          "Validates incoming settlement requests, supporting records, and party identifiers before processing.",
      },
      {
        layer: "2. Deterministic Rule Engine",
        component: "State & Policy Evaluator",
        responsibility:
          "Applies explicit arithmetic, eligibility, and threshold rules independently of generative AI.",
      },
      {
        layer: "3. AI Assistance Layer (Proposed)",
        component: "LLM / Document Matcher",
        responsibility:
          "Extracts structured fields from unstructured receipts or notes and highlights potential mismatches for review.",
      },
      {
        layer: "4. Audit & Approval Ledger",
        component: "Relational Store + Review Queue",
        responsibility:
          "Records state transitions, reviewer decisions, and traceable rationale before final settlement action.",
      },
    ],
    techStack: [
      "Python",
      "FastAPI (Planned / Exploratory)",
      "TypeScript",
      "SQL / Relational Modelling",
      "AI Workflow Integration",
    ],
    implementedFeatures: [
      "Core problem framing and deterministic-first workflow architecture design",
      "Structured state-machine and audit-trail data model concepts",
      "Clear separation between rule-based settlement logic and AI-assisted extraction",
    ],
    plannedFeatures: [
      "Interactive prototype API for automated matching and exception queues",
      "Document extraction integration for invoice/receipt reconciliation",
      "Automated test suite covering edge-case state transitions and rollback safety",
    ],
    engineeringChallenges: [
      "Preventing probabilistic AI outputs from directly mutating financial or settlement balances without deterministic checks",
      "Designing idempotent state transitions so retried requests never duplicate settlement actions",
    ],
    implementationDecisions: [
      "Enforced deterministic rule evaluation and human-in-the-loop review gates ahead of any final state commitment.",
      "Documented as an evolving product concept pending public repository release and verified implementation details.",
    ],
    screenshotNote:
      "Concept workflow diagram rendered below; specific screenshots and repository links are configurable in src/data/projects.ts.",
    mockupVariant: "autosettle",
    github: {
      label: "GitHub Repository",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Repository link placeholder — configure in src/data/projects.ts when published.",
    },
    liveDemo: {
      label: "Concept Preview",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Concept / active exploration — no production deployment claimed.",
    },
    lessonsLearned: [
      "Automation workflows gain reliability when AI assists with unstructured input extraction while deterministic code owns state transitions.",
    ],
    futureImprovements: [
      "Build a sandbox demo with synthetic test ledgers and explainable discrepancy reports",
      "Publish technical specification and open prototype modules",
    ],
    featured: true,
  },
  {
    slug: "document-intelligence-platform",
    name: "Document Intelligence Platform",
    category: "Applied AI | Document Processing | LLMs | RAG",
    filterGroups: ["Applied AI", "RAG & Document AI"],
    classification: "Learning & R&D Project",
    status: "Active Learning & Engineering Build (Core RAG Pipeline Implemented; Advanced Eval Planned)",
    shortDescription:
      "An applied AI document intelligence application exploring end-to-end document ingestion, text extraction, chunking, embeddings, vector retrieval, and grounded LLM question answering.",
    problemStatement:
      "Teams working with technical manuals, project reports, and operational documents struggle to locate specific facts quickly, while naive LLM prompting suffers from context limits and unsupported hallucinations.",
    targetUsers: [
      "Engineers, analysts, and researchers querying dense technical or operational documents",
      "Product teams prototyping grounded retrieval-augmented question answering workflows",
    ],
    proposedSolution:
      "A structured Retrieval-Augmented Generation (RAG) pipeline that ingests user documents, extracts and cleans text, chunks passages with metadata, generates vector embeddings, retrieves top-k relevant context, and synthesizes grounded answers via an LLM.",
    role: "Applied AI Engineer (Learning & R&D) — designing and testing every stage of the ingestion, retrieval, and context assembly pipeline.",
    technicalArchitectureSummary:
      "Modular Python/FastAPI-oriented RAG architecture cleanly separating offline/async document indexing (extraction -> cleaning -> chunking -> embedding -> vector store) from online query execution (query embedding -> similarity search -> context construction -> LLM synthesis).",
    architectureFlow: [
      {
        layer: "1. Ingestion & Extraction",
        component: "Document Parser",
        responsibility:
          "Accepts uploaded files, extracts raw text, normalizes whitespace, and preserves source metadata.",
      },
      {
        layer: "2. Chunking & Embeddings",
        component: "Splitter + Embedding Model",
        responsibility:
          "Segments text into overlapping semantic chunks and computes dense vector representations.",
      },
      {
        layer: "3. Vector Retrieval",
        component: "Vector Index",
        responsibility:
          "Executes similarity search to fetch the highest-relevance passages for a user query.",
      },
      {
        layer: "4. Grounded Generation",
        component: "Context Builder + LLM",
        responsibility:
          "Assembles bounded prompt context with source citations to answer questions faithfully.",
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Large Language Models (LLMs)",
      "Embeddings & Vector Retrieval",
      "Document Text Extraction",
      "RAG Pipeline Design",
    ],
    implementedFeatures: [
      "Document upload and text extraction pipeline",
      "Text cleaning and configurable chunking workflow",
      "Embedding generation and vector similarity retrieval",
      "Context assembly and LLM-based contextual question answering",
    ],
    plannedFeatures: [
      "Hybrid keyword + semantic reranking for technical terminology accuracy",
      "Automated retrieval evaluation metrics (precision@k and faithfulness checks)",
      "Multi-document citation highlighting in the user interface",
    ],
    engineeringChallenges: [
      "Tuning chunk sizes and overlap so technical tables or multi-sentence definitions are not split awkwardly",
      "Preventing prompt bloat and keeping retrieved context focused within token budgets",
    ],
    implementationDecisions: [
      "Kept extraction, chunking, retrieval, and LLM invocation as decoupled stages so individual models or stores can be swapped cleanly.",
      "Prioritized transparent source passage attribution in responses.",
    ],
    screenshotNote:
      "RAG pipeline visual case study rendered below; configure repository URL in src/data/projects.ts.",
    mockupVariant: "rag",
    github: {
      label: "GitHub Repository",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "Repository link placeholder — configure in src/data/projects.ts.",
    },
    liveDemo: {
      label: "Interactive Demo",
      url: null,
      isPlaceholder: true,
      placeholderNote:
        "R&D project — local execution environment; live URL pending.",
    },
    lessonsLearned: [
      "Retrieval quality depends far more on clean text extraction and thoughtful chunking than on prompt wording alone.",
    ],
    futureImprovements: [
      "Support OCR fallback for scanned engineering specifications and site reports",
      "Add structured evaluation test suite across sample technical PDFs",
    ],
    featured: true,
  },
];

export const additionalProjects: AdditionalProjectItem[] = [
  {
    id: "followbridge-ai",
    name: "FollowBridge AI",
    category: "Applied AI | Multilingual Communication",
    classification: "Product Concept",
    status: "Concept & Early Exploration",
    summary:
      "Multilingual communication technology exploring how AI-assisted translation and structured follow-up summaries can bridge language barriers in client and service workflows.",
    focusAreas: [
      "Multilingual message translation & tone preservation",
      "Action-item extraction and follow-up continuity",
      "Accessible communication across regional languages",
    ],
    techNotes: "AI integration, REST API orchestration, structured prompt design.",
    repositoryPlaceholder: "Configure repository link in src/data/projects.ts",
  },
  {
    id: "safepoint",
    name: "SafePoint",
    category: "Safety & Continuity | USSD-Oriented Concept",
    classification: "Product Concept",
    status: "Concept Architecture",
    summary:
      "Continuity assistance and USSD-oriented service concept designed around low-bandwidth accessibility so essential check-ins and support workflows remain reachable without smartphones or stable broadband.",
    focusAreas: [
      "USSD session-state workflows for feature phones",
      "Continuity check-ins and trusted contact routing",
      "Resilient backend state management",
    ],
    techNotes: "USSD state machine design, REST webhook architecture, SQL persistence.",
    repositoryPlaceholder: "Configure repository link in src/data/projects.ts",
  },
  {
    id: "experimental-ai-lab",
    name: "Experimental AI & Software Prototypes",
    category: "R&D | Automation | Data Tooling",
    classification: "Experimental Prototype",
    status: "Ongoing Exploration",
    summary:
      "Focused engineering experiments covering AI agent workflows, FastAPI validation patterns with Pydantic, Go backend utilities, and automated operational reporting scripts.",
    focusAreas: [
      "Structured tool-calling & agent workflow orchestration",
      "Python + SQL operational reporting automation",
      "Applied AI integrations for traditional industries",
    ],
    techNotes: "Python, Go, FastAPI, Pydantic, SQLite, Gemini API.",
    repositoryPlaceholder: "GitHub profile: https://github.com/Tundeakinbami-dev",
  },
];

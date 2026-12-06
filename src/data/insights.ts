export interface InsightCodeBlock {
  language: string;
  filename: string;
  code: string;
}

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: InsightCodeBlock;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedLabel: string;
  readingTime: string;
  summary: string;
  tags: string[];
  diagramNote?: string;
  sections: InsightSection[];
  relatedSlugs: string[];
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "understanding-rag-architecture",
    title: "Understanding RAG Architecture: Designing Grounded Document Intelligence",
    category: "Applied AI & RAG",
    publishedLabel: "Engineering Note",
    readingTime: "6 min read",
    summary:
      "A practical breakdown of Retrieval-Augmented Generation pipelines—why extraction and chunking drive answer quality, and how to structure decoupled indexing and query stages.",
    tags: ["RAG", "LLMs", "Python", "FastAPI", "Vector Retrieval"],
    diagramNote:
      "Pipeline Flow: Document Upload -> Text Extraction -> Cleaning -> Chunking -> Embeddings -> Vector DB -> Similarity Retrieval -> Context Assembly -> LLM -> Grounded Response.",
    sections: [
      {
        heading: "Why Retrieval Matters More Than Prompt Tweaking",
        paragraphs: [
          "When teams first build document Q&A tools, they often spend most of their energy polishing system prompts. In practice, if text extraction drops table headers or chunk boundaries slice a technical requirement in half, even the strongest language model cannot synthesize an accurate answer.",
          "Treating Retrieval-Augmented Generation (RAG) as an engineering data pipeline—not just an LLM wrapper—solves most reliability issues before generation even begins.",
        ],
      },
      {
        heading: "Separating Indexing From Query Execution",
        paragraphs: [
          "In my Document Intelligence Platform exploration, separating ingestion from query serving keeps latency predictable and makes each stage independently inspectable.",
        ],
        bullets: [
          "Ingestion: Validate file types, extract text, normalize encoding, and attach source metadata (document ID, page, section).",
          "Chunking: Split text into coherent overlapping windows so definitions remain intact.",
          "Retrieval & Grounding: Retrieve top-k chunks, enforce a token budget, and instruct the LLM to cite only supplied context.",
        ],
        codeBlock: {
          language: "python",
          filename: "rag_context_builder.py",
          code: `from pydantic import BaseModel

class RetrievedChunk(BaseModel):
    source_id: str
    page: int
    score: float
    text: str

def build_grounded_context(chunks: list[RetrievedChunk], max_chars: int = 6000) -> str:
    ordered = sorted(chunks, key=lambda c: c.score, reverse=True)
    selected: list[str] = []
    used = 0
    for chunk in ordered:
        block = f"[Source: {chunk.source_id} | p.{chunk.page}]\\n{chunk.text.strip()}"
        if used + len(block) > max_chars:
            break
        selected.append(block)
        used += len(block)
    return "\\n\\n---\\n\\n".join(selected)`,
        },
      },
      {
        heading: "Key Engineering Takeaways",
        paragraphs: [
          "Always preserve source identifiers through every chunking step, log retrieved passages alongside generated answers for debugging, and design explicit fallback responses when similarity scores fall below your confidence threshold.",
        ],
      },
    ],
    relatedSlugs: [
      "building-ai-apps-fastapi-pydantic",
      "proptech-construction-assurance-architecture",
    ],
  },
  {
    slug: "building-ai-apps-fastapi-pydantic",
    title: "Designing Reliable AI Applications with Python, FastAPI, and Privacy Boundaries",
    category: "Software Architecture",
    publishedLabel: "Engineering Note",
    readingTime: "5 min read",
    summary:
      "How typed request/response contracts, deterministic safety guardrails, and hybrid local/cloud AI routing make AI-powered products safer and easier to maintain.",
    tags: ["FastAPI", "Pydantic", "AI Engineering", "Security", "HealthTech"],
    sections: [
      {
        heading: "LLMs Inside Deterministic Software Boundaries",
        paragraphs: [
          "Generative models are probabilistic by design. Production-minded software engineering means wrapping probabilistic outputs in deterministic validation, clear state machines, and strict safety rules.",
          "While designing concepts like Focus Telehealth AI and FocusTellisense AI, one rule became foundational: critical safety checks must never depend solely on whether an LLM generates the right phrasing.",
        ],
      },
      {
        heading: "Structured Contracts With Pydantic & FastAPI",
        paragraphs: [
          "Using FastAPI with Pydantic models enforces explicit schemas at API boundaries, ensuring downstream clients receive predictable JSON structures even when upstream model outputs vary.",
        ],
        codeBlock: {
          language: "python",
          filename: "safety_boundary.py",
          code: `from pydantic import BaseModel, Field

class TriageInput(BaseModel):
    symptoms: list[str] = Field(default_factory=list)
    consent_cloud_fallback: bool = False

RED_FLAGS = {"chest_pain", "severe_bleeding", "shortness_of_breath"}

def evaluate_safety_boundary(payload: TriageInput) -> dict[str, str]:
    matched = RED_FLAGS.intersection({s.lower() for s in payload.symptoms})
    if matched:
        return {
            "route": "deterministic_urgent_guidance",
            "reason": "Immediate emergency indicators detected outside AI inference.",
        }
    route = "cloud_fallback" if payload.consent_cloud_fallback else "on_device_nano"
    return {"route": route, "reason": "Passed deterministic safety pre-check."}`,
        },
      },
      {
        heading: "Local-First Thinking",
        paragraphs: [
          "Routing routine summaries to on-device models (such as Gemini Nano) while gating cloud models behind explicit user consent respects both user privacy and real-world connectivity constraints.",
        ],
      },
    ],
    relatedSlugs: [
      "understanding-rag-architecture",
      "autocad-and-software-built-environment",
    ],
  },
  {
    slug: "proptech-construction-assurance-architecture",
    title: "AI & Structured Evidence in Construction Tech: Designing ProjiVue for Remote Trust",
    category: "PropTech & Systems",
    publishedLabel: "Product & Architecture",
    readingTime: "5 min read",
    summary:
      "How timestamped media, Cloudflare R2 object storage, role-based access, and milestone-linked ledgers address accountability gaps in remote construction monitoring.",
    tags: ["PropTech", "Construction Tech", "Cloudflare R2", "RBAC", "Architecture"],
    sections: [
      {
        heading: "The Remote Construction Visibility Gap",
        paragraphs: [
          "Remote and diaspora property owners frequently invest substantial capital into builds they cannot physically inspect each week. Informal chat threads scatter photos, receipts, and contractor promises without structure.",
          "ProjiVue approaches this not merely as a photo gallery, but as a structured assurance ledger tying physical evidence to approved project milestones and financial disbursements.",
        ],
      },
      {
        heading: "Architectural Pillars for Accountability",
        paragraphs: [
          "A practical construction assurance platform relies on four coordinated layers:",
        ],
        bullets: [
          "Role-Based Access Control (RBAC): Clear separation between contractor submissions, supervisor verifications, and owner approvals.",
          "Immutable Media Storage: Using Cloudflare R2 to store timestamped, geotagged site photos and technical drawings cleanly.",
          "Milestone-Linked Expense Tracking: Every cost entry connects directly to a defined stage of work.",
          "AI-Assisted Review: Summarizing submitted evidence and highlighting discrepancies for human decision-makers.",
        ],
      },
    ],
    relatedSlugs: [
      "autocad-and-software-built-environment",
      "applying-data-analytics-traditional-industries",
    ],
  },
  {
    slug: "autocad-and-software-built-environment",
    title: "Bridging AutoCAD Technical Draughtsmanship and Modern Software Engineering",
    category: "Built Environment & CAD",
    publishedLabel: "Multidisciplinary Essay",
    readingTime: "4 min read",
    summary:
      "Why technical drawing discipline—precision, spatial hierarchy, layer conventions, and clear specification—makes software engineers stronger system builders in PropTech and Construction Tech.",
    tags: ["AutoCAD", "CAD", "Construction Technology", "System Design", "Built Environment"],
    sections: [
      {
        heading: "Shared Principles Between CAD and Software Architecture",
        paragraphs: [
          "At first glance, AutoCAD technical draughtsmanship and full-stack software engineering look like separate worlds. In reality, both demand decomposing complex physical or logical systems into clean, unambiguous layers.",
          "In CAD, disciplined layer naming, dimensional tolerances, and clear annotations prevent costly site errors. In software engineering, typed interfaces, database constraints, and modular architecture serve the exact same purpose.",
        ],
      },
      {
        heading: "Why Domain Literacy Matters in PropTech",
        paragraphs: [
          "Software built for architects, engineers, and property owners fails when developers misunderstand how drawings, site schedules, and building phases actually work. Combining AutoCAD fluency with Environmental Science and full-stack development lets me design digital tools that reflect real construction workflows.",
        ],
      },
    ],
    relatedSlugs: [
      "proptech-construction-assurance-architecture",
      "applying-data-analytics-traditional-industries",
    ],
  },
  {
    slug: "applying-data-analytics-traditional-industries",
    title: "Applying Operational Data Analytics to Traditional Industries & Sustainability",
    category: "Data & Sustainability",
    publishedLabel: "Field Reflection",
    readingTime: "5 min read",
    summary:
      "Lessons from analysing feed conversion, water quality, and enterprise KPIs—and how structured SQL/Python workflows turn messy operational records into cost and resource savings.",
    tags: ["Data Analytics", "SQL", "Python", "Sustainability", "Operations"],
    sections: [
      {
        heading: "From Scattered Logs to Measurable Decisions",
        paragraphs: [
          "Across both agricultural operations at Olu-mercy Farms and enterprise analytics at Softcom Limited, the highest-leverage first step was rarely complex modelling—it was standardizing how raw operational data was captured, cleaned, and documented.",
          "Tracking feeding patterns, water quality, and feed conversion ratios directly connects operational efficiency with environmental sustainability: reducing waste lowers both cost and resource strain.",
        ],
      },
      {
        heading: "Communicating Insights Beyond Technical Teams",
        paragraphs: [
          "An analysis only creates value when operators, product leads, and non-technical stakeholders can act on it. Combining SQL and Python data pipelines with clear visual reporting bridges the gap between raw tables and day-to-day operational improvements.",
        ],
      },
    ],
    relatedSlugs: [
      "understanding-rag-architecture",
      "proptech-construction-assurance-architecture",
    ],
  },
];

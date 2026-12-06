import * as React from "react";
import { ShieldCheck, Timer, Activity, Lock, Building2, FileSearch } from "lucide-react";

interface ProjectMockupProps {
  variant: "focustellisense" | "telehealth" | "projivue" | "autosettle" | "rag";
  compact?: boolean;
}

export function ProjectMockup({ variant, compact = false }: ProjectMockupProps) {
  if (variant === "focustellisense") {
    return (
      <div className="rounded-lg border border-border-subtle bg-elevated/60 p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
          <span className="text-[11px] font-semibold text-foreground">
            FocusTellisense // Electron Shell
          </span>
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent">
            Concept UI Preview
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded border border-border-subtle bg-surface p-2.5">
            <div className="flex items-center gap-1.5 text-[11px] text-accent">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>FocusSense</span>
            </div>
            <p className="mt-1 font-sans text-[11px] text-secondary">
              Structured work cadence &amp; session state
            </p>
          </div>
          <div className="rounded border border-border-subtle bg-surface p-2.5">
            <div className="flex items-center gap-1.5 text-[11px] text-accent">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sentinel</span>
            </div>
            <p className="mt-1 font-sans text-[11px] text-secondary">
              Timed safety check-in &amp; escalation flow
            </p>
          </div>
          <div className="rounded border border-border-subtle bg-surface p-2.5">
            <div className="flex items-center gap-1.5 text-[11px] text-accent">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SmartSense</span>
            </div>
            <p className="mt-1 font-sans text-[11px] text-secondary">
              SmartSpectra breathing &amp; CV hooks
            </p>
          </div>
          <div className="rounded border border-border-subtle bg-surface p-2.5">
            <div className="flex items-center gap-1.5 text-[11px] text-accent">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Privacy Centre</span>
            </div>
            <p className="mt-1 font-sans text-[11px] text-secondary">
              Explicit local consent boundaries
            </p>
          </div>
        </div>
        {!compact ? (
          <div className="mt-2.5 rounded border border-dashed border-border-strong bg-surface/60 px-2.5 py-1.5 text-[10px] text-muted">
            Planned bridge: Python analytics service + evolving hybrid local/cloud AI
          </div>
        ) : null}
      </div>
    );
  }

  if (variant === "telehealth") {
    return (
      <div className="rounded-lg border border-border-subtle bg-elevated/60 p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
          <span className="text-[11px] font-semibold text-foreground">
            Focus Telehealth // Privacy Routing
          </span>
          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-600 dark:text-amber-400">
            Non-Diagnostic Concept
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              1. Deterministic Red-Flag Check
            </span>
            <span className="text-[10px] text-accent">Outside AI</span>
          </div>
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              2. Gemini Nano (On-Device)
            </span>
            <span className="text-[10px] text-muted">Default Local</span>
          </div>
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              3. Gemini 2.5 Flash Fallback
            </span>
            <span className="text-[10px] text-muted">Consent-Gated</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "projivue") {
    return (
      <div className="rounded-lg border border-border-subtle bg-elevated/60 p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
          <span className="text-[11px] font-semibold text-foreground">
            ProjiVue // Assurance Ledger
          </span>
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent">
            PropTech Workflow
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 rounded border border-border-subtle bg-surface px-3 py-2">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="font-sans text-[11px] text-secondary">
              Milestone Stage -&gt; Geotagged &amp; Timestamped Evidence
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="rounded border border-border-subtle bg-surface px-2 py-1.5 text-foreground">
              RBAC Roles
            </div>
            <div className="rounded border border-border-subtle bg-surface px-2 py-1.5 text-foreground">
              Cloudflare R2
            </div>
            <div className="rounded border border-border-subtle bg-surface px-2 py-1.5 text-foreground">
              AI Audit Aid
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "autosettle") {
    return (
      <div className="rounded-lg border border-border-subtle bg-elevated/60 p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
          <span className="text-[11px] font-semibold text-foreground">
            AutoSettle AI // Workflow Concept
          </span>
          <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent">
            Concept Architecture
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              1. Deterministic Validation Rules
            </span>
            <span className="text-[10px] text-accent">Core Gate</span>
          </div>
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              2. AI-Assisted Matching &amp; Flags
            </span>
            <span className="text-[10px] text-muted">Proposed</span>
          </div>
          <div className="flex items-center justify-between rounded border border-border-subtle bg-surface px-3 py-2">
            <span className="text-[11px] font-semibold text-foreground">
              3. Auditable Review &amp; Settlement Log
            </span>
            <span className="text-[10px] text-muted">Human Gate</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border-subtle bg-elevated/60 p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-border-subtle pb-2">
        <span className="text-[11px] font-semibold text-foreground">
          Document Intelligence // RAG
        </span>
        <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] text-accent">
          R&amp;D Pipeline
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px]">
        {[
          "Ingest",
          "Extract",
          "Chunk",
          "Embed",
          "Vector Search",
          "Grounded LLM",
        ].map((step, i, arr) => (
          <React.Fragment key={step}>
            <span className="rounded border border-border-subtle bg-surface px-2 py-1 text-foreground">
              {step}
            </span>
            {i < arr.length - 1 ? (
              <span className="text-accent" aria-hidden="true">
                -&gt;
              </span>
            ) : null}
          </React.Fragment>
        ))}
      </div>
      {!compact ? (
        <div className="mt-2.5 flex items-center gap-1.5 font-sans text-[11px] text-secondary">
          <FileSearch className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span>Context assembly with traceable passage retrieval</span>
        </div>
      ) : null}
    </div>
  );
}

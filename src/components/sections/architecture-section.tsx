"use client";

import * as React from "react";
import { ArrowRight, Cpu, Layers, Shield, Workflow } from "lucide-react";
import {
  ragPipelineSteps,
  fullStackFlowSteps,
  engineeringPrinciples,
} from "@/data/architecture";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

type DiagramTab = "rag" | "fullstack";

export function ArchitectureSection() {
  const [activeDiagram, setActiveDiagram] = React.useState<DiagramTab>("rag");
  const [selectedStepId, setSelectedStepId] = React.useState<string>("upload");

  const steps = activeDiagram === "rag" ? ragPipelineSteps : fullStackFlowSteps;
  const activeStep =
    steps.find((step) => step.id === selectedStepId) ?? steps[0];

  const handleTabChange = (tab: DiagramTab) => {
    setActiveDiagram(tab);
    setSelectedStepId(
      tab === "rag" ? ragPipelineSteps[0].id : fullStackFlowSteps[0].id
    );
  };

  return (
    <section
      id="architecture"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Engineering & Architecture"
          title="How I Design Software & Applied AI Systems"
          description="Architectural thinking focused on clear interfaces, typed data contracts, deterministic safety boundaries, and modular components that evolve cleanly."
        />

        {/* Interactive Diagram Explorer */}
        <div className="card-elevated mt-10 rounded-2xl border border-border-subtle bg-background p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                Interactive System Blueprint
              </span>
              <h3 className="mt-1 font-heading text-lg font-bold text-foreground">
                {activeDiagram === "rag"
                  ? "Retrieval-Augmented Generation (RAG) Pipeline"
                  : "Full-Stack Application Request Lifecycle"}
              </h3>
            </div>

            <div
              className="inline-flex rounded-lg border border-border-subtle bg-surface p-1"
              role="tablist"
              aria-label="Architecture diagram selector"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDiagram === "rag"}
                onClick={() => handleTabChange("rag")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  activeDiagram === "rag"
                    ? "bg-accent text-white"
                    : "text-secondary hover:text-foreground"
                )}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RAG Pipeline</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeDiagram === "fullstack"}
                onClick={() => handleTabChange("fullstack")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  activeDiagram === "fullstack"
                    ? "bg-accent text-white"
                    : "text-secondary hover:text-foreground"
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full-Stack Flow</span>
              </button>
            </div>
          </div>

          {/* Clickable Diagram Nodes */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              {steps.map((step, idx) => {
                const isSelected = activeStep.id === step.id;
                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedStepId(step.id)}
                      className={cn(
                        "flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors",
                        isSelected
                          ? "border-accent bg-accent/10 shadow-xs"
                          : "border-border-subtle bg-surface hover:border-border-strong"
                      )}
                    >
                      <span className="font-mono text-[10px] text-muted">
                        0{idx + 1} · {step.subtitle}
                      </span>
                      <span className="mt-0.5 font-heading text-xs font-bold text-foreground sm:text-sm">
                        {step.title}
                      </span>
                    </button>
                    {idx < steps.length - 1 ? (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-accent/70"
                        aria-hidden="true"
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Selected Node Explanation Panel */}
            <div className="mt-6 grid gap-4 rounded-lg border border-border-subtle bg-surface p-5 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Stage Focus // {activeStep.subtitle}
                </p>
                <p className="mt-1 font-heading text-base font-bold text-foreground">
                  {activeStep.title}
                </p>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-secondary">
                  {activeStep.detail}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Principles Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {engineeringPrinciples.map((principle) => (
            <article
              key={principle.id}
              className="card-elevated flex flex-col rounded-2xl border border-border-subtle bg-background p-6"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                {principle.id.includes("security") ? (
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{principle.category}</span>
              </div>
              <h3 className="mt-2 font-heading text-base font-bold text-foreground">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {principle.summary}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-secondary">
                {principle.practices.map((practice) => (
                  <li key={practice} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{practice}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

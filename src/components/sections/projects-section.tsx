"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  FlaskConical,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  featuredProjects,
  additionalProjects,
  projectFilterCategories,
  type ProjectCategoryFilter,
} from "@/data/projects";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] =
    React.useState<ProjectCategoryFilter>("All");
  const [showAdditional, setShowAdditional] = React.useState(false);

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "All") return featuredProjects;
    return featuredProjects.filter((project) =>
      project.filterGroups.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="border-b border-border-subtle bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="03 // Featured Projects & Case Studies"
            title="Products, Prototypes & Applied AI Engineering"
            description="Each case study distinguishes implemented components from planned architecture and avoids unverified production claims."
          />
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            <span>All case studies</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Category Filters */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by domain"
        >
          {projectFilterCategories.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-accent bg-accent text-white shadow-2xs"
                    : "border-border-subtle bg-surface text-secondary hover:border-border-strong hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="card-elevated flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent/60 sm:p-7"
            >
              <div>
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded border border-border-strong bg-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                    {project.classification}
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-foreground sm:text-2xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-accent"
                  >
                    {project.name}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {project.shortDescription}
                </p>

                {/* Status Line */}
                <div className="mt-4 rounded-md border border-border-subtle bg-elevated/50 px-3 py-2 text-xs text-secondary">
                  <span className="font-mono font-semibold text-foreground">
                    Status:{" "}
                  </span>
                  {project.status}
                </div>

                {/* Architecture / UI Mockup Preview */}
                <div className="mt-5">
                  <ProjectMockup variant={project.mockupVariant} compact />
                </div>

                {/* Implemented vs Planned Summary */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      <span>Implemented / Core</span>
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-secondary">
                      {project.implementedFeatures.slice(0, 3).map((item) => (
                        <li key={item} className="leading-snug">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      <Clock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      <span>Planned / Next</span>
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-muted">
                      {project.plannedFeatures.slice(0, 2).map((item) => (
                        <li key={item} className="leading-snug">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2 text-xs">
                  {project.github.url ? (
                    <a
                      href={project.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-border-subtle px-2.5 py-1.5 text-secondary hover:border-accent hover:text-foreground"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 rounded-md border border-dashed border-border-strong px-2.5 py-1.5 text-[11px] text-muted"
                      title={project.github.placeholderNote}
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repo Placeholder</span>
                    </span>
                  )}

                  {project.liveDemo.url ? (
                    <a
                      href={project.liveDemo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-border-subtle px-2.5 py-1.5 text-secondary hover:border-accent hover:text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Expandable Additional Projects */}
        <div className="card-elevated mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-surface">
          <button
            type="button"
            onClick={() => setShowAdditional((prev) => !prev)}
            aria-expanded={showAdditional}
            className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-elevated/40"
          >
            <div className="flex items-center gap-3">
              <FlaskConical className="h-5 w-5 text-accent" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-base font-bold text-foreground">
                  Additional Concepts &amp; Experimental Builds (FollowBridge AI,
                  SafePoint &amp; R&amp;D)
                </h3>
                <p className="text-xs text-muted">
                  Expand to explore multilingual communication, USSD continuity, and
                  ongoing software experiments.
                </p>
              </div>
            </div>
            {showAdditional ? (
              <ChevronUp className="h-5 w-5 text-muted" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted" aria-hidden="true" />
            )}
          </button>

          {showAdditional ? (
            <div className="grid gap-5 border-t border-border-subtle p-6 md:grid-cols-3">
              {additionalProjects.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-border-subtle bg-background p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        {item.classification}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {item.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-heading text-base font-bold text-foreground">
                      {item.name}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {item.category}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-secondary">
                      {item.summary}
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-secondary">
                      {item.focusAreas.map((area) => (
                        <li key={area}>• {area}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 border-t border-border-subtle pt-3 font-mono text-[11px] text-muted">
                    {item.techNotes}
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

import * as React from "react";
import {
  Terminal,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
  Compass,
  LineChart,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "programming-languages": Terminal,
  "frontend-development": Layout,
  "backend-engineering": Server,
  databases: Database,
  "artificial-intelligence": Sparkles,
  "software-engineering": Wrench,
  "technical-design": Compass,
  "data-and-domain": LineChart,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // Technical Expertise"
          title="Capabilities Across Software, Applied AI, CAD & Data"
          description="Organized by engineering discipline rather than arbitrary percentage bars—highlighting verified tools, frameworks, and domain foundations applied across real projects and operational work."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Terminal;
            return (
              <FadeInView key={category.id} delay={idx * 0.03}>
                <article className="flex h-full flex-col rounded-xl border border-border-subtle bg-background p-5 transition-colors hover:border-accent/60">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {category.disciplineBridge}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}

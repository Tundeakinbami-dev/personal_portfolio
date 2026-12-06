import * as React from "react";
import { BookOpenCheck, Calendar, Compass } from "lucide-react";
import { trainingEntries, trainingSectionMeta } from "@/data/training";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

export function TrainingSection() {
  return (
    <section
      id="training"
      className="border-b border-border-subtle bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={trainingSectionMeta.eyebrow}
          title={trainingSectionMeta.title}
          description={trainingSectionMeta.description}
        />

        <div className="mt-10 grid gap-6">
          {trainingEntries.map((entry, idx) => (
            <FadeInView key={entry.id} delay={idx * 0.05}>
              <article className="card-elevated rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                        <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                        <span>{entry.organization}</span>
                      </span>
                      <span className="rounded bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                        {entry.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-foreground sm:text-xl">
                      {entry.programme}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-foreground">
                    <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{entry.period}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-secondary">
                  {entry.description}
                </p>

                <div className="mt-4 flex items-start gap-2 rounded-md border border-border-subtle bg-elevated/50 px-3.5 py-2.5 text-xs text-muted">
                  <Compass
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{entry.integrityNote}</span>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

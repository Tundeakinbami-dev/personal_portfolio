import * as React from "react";
import { Briefcase, Calendar, MapPin, Info } from "lucide-react";
import { experienceEntries, experienceMeta } from "@/data/experience";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // Professional Experience"
          title="Applied Data, Operations, Instruction & Engineering Experience"
          description="Verified employment history reflecting analytical rigor, stakeholder reporting, instructional mentoring, and software engineering."
        />

        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-border-subtle bg-background px-4 py-3 text-xs text-secondary">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>{experienceMeta.overlappingDatesNotice}</p>
        </div>

        <div className="relative mt-10 space-y-6 before:absolute before:left-4 before:top-3 before:hidden before:h-[calc(100%-1.5rem)] before:w-px before:bg-border-strong md:before:block">
          {experienceEntries.map((entry, idx) => (
            <FadeInView key={entry.id} delay={idx * 0.04}>
              <article className="relative md:pl-12">
                <span
                  className="absolute left-2.5 top-6 hidden h-3 w-3 rounded-full border-2 border-accent bg-surface md:block"
                  aria-hidden="true"
                />

                <div className="card-elevated rounded-2xl border border-border-subtle bg-background p-6 transition-colors hover:border-accent/50">
                  <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{entry.organization}</span>
                        </span>
                        <span className="rounded bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                          {entry.domainTag}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-heading text-lg font-bold text-foreground sm:text-xl">
                        {entry.role}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-muted sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono font-medium text-foreground">
                        <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>{entry.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        <span>{entry.location}</span>
                      </span>
                    </div>
                  </div>

                  {entry.contextNote ? (
                    <p className="mt-4 rounded-md border border-border-subtle bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-secondary">
                      {entry.contextNote}
                    </p>
                  ) : null}

                  {entry.responsibilities.length > 0 ? (
                    <ul className="mt-4 grid gap-2 text-sm text-secondary sm:grid-cols-2">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.overlapVerificationNote ? (
                    <p className="mt-4 font-mono text-[11px] text-muted">
                      {entry.overlapVerificationNote}
                    </p>
                  ) : null}
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

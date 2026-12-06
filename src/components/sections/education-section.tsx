import * as React from "react";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { certificationEntries, educationEntries } from "@/data/education";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // Education & Certifications"
          title="Academic Foundation & Continuous Technical Learning"
          description="Combining formal academic grounding in Environmental Science with verified coursework in Python, AI essentials, and data foundations."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-5 lg:col-span-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>Education</span>
            </h3>

            {educationEntries.map((edu, idx) => (
              <FadeInView key={edu.id} delay={idx * 0.05}>
                <article className="card-elevated rounded-2xl border border-border-subtle bg-background p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {edu.period}
                    </span>
                  </div>
                  <h4 className="mt-2 font-heading text-base font-bold text-foreground">
                    {edu.qualification} — {edu.field}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-secondary">
                    {edu.institution}
                  </p>
                  {edu.statusNote ? (
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {edu.statusNote}
                    </p>
                  ) : null}
                </article>
              </FadeInView>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-5 lg:col-span-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Award className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>Certifications</span>
            </h3>

            <div className="space-y-4">
              {certificationEntries.map((cert, idx) => (
                <FadeInView key={cert.id} delay={idx * 0.05}>
                  <article className="card-elevated flex flex-col justify-between gap-3 rounded-2xl border border-border-subtle bg-background p-5 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="font-heading text-base font-bold text-foreground">
                        {cert.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-secondary">
                        {cert.issuer}
                      </p>
                      {cert.note && !cert.verificationUrl ? (
                        <p className="mt-1.5 font-mono text-[11px] text-muted">
                          {cert.note}
                        </p>
                      ) : null}
                    </div>

                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border-subtle px-3 py-1.5 text-xs font-medium text-accent hover:border-accent"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="shrink-0 rounded border border-dashed border-border-strong px-2.5 py-1 font-mono text-[10px] text-muted">
                        Verification URL Slot
                      </span>
                    )}
                  </article>
                </FadeInView>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

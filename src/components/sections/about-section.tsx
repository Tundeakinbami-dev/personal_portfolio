import * as React from "react";
import { Code2, Cpu, ShieldCheck, BarChart3, Milestone } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

const dimensionIcons = [Code2, Cpu, ShieldCheck, BarChart3];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border-subtle bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // About Me"
          title="Multidisciplinary Engineering Grounded in Real-World Systems"
          description="Connecting software engineering, applied AI, cybersecurity fundamentals, operational data analytics, and environmental science as one cohesive problem-solving toolkit."
        />

        {/* Narrative + 4 Dimensions */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <FadeInView className="lg:col-span-5">
            <div className="card-elevated rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Professional Positioning
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-secondary sm:text-[15px]">
                {profileData.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </FadeInView>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {profileData.dimensions.map((dimension, idx) => {
              const Icon = dimensionIcons[idx % dimensionIcons.length];
              return (
                <FadeInView key={dimension.id} delay={idx * 0.05}>
                  <article className="card-elevated flex h-full flex-col rounded-2xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent/60">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          {dimension.subtitle}
                        </p>
                        <h3 className="font-heading text-base font-bold text-foreground">
                          {dimension.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-secondary">
                      {dimension.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-muted">
                      {dimension.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span className="text-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </FadeInView>
              );
            })}
          </div>
        </div>

        {/* Professional Journey Timeline */}
        <FadeInView className="mt-14">
          <div className="card-elevated rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Milestone className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-foreground">
                Professional Journey Timeline
              </h3>
            </div>
            <p className="mt-1 text-sm text-muted">
              How instruction, environmental science, data analytics, and security
              converged into full-stack and applied AI engineering.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {profileData.journeyTimeline.map((milestone, index) => (
                <div
                  key={milestone.period}
                  className="relative rounded-lg border border-border-subtle bg-elevated/40 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {milestone.period}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                    {milestone.domain}
                  </p>
                  <h4 className="mt-1 font-heading text-sm font-bold text-foreground">
                    {milestone.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {milestone.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}

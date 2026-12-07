import * as React from "react";
import {
  Terminal,
  Layout,
  Server,
  Database,
  Sparkles,
  Shield,
  Wrench,
  Compass,
  LineChart,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { FadeInView } from "@/components/ui/motion-primitives";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "programming-languages": Terminal,
  "frontend-development": Layout,
  "backend-engineering": Server,
  databases: Database,
  "artificial-intelligence": Sparkles,
  cybersecurity: Shield,
  "software-engineering": Wrench,
  "technical-design": Compass,
  "data-and-domain": LineChart,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-[#2E3037] bg-[#141517] py-16 text-[#F3F4F6] sm:py-20 lg:py-24"
    >
      {/* Subtle architectural glow in deep grey showcase band */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#B05BFF]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#B05BFF]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[#C480FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C480FF]" aria-hidden="true" />
            <span>02 // Technical Expertise</span>
          </div>
          <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-3xl lg:text-[2.15rem]">
            Capabilities Across Software, Applied AI, CAD &amp; Data
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D1D5DB] sm:text-[1.05rem]">
            Organized by engineering discipline rather than arbitrary percentage
            bars—highlighting verified tools, frameworks, and domain foundations
            applied across real projects and operational work.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Terminal;
            return (
              <FadeInView key={category.id} delay={idx * 0.03}>
                <article className="flex h-full flex-col rounded-2xl border border-[#2E3037] bg-[#1D1E22] p-6 shadow-lg transition-all hover:-translate-y-0.5 hover:border-[#B05BFF]/70">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3F424B] bg-[#27292E] text-[#C480FF]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#F3F4F6]">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-[#9CA3AF]">
                    {category.disciplineBridge}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#2E3037] pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[#3A3D46] bg-[#27292E] px-2.5 py-1 font-mono text-[11px] font-medium text-[#E5E7EB]"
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

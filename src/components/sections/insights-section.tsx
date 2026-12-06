import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeInView } from "@/components/ui/motion-primitives";

export function InsightsSection() {
  const featuredArticles = insightArticles.slice(0, 3);

  return (
    <section
      id="insights"
      className="border-b border-border-subtle bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="09 // Insights & Technical Writing"
            title="Engineering Notes, Architecture Essays & Reflections"
            description="Structured writing on RAG systems, FastAPI AI boundaries, PropTech accountability, AutoCAD workflows, and operational data analytics."
          />

          <Link
            href="/insights"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            <span>Browse all {insightArticles.length} articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article, idx) => (
            <FadeInView key={article.slug} delay={idx * 0.05}>
              <article className="card-elevated flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent/60">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-accent">{article.category}</span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>{article.readingTime}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-foreground">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-accent"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-elevated px-2 py-0.5 font-mono text-[10px] text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

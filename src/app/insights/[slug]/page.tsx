import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Code2 } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { profileData } from "@/data/profile";

export function generateStaticParams() {
  return insightArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = insightArticles.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
    },
  };
}

export default async function InsightArticlePage(
  props: PageProps<"/insights/[slug]">
) {
  const { slug } = await props.params;
  const article = insightArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = insightArticles.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    author: {
      "@type": "Person",
      name: profileData.name,
    },
    keywords: article.tags.join(", "),
  };

  return (
    <article className="bg-background pb-20">
      <header className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Insights</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-accent">{article.category}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{article.publishedLabel}</span>
            <span className="text-muted">·</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.readingTime}</span>
            </span>
          </div>

          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-secondary">
            {article.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border-subtle bg-background px-2.5 py-0.5 font-mono text-[11px] text-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8">
        {article.diagramNote ? (
          <div className="rounded-xl border border-accent/40 bg-accent/10 p-5 font-mono text-xs leading-relaxed text-foreground">
            {article.diagramNote}
          </div>
        ) : null}

        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              {section.heading}
            </h2>

            {section.paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-secondary"
              >
                {para}
              </p>
            ))}

            {section.bullets ? (
              <ul className="space-y-2 rounded-lg border border-border-subtle bg-surface p-5 text-sm text-secondary">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {section.codeBlock ? (
              <div className="overflow-hidden rounded-xl border border-border-strong bg-[#181A1F] text-[#F8FAFC]">
                <div className="flex items-center justify-between border-b border-[#2F333F] bg-[#20232A] px-4 py-2 font-mono text-xs">
                  <span className="inline-flex items-center gap-2 text-[#9CA3AF]">
                    <Code2 className="h-3.5 w-3.5 text-[#C480FF]" aria-hidden="true" />
                    <span>{section.codeBlock.filename}</span>
                  </span>
                  <span className="uppercase text-[#9CA3AF]">
                    {section.codeBlock.language}
                  </span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                  <code>{section.codeBlock.code}</code>
                </pre>
              </div>
            ) : null}
          </section>
        ))}

        {/* Author Signature */}
        <div className="rounded-xl border border-border-subtle bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Written by
          </p>
          <p className="mt-1 font-heading text-base font-bold text-foreground">
            {profileData.name}
          </p>
          <p className="mt-1 text-xs text-secondary">
            {profileData.primaryTitle}
          </p>
        </div>

        {/* Related Articles */}
        {related.length > 0 ? (
          <section className="border-t border-border-subtle pt-8">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Related Articles
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="font-mono text-[11px] text-accent">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    <span>Read</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { insightArticles } from "@/data/insights";
import { cn } from "@/lib/utils";

export function InsightsBrowser() {
  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(insightArticles.map((a) => a.category)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [query, setQuery] = React.useState("");

  const filteredArticles = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return insightArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        q.length === 0 ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter insights by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border-subtle bg-surface text-secondary hover:border-border-strong hover:text-foreground"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics or tags..."
            aria-label="Search technical articles"
            className="w-full rounded-md border border-border-strong bg-surface py-2 pl-8 pr-3 text-xs text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-8 rounded-xl border border-border-subtle bg-surface p-8 text-center text-sm text-secondary">
          No articles matched your filter. Try clearing the search query.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 transition-colors hover:border-accent/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-accent">{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>{article.readingTime}</span>
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-foreground">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="hover:text-accent"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                  {article.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-border-subtle pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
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
          ))}
        </div>
      )}
    </div>
  );
}

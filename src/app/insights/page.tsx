import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profileData } from "@/data/profile";
import { InsightsBrowser } from "@/components/insights/insights-browser";

export const metadata: Metadata = {
  title: "Insights & Technical Writing",
  description: `Technical essays and engineering notes by ${profileData.name} covering RAG pipelines, FastAPI AI architecture, PropTech, AutoCAD, and operational data analytics.`,
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return (
    <div className="bg-background pb-20">
      <div className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technical Writing &amp; Engineering Insights
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
            Architecture notes, applied AI patterns, and reflections on connecting
            modern software with construction, data analytics, and sustainability.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <InsightsBrowser />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsSection } from "@/components/sections/projects-section";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description: `Engineering case studies by ${profileData.name}: FocusTellisense AI, Focus Telehealth AI, ProjiVue, AutoSettle AI, Document Intelligence Platform, FollowBridge AI, and SafePoint.`,
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div>
      <div className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineering Projects &amp; Technical Case Studies
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
            In-depth architecture breakdowns across Applied AI, Desktop
            Software, HealthTech concepts, PropTech construction assurance, and
            RAG document intelligence.
          </p>
        </div>
      </div>
      <ProjectsSection />
    </div>
  );
}

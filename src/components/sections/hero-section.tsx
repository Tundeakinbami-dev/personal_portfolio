"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  Compass,
  Layers,
  MessageSquare,
  FileText,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

const systemNodes = [
  {
    id: "fullstack",
    label: "Full-Stack Systems",
    detail: "React, TypeScript, FastAPI, SQL & REST APIs",
    icon: Layers,
  },
  {
    id: "ai",
    label: "Applied AI & RAG",
    detail: "LLMs, Gemini Nano/Flash, Document Retrieval & Agents",
    icon: Cpu,
  },
  {
    id: "cad",
    label: "AutoCAD & PropTech",
    detail: "Technical Draughtsmanship, Built Environment & ProjiVue",
    icon: Compass,
  },
  {
    id: "data",
    label: "Data & Sustainability",
    detail: "Python, SQL Analytics & Environmental Resource Context",
    icon: Database,
  },
];

const heroFocusTiles = [
  {
    kicker: "Engineering",
    label: "Full-Stack & APIs",
  },
  {
    kicker: "Intelligence",
    label: "LLMs, RAG & Agents",
  },
  {
    kicker: "Built Domain",
    label: "AutoCAD & PropTech",
  },
];

export function HeroSection() {
  const [activeNode, setActiveNode] = React.useState<string>("ai");

  const currentNode =
    systemNodes.find((n) => n.id === activeNode) ?? systemNodes[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border-subtle bg-surface"
    >
      {/* Subtle Picto-inspired ambient radial glow + engineering grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 -top-24 h-[500px] w-[500px] rounded-full bg-[#DA4DF1]/12 blur-3xl dark:bg-[#A53DFF]/16"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-12 h-[360px] w-[360px] rounded-full bg-[#C4F5E9]/40 blur-3xl dark:bg-[#A53DFF]/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column: Editorial Introduction */}
          <div className="lg:col-span-7">
            {profileData.availability.enabled ? (
              <div
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-background px-3.5 py-1.5 text-xs font-medium text-secondary shadow-2xs"
                title={profileData.availability.detail}
              >
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{profileData.availability.label}</span>
              </div>
            ) : null}

            <div className="mt-6">
              <p className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {profileData.name}
              </p>
              <p className="mt-1 font-mono text-xs font-medium tracking-wide text-accent sm:text-[13px]">
                {profileData.primaryTitle}
              </p>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-[1.13] tracking-tight text-foreground sm:text-4xl lg:text-[3rem]">
              I Build{" "}
              <span className="text-accent">Intelligent Software</span>{" "}
              Solutions That Turn Ideas Into Real-World Impact.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-[1.08rem]">
              {profileData.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={profileData.resume.pdfPath}
                download={profileData.resume.fileName}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-elevated hover:text-foreground"
              >
                <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </Link>
            </div>

            {/* Picto-inspired grounded 3-tile focus bar (authentic disciplines, zero fake stats) */}
            <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              {heroFocusTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-xl border border-[#E7D6FF] bg-elevated px-4 py-3.5 dark:border-border-subtle"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    {tile.kicker}
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-foreground">
                    {tile.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 font-medium hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View interactive ATS resume</span>
              </Link>
              <span>·</span>
              <span>{profileData.contact.locationLabel}</span>
            </div>
          </div>

          {/* Right column: Studio Portrait Frame & Interactive Systems Card */}
          <div className="lg:col-span-5">
            <div className="card-elevated relative rounded-2xl border border-border-subtle bg-background p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  SYS.PROFILE // REV-{profileData.resume.lastUpdated}
                </span>
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  INTERDISCIPLINARY
                </span>
              </div>

              {/* Refined Portrait Area with subtle circular halo inspired by reference */}
              <div className="mt-5 flex flex-col items-center rounded-xl border border-border-subtle bg-surface p-5 text-center sm:flex-row sm:items-center sm:text-left">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full bg-accent/15"
                    aria-hidden="true"
                  />
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-accent/60 bg-elevated">
                    {profileData.avatar.imageSrc ? (
                      <Image
                        src={profileData.avatar.imageSrc}
                        alt={profileData.avatar.alt}
                        fill
                        sizes="96px"
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <div className="bg-blueprint-fine flex h-full w-full flex-col items-center justify-center">
                        <span className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
                          {profileData.avatar.initials}
                        </span>
                        <span className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-accent">
                          ENG · CAD
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 min-w-0 sm:ml-5 sm:mt-0">
                  <p className="font-heading text-base font-bold text-foreground">
                    {profileData.shortName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    {profileData.tagline}
                  </p>
                </div>
              </div>

              {/* Interactive Connected Disciplines Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Connected System Capabilities
                  </span>
                  <span className="font-mono text-[10px] text-accent">
                    Interactive
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {systemNodes.map((node) => {
                    const Icon = node.icon;
                    const isSelected = activeNode === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNode(node.id)}
                        className={cn(
                          "flex flex-col items-start rounded-xl border p-3.5 text-left transition-all",
                          isSelected
                            ? "border-accent bg-accent/10 shadow-2xs"
                            : "border-border-subtle bg-surface hover:border-border-strong"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4",
                            isSelected ? "text-accent" : "text-muted"
                          )}
                          aria-hidden="true"
                        />
                        <span className="mt-2 font-heading text-xs font-bold text-foreground">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-xl border border-border-subtle bg-surface p-3.5">
                  <p className="font-mono text-[11px] font-semibold text-accent">
                    {currentNode.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    {currentNode.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

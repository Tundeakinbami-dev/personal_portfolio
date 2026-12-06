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

export function HeroSection() {
  const [activeNode, setActiveNode] = React.useState<string>("ai");

  const currentNode =
    systemNodes.find((n) => n.id === activeNode) ?? systemNodes[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border-subtle bg-blueprint-grid"
    >
      {/* Subtle architectural vignette */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column: Identity & Core Positioning */}
          <div className="lg:col-span-7">
            {profileData.availability.enabled ? (
              <div
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-secondary shadow-xs"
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
              <p className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {profileData.name}
              </p>
              <p className="mt-1 font-mono text-xs tracking-wide text-accent sm:text-[13px]">
                {profileData.primaryTitle}
              </p>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.85rem]">
              {profileData.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
              {profileData.heroDescription}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-accent-hover"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={profileData.resume.pdfPath}
                download={profileData.resume.fileName}
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-md border border-transparent px-4 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-elevated hover:text-foreground"
              >
                <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View interactive ATS resume</span>
              </Link>
              <span>·</span>
              <span>{profileData.contact.locationLabel}</span>
            </div>
          </div>

          {/* Right column: Profile Frame + Interactive Systems Blueprint */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-surface p-5 shadow-sm sm:p-6">
              {/* Blueprint Header Bar */}
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  SYS.PROFILE // REV-{profileData.resume.lastUpdated}
                </span>
                <span className="font-mono text-[11px] text-accent">
                  INTERDISCIPLINARY STACK
                </span>
              </div>

              {/* Profile Image Area */}
              <div className="mt-5 flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-border-strong bg-elevated">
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
                      <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
                        {profileData.avatar.initials}
                      </span>
                      <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-accent">
                        ENG · CAD
                      </span>
                    </div>
                  )}
                  {/* Architectural corner ticks */}
                  <span
                    className="pointer-events-none absolute left-1 top-1 h-2 w-2 border-l border-t border-accent/60"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute bottom-1 right-1 h-2 w-2 border-b border-r border-accent/60"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-heading text-base font-bold text-foreground">
                    {profileData.shortName}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    {profileData.tagline}
                  </p>
                </div>
              </div>

              {/* Interactive Connected Disciplines Diagram */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                    Connected System Capabilities
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    Select node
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
                          "flex flex-col items-start rounded-lg border p-3 text-left transition-colors",
                          isSelected
                            ? "border-accent bg-accent/10"
                            : "border-border-subtle bg-elevated/50 hover:border-border-strong"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4",
                            isSelected ? "text-accent" : "text-muted"
                          )}
                          aria-hidden="true"
                        />
                        <span className="mt-2 font-heading text-xs font-semibold text-foreground">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-lg border border-border-subtle bg-elevated/60 p-3.5">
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

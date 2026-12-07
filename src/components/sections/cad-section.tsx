"use client";

import * as React from "react";
import Image from "next/image";
import {
  Compass,
  ExternalLink,
  FileImage,
  Maximize2,
  Ruler,
  X,
} from "lucide-react";
import {
  cadCapabilities,
  cadCategories,
  cadConfig,
  cadGalleryItems,
  type CadCategory,
  type CadDrawingItem,
} from "@/data/cad";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

export function CadSection() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<CadCategory>("All");
  const [lightboxItem, setLightboxItem] = React.useState<CadDrawingItem | null>(
    null
  );

  const visibleItems = React.useMemo(() => {
    if (selectedCategory === "All") return cadGalleryItems;
    return cadGalleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="cad"
      className="border-b border-border-subtle bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="05 // Built Environment & Drafting"
            title={cadConfig.sectionTitle}
            description="AutoCAD drafting and engineering drawing representation sit at the core of my multidisciplinary profile—informing how I design PropTech, spatial, and construction software."
          />

          <a
            href={cadConfig.serviceWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>{cadConfig.serviceCtaLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Digital Engineering Drawing Board Container */}
        <div className="bg-blueprint-grid card-elevated mt-10 rounded-2xl border border-border-strong bg-surface p-5 sm:p-8">
          {/* Title Block Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent/40 bg-accent/10 text-accent">
                <Ruler className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  DRAWING BOARD // CAD-WORKFLOWS &amp; SHEETS
                </p>
                <p className="text-xs text-muted">
                  {cadConfig.serviceDescription}
                </p>
              </div>
            </div>
            <a
              href={cadConfig.serviceWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-accent underline-offset-4 hover:underline"
            >
              {cadConfig.serviceWebsiteUrl}
            </a>
          </div>

          {/* Core CAD Capabilities */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {cadCapabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-lg border border-border-subtle bg-background/95 p-4"
              >
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          {/* Gallery Filter Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter CAD drawings by category"
            >
              {cadCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-border-subtle bg-background text-secondary hover:border-border-strong hover:text-foreground"
                  )}
                >
                    {category}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-muted">
              {visibleItems.length} sheet{visibleItems.length === 1 ? "" : "s"}
            </span>
          </div>

          {/* Authentic Asset Notice */}
          <p className="mt-4 rounded-md border border-border-subtle bg-elevated/70 px-4 py-2.5 text-xs text-secondary">
            {cadConfig.authenticityNotice}
          </p>

          {/* Drawing Sheet Grid */}
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-border-subtle bg-background"
              >
                <div>
                  {/* Preview Area */}
                  <div className="relative aspect-[16/10] w-full border-b border-border-subtle bg-[#E5E7EB]">
                    {item.imageSrc ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="relative block h-full w-full cursor-zoom-in p-1.5"
                          aria-label={`Inspect ${item.title} full size`}
                        >
                          <Image
                            src={item.imageSrc}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-contain p-1.5"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded border border-border-subtle bg-surface/95 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-xs hover:text-accent"
                          aria-label={`Inspect ${item.title} full size`}
                        >
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>Full Size</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
                        <FileImage
                          className="h-8 w-8 text-accent/70"
                          aria-hidden="true"
                        />
                        <span className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                          {item.status}
                        </span>
                        <span className="mt-1 font-mono text-[10px] text-muted">
                          {item.scaleOrMetadata}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Sheet Details */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        {item.category}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {item.scaleOrMetadata}
                      </span>
                    </div>
                    <h4 className="mt-2 font-heading text-base font-bold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border-subtle px-5 py-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {item.workflowTools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded bg-elevated px-2 py-0.5 font-mono text-[10px] text-secondary"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Supplied Drawings */}
      {lightboxItem && (lightboxItem.fullSizeSrc || lightboxItem.imageSrc) ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-xl border border-border-strong bg-surface p-5">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <div>
                <p className="font-mono text-xs text-accent">
                  {lightboxItem.category}
                </p>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle text-foreground hover:border-accent"
                aria-label="Close drawing preview"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-border-subtle bg-[#E5E7EB]">
              <Image
                src={lightboxItem.fullSizeSrc ?? lightboxItem.imageSrc ?? ""}
                alt={lightboxItem.title}
                fill
                sizes="100vw"
                className="object-contain p-2"
              />
            </div>
            <p className="mt-3 text-sm text-secondary">
              {lightboxItem.description}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { profileData } from "@/data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="no-print border-t border-border-subtle bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-elevated font-mono text-xs font-semibold text-accent">
                BA
              </span>
              <span className="font-heading text-base font-bold text-foreground">
                {profileData.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-secondary">
              {profileData.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              {profileData.contact.locationLabel}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Portfolio
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/#about" className="text-secondary hover:text-accent">
                    About Me
                  </Link>
                </li>
                <li>
                  <Link href="/#skills" className="text-secondary hover:text-accent">
                    Technical Expertise
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-secondary hover:text-accent">
                    Project Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/#architecture" className="text-secondary hover:text-accent">
                    Engineering &amp; Architecture
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Disciplines
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/#cad" className="text-secondary hover:text-accent">
                    CAD &amp; Draughtsmanship
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="text-secondary hover:text-accent">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/#training" className="text-secondary hover:text-accent">
                    Technical Training
                  </Link>
                </li>
                <li>
                  <Link href="/#education" className="text-secondary hover:text-accent">
                    Education &amp; Certs
                  </Link>
                </li>
                <li>
                  <Link href="/insights" className="text-secondary hover:text-accent">
                    Technical Insights
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Connect
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${profileData.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-secondary hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-secondary hover:text-accent"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileData.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-secondary hover:text-accent"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileData.contact.cadServiceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-secondary hover:text-accent"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Architectural Services</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            &copy; {profileData.resume.lastUpdated} {profileData.name}. Engineered
            with Next.js, TypeScript, and Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-elevated px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-accent hover:text-foreground"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

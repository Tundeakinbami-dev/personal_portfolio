import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { profileData } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { experienceEntries } from "@/data/experience";
import { trainingEntries } from "@/data/training";
import { featuredProjects } from "@/data/projects";
import { certificationEntries, educationEntries } from "@/data/education";
import { PrintResumeButton } from "@/components/resume/print-button";

export const metadata: Metadata = {
  title: "Resume / Curriculum Vitae",
  description: `Verified curriculum vitae of ${profileData.name} — ${profileData.primaryTitle}.`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="bg-background pb-20">
      <div className="no-print border-b border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profileData.resume.pdfPath}
              download={profileData.resume.fileName}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <PrintResumeButton />
          </div>
        </div>
      </div>

      {/* Printable ATS Resume Sheet */}
      <div className="mx-auto mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border-subtle bg-surface p-8 shadow-sm sm:p-10">
          <header className="border-b border-border-subtle pb-6">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {profileData.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-accent sm:text-sm">
              {profileData.primaryTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-secondary">
              <span>{profileData.contact.email}</span>
              <span>·</span>
              <span>linkedin.com/in/akinbamitunde</span>
              <span>·</span>
              <span>github.com/{profileData.contact.githubUsername}</span>
              <span>·</span>
              <span>{profileData.contact.cadServiceUrl}</span>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {profileData.aboutParagraphs[0]} {profileData.aboutParagraphs[2]}{" "}
              {profileData.aboutParagraphs[3]}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Technical Skills
            </h2>
            <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div key={cat.id}>
                  <span className="font-semibold text-foreground">
                    {cat.title}:{" "}
                  </span>
                  <span className="text-secondary">{cat.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-5">
              {experienceEntries.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      {exp.role} — {exp.organization}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs text-secondary">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Professional Development &amp; Technical Training
            </h2>
            <div className="mt-3 space-y-3">
              {trainingEntries.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      {item.organization} — {item.programme}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
              Selected Projects &amp; Concepts
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              {featuredProjects.map((project) => (
                <div key={project.slug}>
                  <span className="font-semibold text-foreground">
                    {project.name} ({project.classification}):{" "}
                  </span>
                  <span className="text-secondary">
                    {project.shortDescription} [{project.techStack.join(", ")}]
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                Education
              </h2>
              <ul className="mt-2 space-y-2 text-xs text-secondary">
                {educationEntries.map((edu) => (
                  <li key={edu.id}>
                    <span className="font-semibold text-foreground">
                      {edu.qualification} in {edu.field}
                    </span>{" "}
                    — {edu.institution} ({edu.period})
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                Certifications
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-secondary">
                {certificationEntries.map((cert) => (
                  <li key={cert.id}>
                    • {cert.name} ({cert.issuer})
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

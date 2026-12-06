import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { profileData } from "@/data/profile";
import { ProjectMockup } from "@/components/projects/project-mockup";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = featuredProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${profileData.name}`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">
) {
  const { slug } = await props.params;
  const projectIndex = featuredProjects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = featuredProjects[projectIndex];
  const nextProject =
    featuredProjects[(projectIndex + 1) % featuredProjects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.shortDescription,
    author: {
      "@type": "Person",
      name: profileData.name,
    },
    programmingLanguage: project.techStack,
    codeRepository: project.github.url ?? undefined,
  };

  return (
    <article className="bg-background pb-20">
      {/* Header Band */}
      <header className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded border border-border-strong bg-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
              {project.classification}
            </span>
            <span className="font-mono text-xs text-accent">
              {project.category}
            </span>
          </div>

          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.github.url ? (
              <a
                href={project.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border-strong bg-elevated/60 px-3.5 py-2 text-xs text-muted">
                <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{project.github.placeholderNote}</span>
              </span>
            )}

            {project.liveDemo.url ? (
              <a
                href={project.liveDemo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-accent"
              >
                <ExternalLink className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{project.liveDemo.label}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-border-strong bg-elevated/60 px-3.5 py-2 text-xs text-muted">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{project.liveDemo.placeholderNote}</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Status & Role Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Current Development Status
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {project.status}
            </p>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              My Role
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {project.role}
            </p>
          </section>
        </div>

        {/* Privacy & Safety Boundaries (where applicable) */}
        {project.privacyAndSafetyNotes &&
        project.privacyAndSafetyNotes.length > 0 ? (
          <section className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-6">
            <div className="flex items-center gap-2 font-heading text-base font-bold text-foreground">
              <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>Privacy &amp; Safety Boundaries</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-secondary">
              {project.privacyAndSafetyNotes.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Problem, Users & Solution */}
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Target Users
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-secondary">
              {project.targetUsers.map((user) => (
                <li key={user} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{user}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Proposed Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {project.proposedSolution}
            </p>
          </section>
        </div>

        {/* Visual Mockup & System Architecture */}
        <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Technical Architecture &amp; Product Blueprint
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {project.technicalArchitectureSummary}
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <ProjectMockup variant={project.mockupVariant} />
              <p className="mt-2.5 font-mono text-[11px] text-muted">
                {project.screenshotNote}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {project.architectureFlow.map((node, idx) => (
                <div
                  key={node.layer}
                  className="rounded-lg border border-border-subtle bg-background p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      0{idx + 1} · {node.layer}
                    </span>
                    <span className="rounded bg-elevated px-2 py-0.5 font-mono text-[11px] text-foreground">
                      {node.component}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                    {node.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-border-subtle pt-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Technology Stack
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border-subtle bg-background px-3 py-1 font-mono text-xs text-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Implemented vs Planned Features */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>Implemented / Core Capabilities</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              {project.implementedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Clock className="h-5 w-5 text-muted" aria-hidden="true" />
              <span>Planned Features &amp; Roadmap</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              {project.plannedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Challenges & Decisions */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <AlertTriangle className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>Engineering Challenges</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              {project.engineeringChallenges.map((challenge) => (
                <li key={challenge}>• {challenge}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Wrench className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>Implementation Decisions</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-secondary">
              {project.implementationDecisions.map((decision) => (
                <li key={decision}>• {decision}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Lessons Learned & Future Improvements */}
        <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="font-heading text-xl font-bold text-foreground">
              Lessons Learned &amp; Future Improvements
            </h2>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Lessons Learned
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-secondary">
                {project.lessonsLearned.map((lesson) => (
                  <li key={lesson}>• {lesson}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Future Improvements
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-secondary">
                {project.futureImprovements.map((improvement) => (
                  <li key={improvement}>• {improvement}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Next Case Study Footer */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Next Case Study
            </p>
            <p className="mt-1 font-heading text-lg font-bold text-foreground">
              {nextProject.name}
            </p>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover"
          >
            <span>Explore {nextProject.name}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}

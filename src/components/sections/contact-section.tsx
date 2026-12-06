"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { profileData } from "@/data/profile";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { SectionHeader } from "@/components/ui/section-header";

interface SubmitFeedback {
  type: "success" | "error";
  message: string;
}

export function ContactSection() {
  const [feedback, setFeedback] = React.useState<SubmitFeedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setFeedback(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          message:
            data.error ??
            "Unable to deliver your message right now. Please email directly.",
        });
        return;
      }

      setFeedback({
        type: "success",
        message:
          data.message ??
          "Message delivered successfully. Thank you for reaching out.",
      });
      reset();
    } catch {
      setFeedback({
        type: "error",
        message:
          "Network error while sending your message. You can reach me directly via email.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="10 // Resume & Contact"
          title="Let’s Build Practical Technology Together"
          description="Reach out for software engineering opportunities, applied AI product builds, PropTech concepts, data analytics collaboration, or AutoCAD technical drafting."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels & Resume */}
          <div className="space-y-5 lg:col-span-5">
            <div className="card-elevated rounded-2xl border border-border-subtle bg-background p-6">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Direct Channels
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li>
                  <a
                    href={`mailto:${profileData.contact.email}`}
                    className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3.5 transition-colors hover:border-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Email
                      </p>
                      <p className="truncate font-medium text-foreground">
                        {profileData.contact.email}
                      </p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={profileData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-3.5 transition-colors hover:border-accent"
                  >
                    <div className="flex items-center gap-3">
                      <LinkedinIcon className="h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          LinkedIn
                        </p>
                        <p className="font-medium text-foreground">
                          linkedin.com/in/akinbamitunde
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-muted"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={profileData.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-3.5 transition-colors hover:border-accent"
                  >
                    <div className="flex items-center gap-3">
                      <GithubIcon className="h-4 w-4 shrink-0 text-accent" />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          GitHub
                        </p>
                        <p className="font-medium text-foreground">
                          {profileData.contact.githubUsername}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-muted"
                      aria-hidden="true"
                    />
                  </a>
                </li>

                {profileData.contact.xUrl ? (
                  <li>
                    <a
                      href={profileData.contact.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background p-3.5 transition-colors hover:border-accent"
                    >
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                          X (Twitter)
                        </p>
                        <p className="font-medium text-foreground">
                          {profileData.contact.xHandle ?? profileData.contact.xUrl}
                        </p>
                      </div>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-muted"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ) : null}

                {profileData.contact.phone.enabled &&
                profileData.contact.phone.value ? (
                  <li className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Phone
                      </p>
                      <p className="font-medium text-foreground">
                        {profileData.contact.phone.value}
                      </p>
                    </div>
                  </li>
                ) : null}
              </ul>
            </div>

            {/* Resume Card */}
            <div className="card-elevated rounded-2xl border border-border-subtle bg-background p-6">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Curriculum Vitae / Resume
              </h3>
              <p className="mt-2 text-sm text-secondary">
                Download a clean PDF summary or inspect the interactive ATS-ready
                resume aligned with every project and role on this portfolio.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={profileData.resume.pdfPath}
                  download={profileData.resume.fileName}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-background px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>View Online Resume</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="card-elevated rounded-2xl border border-border-subtle bg-background p-6 sm:p-8"
            >
              <h3 className="font-heading text-lg font-bold text-foreground">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-muted">
                Validated server-side via Zod and delivered through the configured
                email service endpoint.
              </p>

              {/* Honeypot field hidden from screen readers and users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    {...register("name")}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-500" role="alert">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@organization.com"
                    {...register("email")}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-500" role="alert">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-foreground"
                >
                  Subject <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Engineering role, applied AI build, PropTech or CAD inquiry"
                  {...register("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-red-500" role="alert">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-foreground"
                >
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share context about your team, project scope, or collaboration idea..."
                  {...register("message")}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-md border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-500" role="alert">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {feedback ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                    feedback.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p>{feedback.message}</p>
                    {feedback.type === "error" ? (
                      <a
                        href={`mailto:${profileData.contact.email}`}
                        className="mt-1 inline-block font-semibold underline"
                      >
                        Email {profileData.contact.email} directly
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <span className="font-mono text-[11px] text-muted">
                  Direct fallback: {profileData.contact.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

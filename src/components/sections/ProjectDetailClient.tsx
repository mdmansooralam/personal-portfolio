"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/providers/MotionProvider";

interface ProjectDetailClientProps {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const { showToast } = useToast();

  const handleMissingLink = (kind: "GitHub repository" | "Live demo") => {
    showToast(
      `${project.title} — ${kind} URL is configurable`,
      "Add the live URL in src/data/projects.ts when published."
    );
  };

  return (
    <article className="relative pt-32 pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(139,92,246,0.16),rgba(0,217,255,0.06)_55%,transparent_80%)]"
      />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all projects</span>
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <p className="font-mono text-xs text-[var(--accent-cyan)]">
            {project.category}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.shortDescription}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <Button href={project.liveUrl} external variant="primary" size="md">
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => handleMissingLink("Live demo")}
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}

            {project.githubUrl ? (
              <Button
                href={project.githubUrl}
                external
                variant="secondary"
                size="md"
              >
                <FaGithub className="h-4 w-4" />
                <span>View Source on GitHub</span>
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="md"
                onClick={() => handleMissingLink("GitHub repository")}
              >
                <FaGithub className="h-4 w-4" />
                <span>View Source</span>
              </Button>
            )}
          </div>
        </motion.header>

        {/* Full Interactive Preview Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="group mt-10"
        >
          <ProjectVisual
            type={project.visualType}
            className="min-h-[300px] sm:min-h-[360px]"
          />
        </motion.div>

        {/* Body Content */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="surface-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Overview
              </h2>
              <p className="mt-3.5 text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-base">
                {project.overview}
              </p>
            </section>

            <section className="surface-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Technical Contributions
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[var(--accent-violet)]" />
                <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  System &amp; Architecture Notes
                </h2>
              </div>
              <ol className="mt-5 space-y-4">
                {project.architectureNotes.map((note, idx) => (
                  <li
                    key={note}
                    className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-violet-soft)] font-mono text-xs text-[var(--accent-violet)]">
                      {idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="surface-card rounded-3xl p-6">
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-3xl p-6">
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Interested in this architecture?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Reach out to discuss the system design, model integration, or a
                similar build.
              </p>
              <div className="mt-5">
                <Button href="/#contact" variant="primary" size="sm" className="w-full">
                  <span>Start a Conversation</span>
                </Button>
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="surface-card group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-[var(--accent-cyan)]/50"
            >
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Previous Project
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                  {prevProject.title}
                </p>
              </div>
              <ArrowLeft className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-x-1" />
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="surface-card group flex items-center justify-between rounded-2xl p-5 text-right transition-colors hover:border-[var(--accent-violet)]/50 sm:flex-row-reverse sm:text-left"
            >
              <div className="sm:text-right">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Next Project
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-violet)]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

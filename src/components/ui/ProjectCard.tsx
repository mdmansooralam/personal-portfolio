"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { useToast } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  featured?: boolean;
}

export function ProjectCard({
  project,
  index,
  featured = false,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const { showToast } = useToast();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * (featured ? 2.5 : 4);
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * (featured ? 2.5 : 4);
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleMissingLink = (kind: "GitHub repository" | "Live demo") => {
    showToast(
      `${project.title} — ${kind} URL is configurable`,
      "Set githubUrl or liveUrl in src/data/projects.ts when ready to publish."
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className={cn("h-full", featured && "lg:col-span-3")}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? "transform 440ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease"
              : "transform 95ms linear, border-color 250ms ease",
        }}
        className={cn(
          "surface-card spotlight-card group relative flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-[var(--accent-violet)]/50",
          featured ? "lg:grid lg:grid-cols-12" : ""
        )}
      >
        {/* Interactive Preview Frame */}
        <div
          className={cn(
            "p-4 sm:p-5",
            featured ? "lg:col-span-6 lg:p-6" : "pb-0"
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Inspect ${project.title} details`}
            className="block h-full"
          >
            <ProjectVisual
              type={project.visualType}
              className={featured ? "min-h-[270px] lg:min-h-[340px]" : "h-56"}
            />
          </Link>
        </div>

        {/* Details & Actions */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-6",
            featured ? "lg:col-span-6 lg:p-8" : "pt-5"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-cyan)]">
                {project.category}
              </span>
              {featured && (
                <span className="rounded-full border border-[var(--accent-violet)]/40 bg-[var(--accent-violet-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-violet)]">
                  Featured Platform
                </span>
              )}
            </div>

            <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[var(--accent-cyan)]"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>

            {/* Featured project highlights */}
            {featured && (
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.contributions.slice(0, 6).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-violet)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Technology Badges */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="flex items-center gap-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleMissingLink("GitHub repository")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </button>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-violet)]/40 bg-[var(--accent-violet-soft)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)] hover:bg-[var(--accent-violet)] hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleMissingLink("Live demo")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)]/50 hover:text-[var(--text-primary)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

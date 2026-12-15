"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SITE_CONFIG } from "@/data/site";
import { useToast } from "@/components/providers/MotionProvider";

export function Footer() {
  const { showToast } = useToast();

  const handlePlaceholderLink = (label: string) => {
    showToast(
      `${label} link can be configured in src/data/site.ts`,
      "No placeholder profiles are invented — add your live URL anytime."
    );
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] font-display text-xs font-semibold">
                <span className="bg-gradient-to-br from-[var(--accent-violet)] to-[var(--accent-cyan)] bg-clip-text text-transparent">
                  {SITE_CONFIG.monogram}
                </span>
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-sm text-[var(--text-muted)]">
              {SITE_CONFIG.role} · {SITE_CONFIG.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SITE_CONFIG.navLinks.slice(0, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {SITE_CONFIG.contact.githubUrl ? (
              <a
                href={SITE_CONFIG.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)]"
              >
                <FaGithub className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handlePlaceholderLink("GitHub")}
                aria-label="GitHub profile placeholder"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)]"
              >
                <FaGithub className="h-4 w-4" />
              </button>
            )}

            {SITE_CONFIG.contact.linkedinUrl ? (
              <a
                href={SITE_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handlePlaceholderLink("LinkedIn")}
                aria-label="LinkedIn profile placeholder"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </button>
            )}

            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              aria-label="Email Md Mansoor Alam"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll back to top"
              className="ml-1 flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.name}. Crafted with Next.js,
            Three.js, and Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            {SITE_CONFIG.designation} · {SITE_CONFIG.organization}
          </p>
        </div>
      </div>
    </footer>
  );
}

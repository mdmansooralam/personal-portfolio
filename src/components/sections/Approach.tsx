"use client";

import { motion } from "framer-motion";
import {
  APPROACH_PRINCIPLES,
  type ApproachVisualKind,
} from "@/data/approach";
import { SectionHeading } from "@/components/ui/SectionHeading";

function PrincipleSchematic({ kind }: { kind: ApproachVisualKind }) {
  switch (kind) {
    case "scalable":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <rect
            x="6"
            y="18"
            width="20"
            height="12"
            rx="3"
            fill="none"
            stroke="var(--accent-cyan)"
            strokeWidth="1.4"
          />
          <line
            x1="26"
            y1="24"
            x2="48"
            y2="12"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <line
            x1="26"
            y1="24"
            x2="48"
            y2="24"
            stroke="var(--accent-violet)"
            strokeWidth="1.4"
          />
          <line
            x1="26"
            y1="24"
            x2="48"
            y2="36"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          {[12, 24, 36].map((cy, i) => (
            <rect
              key={cy}
              x="50"
              y={cy - 5}
              width="24"
              height="10"
              rx="3"
              fill={i === 1 ? "rgba(139,92,246,0.22)" : "none"}
              stroke={i === 1 ? "var(--accent-violet)" : "var(--accent-cyan)"}
              strokeOpacity={i === 1 ? 1 : 0.6}
              strokeWidth="1.3"
            />
          ))}
          <circle cx="96" cy="24" r="8" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.3" />
          <circle cx="96" cy="24" r="3" fill="var(--accent-cyan)" />
        </svg>
      );
    case "maintainable":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="44"
            height="32"
            rx="6"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <line x1="16" y1="18" x2="38" y2="18" stroke="var(--accent-violet)" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="25" x2="44" y2="25" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="32" x2="32" y2="32" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
          <rect
            x="64"
            y="14"
            width="42"
            height="20"
            rx="5"
            fill="rgba(0,217,255,0.1)"
            stroke="var(--accent-cyan)"
            strokeWidth="1.3"
          />
          <line x1="52" y1="24" x2="64" y2="24" stroke="var(--accent-violet)" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
      );
    case "problem":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <circle cx="28" cy="24" r="14" fill="none" stroke="var(--accent-violet)" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx="28" cy="24" r="5" fill="var(--accent-violet)" />
          <path d="M46 24 H84" stroke="var(--accent-cyan)" strokeWidth="1.4" />
          <polygon points="88,24 81,19 81,29" fill="var(--accent-cyan)" />
          <rect x="94" y="14" width="18" height="20" rx="4" fill="rgba(139,92,246,0.2)" stroke="var(--accent-violet)" strokeWidth="1.3" />
        </svg>
      );
    case "automate":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <path
            d="M22 32 A14 14 0 1 1 42 32"
            fill="none"
            stroke="var(--accent-cyan)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M52 24 H98"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
          <circle cx="64" cy="24" r="4" fill="var(--accent-violet)" />
          <circle cx="82" cy="24" r="4" fill="var(--accent-cyan)" />
          <circle cx="100" cy="24" r="5" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
        </svg>
      );
    case "ai-value":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <polygon
            points="32,8 48,18 48,34 32,42 16,34 16,18"
            fill="rgba(139,92,246,0.16)"
            stroke="var(--accent-violet)"
            strokeWidth="1.4"
          />
          <circle cx="32" cy="25" r="4" fill="var(--accent-cyan)" />
          <line x1="48" y1="25" x2="72" y2="25" stroke="var(--accent-cyan)" strokeWidth="1.4" />
          <rect x="74" y="13" width="34" height="24" rx="6" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
          <path d="M82 26 L88 31 L100 19" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "reliability":
      return (
        <svg viewBox="0 0 120 48" className="h-11 w-28" aria-hidden="true">
          <path
            d="M8 30 L28 30 L38 14 L50 36 L62 20 L74 28 L112 28"
            fill="none"
            stroke="var(--accent-cyan)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="112" cy="28" r="3.5" fill="var(--accent-violet)" />
        </svg>
      );
  }
}

export function Approach() {
  return (
    <section
      id="approach"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="My Approach"
          title="How I Think About Engineering."
          subtitle="The engineering principles guiding how I evaluate trade-offs, structure software, and integrate generative AI into real products."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APPROACH_PRINCIPLES.map((principle, idx) => (
            <motion.article
              key={principle.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-cyan)]/45"
            >
              <div>
                <div className="mb-5 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 transition-colors group-hover:border-[var(--border-strong)]">
                  <PrincipleSchematic kind={principle.visual} />
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-violet)] opacity-60 transition-opacity group-hover:opacity-100" />
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {principle.description}
                </p>
              </div>

              <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-secondary)]">
                {principle.practice}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

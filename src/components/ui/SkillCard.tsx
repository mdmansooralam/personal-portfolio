"use client";

import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { SkillCategory } from "@/data/skills";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  category: SkillCategory;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}

export function SkillCard({
  category,
  index,
  expanded,
  onToggle,
}: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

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

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 4.5;
    const rotateX = -((y - centerY) / centerY) * 4.5;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isViolet = category.accent === "violet";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            tilt.rotateX === 0 && tilt.rotateY === 0
              ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease"
              : "transform 90ms linear, border-color 250ms ease",
        }}
        className={cn(
          "surface-card spotlight-card group flex h-full flex-col justify-between rounded-3xl p-6 transition-colors",
          isViolet
            ? "hover:border-[var(--accent-violet)]/50"
            : "hover:border-[var(--accent-cyan)]/50"
        )}
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isViolet
                      ? "bg-[var(--accent-violet)] shadow-[0_0_12px_var(--accent-violet)]"
                      : "bg-[var(--accent-cyan)] shadow-[0_0_12px_var(--accent-cyan)]"
                  )}
                />
                <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {category.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {category.summary}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              {category.items.length}
            </span>
          </div>

          {/* Technology Chips with Real Icons */}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={category.title}>
            {category.items.map((skill) => (
              <li
                key={skill.name}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all duration-200",
                  isViolet
                    ? "hover:border-[var(--accent-violet)]/55 hover:text-[var(--text-primary)] hover:shadow-[0_0_18px_-6px_rgba(139,92,246,0.75)]"
                    : "hover:border-[var(--accent-cyan)]/55 hover:text-[var(--text-primary)] hover:shadow-[0_0_18px_-6px_rgba(0,217,255,0.75)]"
                )}
              >
                <span
                  className={cn(
                    "transition-colors",
                    isViolet
                      ? "text-[var(--accent-violet)]"
                      : "text-[var(--accent-cyan)]"
                  )}
                >
                  <TechIcon iconKey={skill.iconKey} className="h-3.5 w-3.5" />
                </span>
                <span>{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable Deep-Dive Footer */}
        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="flex w-full cursor-pointer items-center justify-between text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>{expanded ? "Hide engineering context" : "How I apply this stack"}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                expanded && "rotate-180 text-[var(--accent-cyan)]"
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {category.deepDive}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.focusAreas.map((area) => (
                    <span
                      key={area}
                      className={cn(
                        "rounded-md px-2 py-0.5 font-mono text-[10px]",
                        isViolet
                          ? "bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]"
                          : "bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]"
                      )}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

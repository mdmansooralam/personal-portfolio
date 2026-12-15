"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES, type SkillCategoryId } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { cn } from "@/lib/utils";

type FilterValue = "all" | SkillCategoryId;

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    ai: true,
  });

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="stack"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Technical Arsenal"
            title="My Engineering Stack."
            subtitle="Technologies I build with across user interfaces, backend APIs, data stores, generative AI models, and cloud infrastructure."
          />

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                activeFilter === "all"
                  ? "border-[var(--accent-violet)] bg-[var(--accent-violet)] text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.8)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              )}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const selected = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(category.id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                    selected
                      ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {category.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Tilt Skill Cards */}
        <motion.div
          layout
          className={cn(
            "mt-12 grid gap-6",
            visibleCategories.length === 1
              ? "grid-cols-1 max-w-3xl"
              : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
          )}
        >
          {visibleCategories.map((category, idx) => (
            <SkillCard
              key={category.id}
              category={category}
              index={idx}
              expanded={Boolean(expandedIds[category.id]) || visibleCategories.length === 1}
              onToggle={() => toggleExpanded(category.id)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

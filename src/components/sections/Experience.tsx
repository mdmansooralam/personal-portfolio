"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Experience"
          title="My Professional Journey."
          subtitle="Hands-on engineering across full-stack products, generative AI systems, and Google Cloud GPU infrastructure."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Animated Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-[var(--border-subtle)] sm:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[var(--accent-violet)] via-[var(--accent-cyan)] to-[var(--accent-violet)] shadow-[0_0_16px_rgba(0,217,255,0.65)] sm:left-4"
          />

          <div className="space-y-10">
            {EXPERIENCE_TIMELINE.map((entry) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-cyan)] bg-[var(--bg-primary)] sm:-left-[40px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]" />
                </span>

                <div className="surface-card rounded-3xl p-6 sm:p-9">
                  {/* Top Header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-center">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-violet)]/35 bg-[var(--accent-violet-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-violet)]">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{entry.period}</span>
                      </div>
                      <h3 className="mt-3.5 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {entry.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Building2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                          {entry.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                          <MapPin className="h-3.5 w-3.5" />
                          {entry.location}
                        </span>
                      </div>
                    </div>

                    <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                      {entry.summary}
                    </p>
                  </div>

                  {/* Structured Responsibilities Grid */}
                  <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {entry.highlights.map((item, hIdx) => (
                      <motion.div
                        key={item.area}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.4,
                          delay: hIdx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 transition-colors hover:border-[var(--border-strong)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                          <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {item.area}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          {item.detail}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Technologies Applied */}
                  <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
                    <span className="mr-2 text-xs text-[var(--text-muted)]">
                      Core environment:
                    </span>
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

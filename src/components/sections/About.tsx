"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Layers, Server } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const STACK_STRATA = [
  {
    id: "interface",
    title: "Product Interface",
    icon: Globe,
    accent: "cyan" as const,
    tools: "React · Next.js · TypeScript · Tailwind CSS",
    detail:
      "Interactive frontends built for clarity, fast feedback, and smooth real-time job state visualization.",
  },
  {
    id: "backend",
    title: "API & Orchestration",
    icon: Server,
    accent: "violet" as const,
    tools: "Python · FastAPI · Node.js · PostgreSQL · MongoDB",
    detail:
      "Clean REST architectures, authentication boundaries, database modeling, and non-blocking job coordination.",
  },
  {
    id: "genai",
    title: "Generative AI Systems",
    icon: Cpu,
    accent: "violet" as const,
    tools: "Gemini API · Vertex AI · SDXL · InfiniteTalk · Wan Video",
    detail:
      "Applied generative research spanning product catalog imagery, expressive AI video pipelines, and agentic workflows.",
  },
  {
    id: "cloud",
    title: "Cloud & GPU Runtime",
    icon: Layers,
    accent: "cyan" as const,
    tools: "GCP · Cloud Run GPUs · Pub/Sub · Docker · Cloud Storage",
    detail:
      "Containerized asynchronous workers and message-driven infrastructure engineered to scale compute cleanly.",
  },
];

const JOURNEY_PARAGRAPHS = [
  "My work lives where software engineering meets applied artificial intelligence. Rather than treating frontend UI, backend APIs, AI models, and cloud infrastructure as separate silos, I design them as one coherent system.",
  "At Indixpert Technology Pvt. Ltd., I build full-stack web applications alongside generative image and video platforms — wiring React and Next.js interfaces directly into FastAPI services, Google Vertex AI and Gemini pipelines, and containerized Cloud Run GPU workers coordinated over Pub/Sub.",
  "What motivates me most is solving concrete engineering problems: turning complex generative model research into dependable workflows, debugging thorny distributed execution issues, and turning ambitious product concepts into working software.",
];

export function About() {
  const [activeLayer, setActiveLayer] = useState<string>(STACK_STRATA[2].id);

  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7">
            <SectionHeading
              label="About"
              title="More Than Just Writing Code."
              subtitle={SITE_CONFIG.summary}
            />

            <div className="mt-9 space-y-5">
              {JOURNEY_PARAGRAPHS.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="max-w-[65ch] text-base leading-[1.75] text-[var(--text-secondary)]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Grounded Identity Facts — No fabricated stats */}
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-3"
            >
              <div>
                <dt className="text-xs text-[var(--text-muted)]">
                  Current role
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {SITE_CONFIG.designation}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">
                  Organization
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {SITE_CONFIG.organization}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Location</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {SITE_CONFIG.location}
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Interactive Layered Engineering Blueprint Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    End-to-End Engineering Scope
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Select any layer to inspect how the stack connects
                  </p>
                </div>
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-cyan)]">
                  4 layers
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {STACK_STRATA.map((layer) => {
                  const Icon = layer.icon;
                  const isActive = activeLayer === layer.id;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      aria-expanded={isActive}
                      className={cn(
                        "group w-full cursor-pointer rounded-2xl border p-4 text-left transition-all duration-250",
                        isActive
                          ? layer.accent === "violet"
                            ? "border-[var(--accent-violet)]/60 bg-[var(--accent-violet-soft)]"
                            : "border-[var(--accent-cyan)]/60 bg-[var(--accent-cyan-soft)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 hover:border-[var(--border-strong)]"
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={cn(
                            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                            isActive
                              ? layer.accent === "violet"
                                ? "border-[var(--accent-violet)]/50 bg-[var(--accent-violet)]/20 text-[var(--accent-violet)]"
                                : "border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)]"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                              {layer.title}
                            </h3>
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full transition-opacity",
                                layer.accent === "violet"
                                  ? "bg-[var(--accent-violet)]"
                                  : "bg-[var(--accent-cyan)]",
                                isActive ? "opacity-100" : "opacity-30"
                              )}
                            />
                          </div>
                          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                            {layer.tools}
                          </p>
                          <motion.div
                            initial={false}
                            animate={{
                              height: isActive ? "auto" : 0,
                              opacity: isActive ? 1 : 0,
                            }}
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {layer.detail}
                            </p>
                          </motion.div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

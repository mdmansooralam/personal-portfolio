"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  Cpu,
  Database,
  HardDrive,
  Monitor,
  Play,
  Radio,
  RotateCcw,
  Server,
  Sparkles,
} from "lucide-react";
import { ARCHITECTURE_NODES } from "@/data/architecture";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const NODE_ICONS: Record<string, typeof Monitor> = {
  "react-frontend": Monitor,
  "fastapi-backend": Server,
  "google-pubsub": Radio,
  "gpu-worker-pool": Cpu,
  "ai-models": Sparkles,
  "cloud-storage": HardDrive,
  "database-job-status": Database,
};

export function Architecture() {
  const [selectedId, setSelectedId] = useState<string>(ARCHITECTURE_NODES[0].id);
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState<number>(-1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedId) ??
    ARCHITECTURE_NODES[0];

  const stopSimulation = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setSimulating(false);
    setSimStep(-1);
  };

  const runSimulation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSimulating(true);
    setSimStep(0);
    setSelectedId(ARCHITECTURE_NODES[0].id);

    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= ARCHITECTURE_NODES.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        setSimulating(false);
        setSimStep(ARCHITECTURE_NODES.length - 1);
        return;
      }
      setSimStep(step);
      setSelectedId(ARCHITECTURE_NODES[step].id);
    }, 950);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section
      id="architecture"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(139,92,246,0.08),transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="Architecture & Engineering"
            title="Behind the Systems."
            subtitle="An interactive look at an asynchronous AI media generation pipeline. Hover or select any stage to inspect its role, or simulate a live job traversing the system."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={simulating ? stopSimulation : runSimulation}
              className={cn(
                "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-medium transition-all",
                simulating
                  ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--text-primary)]"
                  : "border-[var(--accent-violet)]/50 bg-[var(--accent-violet)] text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.8)] hover:brightness-110"
              )}
            >
              {simulating ? (
                <>
                  <RotateCcw className="h-4 w-4 animate-spin" />
                  <span>Stop Simulation</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>Simulate Pipeline Job</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Interactive Diagram + Inspector Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Animated Flow Pipeline */}
          <div className="surface-card relative rounded-3xl p-5 sm:p-7 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]" />
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  ai_media_generation_pipeline
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {simulating
                  ? `Tracing stage ${simStep + 1} / ${ARCHITECTURE_NODES.length}`
                  : "7 stages · async event-driven flow"}
              </span>
            </div>

            <div className="relative flex flex-col">
              {ARCHITECTURE_NODES.map((node, idx) => {
                const Icon = NODE_ICONS[node.id] ?? Server;
                const isSelected = selectedNode.id === node.id;
                const isVisited = simStep >= idx;
                const isCurrentSim = simulating && simStep === idx;
                const isViolet = node.accent === "violet";
                const isLast = idx === ARCHITECTURE_NODES.length - 1;

                return (
                  <div key={node.id} className="relative flex flex-col items-stretch">
                    <button
                      type="button"
                      onClick={() => {
                        if (simulating) stopSimulation();
                        setSelectedId(node.id);
                      }}
                      onMouseEnter={() => {
                        if (!simulating) setSelectedId(node.id);
                      }}
                      onFocus={() => {
                        if (!simulating) setSelectedId(node.id);
                      }}
                      aria-pressed={isSelected}
                      className={cn(
                        "group relative flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-250 sm:px-5",
                        isSelected
                          ? isViolet
                            ? "border-[var(--accent-violet)] bg-[var(--accent-violet-soft)] shadow-[0_0_30px_-12px_rgba(139,92,246,0.75)]"
                            : "border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] shadow-[0_0_30px_-12px_rgba(0,217,255,0.65)]"
                          : isVisited
                            ? "border-[var(--border-strong)] bg-[var(--bg-primary)]/90"
                            : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 hover:border-[var(--border-strong)]"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
                            isSelected
                              ? isViolet
                                ? "border-[var(--accent-violet)]/60 bg-[var(--accent-violet)]/20 text-[var(--accent-violet)]"
                                : "border-[var(--accent-cyan)]/60 bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">
                              0{node.step}
                            </span>
                            <h3 className="font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                              {node.label}
                            </h3>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                            {node.layer}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline-block">
                          {node.shortLabel}
                        </span>
                        <span
                          className={cn(
                            "h-2.5 w-2.5 rounded-full transition-all",
                            isCurrentSim
                              ? "scale-125 bg-[var(--accent-cyan)] shadow-[0_0_12px_var(--accent-cyan)]"
                              : isSelected
                                ? isViolet
                                  ? "bg-[var(--accent-violet)] shadow-[0_0_10px_var(--accent-violet)]"
                                  : "bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]"
                                : "bg-[var(--border-strong)]"
                          )}
                        />
                      </div>
                    </button>

                    {/* Animated Connector & Moving Data Packet */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="relative ml-9 flex h-7 items-center"
                      >
                        <div className="relative h-full w-[2px] overflow-hidden bg-[var(--border-subtle)]">
                          <motion.span
                            animate={{
                              y: ["-100%", "260%"],
                            }}
                            transition={{
                              duration: simulating ? 0.85 : 1.9,
                              repeat: Infinity,
                              ease: "linear",
                              delay: idx * 0.22,
                            }}
                            className={cn(
                              "absolute inset-x-0 top-0 h-3.5 rounded-full",
                              idx % 2 === 0
                                ? "bg-gradient-to-b from-transparent via-[var(--accent-cyan)] to-[var(--accent-violet)]"
                                : "bg-gradient-to-b from-transparent via-[var(--accent-violet)] to-[var(--accent-cyan)]"
                            )}
                          />
                        </div>
                        <ArrowDown className="ml-2 h-3 w-3 text-[var(--text-muted)]/60" />
                        <span className="ml-2 font-mono text-[10px] text-[var(--text-muted)]">
                          {node.inputOutput.out}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Status Feedback Loop Indicator */}
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)]/45 px-4 py-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                <span>
                  Feedback loop: Job status &amp; signed Cloud Storage URI sync
                  back to React Frontend
                </span>
                <span className="hidden text-[var(--accent-cyan)] sm:inline">
                  Async cycle
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Live Architectural Component Inspector */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <span className="font-mono text-xs text-[var(--accent-cyan)]">
                  Stage 0{selectedNode.step} / 0{ARCHITECTURE_NODES.length}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {selectedNode.layer}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5"
                >
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {selectedNode.label}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {selectedNode.summary}
                  </p>

                  {/* Telemetry status line */}
                  <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 p-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--accent-cyan)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" />
                      <span>{selectedNode.telemetryLabel}</span>
                    </div>

                    <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-3.5 text-xs sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          INPUT
                        </p>
                        <p className="mt-1 text-[var(--text-primary)]">
                          {selectedNode.inputOutput.in}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          OUTPUT
                        </p>
                        <p className="mt-1 text-[var(--text-primary)]">
                          {selectedNode.inputOutput.out}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Engineering Decision Rationale */}
                  <div className="mt-5 rounded-2xl border border-[var(--accent-violet)]/30 bg-[var(--accent-violet-soft)] p-4">
                    <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
                      Why this boundary matters
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {selectedNode.engineeringNote}
                    </p>
                  </div>

                  {/* Component Technologies */}
                  <div className="mt-6">
                    <p className="text-xs text-[var(--text-muted)]">
                      Technologies in this stage
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedNode.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

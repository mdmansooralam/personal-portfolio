"use client";

import type { ProjectVisualType } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  type: ProjectVisualType;
  className?: string;
}

export function ProjectVisual({ type, className }: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0B0D15]",
        className
      )}
    >
      {/* Subtle grid + ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {type === "curatto" && <CurattoPreview />}
      {type === "video-pipeline" && <VideoPipelinePreview />}
      {type === "code-research" && <CodeResearchPreview />}
      {type === "restaurant" && <RestaurantPreview />}
    </div>
  );
}

function CurattoPreview() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.38)_0%,transparent_70%)] blur-2xl transition-transform duration-700 group-hover:scale-125"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-6 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.24)_0%,transparent_70%)] blur-2xl transition-transform duration-700 group-hover:scale-125"
      />

      {/* Top Studio Bar */}
      <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
          <span className="font-mono text-[11px] text-white/85">
            curatto.studio / catalog-pipeline
          </span>
        </div>
        <span className="rounded-md bg-[#8B5CF6]/20 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
          Vertex AI · Gemini
        </span>
      </div>

      {/* Central Interactive Catalog Canvas */}
      <div className="relative z-10 my-4 grid grid-cols-12 gap-3">
        {/* Main Generated Studio Frame */}
        <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-[#131626] to-[#0D101B] p-4 transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-[#00D9FF]">
              STUDIO_FRAME_01
            </span>
            <span className="h-1.5 w-12 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full w-3/4 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#00D9FF]" />
            </span>
          </div>
          <div className="my-4 flex items-center justify-center">
            <svg viewBox="0 0 140 90" className="h-20 w-32">
              <defs>
                <linearGradient id="curattoObj" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#00D9FF" />
                </linearGradient>
              </defs>
              <ellipse
                cx="70"
                cy="74"
                rx="46"
                ry="8"
                fill="rgba(0,217,255,0.16)"
              />
              <rect
                x="44"
                y="16"
                width="52"
                height="52"
                rx="14"
                fill="url(#curattoObj)"
                fillOpacity="0.22"
                stroke="url(#curattoObj)"
                strokeWidth="1.5"
              />
              <circle
                cx="70"
                cy="42"
                r="14"
                fill="none"
                stroke="#00D9FF"
                strokeOpacity="0.85"
                strokeWidth="1.5"
              />
              <circle cx="70" cy="42" r="5" fill="#FFFFFF" />
            </svg>
          </div>
          <div className="flex items-center justify-between text-[10px] text-white/60">
            <span>Catalog lighting pass</span>
            <span className="font-mono text-white/80">Image + Video</span>
          </div>
        </div>

        {/* Right Async Worker Queue Stack */}
        <div className="col-span-5 flex flex-col gap-2.5">
          {[
            { label: "FastAPI Job", status: "Queued", color: "#00D9FF" },
            { label: "Pub/Sub Topic", status: "Dispatched", color: "#8B5CF6" },
            { label: "Cloud Run GPU", status: "Rendering", color: "#00D9FF" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-1 flex-col justify-center rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 transition-colors duration-300 group-hover:border-white/20"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-white/85">
                  {item.label}
                </span>
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 8px ${item.color}`,
                  }}
                />
              </div>
              <span className="mt-1 text-[10px] text-white/50">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Output Variants */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[10px] text-white/65">
        <span className="font-mono">async_worker_pool</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-6 rounded-sm bg-[#8B5CF6]/55" />
          <span className="h-2 w-6 rounded-sm bg-[#00D9FF]/55" />
          <span className="h-2 w-6 rounded-sm bg-white/25" />
        </div>
      </div>
    </div>
  );
}

function VideoPipelinePreview() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.28)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between text-[10px]">
        <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[#00D9FF]">
          InfiniteTalk + Wan
        </span>
        <span className="font-mono text-white/55">FastAPI Media Pipeline</span>
      </div>

      {/* Multi-frame synthesis strip */}
      <div className="relative z-10 my-4 grid grid-cols-3 gap-2.5">
        {["Audio Sync", "Motion Pass", "Final Mux"].map((step, i) => (
          <div
            key={step}
            className="flex flex-col items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="flex h-10 w-full items-end justify-center gap-1">
              {[0.4, 0.85, 0.6, 1, 0.55].map((bar, bIdx) => (
                <span
                  key={bIdx}
                  className="w-1 rounded-full bg-gradient-to-t from-[#8B5CF6] to-[#00D9FF]"
                  style={{
                    height: `${Math.round(bar * (22 + i * 5))}px`,
                    opacity: 0.55 + bar * 0.45,
                  }}
                />
              ))}
            </div>
            <span className="mt-2 font-mono text-[9px] text-white/75">
              {step}
            </span>
          </div>
        ))}
      </div>

      {/* Timeline Track */}
      <div className="relative z-10 space-y-1.5">
        <div className="flex justify-between font-mono text-[9px] text-white/50">
          <span>VIDEO_TRACK</span>
          <span>CLOUD_RUNTIME</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#00D9FF] to-[#8B5CF6] transition-all duration-700 group-hover:w-5/6" />
        </div>
      </div>
    </div>
  );
}

function CodeResearchPreview() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -bottom-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.34)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span className="font-mono text-[10px] text-[#C4B5FD]">
          gemini_workflow.py
        </span>
      </div>

      {/* Structured Agentic Code Flow */}
      <div className="relative z-10 my-3 rounded-xl border border-white/10 bg-[#080A11]/90 p-3.5 font-mono text-[11px] leading-relaxed">
        <p className="text-white/45"># Structured code synthesis flow</p>
        <p className="mt-1">
          <span className="text-[#C4B5FD]">spec</span>{" "}
          <span className="text-white/50">=</span>{" "}
          <span className="text-[#00D9FF]">analyze_intent</span>
          <span className="text-white/75">(prompt)</span>
        </p>
        <p>
          <span className="text-[#C4B5FD]">plan</span>{" "}
          <span className="text-white/50">=</span>{" "}
          <span className="text-[#00D9FF]">gemini.structure</span>
          <span className="text-white/75">(spec)</span>
        </p>
        <p>
          <span className="text-[#C4B5FD]">modules</span>{" "}
          <span className="text-white/50">=</span>{" "}
          <span className="text-[#00D9FF]">synthesize_graph</span>
          <span className="text-white/75">(plan)</span>
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/60">
        <span>Prompt → Spec → Code</span>
        <span className="rounded bg-[#8B5CF6]/20 px-2 py-0.5 text-[#C4B5FD]">
          Agentic R&amp;D
        </span>
      </div>
    </div>
  );
}

function RestaurantPreview() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.22)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#00D9FF]">
          MERN FULL-STACK
        </span>
        <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-white/70">
          REST API · MongoDB
        </span>
      </div>

      {/* Menu Cards + API Bridge */}
      <div className="relative z-10 my-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="h-2 w-12 rounded bg-[#8B5CF6]/60" />
          <div className="mt-2 h-1.5 w-20 rounded bg-white/25" />
          <div className="mt-1.5 h-1.5 w-16 rounded bg-white/15" />
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#00D9FF]">
              React UI
            </span>
            <span className="h-4 w-4 rounded-full border border-white/20 bg-white/10" />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-transform duration-500 group-hover:translate-y-0.5">
          <div className="h-2 w-14 rounded bg-[#00D9FF]/60" />
          <div className="mt-2 h-1.5 w-20 rounded bg-white/25" />
          <div className="mt-1.5 h-1.5 w-14 rounded bg-white/15" />
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#C4B5FD]">
              Express API
            </span>
            <span className="h-4 w-4 rounded-full border border-white/20 bg-white/10" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-white/65">
        <span>GET /api/menu</span>
        <span className="text-[#00D9FF]">200 OK</span>
      </div>
    </div>
  );
}

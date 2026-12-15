export type ApproachVisualKind =
  | "scalable"
  | "maintainable"
  | "problem"
  | "automate"
  | "ai-value"
  | "reliability";

export interface ApproachPrinciple {
  id: string;
  title: string;
  description: string;
  practice: string;
  visual: ApproachVisualKind;
}

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    id: "scalable-systems",
    title: "Build scalable systems",
    description:
      "Design boundaries so stateless APIs, asynchronous queues, and compute workers can scale independently as demand grows.",
    practice: "Decoupled services · Async messaging · Clear contracts",
    visual: "scalable",
  },
  {
    id: "maintainable-code",
    title: "Write maintainable code",
    description:
      "Favor clarity over cleverness: strong TypeScript and Python typing, focused modules, and predictable naming that teammates can extend safely.",
    practice: "Modular design · Typed interfaces · Readable diffs",
    visual: "maintainable",
  },
  {
    id: "understand-problem",
    title: "Understand the problem before implementation",
    description:
      "Map constraints, data flow, failure modes, and user intent before opening an editor — avoiding expensive rewrites downstream.",
    practice: "Constraint mapping · Architecture sketches · Trade-off analysis",
    visual: "problem",
  },
  {
    id: "automate-repetitive",
    title: "Automate repetitive processes",
    description:
      "Turn recurring builds, media pipelines, and operational tasks into deterministic Docker and CI/CD workflows instead of manual checklists.",
    practice: "CI/CD pipelines · Containerized builds · Scripted workflows",
    visual: "automate",
  },
  {
    id: "integrate-ai-value",
    title: "Integrate AI where it creates real value",
    description:
      "Use generative models and agentic workflows when they genuinely unlock creative speed or intelligence — paired with deterministic engineering guardrails.",
    practice: "Purposeful AI · Structured outputs · Grounded pipelines",
    visual: "ai-value",
  },
  {
    id: "optimize-reliability",
    title: "Optimize performance and reliability",
    description:
      "Tune database queries, eliminate blocking operations, handle failures gracefully, and keep both frontend UX and backend jobs dependable.",
    practice: "Query tuning · Graceful fallbacks · Clean resource cleanup",
    visual: "reliability",
  },
];

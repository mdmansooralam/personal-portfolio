export interface ArchitectureNode {
  id: string;
  step: number;
  label: string;
  shortLabel: string;
  layer: string;
  accent: "cyan" | "violet";
  tech: string[];
  summary: string;
  inputOutput: {
    in: string;
    out: string;
  };
  telemetryLabel: string;
  engineeringNote: string;
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "react-frontend",
    step: 1,
    label: "React Frontend",
    shortLabel: "Client UI",
    layer: "Presentation Layer",
    accent: "cyan",
    tech: ["React.js", "TypeScript", "Tailwind CSS"],
    summary:
      "Captures creative inputs, reference assets, and generation parameters while displaying live job progress and rendered media previews.",
    inputOutput: {
      in: "User prompts & reference media",
      out: "Authenticated REST JSON payload",
    },
    telemetryLabel: "Submitting creative job request",
    engineeringNote:
      "Keeps the interface responsive by treating media synthesis as an asynchronous job lifecycle rather than a blocking request.",
  },
  {
    id: "fastapi-backend",
    step: 2,
    label: "FastAPI Backend",
    shortLabel: "API Gateway",
    layer: "Orchestration Layer",
    accent: "violet",
    tech: ["Python", "FastAPI", "REST APIs", "Auth"],
    summary:
      "Validates requests, enforces authentication and authorization, creates the initial job record, and enqueues work without blocking HTTP threads.",
    inputOutput: {
      in: "Validated HTTP job request",
      out: "Job ID response + queued event",
    },
    telemetryLabel: "Validating payload & issuing Job ID",
    engineeringNote:
      "Decoupling API admission from GPU execution protects API uptime and enables clean retries and rate control.",
  },
  {
    id: "google-pubsub",
    step: 3,
    label: "Google Pub/Sub",
    shortLabel: "Event Queue",
    layer: "Asynchronous Messaging",
    accent: "cyan",
    tech: ["Google Cloud Pub/Sub", "Message Queues"],
    summary:
      "Buffers generation workloads reliably as durable messages, absorbing traffic bursts and dispatching tasks to available worker instances.",
    inputOutput: {
      in: "Published job topic message",
      out: "Push/pull delivery to GPU workers",
    },
    telemetryLabel: "Enqueuing event in Pub/Sub topic",
    engineeringNote:
      "Provides at-least-once delivery and smooth backpressure when concurrent image or video jobs spike.",
  },
  {
    id: "gpu-worker-pool",
    step: 4,
    label: "GPU Worker Pool",
    shortLabel: "GPU Compute",
    layer: "Distributed Execution",
    accent: "violet",
    tech: ["Cloud Run GPU", "Docker", "Distributed Workers"],
    summary:
      "Stateless containerized GPU workers pull queued jobs, load required runtime weights, manage VRAM safely, and orchestrate inference steps.",
    inputOutput: {
      in: "Queued job configuration",
      out: "Prepared tensors & media pipeline run",
    },
    telemetryLabel: "Allocating containerized GPU worker",
    engineeringNote:
      "Isolating compute workers inside Docker containers keeps scaling independent from the lightweight API tier.",
  },
  {
    id: "ai-models",
    step: 5,
    label: "AI Models",
    shortLabel: "Inference Engine",
    layer: "Generative Intelligence",
    accent: "violet",
    tech: ["Vertex AI", "Gemini API", "SDXL", "InfiniteTalk", "Wan Video"],
    summary:
      "Runs specialized generative pipelines — combining managed Vertex AI / Gemini models with custom SDXL, InfiniteTalk, and Wan Video inference.",
    inputOutput: {
      in: "Structured prompts & conditioning media",
      out: "Synthesized images & video frames",
    },
    telemetryLabel: "Executing multimodal generative inference",
    engineeringNote:
      "Model adapters keep orchestration code clean so image and video backbones can be swapped or chained cleanly.",
  },
  {
    id: "cloud-storage",
    step: 6,
    label: "Cloud Storage",
    shortLabel: "Object Store",
    layer: "Artifact Persistence",
    accent: "cyan",
    tech: ["Google Cloud Storage", "Media Pipeline"],
    summary:
      "Persists generated high-resolution images, rendered videos, and intermediate media artifacts with structured object paths and signed access.",
    inputOutput: {
      in: "Rendered image / video binaries",
      out: "Immutable object URI & signed delivery URL",
    },
    telemetryLabel: "Persisting rendered media artifact",
    engineeringNote:
      "Binary media stays strictly in object storage while metadata and URIs live in the database for fast queries.",
  },
  {
    id: "database-job-status",
    step: 7,
    label: "Database / Job Status",
    shortLabel: "State Store",
    layer: "State & Telemetry",
    accent: "cyan",
    tech: ["PostgreSQL", "Firestore", "Query Optimization"],
    summary:
      "Tracks deterministic job state transitions (queued, running, completed, failed), links output URLs, and updates the React client cleanly.",
    inputOutput: {
      in: "Completion status & artifact URI",
      out: "Live job state synced to React Frontend",
    },
    telemetryLabel: "Committing COMPLETED state & asset URL",
    engineeringNote:
      "Explicit state transitions make failures inspectable, retries idempotent, and frontend progress tracking predictable.",
  },
];

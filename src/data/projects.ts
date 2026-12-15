export type ProjectVisualType =
  | "curatto"
  | "video-pipeline"
  | "code-research"
  | "restaurant";

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  featured?: boolean;
  visualType: ProjectVisualType;
  shortDescription: string;
  overview: string;
  contributions: string[];
  architectureNotes: string[];
  technologies: string[];
  // Replace null with real URLs when published
  githubUrl: string | null;
  liveUrl: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "curatto-ai",
    title: "Curatto AI",
    category: "AI Image & Video Generation Platform",
    featured: true,
    visualType: "curatto",
    shortDescription:
      "An AI-powered creative platform designed to simplify product catalog image and video generation.",
    overview:
      "Curatto AI brings together a responsive React frontend, a FastAPI orchestration backend, and distributed Google Cloud GPU workers to streamline product catalog image and video generation. Rather than blocking user requests during heavy model inference, creative jobs move asynchronously through Pub/Sub to isolated workers running Gemini and Vertex AI pipelines.",
    contributions: [
      "FastAPI backend orchestrating creative generation endpoints and job lifecycles",
      "React frontend for catalog workflows, prompt inputs, and asset review",
      "Google Vertex AI integration for managed generative inference",
      "Gemini image generation pipelines tailored for product visuals",
      "End-to-end AI image and video generation workflows",
      "Google Cloud Run GPU workers dedicated to compute-heavy rendering",
      "Pub/Sub-based asynchronous job processing decoupling API latency from inference",
      "Distributed worker architecture designed for reliable background execution",
    ],
    architectureNotes: [
      "Client requests submit generation parameters to FastAPI and receive an immediate job identifier.",
      "FastAPI publishes job payloads to Google Cloud Pub/Sub so web API instances remain responsive under load.",
      "Cloud Run GPU workers consume queued tasks, invoke Gemini / Vertex AI workflows, and persist outputs to Cloud Storage.",
      "Job state updates flow back into the data layer so the React UI tracks progress cleanly from submission to finished asset.",
    ],
    technologies: [
      "FastAPI",
      "React",
      "Google Vertex AI",
      "Gemini API",
      "Cloud Run GPU",
      "Google Pub/Sub",
      "Python",
      "Distributed Workers",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "ai-video-generation-pipeline",
    title: "AI Video Generation Pipeline",
    category: "Generative Video Systems",
    visualType: "video-pipeline",
    shortDescription:
      "An AI-powered video generation workflow integrating modern video generation models.",
    overview:
      "A modular media synthesis pipeline built with Python and FastAPI that integrates modern generative video models including InfiniteTalk and Wan Video Models. The pipeline coordinates media preprocessing, model execution on cloud infrastructure, and structured output assembly.",
    contributions: [
      "Python and FastAPI service layer coordinating video generation requests",
      "Integration of InfiniteTalk for expressive audio-driven video synthesis",
      "Integration of Wan Video Models for generative motion and scene creation",
      "Cloud infrastructure setup to support model execution and media handling",
      "Automated media processing stages preparing inputs and packaging outputs",
    ],
    architectureNotes: [
      "Separates input validation and media preprocessing from heavy video synthesis steps.",
      "Encapsulates model-specific runners behind consistent Python interfaces so InfiniteTalk and Wan Video workflows can evolve independently.",
      "Streams rendered outputs cleanly to cloud-backed storage once media post-processing finishes.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "InfiniteTalk",
      "Wan Video Models",
      "Cloud Infrastructure",
      "Media Processing",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "ai-product-studio-code-research",
    title: "AI Product Studio / Code Generation Research",
    category: "Agentic AI & Developer Tooling",
    visualType: "code-research",
    shortDescription:
      "Research and development of AI-powered code generation workflows and intelligent product development systems.",
    overview:
      "An ongoing research and engineering initiative exploring how structured generative AI workflows and Google Gemini can accelerate software ideation, specification breakdown, and maintainable code generation inside intelligent product development systems.",
    contributions: [
      "Design of multi-step AI workflows converting product requirements into structured outputs",
      "Experimentation with Google Gemini for reasoning, code synthesis, and iterative refinement",
      "Python orchestration pipelines testing prompt reliability and tool-assisted flows",
      "Exploration of agentic patterns that pair human architectural guidance with AI automation",
    ],
    architectureNotes: [
      "Breaks generation into explicit planning, synthesis, and verification stages instead of single-shot prompting.",
      "Emphasizes deterministic schemas and modular output boundaries so generated artifacts remain readable and maintainable.",
    ],
    technologies: ["Generative AI", "Gemini", "Python", "AI Workflows"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "restaurant-web-application",
    title: "Restaurant Web Application",
    category: "Full Stack Web Application",
    visualType: "restaurant",
    shortDescription:
      "A full-stack restaurant demonstration application showcasing frontend and backend development capabilities.",
    overview:
      "A complete full-stack web application built on the MERN stack — React, Node.js, Express, and MongoDB — demonstrating responsive user interfaces, clean REST API endpoints, and structured database modeling for menu browsing and restaurant interactions.",
    contributions: [
      "Interactive React frontend with responsive layout across desktop and mobile viewports",
      "Node.js and Express REST API handling core application routes and data validation",
      "MongoDB data models structuring menu items, categories, and user requests",
      "Clean separation of frontend components, API controllers, and persistence logic",
    ],
    architectureNotes: [
      "Follows clear client-server boundaries with predictable JSON REST endpoints.",
      "Uses reusable React UI components paired with modular Express route handlers and MongoDB schemas.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: null,
    liveUrl: null,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

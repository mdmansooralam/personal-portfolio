export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "ai"
  | "cloud"
  | "architecture";

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  shortTitle: string;
  accent: "violet" | "cyan";
  summary: string;
  deepDive: string;
  focusAreas: string[];
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    shortTitle: "Frontend",
    accent: "cyan",
    summary:
      "Responsive, component-driven interfaces built with strong typing and predictable state.",
    deepDive:
      "Crafting interactive web applications from React and Next.js down to accessible layouts, state orchestration with Redux Toolkit, and fast developer workflows via Vite and Tailwind CSS.",
    focusAreas: ["Component architecture", "Responsive layouts", "State management"],
    items: [
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap", iconKey: "bootstrap" },
      { name: "Redux Toolkit", iconKey: "redux" },
      { name: "Vite", iconKey: "vite" },
      { name: "Responsive UI Development", iconKey: "responsive" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    shortTitle: "Backend",
    accent: "violet",
    summary:
      "API services and backend foundations engineered for reliability, security, and clear contracts.",
    deepDive:
      "Designing Python FastAPI and Node.js Express backends that coordinate authentication, validation, third-party model APIs, and long-running background execution.",
    focusAreas: ["RESTful service design", "Auth & access control", "Async API orchestration"],
    items: [
      { name: "Python", iconKey: "python" },
      { name: "FastAPI", iconKey: "fastapi" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "REST APIs", iconKey: "api" },
      { name: "Authentication & Authorization", iconKey: "auth" },
      { name: "Backend Architecture", iconKey: "architecture" },
    ],
  },
  {
    id: "database",
    title: "Database & Storage",
    shortTitle: "Database",
    accent: "cyan",
    summary:
      "Relational and document data layers tuned for clean schemas and dependable queries.",
    deepDive:
      "Modeling transactional relational tables in PostgreSQL and Microsoft SQL Server alongside flexible document collections in MongoDB and Firebase Firestore.",
    focusAreas: ["Schema modeling", "Relational & NoSQL", "Query optimization"],
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Microsoft SQL Server", iconKey: "mssql" },
      { name: "Firebase / Firestore", iconKey: "firebase" },
      { name: "Database Design", iconKey: "dbdesign" },
      { name: "Query Optimization", iconKey: "query" },
    ],
  },
  {
    id: "ai",
    title: "AI & Generative AI",
    shortTitle: "AI & GenAI",
    accent: "violet",
    summary:
      "Integrating multimodal, image, and video generative models into production workflows.",
    deepDive:
      "Building practical generative systems spanning Google Gemini API, Vertex AI, Stable Diffusion XL, InfiniteTalk, and Wan Video Models — combining prompt engineering with agentic automation.",
    focusAreas: ["Image & video synthesis", "Multimodal API integration", "Agentic workflows"],
    items: [
      { name: "Google Gemini API", iconKey: "gemini" },
      { name: "Google Vertex AI", iconKey: "vertex" },
      { name: "Stable Diffusion XL (SDXL)", iconKey: "sdxl" },
      { name: "InfiniteTalk", iconKey: "infinitetalk" },
      { name: "Wan Video Models", iconKey: "wan" },
      { name: "AI Image Generation", iconKey: "imagegen" },
      { name: "AI Video Generation", iconKey: "videogen" },
      { name: "Prompt Engineering", iconKey: "prompt" },
      { name: "AI Model Integration", iconKey: "model" },
      { name: "Agentic AI Workflows", iconKey: "agent" },
      { name: "AI Automation", iconKey: "automation" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    accent: "cyan",
    summary:
      "Containerized cloud deployments, event-driven messaging, and GPU compute infrastructure.",
    deepDive:
      "Operating workloads across Google Cloud Platform with Cloud Run, Pub/Sub, Cloud Build, Cloud Storage, Virtual Machines, Dockerized pipelines, and GPU worker setups.",
    focusAreas: ["Containerized workloads", "GPU worker scaling", "CI/CD pipelines"],
    items: [
      { name: "Google Cloud Platform", iconKey: "gcp" },
      { name: "Cloud Run", iconKey: "cloudrun" },
      { name: "Google Cloud Pub/Sub", iconKey: "pubsub" },
      { name: "Cloud Build", iconKey: "cloudbuild" },
      { name: "Docker", iconKey: "docker" },
      { name: "CI/CD Pipelines", iconKey: "cicd" },
      { name: "Virtual Machines", iconKey: "vm" },
      { name: "Cloud Storage", iconKey: "storage" },
      { name: "GPU Worker Architecture", iconKey: "gpu" },
      { name: "AWS Fundamentals", iconKey: "aws" },
    ],
  },
  {
    id: "architecture",
    title: "System Architecture",
    shortTitle: "Architecture",
    accent: "violet",
    summary:
      "Decoupled asynchronous systems engineered to handle compute-intensive workloads smoothly.",
    deepDive:
      "Structuring resilient pipelines using message queues, distributed job execution, microservices patterns, and decoupled media-processing stages.",
    focusAreas: ["Async job orchestration", "Message queues", "AI processing pipelines"],
    items: [
      { name: "Microservices Concepts", iconKey: "microservices" },
      { name: "Distributed Job Processing", iconKey: "distributed" },
      { name: "Asynchronous Processing", iconKey: "async" },
      { name: "Message Queues", iconKey: "queue" },
      { name: "Scalable Backend Systems", iconKey: "scalable" },
      { name: "AI Processing Pipelines", iconKey: "pipeline" },
    ],
  },
];

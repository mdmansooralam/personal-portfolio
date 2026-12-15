export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: {
    area: string;
    detail: string;
  }[];
  stack: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "indixpert-2025",
    period: "2025 – Present",
    role: "Application Developer",
    organization: "Indixpert Technology Pvt. Ltd.",
    location: "India",
    summary:
      "Building full-stack web applications, generative AI media workflows, backend APIs, and distributed GPU cloud infrastructure.",
    highlights: [
      {
        area: "Full-Stack Application Development",
        detail:
          "Developing end-to-end web interfaces and backend services for AI-powered software products.",
      },
      {
        area: "AI Integration & Model Research",
        detail:
          "Evaluating and integrating modern generative models including Gemini, Vertex AI, SDXL, InfiniteTalk, and Wan Video Models.",
      },
      {
        area: "AI Image & Video Generation Workflows",
        detail:
          "Engineering repeatable pipelines for catalog image creation and AI-driven video generation.",
      },
      {
        area: "Backend API Development",
        detail:
          "Architecting FastAPI and Node.js REST APIs with clean authentication, validation, and job orchestration.",
      },
      {
        area: "GPU Worker Architecture",
        detail:
          "Structuring asynchronous distributed workers on Cloud Run GPUs backed by message queues.",
      },
      {
        area: "Cloud Infrastructure & Deployment",
        detail:
          "Containerizing services with Docker and managing GCP deployments across Cloud Run, Pub/Sub, Cloud Build, and Cloud Storage.",
      },
      {
        area: "Technical Mentoring & Debugging",
        detail:
          "Supporting teammates through root-cause debugging, architectural walkthroughs, and code quality reviews.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Vertex AI",
      "Gemini",
      "GCP Cloud Run",
      "Pub/Sub",
      "Docker",
    ],
  },
];

"use client";

import type { ComponentType } from "react";
import {
  SiBootstrap,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGooglecloud,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { DiMsqlServer } from "react-icons/di";
import {
  Bot,
  Boxes,
  Clapperboard,
  Cloud,
  Cpu,
  Database,
  Film,
  Gauge,
  GitBranch,
  HardDrive,
  Image as ImageIcon,
  Layers,
  Lock,
  MessageSquareCode,
  MonitorSmartphone,
  Network,
  Radio,
  Server,
  Sparkles,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";

type IconComponent = ComponentType<{ className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  bootstrap: SiBootstrap,
  redux: SiRedux,
  vite: SiVite,
  responsive: MonitorSmartphone,
  python: SiPython,
  fastapi: SiFastapi,
  nodejs: SiNodedotjs,
  express: SiExpress,
  api: Network,
  auth: Lock,
  architecture: Layers,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  mssql: DiMsqlServer,
  firebase: SiFirebase,
  dbdesign: Database,
  query: Gauge,
  gemini: SiGooglegemini,
  vertex: Sparkles,
  sdxl: ImageIcon,
  infinitetalk: Clapperboard,
  wan: Film,
  imagegen: Wand2,
  videogen: Film,
  prompt: MessageSquareCode,
  model: Cpu,
  agent: Bot,
  automation: Zap,
  gcp: SiGooglecloud,
  cloudrun: Cloud,
  pubsub: Radio,
  cloudbuild: GitBranch,
  docker: SiDocker,
  cicd: Workflow,
  vm: Server,
  storage: HardDrive,
  gpu: Cpu,
  aws: FaAws,
  microservices: Boxes,
  distributed: Network,
  async: Zap,
  queue: Radio,
  scalable: Server,
  pipeline: Workflow,
};

export function TechIcon({
  iconKey,
  className = "h-4 w-4",
}: {
  iconKey: string;
  className?: string;
}) {
  const Icon = ICON_MAP[iconKey] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}

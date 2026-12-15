"use client";

import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondaryProjects = PROJECTS.filter(
    (p) => p.slug !== featuredProject.slug
  );

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-[var(--border-subtle)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Featured Work"
          title="Things I've Built."
          subtitle="Production AI platforms, generative video pipelines, research workflows, and full-stack web applications. Select any project for full architecture notes."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Flagship Wide Project Card */}
          <ProjectCard project={featuredProject} index={0} featured />

          {/* Remaining Projects */}
          {secondaryProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

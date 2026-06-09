"use client";

import { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";
import { PackageOpen } from "lucide-react";

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <PackageOpen size={40} className="empty-icon" />
        <p>No projects in this category yet.</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
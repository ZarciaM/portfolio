"use client";

import { useState, useMemo } from "react";
import { Project, ProjectCategory } from "@/types/project";
import CategoryFilter from "./CategoryFilter";
import ProjectsGrid from "./ProjectsGrid";

interface ProjectsClientProps {
  projects: Project[];
}

export default function ProjectsClient({ projects }: ProjectsClientProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const counts = useMemo(() => {
    return projects.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [projects]);

  const filtered = useMemo(() => {
    return activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div className="projects-client">
      <CategoryFilter
        active={activeCategory}
        onChange={setActiveCategory}
        counts={counts}
      />
      <ProjectsGrid projects={filtered} />
    </div>
  );
}
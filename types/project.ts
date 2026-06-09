export interface Technology {
  name: string;
  color?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: Technology[];
  demoUrl: string;
  githubUrl?: string;
  category: "finance" | "ai" | "productivity" | "ecommerce" | "media" | "crypto";
  featured: boolean;
  year: number;
  metrics?: ProjectMetric[];
}

export type ProjectCategory = Project["category"] | "all";
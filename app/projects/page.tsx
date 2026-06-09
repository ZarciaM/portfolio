import { projects, getFeaturedProjects } from "@/data/projects";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsClient from "@/components/projects/ProjectsClient";
import ProjectsBanner from "@/components/projects/ProjectsBanner";
import "@/app/projects/projects.css";

export const metadata = {
  title: "Projects — Portfolio",
  description: "Full-stack projects built and shipped to production.",
};

export default function ProjectsPage() {
  const featured = getFeaturedProjects();

  return (
    <main className="projects-page">
      <ProjectsHero total={projects.length} featured={featured.length} />
      <ProjectsClient projects={projects} />
      <ProjectsBanner />
    </main>
  );
}
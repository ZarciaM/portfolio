import { Code2, Layers } from "lucide-react";

interface ProjectsHeroProps {
  total: number;
  featured: number;
}

export default function ProjectsHero({ total, featured }: ProjectsHeroProps) {
  return (
    <div className="projects-hero">
      <div className="hero-eyebrow">
        <Code2 size={14} />
        <span>Selected work</span>
      </div>

      <h1 className="hero-title">
        Things I&apos;ve
        <br />
        <span className="hero-title--accent">actually built.</span>
      </h1>

      <p className="hero-subtitle">
        Full-stack projects shipped to production — from AI-powered tools
        to finance dashboards and e-commerce platforms.
      </p>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">{featured}</span>
          <span className="stat-label">Featured</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <Layers size={18} className="stat-icon" />
          <span className="stat-label">Full-stack</span>
        </div>
      </div>
    </div>
  );
}
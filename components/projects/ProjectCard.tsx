"use client";

import { ExternalLink, GitBranch, TrendingUp, Star } from "lucide-react";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <div
      className="project-card"
      style={{
        opacity: 0,
        animation: `cardReveal 0.5s ease-out ${index * 0.08}s forwards`,
      }}
    >
      <div className="card-inner">
        {/* Top accent line */}
        <div className="card-accent" />

        {/* Header */}
        <div className="card-header">
          <div className="card-title-row">
            <h3 className="card-title">{project.title}</h3>
            {project.featured && (
              <span className="card-badge">
                <Star size={11} />
                Featured
              </span>
            )}
          </div>
          <p className="card-tagline">{project.tagline}</p>
          <p className="card-description">{project.description}</p>
        </div>

        {/* Technologies */}
        <div className="card-techs">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech.name}
              className="tech-chip"
              style={{
                borderColor: tech.color ? `${tech.color}50` : undefined,
                color: tech.color || undefined,
                background: tech.color
                  ? `rgba(${parseInt(tech.color.slice(1, 3), 16)}, ${parseInt(tech.color.slice(3, 5), 16)}, ${parseInt(tech.color.slice(5, 7), 16)}, 0.08)`
                  : undefined,
              }}
            >
              {tech.name}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="tech-more">+{project.technologies.length - 5}</span>
          )}
        </div>

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="card-metrics">
            {project.metrics.map((metric, i) => (
              <div key={i} className="metric-item">
                <TrendingUp size={12} className="metric-icon" />
                <span className="metric-label">{metric.label}:</span>
                <strong className="metric-value">{metric.value}</strong>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="card-actions">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-demo"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-code"
            >
              <GitBranch size={15} />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
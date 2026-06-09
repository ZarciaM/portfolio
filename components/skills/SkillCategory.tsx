"use client";

import { useRef, useEffect } from "react";
import SkillCard from "./SkillCard";
import { SkillCategoryProps } from "@/types/skill";

export default function SkillCategory({ title, subtitle, skills }: SkillCategoryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Définir les styles initiaux
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "opacity 0.7s ease-out, transform 0.7s ease-out";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
            observer.unobserve(section);
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} style={{ marginBottom: "4rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--cafe-mousse)",
            opacity: 0.8,
            display: "block",
            marginBottom: "0.5rem"
          }}
        >
          {title}
        </span>
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.5rem"
          }}
        >
          {subtitle}
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.25rem"
        }}
      >
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.name}
            name={skill.name}
            description={skill.description}
            icon={skill.icon}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
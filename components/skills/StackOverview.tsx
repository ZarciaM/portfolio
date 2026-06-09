"use client";

import { useRef, useEffect } from "react";
import { ArrowRight, Globe, Server, Database, Wrench } from "lucide-react";

export default function StackOverview() {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = stackRef.current;
    if (!section) return;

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

  const stacks = [
    {
      category: "Frontend",
      icon: <Globe size={20} />,
      technologies: ["React", "Next.js", "TypeScript", "Tailwind"]
    },
    {
      category: "Backend",
      icon: <Server size={20} />,
      technologies: ["Node.js", "Express", "Spring Boot", "Prisma"]
    },
    {
      category: "Database",
      icon: <Database size={20} />,
      technologies: ["PostgreSQL", "MongoDB", "Neon", "Appwrite"]
    },
    {
      category: "Tools",
      icon: <Wrench size={20} />,
      technologies: ["GitHub", "Docker", "Linux", "Postman"]
    }
  ];

  return (
    <div
      ref={stackRef}
      style={{
        opacity: 0,
        transform: "translateY(30px)",
        transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
        marginBottom: "4rem",
        background: "linear-gradient(135deg, rgba(196, 164, 132, 0.05) 0%, rgba(196, 164, 132, 0.02) 100%)",
        borderRadius: "24px",
        padding: "2rem",
        border: "1px solid var(--navbar-border)"
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--cafe-mousse)",
            display: "block",
            marginBottom: "0.5rem"
          }}
        >
          MY PRIMARY STACK
        </span>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--text-primary)"
          }}
        >
          What I use every day
        </h3>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {stacks.map((stack, index) => (
          <div
            key={stack.category}
            style={{
              textAlign: "center",
              padding: "1rem"
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                background: "rgba(196, 164, 132, 0.1)",
                borderRadius: "12px",
                marginBottom: "1rem",
                color: "var(--cafe-mousse)"
              }}
            >
              {stack.icon}
            </div>
            <h4
              style={{
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "1rem"
              }}
            >
              {stack.category}
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem"
              }}
            >
              {stack.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-secondary)",
                    padding: "0.3rem 0"
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
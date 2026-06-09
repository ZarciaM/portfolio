"use client";

import { useRef, useEffect } from "react";

export default function SkillsHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = heroRef.current?.querySelectorAll(".hero-animate");
    if (!elements) return;

    elements.forEach((el, index) => {
      const element = el as HTMLElement;
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      element.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
      
      // Déclencher l'animation après un petit délai
      setTimeout(() => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }, 100);
    });
  }, []);

  const badges = ["Full Stack", "Frontend", "Backend", "Problem Solver"];

  return (
    <div ref={heroRef} style={{ marginBottom: "4rem" }}>
      <div className="hero-animate" style={{ marginBottom: "1.5rem" }}>
        <span
          style={{
            display: "inline-block",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)",
            padding: "0.5rem 1rem",
            borderRadius: "999px"
          }}
        >
          TECHNICAL EXPERTISE
        </span>
      </div>

      <h1
        className="hero-animate"
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: "1.25rem",
          maxWidth: "800px"
        }}
      >
        Technologies I Use To Build{" "}
        <span
          style={{
            background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }} className="font-style: italic"
        >
          Modern Software
        </span>
      </h1>

      <p
        className="hero-animate"
        style={{
          fontSize: "1.05rem",
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          maxWidth: "650px",
          marginBottom: "2rem"
        }}
      >
        Over the years, I have worked with various technologies to design web applications,
        backend systems, administrative platforms, and software solutions.
      </p>

      <div className="hero-animate" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        {badges.map((badge) => (
          <span
            key={badge}
            style={{
              padding: "0.5rem 1.25rem",
              background: "rgba(196, 164, 132, 0.08)",
              border: "1px solid rgba(196, 164, 132, 0.2)",
              borderRadius: "999px",
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "var(--text-primary)",
              transition: "all 0.3s ease",
              cursor: "default"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.background = "rgba(196, 164, 132, 0.15)";
              e.currentTarget.style.borderColor = "var(--cafe-mousse)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "rgba(196, 164, 132, 0.08)";
              e.currentTarget.style.borderColor = "rgba(196, 164, 132, 0.2)";
            }}
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}
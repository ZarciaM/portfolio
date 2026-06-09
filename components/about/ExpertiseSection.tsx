"use client";

import { techStack } from "@/data/about";

export default function ExpertiseSection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            Core Expertise
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            Tools of the trade
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", maxWidth: "900px", margin: "0 auto" }}>
          {Object.entries(techStack).map(([category, items]) => (
            <div
              key={category}
              className="tech-category"
              style={{ 
                display: "flex", 
                alignItems: "baseline", 
                gap: "2rem", 
                flexWrap: "wrap",
                padding: "1rem",
                background: "rgba(255, 255, 255, 0.02)",
                borderRadius: "16px",
                transition: "all 0.3s ease"
              }}
            >
              <span
                style={{
                  minWidth: "100px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--cafe-mousse)",
                  opacity: 0.8,
                  flexShrink: 0,
                }}
              >
                {category}
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {items.map((tech) => (
                  <span key={tech} className="tech-pill skill-pill" style={{ fontSize: "0.85rem", padding: "0.5rem 1.1rem" }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
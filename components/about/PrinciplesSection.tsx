"use client";

import { principles } from "@/data/about";

export default function PrinciplesSection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            How I Work
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            What I don&apos;t compromise on
          </h2>
        </div>

        <div
          className="principles-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {principles.map((p, i) => (
            <div 
              key={i} 
              className="principle-card card-cafe"
              style={{
                transition: "all 0.3s ease",
                cursor: "default"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "var(--cafe-mousse)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "var(--navbar-border)";
              }}
            >
              <h3
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "var(--cafe-mousse)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                {p.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.9rem" }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
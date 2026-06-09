"use client";

import { whatIBuild } from "@/data/about";

export default function BuildSection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            What I Build
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            Where I spend my energy
          </h2>
        </div>

        <div
          className="build-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {whatIBuild.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="build-card card-cafe"
                style={{ 
                  display: "flex", 
                  flexDirection: "column", 
                  gap: "1.25rem",
                  transition: "all 0.3s ease",
                  cursor: "default"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.borderColor = "var(--cafe-mousse)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--navbar-border)";
                }}
              >
                <div style={{ 
                  width: "48px", 
                  height: "48px", 
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, rgba(196, 164, 132, 0.15) 0%, rgba(196, 164, 132, 0.05) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <Icon size={28} style={{ color: "var(--cafe-mousse)" }} strokeWidth={1.5} />
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.9rem", flexGrow: 1 }}>
                  {item.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto", paddingTop: "0.5rem" }}>
                  {item.stack.map((t) => (
                    <span key={t} className="skill-pill" style={{ fontSize: "0.75rem" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
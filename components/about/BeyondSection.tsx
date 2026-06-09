"use client";

import { beyond } from "@/data/about";

export default function BeyondSection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            Beyond Coding
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            What keeps me sharp
          </h2>
        </div>

        <div
          className="beyond-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
            maxWidth: "1000px",
            margin: "0 auto"
          }}
        >
          {beyond.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="beyond-card card-cafe"
                style={{ 
                  display: "flex", 
                  flexDirection: "column", 
                  gap: "1rem",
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
                <div style={{ 
                  width: "44px", 
                  height: "44px", 
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, rgba(196, 164, 132, 0.15) 0%, rgba(196, 164, 132, 0.05) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <Icon size={24} style={{ color: "var(--cafe-mousse)" }} strokeWidth={1.5} />
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>{b.label}</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.9rem" }}>{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
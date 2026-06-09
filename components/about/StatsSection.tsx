"use client";

import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/data/about";

export default function StatsSection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="stat-card card-cafe"
              style={{ 
                textAlign: "center", 
                padding: "2rem 1.5rem",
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
              <div
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                }}
              >
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
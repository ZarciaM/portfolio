"use client";

import { BookOpen, TrendingUp } from "lucide-react";
import { currentFocus } from "@/data/about";

export default function CurrentFocusSection() {
  return (
    <section className="focus-section" style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            Current Focus
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            Where growth is happening today
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", maxWidth: "900px", margin: "0 auto" }}>
          {/* Currently Learning */}
          <div>
            <h3
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--cafe-mousse)",
                opacity: 0.8,
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}
            >
              <BookOpen size={16} /> Currently Learning
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {currentFocus.learning.map((item) => (
                <div
                  key={item}
                  className="focus-item"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "0.9rem 1.2rem",
                    background: "rgba(62, 39, 35, 0.4)",
                    border: "1px solid var(--navbar-border)",
                    borderRadius: "12px",
                    transition: "all 0.3s ease",
                    cursor: "default"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--cafe-mousse)";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(216, 191, 159, 0.3)";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "999px",
                    background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
                    flexShrink: 0,
                  }} />
                  <span style={{ color: "var(--text-primary)", fontSize: "0.95rem", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Interests */}
          <div>
            <h3
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--cafe-mousse)",
                opacity: 0.8,
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}
            >
              <TrendingUp size={16} /> Current Interests
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {currentFocus.interests.map((item) => (
                <span 
                  key={item} 
                  className="focus-pill skill-pill" 
                  style={{ 
                    fontSize: "0.85rem", 
                    padding: "0.6rem 1.2rem",
                    transition: "all 0.3s ease",
                    cursor: "default"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.background = "rgba(196, 164, 132, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.background = "rgba(196, 164, 132, 0.08)";
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { journey } from "@/data/about";

export default function JourneySection() {
  return (
    <section style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div className="container-custom">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4" style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}>
            My Journey
          </span>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
            How I got here
          </h2>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {journey.map((item, i) => (
            <div
              key={i}
              className="journey-item"
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr",
                gap: "2rem",
                marginBottom: i < journey.length - 1 ? "3.5rem" : 0,
                alignItems: "start",
                position: "relative"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "var(--cafe-mousse)",
                    background: "rgba(196, 164, 132, 0.15)",
                    border: "1px solid var(--cafe-mousse)",
                    borderRadius: "999px",
                    padding: "0.4rem 1rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.year}
                </span>
                {i < journey.length - 1 && (
                  <div
                    style={{
                      width: "2px",
                      height: "60px",
                      background: "linear-gradient(to bottom, var(--cafe-mousse), transparent)",
                      opacity: 0.3,
                    }}
                  />
                )}
              </div>
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.6rem" }}>
                  {item.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, fontSize: "0.95rem" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
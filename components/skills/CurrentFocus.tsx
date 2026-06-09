"use client";

import { useRef, useEffect } from "react";
import { TrendingUp } from "lucide-react";
import { currentFocusList } from "@/data/skills";

export default function CurrentFocus() {
  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = focusRef.current;
    if (!section) return;

    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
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
    <div ref={focusRef} style={{ marginTop: "2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            padding: "0.5rem 1rem",
            borderRadius: "999px",
            marginBottom: "1rem"
          }}
        >
          <TrendingUp size={14} /> CURRENT FOCUS
        </span>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "0.5rem"
          }}
        >
          Technologies I'm improving right now
        </h3>
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
            maxWidth: "500px",
            margin: "0 auto"
          }}
        >
          Continuously learning and staying up to date with modern development practices
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0.75rem",
          maxWidth: "800px",
          margin: "0 auto"
        }}
      >
        {currentFocusList.map((focus, index) => (
          <span
            key={focus}
            style={{
              padding: "0.6rem 1.25rem",
              background: "rgba(196, 164, 132, 0.1)",
              border: "1px solid rgba(196, 164, 132, 0.3)",
              borderRadius: "999px",
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "var(--text-primary)",
              transition: "all 0.3s ease",
              cursor: "default",
              opacity: 0,
              transform: "translateY(20px)",
              animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.background = "rgba(196, 164, 132, 0.2)";
              e.currentTarget.style.borderColor = "var(--cafe-mousse)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "rgba(196, 164, 132, 0.1)";
              e.currentTarget.style.borderColor = "rgba(196, 164, 132, 0.3)";
            }}
          >
            {focus}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
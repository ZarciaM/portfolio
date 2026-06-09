"use client";

import { useRef, useEffect } from "react";

interface SkillCardProps {
  name: string;
  description: string;
  icon?: React.ReactNode;
  index: number;
}

export default function SkillCard({ name, description, icon, index }: SkillCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Définir les styles initiaux
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.6s ease-out, transform 0.6s ease-out`;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Appliquer un délai basé sur l'index
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, index * 50);
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      style={{
        background: "rgba(62, 39, 35, 0.4)",
        border: "1px solid var(--navbar-border)",
        borderRadius: "16px",
        padding: "1.5rem",
        cursor: "default",
        transition: "border-color 0.3s ease, transform 0.3s ease"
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
      {icon && (
        <div
          style={{
            marginBottom: "1rem",
            color: "var(--cafe-mousse)",
            display: "inline-flex",
            padding: "0.5rem",
            background: "rgba(196, 164, 132, 0.1)",
            borderRadius: "10px"
          }}
        >
          {icon}
        </div>
      )}
      <h3
        style={{
          fontSize: "1.1rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: "0.5rem"
        }}
      >
        {name}
      </h3>
      <p
        style={{
          fontSize: "0.85rem",
          color: "var(--text-secondary)",
          lineHeight: 1.6
        }}
      >
        {description}
      </p>
    </div>
  );
}
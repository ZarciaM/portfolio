"use client";

import { socialLinks } from "@/data/contact";

export default function SocialLinks() {
  return (
    <div
      style={{
        background: "rgba(62, 39, 35, 0.4)",
        border: "1px solid var(--navbar-border)",
        borderRadius: "24px",
        padding: "2rem"
      }}
    >
      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        Connect Online
      </h3>

      <div style={{ display: "grid", gap: "1rem" }}>
        {socialLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "0.75rem 1rem",
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: "12px",
                textDecoration: "none",
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `rgba(${parseInt(link.color.slice(1, 3), 16)}, ${parseInt(link.color.slice(3, 5), 16)}, ${parseInt(link.color.slice(5, 7), 16)}, 0.1)`;
                e.currentTarget.style.transform = "translateX(8px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: `rgba(${parseInt(link.color.slice(1, 3), 16)}, ${parseInt(link.color.slice(3, 5), 16)}, ${parseInt(link.color.slice(5, 7), 16)}, 0.15)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Icon size={20} style={{ color: link.color }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  {link.name}
                </p>
                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                  {link.username}
                </p>
              </div>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>→</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
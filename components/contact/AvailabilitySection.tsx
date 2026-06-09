"use client";

import { Clock, Calendar, Globe, Zap } from "lucide-react";
import { services } from "@/data/contact";

export default function AvailabilitySection() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, rgba(196, 164, 132, 0.05) 0%, rgba(196, 164, 132, 0.02) 100%)",
        border: "1px solid var(--navbar-border)",
        borderRadius: "24px",
        padding: "2rem"
      }}
    >
      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem", textAlign: "center" }}>
        Services I Offer
      </h3>
      <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: "2rem", fontSize: "0.9rem" }}>
        How I can help bring your ideas to life
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              style={{
                textAlign: "center",
                padding: "1rem",
                borderRadius: "12px",
                transition: "all 0.3s ease",
                cursor: "default"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(196, 164, 132, 0.08)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  margin: "0 auto 0.75rem",
                  background: "rgba(196, 164, 132, 0.1)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Icon size={24} style={{ color: "var(--cafe-mousse)" }} />
              </div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                {service.title}
              </h4>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
"use client";

import { Mail, MessageCircle, CheckCircle } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="hero-section" style={{ marginBottom: "4rem" }}>
      <div className="container-custom" style={{ maxWidth: "900px" }}>
        <div className="hero-label" style={{ marginBottom: "2rem" }}>
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full"
            style={{ 
              color: "var(--cafe-mousse)",
              background: "rgba(196, 164, 132, 0.1)",
              border: "1px solid rgba(196, 164, 132, 0.2)"
            }}
          >
            GET IN TOUCH
          </span>
        </div>

        <h1
          className="hero-title"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
            lineHeight: 1.15
          }}
        >
          Let's Work{" "}
          <span style={{ 
            background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }} className="font-style: italic">
            Together
          </span>
        </h1>

        <p
          className="hero-desc"
          style={{
            fontSize: "1.05rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            maxWidth: "650px",
            marginBottom: "2rem"
          }}
        >
          Have a project in mind or want to discuss opportunities? I'm always 
          interested in hearing about new challenges and collaborations.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <CheckCircle size={16} style={{ color: "var(--cafe-mousse)" }} />
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Fast Response</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <CheckCircle size={16} style={{ color: "var(--cafe-mousse)" }} />
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Remote Friendly</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <CheckCircle size={16} style={{ color: "var(--cafe-mousse)" }} />
            <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Worldwide Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
}
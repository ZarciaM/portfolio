"use client";

import { Code2 } from "lucide-react";
import { heroTags } from "@/data/about";

export default function AboutHero() {
  return (
    <section className="section-spacing">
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
            About Me
          </span>
        </div>

        <h1
          className="hero-title"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Building scalable web applications,{" "}
          <span style={{ 
            background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }} className="font-style: italic">
            clean backend systems
          </span>
          ,{" "}
          <br className="hidden md:block" />
          and user experiences that matter.
        </h1>

        <div className="hero-subtitle" style={{ marginBottom: "2rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.5rem 1.25rem",
              background: "rgba(196, 164, 132, 0.08)",
              borderRadius: "999px",
              backdropFilter: "blur(8px)",
            }}
          >
            <Code2 size={14} style={{ color: "var(--cafe-mousse)" }} />
            <span style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Full Stack Developer
            </span>
            <span style={{ color: "var(--cafe-latte)", fontSize: "0.5rem" }}>•</span>
            <span style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Computer Science Student
            </span>
            <span style={{ color: "var(--cafe-latte)", fontSize: "0.5rem" }}>•</span>
            <span style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Problem Solver
            </span>
          </div>
        </div>

        <div className="hero-desc" style={{ maxWidth: "720px" }}>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem", marginBottom: "1.25rem" }}>
            I&apos;m Zarcia Maevason, a Computer Science student and Full Stack Developer passionate about
            building modern digital products. My main focus is creating reliable web applications using
            React, Next.js, TypeScript, Node.js, and modern database technologies.
          </p>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem" }}>
            Beyond development, I continuously explore software architecture, cybersecurity fundamentals,
            and problem-solving challenges to strengthen both my technical and analytical skills.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2.5rem" }}>
          {heroTags.map((tag) => (
            <span
              key={tag}
              className="hero-tag skill-pill"
              style={{ 
                fontSize: "0.85rem",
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
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
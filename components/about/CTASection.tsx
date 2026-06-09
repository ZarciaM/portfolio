"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="cta-section" style={{ borderTop: "1px solid var(--navbar-border)", padding: "4rem 0" }}>
      <div
        className="container-custom"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
      >
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-6"
          style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}
        >
          Get In Touch
        </span>
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }} 
        >
          Have a project{" "}
          <span style={{ 
            background: "linear-gradient(135deg, var(--cafe-mousse) 0%, #c9a96e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}className="font-style: italic" >
            in mind ?. 
          </span>
        </h2>
        <p
          style={{
            color: "var(--text-secondary)",
            maxWidth: "560px",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
            fontSize: "1.05rem",
          }}
        >
          I&apos;m always interested in discussing new ideas, challenging projects, collaborations,
          and opportunities to grow as a developer — whether it&apos;s a web application, a backend
          system, or a business solution.
        </p>
        <Link 
          href="/contact" 
          className="btn-primary" 
          style={{ 
            paddingInline: "2.5rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            const target = e.currentTarget as HTMLAnchorElement;
            target.style.transform = "translateY(-2px)";
            target.style.boxShadow = "0 8px 20px rgba(196, 164, 132, 0.2)";
          }}
          onMouseLeave={(e) => {
            const target = e.currentTarget as HTMLAnchorElement;
            target.style.transform = "translateY(0)";
            target.style.boxShadow = "none";
          }}
        >
          Get In Touch <ChevronRight size={18} />
        </Link>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { faqs } from "@/data/contact";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ marginTop: "4rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span
          className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full mb-4"
          style={{ 
            color: "var(--cafe-mousse)",
            background: "rgba(196, 164, 132, 0.1)",
            border: "1px solid rgba(196, 164, 132, 0.2)"
          }}
        >
          Frequently Asked Questions
        </span>
        <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}>
          Got Questions?
        </h2>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>
          Find quick answers to common questions
        </p>
      </div>

      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              marginBottom: "1rem",
              border: "1px solid var(--navbar-border)",
              borderRadius: "16px",
              overflow: "hidden",
              transition: "all 0.3s ease"
            }}
          >
            <button
              onClick={() => toggleFAQ(index)}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1.25rem 1.5rem",
                background: "rgba(62, 39, 35, 0.3)",
                border: "none",
                cursor: "pointer",
                transition: "background 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(196, 164, 132, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(62, 39, 35, 0.3)";
              }}
            >
              <span style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", textAlign: "left" }}>
                {faq.question}
              </span>
              {openIndex === index ? (
                <ChevronUp size={20} style={{ color: "var(--cafe-mousse)" }} />
              ) : (
                <ChevronDown size={20} style={{ color: "var(--cafe-mousse)" }} />
              )}
            </button>
            <div
              style={{
                maxHeight: openIndex === index ? "200px" : "0",
                overflow: "hidden",
                transition: "max-height 0.3s ease-out"
              }}
            >
              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  background: "rgba(255, 255, 255, 0.02)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  fontSize: "0.9rem"
                }}
              >
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
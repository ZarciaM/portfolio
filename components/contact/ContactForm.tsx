"use client";

import { useState, useRef } from "react";
import { Send, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitStatus({ type: "success", message: data.message });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else if (res.status === 429) {
        setSubmitStatus({
          type: "error",
          message: "Too many requests. Please wait before trying again.",
        });
      } else if (res.status === 422) {
  const fieldErrors = Object.entries(data.errors ?? {})
    .map(([field, errs]) => `${field}: ${(errs as string[]).join(", ")}`)
    .join(" | ");
  setSubmitStatus({
    type: "error",
    message: fieldErrors || "Please check your inputs and try again.",
  });
}else {
        setSubmitStatus({ type: "error", message: data.message });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus({ type: null, message: "" }), 5000);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid var(--navbar-border)",
    borderRadius: "12px",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    transition: "border-color 0.3s ease",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.85rem",
    fontWeight: 500,
    marginBottom: "0.5rem",
    color: "var(--text-secondary)",
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "var(--cafe-mousse)";
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "var(--navbar-border)";
  };

  return (
    <div
      style={{
        background: "rgba(62, 39, 35, 0.4)",
        border: "1px solid var(--navbar-border)",
        borderRadius: "24px",
        padding: "2rem",
      }}
    >
      <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        Send a Message
      </h3>
      <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
        I'll get back to you within 24 hours
      </p>

      {/* Status */}
      {submitStatus.type && (
        <div
          style={{
            padding: "1rem",
            borderRadius: "12px",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            background: submitStatus.type === "success"
              ? "rgba(34, 197, 94, 0.1)"
              : "rgba(239, 68, 68, 0.1)",
            border: `1px solid ${
              submitStatus.type === "success"
                ? "rgba(34, 197, 94, 0.3)"
                : "rgba(239, 68, 68, 0.3)"
            }`,
          }}
        >
          {submitStatus.type === "success" ? (
            <CheckCircle size={20} style={{ color: "#22c55e", flexShrink: 0 }} />
          ) : (
            <XCircle size={20} style={{ color: "#ef4444", flexShrink: 0 }} />
          )}
          <span style={{
            color: submitStatus.type === "success" ? "#22c55e" : "#ef4444",
            fontSize: "0.9rem",
          }}>
            {submitStatus.message}
          </span>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit}>
        <div style={{ display: "grid", gap: "1.25rem", marginBottom: "1.5rem" }}>

          <div>
            <label htmlFor="name" style={labelStyle}>Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={onFocus}
              onBlur={onBlur}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="email" style={labelStyle}>Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={onFocus}
              onBlur={onBlur}
              required
              style={inputStyle}
            />
          </div>

          <div>
  <label htmlFor="subject" style={labelStyle}>Subject *</label>
  <div style={{ position: "relative" }}>
    <select
      id="subject"
      name="subject"
      value={formData.subject}
      onChange={handleChange}
      onFocus={onFocus}
      onBlur={onBlur}
      required
      style={{
        ...inputStyle,
        cursor: "pointer",
        appearance: "none",
        WebkitAppearance: "none",
        background: "rgb(44, 24, 16)",  // --cafe-noir opaque
        paddingRight: "2.5rem",         // espace pour la flèche
      }}
    >
      <option value="" disabled style={{ background: "rgb(44, 24, 16)", color: "var(--text-secondary)" }}>
        Select a subject
      </option>
      <option value="Project Inquiry" style={{ background: "rgb(44, 24, 16)", color: "var(--text-primary)" }}>
        Project Inquiry
      </option>
      <option value="Freelance Work" style={{ background: "rgb(44, 24, 16)", color: "var(--text-primary)" }}>
        Freelance Work
      </option>
      <option value="Collaboration" style={{ background: "rgb(44, 24, 16)", color: "var(--text-primary)" }}>
        Collaboration
      </option>
      <option value="Job Opportunity" style={{ background: "rgb(44, 24, 16)", color: "var(--text-primary)" }}>
        Job Opportunity
      </option>
      <option value="Other" style={{ background: "rgb(44, 24, 16)", color: "var(--text-primary)" }}>
        Other
      </option>
    </select>

    {/* Flèche custom */}
    <div
      style={{
        position: "absolute",
        right: "1rem",
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        color: "var(--cafe-mousse)",
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  </div>
</div>
          <div>
            <label htmlFor="message" style={labelStyle}>Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={onFocus}
              onBlur={onBlur}
              required
              rows={5}
              style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
            />
          </div>

        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary"
          style={{
            width: "100%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            padding: "0.875rem 1.5rem",
            fontSize: "1rem",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
"use client";

import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { personalInfo, availability } from "@/data/contact";

export default function ContactInfo() {
  const infoItems = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`,
      color: "#ea4335"
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`,
      color: "#34B7F1"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: personalInfo.whatsapp,
      link: `https://wa.me/${personalInfo.whatsapp.replace(/[^0-9]/g, '')}`,
      color: "#25D366"
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      link: null,
      color: "#ea4335"
    },
    {
      icon: Clock,
      label: "Timezone",
      value: personalInfo.timezone,
      link: null,
      color: "#fbbc04"
    }
  ];

  return (
    <div
      style={{
        background: "rgba(62, 39, 35, 0.4)",
        border: "1px solid var(--navbar-border)",
        borderRadius: "24px",
        padding: "2rem",
        height: "fit-content"
      }}
    >
      <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        Contact Info
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2rem" }}>
        {infoItems.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "0.5rem",
              borderRadius: "12px",
              transition: "all 0.3s ease",
              cursor: item.link ? "pointer" : "default"
            }}
            onMouseEnter={(e) => {
              if (item.link) {
                e.currentTarget.style.background = "rgba(196, 164, 132, 0.1)";
                e.currentTarget.style.transform = "translateX(4px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "translateX(0)";
            }}
            onClick={() => {
              if (item.link) window.open(item.link, "_blank");
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: `rgba(${parseInt(item.color.slice(1, 3), 16)}, ${parseInt(item.color.slice(3, 5), 16)}, ${parseInt(item.color.slice(5, 7), 16)}, 0.1)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0
              }}
            >
              <item.icon size={22} style={{ color: item.color }} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "0.25rem" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--text-primary)", fontWeight: 500 }}>
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--navbar-border)"
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "0.25rem 0.75rem",
            background: "rgba(37, 211, 102, 0.1)",
            border: "1px solid rgba(37, 211, 102, 0.3)",
            borderRadius: "999px",
            marginBottom: "1rem"
          }}
        >
          <span style={{ fontSize: "0.7rem", color: "#25D366", fontWeight: 600 }}>
            ● {availability.status}
          </span>
        </div>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
          Response Time: {availability.responseTime}
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          {availability.hours}
        </p>
      </div>
    </div>
  );
}
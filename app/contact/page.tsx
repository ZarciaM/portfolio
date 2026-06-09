"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import SocialLinks from "@/components/contact/SocialLinks";
import AvailabilitySection from "@/components/contact/AvailabilitySection";
import FAQSection from "@/components/contact/FAQSection";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero animations
      const tl = gsap.timeline();
      tl.from(".hero-label", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(".hero-title", { y: 50, opacity: 0, duration: 0.9, ease: "power4.out" }, "-=0.3")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.4");

      // Form and info sections
      gsap.from(".contact-form-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".contact-form-card", start: "top 85%", once: true }
      });

      gsap.from(".contact-info-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".contact-info-card", start: "top 85%", once: true }
      });

      gsap.from(".social-links-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".social-links-card", start: "top 85%", once: true }
      });

      gsap.from(".services-section", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".services-section", start: "top 85%", once: true }
      });

      gsap.from(".faq-section", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".faq-section", start: "top 85%", once: true }
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} style={{ 
      background: "var(--cafe-body)", 
      color: "var(--text-primary)",
      minHeight: "100vh",
      paddingTop: "4rem",
      paddingBottom: "4rem"
    }}>
      <div className="container-custom" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <ContactHero />
        
        {/* Main Contact Section */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2rem", marginBottom: "3rem" }}>
          <div className="contact-form-card">
            <ContactForm />
          </div>
          <div>
            <div className="contact-info-card" style={{ marginBottom: "1.5rem" }}>
              <ContactInfo />
            </div>
            <div className="social-links-card">
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="services-section" style={{ marginBottom: "4rem" }}>
          <AvailabilitySection />
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <FAQSection />
        </div>
      </div>
    </div>
  );
}
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutHero from "@/components/about/AboutHero";
import StatsSection from "@/components/about/StatsSection";
import JourneySection from "@/components/about/JourneySection";
import BuildSection from "@/components/about/BuildSection";
import ExpertiseSection from "@/components/about/ExpertiseSection";
import LearningSection from "@/components/about/LearningSection";
import PrinciplesSection from "@/components/about/PrinciplesSection";
import BeyondSection from "@/components/about/BeyondSection";
import CurrentFocusSection from "@/components/about/CurrentFocusSection";
import CTASection from "@/components/about/CTASection";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".gsap-animate", { opacity: 1 });
      
      // Hero stagger
      const tl = gsap.timeline();
      tl.from(".hero-label", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(".hero-title", { y: 50, opacity: 0, duration: 0.9, ease: "power4.out" }, "-=0.3")
        .from(".hero-subtitle", { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, "-=0.4")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
        .from(".hero-tag", { y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: "back.out(0.8)" }, "-=0.3");

      // Stats cards
      gsap.utils.toArray<HTMLElement>(".stat-card").forEach((card, i) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });

      // Journey items
      gsap.utils.toArray<HTMLElement>(".journey-item").forEach((item, i) => {
        gsap.from(item, {
          x: -40,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.15,
          scrollTrigger: { trigger: item, start: "top 85%", once: true },
        });
      });

      // Build cards
      gsap.utils.toArray<HTMLElement>(".build-card").forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.12,
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });

      // Tech categories
      gsap.utils.toArray<HTMLElement>(".tech-category").forEach((category, i) => {
        gsap.from(category, {
          y: 30,
          opacity: 0,
          duration: 0.5,
          delay: i * 0.1,
          scrollTrigger: { trigger: category, start: "top 85%", once: true },
        });
      });
      
      // Tech pills
      gsap.utils.toArray<HTMLElement>(".tech-pill").forEach((pill, i) => {
        gsap.from(pill, {
          scale: 0.8,
          opacity: 0,
          duration: 0.3,
          delay: i * 0.02,
          scrollTrigger: { trigger: pill, start: "top 90%", once: true },
        });
      });

      // Learning cards
      gsap.utils.toArray<HTMLElement>(".learn-card").forEach((card, i) => {
        gsap.from(card, {
          y: 45,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.13,
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });

      // Principle cards
      gsap.utils.toArray<HTMLElement>(".principle-card").forEach((card, i) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });

      // Beyond cards
      gsap.utils.toArray<HTMLElement>(".beyond-card").forEach((card, i) => {
        gsap.from(card, {
          y: 35,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.12,
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });

      // Focus items
      gsap.utils.toArray<HTMLElement>(".focus-item").forEach((item, i) => {
        gsap.from(item, {
          x: -20,
          opacity: 0,
          duration: 0.5,
          delay: i * 0.08,
          scrollTrigger: { trigger: item, start: "top 90%", once: true },
        });
      });
      
      // Focus pills
      gsap.utils.toArray<HTMLElement>(".focus-pill").forEach((pill, i) => {
        gsap.from(pill, {
          scale: 0.8,
          opacity: 0,
          duration: 0.3,
          delay: i * 0.05,
          scrollTrigger: { trigger: pill, start: "top 90%", once: true },
        });
      });
      
      // CTA section
      gsap.from(".cta-section", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ".cta-section", start: "top 85%", once: true },
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} style={{ 
      background: "var(--cafe-body)", 
      color: "var(--text-primary)",
      minHeight: "100vh"
    }}>
      <AboutHero />
      <StatsSection />
      <JourneySection />
      <BuildSection />
      <ExpertiseSection />
      <LearningSection />
      <PrinciplesSection />
      <BeyondSection />
      <CurrentFocusSection />
      <CTASection />
    </div>
  );
}
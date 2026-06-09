"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 60%",
      once: true,
    },
  });

  tl.from(".about-label", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    clearProps: "all",
  })
  .from(".about-title", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    clearProps: "all",
  }, "-=0.3")
  .from(".about-text", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    clearProps: "all",
  }, "-=0.4")
  .from(".about-btn", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    clearProps: "all",
  }, "-=0.4");

}, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-spacing">
      <div className="container-custom max-w-2xl">

        <span
          className="about-label block text-xs font-semibold tracking-[0.2em] uppercase mb-6"
          style={{ color: "var(--cafe-mousse)" }}
        >
          About Me
        </span>

        <h2 className="about-title section-title">
          Who Am I?
        </h2>

        <p className="about-text section-description">
          Full Stack Developer focused on building scalable web
          and mobile applications. I work with React, Next.js,
          Node.js, Express, Spring Boot and Java — and I also
          enjoy crafting mini-games as side projects.
        </p>

        <Link
          href="/about"
          className="about-btn btn-secondary mt-10 inline-flex gap-2"
        >
          Read More →
        </Link>

      </div>
    </section>
  );
}
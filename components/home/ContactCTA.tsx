"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 65%",
        once: true,
      },
      onComplete() {
        gsap.set(".cta-title, .cta-desc, .cta-btn", { clearProps: "all" });
      },
    });

    tl.from(".cta-title", {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
    })
    .from(".cta-desc", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    }, "-=0.3")
    .from(".cta-btn", {
      y: 15,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    }, "-=0.3");

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-spacing">
      <div className="container-custom">

        <div className="text-center py-20 border-t border-[var(--navbar-border)]">

          <span
            className="block text-xs font-semibold tracking-[0.2em] uppercase mb-6"
            style={{ color: "var(--cafe-mousse)" }}
          >
            Let's Work Together
          </span>

          <h2
            className="cta-title text-4xl md:text-5xl font-black font-style: italic"
            style={{ color: "var(--text-primary)" }}
          >
            Have a project in mind?
          </h2>

          <p
            className="cta-desc mt-4 text-lg max-w-md mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Let's build something exceptional together.
          </p>

          <Link
            href="/contact"
            className="cta-btn btn-primary mt-8 inline-flex gap-2"
          >
            Get In Touch →
          </Link>

        </div>
      </div>
    </section>
  );
}
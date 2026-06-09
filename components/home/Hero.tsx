"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(".hero-badge", {
      y: 30,
      opacity: 0,
      duration: 0.7,
    })
      .from(
        ".hero-title",
        {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.3"
      )
      .from(
        ".hero-description",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".hero-buttons",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.4"
      );
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex items-center pt-20"
    >
      <div className="mx-auto max-w-6xl px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="hero-badge inline-flex rounded-full border border-[var(--navbar-border)] px-4 py-2 text-sm text-[var(--text-secondary)]">
            Available For Freelance
          </div>

          <h1 className="hero-title mt-8 text-6xl md:text-8xl font-black leading-none">
            <span className="text-[var(--text-primary)] font-style: italic">
              FULL STACK
            </span>
            <br />
            <span className="text-[var(--text-secondary)] font-style: italic">
              DEVELOPER
            </span>
          </h1>

          <p className="hero-description mt-8 max-w-xl text-lg leading-8 text-[var(--text-secondary)]">
            Passionate Full Stack Developer focused on building
            scalable web and mobile applications.

            I have completed more than 10 projects,
            both individually and in teams, using
            modern technologies such as React,
            Next.js, React Native, Node.js, spring boot, and databases like
            MongoDB and PostgreSQL.
          </p>

          <div className="hero-buttons mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="btn-primary"
            >
              View Projects
            </Link>

            <Link
              href="/contact"
              className="btn-secondary"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:flex justify-center">
          <div className="hero-glow" />

          <div className="hero-avatar">
            <span>ZM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
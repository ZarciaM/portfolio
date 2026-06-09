"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Spring Boot", "Java"],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Expo", "Zustand"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    title: "Tools",
    skills: ["Git", "Postman", "Figma", "Docker"],
  },
  {
    title: "Games",
    skills: ["Canvas API", "Game Logic", "Physics"],
  },
];

export default function SkillsPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        once: true,
      },
    });

    tl.from(".skills-header", {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "all",
    })
    .from(".skill-card", {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
      clearProps: "all",
    }, "-=0.3")
    .from(".skills-btn", {
      y: 20,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      clearProps: "all",
    }, "-=0.2");

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-spacing">
      <div className="container-custom">

        <div className="skills-header">
          <span
            className="block text-xs font-semibold tracking-[0.2em] uppercase mb-6"
            style={{ color: "var(--cafe-mousse)" }}
          >
            What I Work With
          </span>
          <h2 className="section-title">Skills Overview</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {categories.map((category) => (
            <div key={category.title} className="skill-card card-cafe">
              <h3
                className="text-sm font-semibold tracking-widest uppercase"
                style={{ color: "var(--cafe-mousse)" }}
              >
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-pill text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/competences"
          className="skills-btn btn-secondary mt-10 inline-flex gap-2"
        >
          View All Skills →
        </Link>

      </div>
    </section>
  );
}
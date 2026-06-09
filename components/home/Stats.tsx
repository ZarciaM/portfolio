"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  ["10+", "Projects Completed"],
  ["15+", "Technologies"],
  ["3+", "Years Learning"],
  ["Solo & Team", "Experience"],
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

useGSAP(() => {
  gsap.from(".stat-card", {
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 65%",
      once: true,
      onLeave: () => gsap.set(".stat-card", { clearProps: "all" }),
    },
    onComplete() {
      gsap.set(this.targets(), { clearProps: "all" });
    },
  });
}, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="section-spacing">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(([value, label]) => (
            <div key={label} className="stat-card text-center py-8">
              <h3
                className="text-4xl font-black"
                style={{ color: "var(--cafe-mousse)" }}
              >
                {value}
              </h3>
              <p
                className="mt-2 text-sm tracking-widest uppercase"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
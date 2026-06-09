"use client";

import { useRef } from "react";
import SkillsHero from "@/components/skills/SkillsHero";
import StackOverview from "@/components/skills/StackOverview";
import SkillCategory from "@/components/skills/SkillCategory";
import CurrentFocus from "@/components/skills/CurrentFocus";
import {
  programmingLanguages,
  frontendSkills,
  backendSkills,
  databaseSkills,
  toolsSkills
} from "@/data/skills";

export default function SkillsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={pageRef}
      style={{
        background: "var(--cafe-body)",
        color: "var(--text-primary)",
        minHeight: "100vh",
        paddingTop: "4rem",
        paddingBottom: "4rem"
      }}
    >
      <div className="container-custom" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <SkillsHero />
        <StackOverview />
        <SkillCategory
          title="Programming Languages"
          subtitle="Languages used to solve problems and build software"
          skills={programmingLanguages}
        />
        <SkillCategory
          title="Frontend Development"
          subtitle="Technologies for creating user interfaces"
          skills={frontendSkills}
        />
        <SkillCategory
          title="Backend Development"
          subtitle="Technologies powering applications behind the scenes"
          skills={backendSkills}
        />
        <SkillCategory
          title="Databases & Cloud"
          subtitle="Data storage and infrastructure solutions"
          skills={databaseSkills}
        />
        <SkillCategory
          title="Tools & Workflow"
          subtitle="Tools used every day for development and collaboration"
          skills={toolsSkills}
        />
        <CurrentFocus />
      </div>
    </div>
  );
}
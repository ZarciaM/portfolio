import { ReactNode } from "react";

export interface Skill {
  name: string;
  description: string;
  icon: ReactNode;  // Maintenant ça accepte les éléments React
}

export interface SkillCategoryProps {
  title: string;
  subtitle: string;
  skills: Skill[];
}
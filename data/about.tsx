import {
  Code2,
  Server,
  LayoutDashboard,
  Coffee,
  Globe,
  Shield,
  Target,
  Cpu,
  BookOpen,
  TrendingUp,
  Zap,
  Boxes,
  Lock,
  Trophy
} from "lucide-react";
import { Stat, JourneyItem, BuildItem, Principle, LearningItem, BeyondItem, CurrentFocus } from "@/types/about";

export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Projects Built" },
  { value: 3, suffix: "+", label: "Years Learning" },
  { value: "Web • Backend • Mobile", suffix: "", label: "Domains" },
  { value: "Solo & Team", suffix: "", label: "Projects" },
];

export const journey: JourneyItem[] = [
  {
    year: "2023",
    title: "The Beginning",
    desc: "Enrolled in Computer Science at HEI Madagascar. Built solid foundations in programming, algorithms, data structures, and software engineering principles.",
  },
  {
    year: "2024",
    title: "Building Real Projects",
    desc: "Created first complete Full Stack applications. Learned React, Node.js, REST APIs, and database design by shipping real projects — not just following tutorials.",
  },
  {
    year: "2025",
    title: "Expanding Skills",
    desc: "Worked on larger, more complex applications. Explored Next.js, React Admin, authentication systems, and business tools. Took on team collaborations and discovered cross-platform development with React Native.",
  },
  {
    year: "2026",
    title: "Current Stage",
    desc: "Third-year Computer Science student. Focused on software architecture, backend systems, database optimization, user experience, and application scalability.",
  },
];

export const whatIBuild: BuildItem[] = [
  {
    icon: Globe,
    title: "Modern Web Applications",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    desc: "Responsive and interactive applications — expense trackers, dashboards, management systems, and portfolio sites — with performance and maintainability in mind.",
  },
  {
    icon: Server,
    title: "Backend Systems",
    stack: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    desc: "Robust and scalable services with clean API design, authentication, business logic, and solid data architecture.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin & Business Solutions",
    stack: ["React Admin", "Dashboard Systems", "Business Workflows"],
    desc: "Back-office interfaces and management tools that simplify operations and make complex data workable.",
  },
  {
    icon: Coffee,
    title: "Java Applications",
    stack: ["Java", "OOP", "Algorithms", "Software Design"],
    desc: "Console-based applications and object-oriented solutions focused on clean design patterns and algorithmic problem solving.",
  },
];

export const techStack: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "Java"],
  Database: ["MongoDB", "PostgreSQL"],
  Mobile: ["React Native"],
  Tools: ["Git", "GitHub", "Postman", "Figma"],
};

export const principles: Principle[] = [
  {
    title: "Problem Solving First",
    desc: "Understand the problem before writing a single line. The right solution starts with the right question.",
  },
  {
    title: "Clean Code",
    desc: "Readable and maintainable over clever. Future-me should thank present-me.",
  },
  {
    title: "Scalable Architecture",
    desc: "Design systems that can evolve with requirements, not fight against them.",
  },
  {
    title: "Performance Matters",
    desc: "Fast applications create better user experiences. Speed is a feature.",
  },
  {
    title: "Continuous Improvement",
    desc: "Every project is a chance to learn something the next one will use.",
  },
];

export const learningAndChallenges: LearningItem[] = [
  {
    icon: Shield,
    title: "TryHackMe",
    desc: "Exploring cybersecurity fundamentals through practical labs — networking, web security, Linux, and core security concepts.",
  },
  {
    icon: Trophy,
    title: "PicoCTF",
    desc: "Solving Capture The Flag challenges to sharpen analytical thinking, security awareness, and problem-solving under constraints.",
  },
  {
    icon: Code2,
    title: "Coding Challenges",
    desc: "Regularly practicing algorithms, data structures, optimization, and logical thinking to stay sharp.",
  },
  {
    icon: Cpu,
    title: "Technology Exploration",
    desc: "Continuously experimenting with new frameworks, tools, and engineering practices. Understanding how systems work is the real goal.",
  },
];

export const currentFocus: CurrentFocus = {
  learning: [
    "Advanced Next.js",
    "Software Architecture",
    "Docker",
    "PostgreSQL Optimization",
    "System Design",
    "Cybersecurity Fundamentals",
  ],
  interests: [
    "Full Stack Development",
    "Scalable Applications",
    "Clean Architecture",
    "Backend Engineering",
    "Security Concepts",
  ],
};

export const beyond: BeyondItem[] = [
  {
    icon: Target,
    label: "Chess",
    desc: "Strategic thinking, pattern recognition, and making good decisions under pressure.",
  },
  {
    icon: Zap,
    label: "Football",
    desc: "Teamwork, discipline, and the understanding that execution beats intention every time.",
  },
  {
    icon: Boxes,
    label: "Video Games",
    desc: "Curiosity about how systems are designed — and a love for experiences that are hard to put down. Also fuels interest in interactive design and software mechanics.",
  },
  {
    icon: Lock,
    label: "Cybersecurity Challenges",
    desc: "CTFs and security labs to better understand modern systems and strengthen analytical thinking.",
  },
];

export const heroTags = [
  "Full Stack Development",
  "Modern Web Applications",
  "Backend Systems",
  "Problem Solving",
  "Continuous Learning"
];
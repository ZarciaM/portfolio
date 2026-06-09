import {
  Code2,
  FileCode2,
  Coffee,
  Terminal,
  Braces,
  Globe,
  Rocket,
  Smartphone,
  LayoutDashboard,
  Paintbrush,
  Server,
  Database,
  Shield,
  HardDrive,
  Cloud,
  GitBranch,
  Wrench,
  Boxes,
} from "lucide-react";
import { ReactNode } from "react";
export interface SkillData {
  name: string;
  description: string;
  icon: ReactNode;
}

export const programmingLanguages: SkillData[] = [
  {
    name: "JavaScript",
    description: "Core language for modern web development. Used for both frontend and backend applications.",
    icon: <Code2 size={24} />
  },
  {
    name: "TypeScript",
    description: "Type-safe development for scalable applications. Brings reliability to large codebases.",
    icon: <FileCode2 size={24} />
  },
  {
    name: "Java",
    description: "Object-oriented programming and backend systems. Strong foundations in software design.",
    icon: <Coffee size={24} />
  },
  {
    name: "Python",
    description: "Automation, scripting and experimentation. Used for problem-solving and quick prototyping.",
    icon: <Terminal size={24} />
  },
  {
    name: "Shell",
    description: "Linux workflows and system operations. Essential for development environment management.",
    icon: <Braces size={24} />
  }
];

export const frontendSkills: SkillData[] = [
  {
    name: "React",
    description: "Building dynamic user interfaces with components and hooks. Core library for modern web apps.",
    icon: <Globe size={24} />
  },
  {
    name: "Next.js",
    description: "Modern full-stack web applications. Server-side rendering and API routes.",
    icon: <Rocket size={24} />
  },
  {
    name: "React Native",
    description: "Cross-platform mobile development. Build native apps for iOS and Android.",
    icon: <Smartphone size={24} />
  },
  {
    name: "React Admin",
    description: "Admin dashboards and business applications. Rapid development of back-office interfaces.",
    icon: <LayoutDashboard size={24} />
  },
  {
    name: "Tailwind CSS",
    description: "Fast and maintainable styling. Utility-first CSS framework for rapid UI development.",
    icon: <Paintbrush size={24} />
  }
];

export const backendSkills: SkillData[] = [
  {
    name: "Node.js",
    description: "Server-side JavaScript runtime. Building scalable network applications.",
    icon: <Server size={24} />
  },
  {
    name: "Express.js",
    description: "REST API development. Lightweight framework for web applications.",
    icon: <Code2 size={24} />
  },
  {
    name: "Spring Boot",
    description: "Java backend applications. Enterprise-grade framework for robust systems.",
    icon: <Coffee size={24} />
  },
  {
    name: "Prisma",
    description: "Type-safe database ORM. Simplified database access with type safety.",
    icon: <Database size={24} />
  }
];

export const databaseSkills: SkillData[] = [
  {
    name: "PostgreSQL",
    description: "Relational database system. Advanced querying and data integrity.",
    icon: <Database size={24} />
  },
  {
    name: "MongoDB",
    description: "Document-oriented database. Flexible schemas for modern applications.",
    icon: <HardDrive size={24} />
  },
  {
    name: "Neon",
    description: "Serverless PostgreSQL platform. Scalable database for modern apps.",
    icon: <Cloud size={24} />
  },
  {
    name: "Appwrite",
    description: "Backend-as-a-Service platform. Authentication, databases, and storage.",
    icon: <Shield size={24} />
  }
];

export const toolsSkills: SkillData[] = [
  {
    name: "GitHub",
    description: "Version control and collaboration. Managing code and team workflows.",
    icon: <GitBranch size={24} />
  },
  {
    name: "Postman",
    description: "API testing and debugging. Complete API development workflow.",
    icon: <Wrench size={24} />
  },
  {
    name: "Linux",
    description: "Primary development environment. Command-line proficiency and system administration.",
    icon: <Terminal size={24} />
  },
  {
    name: "Docker",
    description: "Containerized application deployment. Consistent environments across development.",
    icon: <Boxes size={24} />
  }
];

export const currentFocusList = [
  "Advanced Next.js",
  "System Design",
  "Docker",
  "Software Architecture",
  "PostgreSQL Optimization",
  "TypeScript Best Practices"
];
import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "smart-pocket",
    title: "Smart Pocket",
    tagline: "Track every franc. Visualize every trend.",
    description:
      "Personal finance tracker with detailed income & expense history, visual dashboards with charts and ratings, and one-click Excel export for full transaction records.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "Vite", color: "#646CFF" },
      { name: "Tailwind", color: "#06B6D4" },
      { name: "Express", color: "#68A063" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Prisma", color: "#2D3748" },
    ],
    demoUrl: "https://expense-traker-frontend-beta.vercel.app",
    category: "finance",
    featured: true,
    year: 2024,
    metrics: [
      { label: "Export", value: "Excel" },
      { label: "Charts", value: "Real-time" },
    ],
  },
  {
    id: "gym-ai-planner",
    title: "Gym AI Planner",
    tagline: "Your coach knows your limits. Your AI pushes past them.",
    description:
      "AI-powered training platform that generates personalized workout plans based on user profile and goals, tracks weekly progress, and keeps motivation high with adaptive suggestions.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Vite", color: "#646CFF" },
      { name: "Express", color: "#68A063" },
      { name: "OpenRouter", color: "#FF6B35" },
      { name: "Neon", color: "#00E5CC" },
      { name: "Prisma", color: "#2D3748" },
    ],
    demoUrl: "https://gym-ai-frontend-one.vercel.app",
    category: "ai",
    featured: true,
    year: 2024,
    metrics: [
      { label: "AI Model", value: "OpenRouter" },
      { label: "Progress", value: "Weekly" },
    ],
  },
  {
    id: "pipelio",
    title: "Pipelio",
    tagline: "Your job search, finally under control.",
    description:
      "Professional job application manager with a Kanban-style pipeline: Applied, Wishlist, Interview, Offer, and Rejected — with a clean dashboard giving full visibility on your search.",
    technologies: [
      { name: "Next.js", color: "#FFFFFF" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind", color: "#06B6D4" },
      { name: "MongoDB", color: "#47A248" },
    ],
    demoUrl: "https://pipelio-xi.vercel.app",
    category: "productivity",
    featured: true,
    year: 2024,
    metrics: [
      { label: "Stages", value: "5 columns" },
      { label: "View", value: "Dashboard" },
    ],
  },
  {
    id: "music-player",
    title: "Music Player",
    tagline: "Clean interface. Pure listening.",
    description:
      "Minimal music player app to listen to a curated set of tracks, with a clean and responsive UI focused on the listening experience.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "Tailwind", color: "#06B6D4" },
    ],
    demoUrl: "https://music-player-app-rho-blue.vercel.app/",
    category: "media",
    featured: false,
    year: 2024,
  },
  {
    id: "ecommerce",
    title: "E-Commerce Store",
    tagline: "Admin-defined catalog. Stripe-powered checkout.",
    description:
      "Full-featured e-commerce platform with admin product management, inventory tracking, promotional discounts, and secure Stripe payment integration.",
    technologies: [
      { name: "Next.js", color: "#FFFFFF" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "Tailwind", color: "#06B6D4" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Stripe", color: "#635BFF" },
    ],
    demoUrl: "https://my-e-commerce-kohl.vercel.app/",
    category: "ecommerce",
    featured: true,
    year: 2024,
    metrics: [
      { label: "Payments", value: "Stripe" },
      { label: "Stock", value: "Managed" },
    ],
  },
  {
    id: "crypto-tracker",
    title: "Crypto Tracker",
    tagline: "Live prices. Clear signals.",
    description:
      "Cryptocurrency tracker with live market data, price visualization, and a clean dashboard for monitoring your favorite coins at a glance.",
    technologies: [
      { name: "React", color: "#61DAFB" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "Tailwind", color: "#06B6D4" },
    ],
    demoUrl: "https://crypto-tracker-drab-seven.vercel.app/",
    category: "crypto",
    featured: false,
    year: 2024,
  },
];

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);

export const getProjectsByCategory = (category: string): Project[] =>
  category === "all" ? projects : projects.filter((p) => p.category === category);
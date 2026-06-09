"use client";

import { LayoutGrid, DollarSign, Brain, Briefcase, ShoppingBag, Music, TrendingUp } from "lucide-react";
import { ProjectCategory } from "@/types/project";

interface CategoryFilterProps {
  active: ProjectCategory;
  onChange: (cat: ProjectCategory) => void;
  counts: Record<string, number>;
}

const CATEGORIES: { value: ProjectCategory; label: string; icon: React.ReactNode }[] = [
  { value: "all", label: "All", icon: <LayoutGrid size={15} /> },
  { value: "finance", label: "Finance", icon: <DollarSign size={15} /> },
  { value: "ai", label: "AI", icon: <Brain size={15} /> },
  { value: "productivity", label: "Productivity", icon: <Briefcase size={15} /> },
  { value: "ecommerce", label: "E-Commerce", icon: <ShoppingBag size={15} /> },
  { value: "media", label: "Media", icon: <Music size={15} /> },
  { value: "crypto", label: "Crypto", icon: <TrendingUp size={15} /> },
];

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="filter-bar">
      {CATEGORIES.map((cat) => {
        const count = cat.value === "all"
          ? Object.values(counts).reduce((a, b) => a + b, 0)
          : (counts[cat.value] ?? 0);

        if (cat.value !== "all" && count === 0) return null;

        return (
          <button
            key={cat.value}
            onClick={() => onChange(cat.value)}
            className={`filter-btn ${active === cat.value ? "filter-btn--active" : ""}`}
          >
            {cat.icon}
            <span>{cat.label}</span>
            <span className="filter-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
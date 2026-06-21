"use client";

import Link from "next/link";
import { Users, User, BookOpen, ArrowRight, Rocket, Copy } from "lucide-react";

const STATS = [
  {
    icon: <User size={20} />,
    value: "8+",
    label: "Solo projects",
    sub: "Designed & shipped solo",
  },
  {
    icon: <Users size={20} />,
    value: "4+",
    label: "Team projects",
    sub: "Agile team collaboration",
  },
  {
    icon: <BookOpen size={20} />,
    value: "3+",
    label: "Years learning",
    sub: "Continuous, every day",
  },
  {
    icon: <Copy size={20} />,
    value: "∞",
    label: "Open tabs",
    sub: "No regrets",
  },
];

const PHRASES = [
  "Every project is a chance to break something and learn why.",
  "I build tools I wish I had.",
  "From backend to UI — I prefer the full picture.",
];

export default function ProjectsBanner() {
  return (
    <div className="banner-wrapper">
      {/* Stats row */}
      <div className="banner-stats">
        {STATS.map((stat, i) => (
          <div key={i} className="banner-stat">
            <div className="banner-stat-icon">{stat.icon}</div>
            <div className="banner-stat-body">
              <span className="banner-stat-value">{stat.value}</span>
              <span className="banner-stat-label">{stat.label}</span>
              <span className="banner-stat-sub">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Phrases */}
      <div className="banner-phrases">
        {PHRASES.map((phrase, i) => (
          <p key={i} className="banner-phrase">
            <span className="banner-phrase-dot" />
            {phrase}
          </p>
        ))}
      </div>

      {/* CTA */}
      <div className="banner-cta-row">
        <p className="banner-cta-text">
          Got a project in mind&nbsp;? I&apos;m available to collaborate.
        </p>
        <Link href="/contact" className="banner-cta-btn">
          <Rocket size={16} />
          Contact me
          <ArrowRight size={15} className="btn-arrow" />
        </Link>
      </div>
    </div>
  );
}
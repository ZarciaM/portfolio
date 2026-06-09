"use client";

import Link from "next/link";
import { Users, User, BookOpen, ArrowRight, Rocket, Coffee } from "lucide-react";

const STATS = [
  {
    icon: <User size={20} />,
    value: "8+",
    label: "Solo projects",
    sub: "Conçus & livrés seul",
  },
  {
    icon: <Users size={20} />,
    value: "4+",
    label: "Team projects",
    sub: "En collaboration agile",
  },
  {
    icon: <BookOpen size={20} />,
    value: "3+",
    label: "Years learning",
    sub: "En continu, chaque jour",
  },
  {
    icon: <Coffee size={20} />,
    value: "∞",
    label: "Cups of coffee",
    sub: "Aucun regret",
  },
];

const PHRASES = [
  "Chaque projet est une opportunité de casser quelque chose et d'apprendre pourquoi.",
  "Je construis des outils que j'aurais voulu avoir.",
  "Du backend à l'UI — je préfère avoir la vision d'ensemble.",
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
          Vous avez un projet en tête&nbsp;? Je suis disponible pour collaborer.
        </p>
        <Link href="/contact" className="banner-cta-btn">
          <Rocket size={16} />
          Me contacter
          <ArrowRight size={15} className="btn-arrow" />
        </Link>
      </div>
    </div>
  );
}
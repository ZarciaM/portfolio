import { ReactNode } from "react";

export interface Stat {
  value: number | string;
  suffix: string;
  label: string;
}

export interface JourneyItem {
  year: string;
  title: string;
  desc: string;
}

export interface BuildItem {
  icon: React.ElementType;
  title: string;
  stack: string[];
  desc: string;
}

export interface Principle {
  title: string;
  desc: string;
}

export interface LearningItem {
  icon: React.ElementType;
  title: string;
  desc: string;
}

export interface BeyondItem {
  icon: React.ElementType;
  label: string;
  desc: string;
}

export interface CurrentFocus {
  learning: string[];
  interests: string[];
}
import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  children?: NavLink[];
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  /** short one-line summary for cards/overview */
  summary: string;
  /** long-form description for the service detail page */
  description: string;
  icon: LucideIcon;
  image: string;
  /** operational code shown as a readout label, e.g. "SVC-01" */
  code: string;
  benefits: string[];
  process: ProcessStep[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
}

export interface Region {
  name: string;
  hub: boolean;
}

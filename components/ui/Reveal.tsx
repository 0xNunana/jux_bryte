"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, VIEWPORT } from "@/lib/animations";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  /** When true, staggers children (pair with RevealItem). */
  stagger?: boolean;
  staggerAmount?: number;
  as?: "div" | "section" | "ul" | "li" | "span";
}

/**
 * Scroll-triggered reveal wrapper. Honors prefers-reduced-motion by rendering
 * content immediately with no transform. This is the single entry point for
 * scroll animations across the site.
 */
export function Reveal({
  children,
  variants = fadeUp,
  className,
  delay = 0,
  stagger = false,
  staggerAmount = 0.09,
  as = "div",
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const containerVariants: Variants = stagger
    ? { hidden: {}, visible: { transition: { staggerChildren: staggerAmount, delayChildren: delay } } }
    : variants;

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={stagger ? undefined : { delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Child item for use inside a <Reveal stagger>. */
export function RevealItem({
  children,
  variants = fadeUp,
  className,
  as = "div",
}: {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as];
  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  );
}

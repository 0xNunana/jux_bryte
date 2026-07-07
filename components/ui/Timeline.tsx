"use client";

import { motion } from "framer-motion";
import type { TimelineEntry } from "@/types";
import { fadeUp, staggerContainer, VIEWPORT } from "@/lib/animations";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Vertical route-line timeline with year markers. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.ol
      className="relative ml-3 border-l border-border-strong pl-8 sm:ml-4 sm:pl-10"
      variants={staggerContainer(0.12)}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={VIEWPORT}
    >
      {entries.map((entry) => (
        <motion.li key={entry.year} className="relative pb-10 last:pb-0" variants={fadeUp}>
          <span
            aria-hidden
            className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center sm:-left-[49px]"
          >
            <span className="h-3 w-3 rounded-full border-2 border-accent bg-bg" />
          </span>
          <span className="readout readout--accent">{entry.year}</span>
          <h3 className="mt-2 text-lg font-bold tracking-tight text-fg">{entry.title}</h3>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-fg-muted">{entry.description}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}

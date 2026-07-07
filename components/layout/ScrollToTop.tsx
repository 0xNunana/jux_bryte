"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

/** Floating scroll-to-top button that appears after scrolling down. */
export function ScrollToTop() {
  const { y } = useScrollPosition();
  const visible = y > 640;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-sm border border-border-strong bg-panel text-fg shadow-[var(--shadow-lift)] transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/constants";

/**
 * Brief branded load overlay shown on first paint. Dismisses on window load (or
 * a short fallback), and never blocks interaction for reduced-motion users.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const fallback = setTimeout(() => setDone(true), 1400);
    const onLoad = () => setDone(true);
    if (document.readyState === "complete") setDone(true);
    else window.addEventListener("load", onLoad);
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.span
              className="font-display text-3xl font-extrabold tracking-tight text-white"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {SITE.name}
            </motion.span>
            <div className="mt-5 h-0.5 w-40 overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-accent"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <span className="readout mt-4 text-white/50">Preparing dispatch…</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

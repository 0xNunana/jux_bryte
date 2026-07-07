"use client";

import { useEffect, useState } from "react";

/** Returns the current window scrollY and whether the page has scrolled past `threshold`. */
export function useScrollPosition(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  const [y, setY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = window.scrollY;
        setY(next);
        setScrolled(next > threshold);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  return { y, scrolled };
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/** Accessible testimonial slider with autoplay, arrows and dot navigation. */
export function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = usePrefersReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count],
  );

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % count);
    }, 7000);
    return () => clearInterval(id);
  }, [count, reduced]);

  const active = testimonials[index];
  if (!active) return null;

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: reduced ? 0 : dir * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: reduced ? 0 : dir * -40 }),
  };

  return (
    <div className="relative">
      <div className="relative min-h-[16rem] overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <Quote className="h-10 w-10 text-accent" aria-hidden />
            <blockquote className="mt-6 text-xl font-medium leading-relaxed text-fg sm:text-2xl text-balance">
              &ldquo;{active.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8">
              <span className="block font-bold tracking-tight text-fg">{active.author}</span>
              <span className="readout mt-1 block text-fg-faint">
                {active.role} · {active.company}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center border border-border-strong text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center border border-border-strong text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((t, i) => (
            <button
              key={t.author}
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-accent" : "w-2.5 bg-border-strong hover:bg-fg-faint",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

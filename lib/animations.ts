import type { Variants, Transition } from "framer-motion";

/**
 * Reusable Framer Motion variants. Every animate/whileInView pairing assumes a
 * matching `initial="hidden"`. Motion is disabled globally for users who prefer
 * reduced motion via the usePrefersReducedMotion hook (see components/ui/Reveal).
 */

export const EASE_OUT: Transition["ease"] = [0.16, 1, 0.3, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

/** Parent that staggers its children on reveal. */
export const staggerContainer = (stagger = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Image reveal: a clip-path wipe that uncovers the image. */
export const imageReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

/** Standard viewport config for scroll-triggered reveals. */
export const VIEWPORT = { once: true, amount: 0.25 } as const;

/** Hover lift for interactive cards. */
export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.3, ease: EASE_OUT } },
};

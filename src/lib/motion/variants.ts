import type { Transition, Variants } from "framer-motion";

/**
 * MADMYTH UI Motion Primitives (Framer Motion — UI Micro-interactions & Transitions Only)
 *
 * Ownership boundary:
 * - Framer Motion owns UI micro-interactions and discrete element/page transitions.
 * - GSAP (Phase 4, marketing only) owns scroll-linked timelines.
 * - Never animate the same property with both libraries.
 * - Animate compositor properties (`transform`, `opacity`) ONLY.
 */

export const MOTION_EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_INOUT = [0.65, 0, 0.35, 1] as const;

export const MOTION_DURATION = {
  fast: 0.15,
  base: 0.3,
  slow: 0.7,
} as const;

export const transitionFast: Transition = {
  duration: MOTION_DURATION.fast,
  ease: MOTION_EASE_OUT,
};

export const transitionBase: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE_OUT,
};

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionBase },
  exit: { opacity: 0, transition: transitionFast },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
  exit: { opacity: 0, y: 6, transition: transitionFast },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: transitionFast },
  exit: { opacity: 0, scale: 0.98, transition: transitionFast },
};

export const staggerListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: transitionFast },
};

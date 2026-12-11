import type { Transition, Variants } from 'motion/react';

/**
 * The single source of motion values for in-view reveals (Motion / Motion Primitives).
 * Scroll-scrubbed choreography lives in GSAP (see lib/gsap.ts) — the two never
 * animate the same element.
 */
export const ease = [0.22, 1, 0.36, 1] as const;

export const duration = { fast: 0.5, base: 0.8, slow: 1.1 } as const;

/** Viewport options shared by every reveal: fire once, a little before the fold. */
export const viewOnce = { once: true, margin: '0px 0px -12% 0px' } as const;

export const transition = (delay = 0, d: number = duration.base): Transition => ({
  duration: d,
  delay,
  ease,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

/** Image uncovered bottom-to-top; pair with a child scaling 1.12 → 1. */
export const clipUp: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)' },
};

/** Words rising out of a mask — used by RevealText through TextEffect. */
export const maskRise = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.045 } },
  } satisfies Variants,
  item: {
    hidden: { y: '110%' },
    visible: { y: '0%', transition: { duration: duration.base, ease } },
  } satisfies Variants,
};

export const stagger = (each = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: each, delayChildren } },
});

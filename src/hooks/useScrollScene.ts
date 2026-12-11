'use client';
import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * The one entry point for scroll-scrubbed GSAP work. `scene` runs only when
 * the visitor hasn't asked for reduced motion, is scoped to `scope` (so
 * selectors can't leak), and is reverted on unmount or preference change.
 *
 * Convention: CSS holds each element's *final* state, so reduced-motion
 * visitors simply see the finished layout.
 */
export function useScrollScene(scope: RefObject<HTMLElement | null>, scene: (root: HTMLElement) => void) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => scene(root));
      return () => mm.revert();
    },
    { scope },
  );
}

/**
 * Draws a progress rail as `trigger` scrolls through the viewport by tweening
 * the `--p` custom property (0 → 1). The rail's CSS decides the axis:
 * `scale-x-[var(--p,1)]` or `scale-y-[var(--p,1)]`.
 */
export function scrubProgress(rail: Element, trigger: Element, start = 'top 70%', end = 'bottom 60%') {
  gsap.fromTo(
    rail,
    { '--p': 0 },
    { '--p': 1, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.4 } },
  );
}

export { gsap, ScrollTrigger };

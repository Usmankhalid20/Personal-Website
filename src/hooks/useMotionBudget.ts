'use client';
import { useEffect, useState } from 'react';

export type MotionBudget = {
  /** Visitor asked the OS to reduce motion. */
  reduced: boolean;
  /** Device is too weak (or data-saving) for WebGL / scroll choreography. */
  lowPower: boolean;
  /** Resolved once on the client; false during SSR so markup never mismatches. */
  ready: boolean;
};

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

/**
 * One place that decides how much motion a device gets. Components render
 * their static fallback until `ready`, so the server HTML is always the
 * light version and nothing shifts when the decision lands.
 */
export function useMotionBudget(): MotionBudget {
  const [budget, setBudget] = useState<MotionBudget>({ reduced: true, lowPower: true, ready: false });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nav = navigator as NavigatorHints;
    const lowPower =
      (nav.hardwareConcurrency ?? 8) <= 4 ||
      (nav.deviceMemory ?? 8) <= 4 ||
      nav.connection?.saveData === true;

    const update = () => setBudget({ reduced: mq.matches, lowPower, ready: true });
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return budget;
}

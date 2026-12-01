"use client";
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

// reducedMotion="user" makes every Framer Motion animation respect the
// visitor's "reduce motion" setting (transforms are skipped, opacity kept).
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

'use client';
import type { ElementType, ReactNode } from 'react';
import { InView, type InViewProps } from '@/components/motion-primitives/in-view';
import { fadeUp, transition, viewOnce } from '@/lib/motion';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  variants?: typeof fadeUp;
};

/** Fades and lifts a block into place the first time it enters the viewport. */
export function Reveal({ children, as = 'div', delay = 0, className, variants = fadeUp }: RevealProps) {
  return (
    <InView
      as={as}
      once
      viewOptions={viewOnce}
      variants={variants as InViewProps['variants']}
      transition={transition(delay)}
      className={className}
    >
      {children}
    </InView>
  );
}

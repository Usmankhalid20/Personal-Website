'use client';
import { Fragment, type ElementType } from 'react';
import { motion } from 'motion/react';
import { InView } from '@/components/motion-primitives/in-view';
import { maskRise, viewOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

type RevealTextProps = {
  children: string;
  as?: ElementType;
  id?: string;
  className?: string;
  delay?: number;
  /** `line` splits on "\n" and rises each line; `word` rises word by word. */
  per?: 'word' | 'line';
};

/**
 * Text that rises out of a mask when it enters the viewport.
 * The full string stays in the HTML for crawlers and screen readers; the split
 * spans are decorative and aria-hidden.
 */
export function RevealText({ children, as: Tag = 'h2', id, className, delay = 0, per = 'word' }: RevealTextProps) {
  const segments = per === 'line' ? children.split('\n') : children.split(' ');

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{children.replace(/\n/g, ' ')}</span>
      <InView
        as="span"
        once
        viewOptions={viewOnce}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: per === 'line' ? 0.09 : 0.045, delayChildren: delay } },
        }}
        className="block"
      >
        <span aria-hidden="true">
          {segments.map((segment, i) => (
            <Fragment key={i}>
              <span className={cn('inline-block overflow-hidden pb-[0.08em] align-bottom', per === 'line' && 'block')}>
                <motion.span variants={maskRise.item} className="inline-block">
                  {segment}
                </motion.span>
              </span>
              {per === 'word' && i < segments.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </span>
      </InView>
    </Tag>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useMotionBudget } from '@/hooks/useMotionBudget';
import { cn } from '@/lib/utils';
import { GlobeFallback } from './GlobeFallback';

// three + R3F live in their own chunk, fetched only when the scene will run.
const PanoramaSphere = dynamic(() => import('./PanoramaSphere'), { ssr: false });

function readColors() {
  const css = getComputedStyle(document.documentElement);
  return { line: css.getPropertyValue('--ink').trim(), accent: css.getPropertyValue('--accent').trim() };
}

/**
 * Reserves the hero visual's box up front (no layout shift), shows the static
 * globe, and swaps in the WebGL scene only for capable devices without
 * reduced motion. Frames stop while the hero is off screen.
 */
export function HeroVisual({ className }: { className?: string }) {
  const { ready, reduced, lowPower } = useMotionBudget();
  const run3D = ready && !reduced && !lowPower;
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [colors, setColors] = useState<{ line: string; accent: string } | null>(null);

  useEffect(() => {
    if (!run3D) return;
    setColors(readColors());
    // Follow the theme toggle
    const themeWatch = new MutationObserver(() => setColors(readColors()));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const visibility = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    if (box.current) visibility.observe(box.current);
    return () => {
      themeWatch.disconnect();
      visibility.disconnect();
    };
  }, [run3D]);

  return (
    <div ref={box} className={cn('pointer-events-none', className)} aria-hidden="true">
      <GlobeFallback
        className={cn('absolute inset-0 h-full w-full text-ink/30 transition-opacity duration-700', run3D && 'opacity-0')}
      />
      {run3D && colors && (
        <div className="absolute inset-0">
          <PanoramaSphere lineColor={colors.line} accent={colors.accent} active={active} />
        </div>
      )}
    </div>
  );
}

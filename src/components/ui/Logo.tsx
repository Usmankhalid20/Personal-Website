import { useId } from 'react';
import { cn } from '@/lib/utils';

/** The UK monogram. Same drawing as app/icon.svg, but in theme colours so it flips with dark mode. */
export const MONOGRAM_PATH = 'M14.5 16v19.6a7.25 7.25 0 0 0 14.5 0V16M37 16v32M37 35.2 53 14M42.6 28.2 54 50';

export function Logo({ className }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={cn('h-7 w-7 shrink-0', className)}>
      <defs>
        <clipPath id={clip}>
          {/* Clipping to the cap height gives every stroke a flat end, like the type it sits beside. */}
          <rect x="8" y="18" width="48" height="28" />
        </clipPath>
      </defs>
      <rect width="64" height="64" rx="15" className="fill-ink" />
      <path clipPath={`url(#${clip})`} d={MONOGRAM_PATH} fill="none" strokeWidth="5.6" className="stroke-paper" />
    </svg>
  );
}

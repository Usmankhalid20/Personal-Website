import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { RevealText } from './RevealText';
import { Reveal } from './Reveal';

type SectionProps = {
  id: string;
  /** Two-digit index shown in the label rail, e.g. "02". */
  index: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Every homepage section: a landmark with a numbered label rail, an oversized
 * title and an optional lead paragraph, all on the 12-column grid.
 */
export function Section({ id, index, label, title, intro, children, className }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={cn('border-t border-line py-24 lg:py-40', className)}>
      <div className="shell">
        <header className="section-grid mb-16 lg:mb-28">
          <p className="type-label flex gap-3 text-muted lg:col-span-3 lg:pt-4">
            <span>({index})</span>
            <span>{label}</span>
          </p>
          <div className="lg:col-span-9">
            <RevealText id={titleId} className="type-h2 max-w-[14ch] text-ink">
              {title}
            </RevealText>
            {intro && (
              <Reveal as="p" delay={0.15} className="type-lead mt-8 max-w-[44ch] text-muted">
                {intro}
              </Reveal>
            )}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}

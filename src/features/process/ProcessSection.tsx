'use client';
import { useRef } from 'react';
import { process } from '@/content/process';
import { Section } from '@/components/primitives/Section';
import { scrubProgress, useScrollScene } from '@/hooks/useScrollScene';
import { ProcessStep } from './ProcessStep';

export default function ProcessSection() {
  const list = useRef<HTMLOListElement>(null);

  // The rail fills as the steps scroll past — horizontal on desktop, vertical on mobile.
  useScrollScene(list, (root) => {
    const rail = root.querySelector('[data-rail]');
    if (rail) scrubProgress(rail, root);
  });

  return (
    <Section
      id="process"
      index="02"
      label="Process"
      title="How an engagement runs"
      intro="Five steps, the same every time. You always know what's happening this week and what you'll have at the end of it."
    >
      <ol ref={list} className="relative grid grid-cols-1 gap-12 pl-10 lg:grid-cols-5 lg:gap-8 lg:pl-0 lg:pt-12">
        <span
          className="absolute bottom-0 left-[5px] top-0 w-px bg-line lg:inset-x-0 lg:bottom-auto lg:top-[5px] lg:h-px lg:w-auto"
          aria-hidden="true"
        />
        <span
          data-rail
          className="absolute bottom-0 left-[5px] top-0 w-px origin-top scale-y-[var(--p,1)] bg-accent lg:inset-x-0 lg:bottom-auto lg:top-[5px] lg:h-px lg:w-auto lg:origin-left lg:scale-x-[var(--p,1)] lg:scale-y-100"
          aria-hidden="true"
        />
        {process.map((step, i) => (
          <ProcessStep key={step.id} step={step} index={i} />
        ))}
      </ol>
    </Section>
  );
}

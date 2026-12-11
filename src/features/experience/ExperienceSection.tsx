'use client';
import { useRef } from 'react';
import { publishedRoles } from '@/content/experience';
import { Section } from '@/components/primitives/Section';
import { scrubProgress, useScrollScene } from '@/hooks/useScrollScene';
import { TimelineItem } from './TimelineItem';

export default function ExperienceSection() {
  const list = useRef<HTMLOListElement>(null);

  useScrollScene(list, (root) => {
    const rail = root.querySelector('[data-rail]');
    if (rail) scrubProgress(rail, root, 'top 75%', 'bottom 55%');
  });

  return (
    <Section id="experience" index="05" label="Experience" title="Where I've worked">
      <ol ref={list} className="relative grid gap-20">
        <span className="absolute bottom-0 left-[5px] top-1.5 w-px bg-line lg:left-1/4" aria-hidden="true" />
        <span
          data-rail
          className="absolute bottom-0 left-[5px] top-1.5 w-px origin-top scale-y-[var(--p,1)] bg-accent lg:left-1/4"
          aria-hidden="true"
        />
        {publishedRoles.map((role, i) => (
          <TimelineItem key={role.id} role={role} current={i === 0 && role.period.includes('Present')} />
        ))}
      </ol>
    </Section>
  );
}

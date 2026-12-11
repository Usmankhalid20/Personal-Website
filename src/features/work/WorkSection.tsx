'use client';
import { useRef } from 'react';
import { projects, moreProjects } from '@/content/projects';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { ArrowLink } from '@/components/primitives/ArrowLink';
import { gsap, useScrollScene } from '@/hooks/useScrollScene';
import { ProjectCase } from './ProjectCase';

export default function WorkSection() {
  const root = useRef<HTMLDivElement>(null);

  // Each cover opens from an inset window to full width as it scrolls into view.
  useScrollScene(root, (el) => {
    el.querySelectorAll('[data-cover]').forEach((cover) => {
      gsap.fromTo(
        cover,
        { scale: 0.88, clipPath: 'inset(0% 6% 0% 6%)' },
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: cover, start: 'top bottom', end: 'top 30%', scrub: true },
        },
      );
    });
  });

  return (
    <Section
      id="work"
      index="03"
      label="Selected work"
      title="Case studies"
      intro="What each project had to solve, the decisions that shaped it, and what shipped. ViewSpace first — it's the work I'd most like to do more of."
    >
      <div ref={root}>
        {projects.map((project, i) => (
          <ProjectCase key={project.slug} project={project} index={i} total={projects.length} />
        ))}
      </div>

      <div className="section-grid border-t border-line pt-16">
        <h3 className="type-label text-muted lg:col-span-3">Also built</h3>
        <ul className="lg:col-span-9">
          {moreProjects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className="grid grid-cols-1 gap-y-2 border-b border-line py-6 lg:grid-cols-9 lg:gap-x-8">
              <p className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink lg:col-span-3">{p.title}</p>
              <p className="text-muted lg:col-span-4">
                {p.summary}
                <span className="mt-2 block font-mono text-[0.75rem] text-muted">{p.stack.join('  /  ')}</span>
              </p>
              <p className="lg:col-span-2 lg:text-right">
                <ArrowLink href={p.href} aria-label={`${p.title} — open`}>
                  {p.href.includes('github.com') ? 'Code' : 'Live'}
                </ArrowLink>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

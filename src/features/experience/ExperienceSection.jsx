"use client";
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experienceData } from '../../data/experienceData';
import { Reveal } from '../../components/ui/Reveal';
import SectionHeader from '../../components/ui/SectionHeader';

export default function ExperienceSection() {
  // Newest role first
  const roles = [...experienceData].reverse();
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="border-t border-line py-20 lg:py-32">
      <div className="shell section-grid">
        <SectionHeader title="Experience" caption="Working on MERN teams since 2025, newest role first." />

        <div ref={listRef} className="relative lg:col-span-7 lg:col-start-6">
          {/* Timeline rail, drawn in as the section scrolls */}
          <div className="absolute bottom-2 left-[5px] top-2 w-px bg-line" aria-hidden="true" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {roles.map((item) => {
              const current = item.period.includes('Present');
              return (
                <Reveal as="li" key={item.id} className="relative pl-10">
                  <span
                    className={`absolute left-0 top-[0.45rem] h-[11px] w-[11px] rounded-full border-2 ${
                      current ? 'border-accent bg-accent' : 'border-line bg-paper'
                    }`}
                    aria-hidden="true"
                  >
                    {current && <span className="absolute inset-[-5px] animate-ping rounded-full bg-accent/30" />}
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-[0.9375rem] text-muted">{item.period}</p>
                    {current && (
                      <span className="rounded-full bg-accent/12 px-2.5 py-0.5 text-[0.8125rem] font-medium text-accent">
                        Current role
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-[1.375rem] font-semibold tracking-[-0.015em] text-ink">{item.role}</h3>
                  <p className="text-ink">{item.company}</p>
                  <p className="mt-3 max-w-[58ch] text-muted">{item.description}</p>

                  {item.contributions?.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.contributions.map((c) => (
                        <li
                          key={c}
                          className="rounded-lg border border-line bg-raised/60 px-3 py-1.5 text-[0.875rem] text-muted"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

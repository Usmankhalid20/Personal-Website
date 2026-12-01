"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { Reveal, RevealWords } from '../../components/ui/Reveal';

/**
 * Large featured project. The screenshot starts inset like a window and
 * opens to full width as it scrolls into view — the page's one scroll moment.
 */
export default function CaseStudy({ project }) {
  const frameRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'start 0.25'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.84, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], reduceMotion ? [20, 20] : [40, 20]);
  const imageScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.12, 1]);

  return (
    <article className="py-16 lg:py-24">
      <a
        href={project.live || project.code}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.liveLabel || 'Open'}: ${project.title}`}
        className="group block"
      >
        <motion.div
          ref={frameRef}
          style={{ scale, borderRadius: radius }}
          className="relative aspect-[16/10] w-full overflow-hidden bg-raised will-change-transform"
        >
          <motion.img
            style={{ scale: imageScale }}
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            width={1440}
            height={900}
            className="h-full w-full object-cover object-top"
          />
          {/* Glass chip: tells the visitor the screenshot is a working product */}
          {project.live && (
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[0.875rem] font-medium text-white backdrop-blur-md transition-colors group-hover:bg-white/25">
              {project.liveLabel}
              <FiArrowUpRight size={15} aria-hidden="true" />
            </span>
          )}
        </motion.div>
      </a>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RevealWords
            as="h3"
            text={project.title}
            className="text-[2.25rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[2.75rem]"
          />
          <Reveal delay={0.1}>
          <p className="mt-2 text-[1.3125rem] leading-snug text-ink">{project.summary}</p>
          <p className="mt-6 max-w-[62ch] text-muted">{project.description}</p>
          <ul className="mt-6 space-y-2 text-muted">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
        <dl className="grid grid-cols-1 content-start gap-6 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-1">
          <div className="border-t border-line pt-4">
            <dt className="text-muted">Role</dt>
            <dd className="mt-1 text-ink">{project.role}</dd>
          </div>
          <div className="border-t border-line pt-4">
            <dt className="text-muted">Built with</dt>
            <dd className="mt-1 text-ink">{project.stack.join(', ')}</dd>
          </div>
          <div className="border-t border-line pt-4 sm:col-span-2 lg:col-span-1">
            <dt className="sr-only">Links</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-medium text-accent"
                >
                  <span className="link-underline">{project.liveLabel}</span>
                  <FiArrowUpRight size={15} className="nudge" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-ink"
              >
                <FiGithub size={15} aria-hidden="true" />
                <span className="link-underline">Source code</span>
              </a>
            </dd>
          </div>
        </dl>
        </Reveal>
      </div>
    </article>
  );
}

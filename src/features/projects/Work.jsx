"use client";
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { featuredProjects, otherProjects } from '../../data/projectData.jsx';
import { Reveal, RevealWords, ease } from '../../components/ui/Reveal';
import SectionHeader from '../../components/ui/SectionHeader';
import CaseStudy from './CaseStudy';

export default function Work() {
  const withImage = otherProjects.filter((p) => p.image);
  const textOnly = otherProjects.filter((p) => !p.image);

  return (
    <section id="work" className="border-t border-line pt-20 pb-12 lg:pt-28">
      <div className="shell">
        <div className="section-grid">
          <RevealWords
            text="Selected work"
            className="text-[2rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[2.5rem] lg:col-span-4"
          />
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-6">
            <p className="max-w-[52ch] text-[1.1875rem] leading-relaxed text-muted">
              Two products I&apos;m building now, both about seeing a place before you visit it.
              Below them, other things I&apos;ve shipped.
            </p>
          </Reveal>
        </div>

        {featuredProjects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}

        <div className="section-grid mt-8 border-t border-line pt-16 lg:pt-24">
          <SectionHeader
            as="h3"
            title="More projects"
            caption="AI tools, 3D experiments and client work, each one live or open source."
          />

          <div className="lg:col-span-8">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
              {withImage.map((project, i) => (
                <ProjectTile key={project.id} project={project} index={i} />
              ))}
            </ul>

            <ul className="mt-14 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-2">
              {textOnly.map((project, i) => (
                <Reveal as="li" key={project.id} delay={i * 0.08}>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl border border-line p-6 transition-colors hover:border-ink/30 hover:bg-raised"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">
                        {project.title}
                      </span>
                      <FiGithub size={17} className="shrink-0 text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-muted">{project.summary}</span>
                    <span className="mt-4 block text-[0.875rem] text-muted">{project.stack.join(', ')}</span>
                  </a>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-10">
              <p className="text-muted">
                Smaller experiments and earlier practice projects are on{' '}
                <a
                  href="https://github.com/Usmankhalid20?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                >
                  GitHub
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectTile({ project, index }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.08, delayChildren: (index % 2) * 0.12 }}
      className="group"
    >
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Live site: ${project.title}`}
        className="block"
      >
        {/* Image is uncovered from the bottom, then settles from a slight zoom */}
        <motion.div
          variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
          transition={{ duration: 1, ease }}
          className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-raised"
        >
          <motion.img
            variants={{ hidden: { scale: 1.15 }, shown: { scale: 1 } }}
            transition={{ duration: 1.3, ease }}
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            width={1200}
            height={750}
            className="h-full w-full object-cover object-top"
          />
          <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" aria-hidden="true" />
          <span className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full border border-white/30 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <FiArrowUpRight size={18} aria-hidden="true" />
          </span>
        </motion.div>
      </a>

      <motion.div
        variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.7, ease }}
        className="mt-5"
      >
        <h4 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">{project.title}</h4>
        <p className="mt-1.5 text-muted">{project.summary}</p>
        <p className="mt-3 text-[0.875rem] text-muted">{project.stack.join(', ')}</p>
        <div className="mt-4">
          <div className="flex items-center gap-5 text-[0.9375rem] font-medium">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent"
              aria-label={`Live site: ${project.title}`}
            >
              <span className="link-underline">Live</span>
              <FiArrowUpRight size={15} className="nudge" aria-hidden="true" />
            </a>
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink"
              aria-label={`Source code: ${project.title}`}
            >
              <FiGithub size={15} aria-hidden="true" />
              <span className="link-underline">Code</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}

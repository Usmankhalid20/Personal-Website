"use client";
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { featuredProjects, otherProjects } from '../../data/projectData.jsx';
import CaseStudy from './CaseStudy';

export default function Work() {
  return (
    <section id="work" className="border-t border-line pt-20 pb-12 lg:pt-28">
      <div className="shell">
        <div className="section-grid">
          <h2 className="section-title">Selected work</h2>
          <p className="max-w-[52ch] text-[1.1875rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-6">
            Two products I&apos;m building now, both about seeing a place before you visit
            it. Below them, other things I&apos;ve shipped.
          </p>
        </div>

        {featuredProjects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}

        <div className="section-grid mt-8 border-t border-line pt-16">
          <h3 className="section-title">More projects</h3>
          <ul className="lg:col-span-8 lg:col-start-5">
            {otherProjects.map((project) => (
              <li
                key={project.id}
                className="group grid grid-cols-1 gap-x-8 gap-y-2 border-b border-line py-7 first:pt-0 sm:grid-cols-[1fr_auto]"
              >
                <div>
                  <h4 className="text-[1.3125rem] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
                    {project.title}
                  </h4>
                  <p className="mt-1 max-w-[56ch] text-muted">{project.summary}</p>
                  <p className="mt-3 text-[0.875rem] text-muted">{project.stack.join(', ')}</p>
                </div>
                <div className="flex items-start gap-5 pt-1 text-[0.9375rem] font-medium sm:justify-end">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent"
                      aria-label={`Live site: ${project.title}`}
                    >
                      <span className="link-underline">Live</span>
                      <FiArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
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
              </li>
            ))}
          </ul>
          <p className="text-muted lg:col-span-8 lg:col-start-5">
            Smaller experiments and earlier practice projects are on{' '}
            <a
              href="https://github.com/Usmankhalid20?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

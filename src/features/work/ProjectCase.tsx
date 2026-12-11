import Link from 'next/link';
import type { Project } from '@/content/types';
import { Media } from '@/components/primitives/Media';
import { Reveal } from '@/components/primitives/Reveal';
import { RevealText } from '@/components/primitives/RevealText';
import { ArrowLink } from '@/components/primitives/ArrowLink';

/** A case study as it appears on the homepage; the full write-up lives at /work/[slug]. */
export function ProjectCase({ project, index, total }: { project: Project; index: number; total: number }) {
  const titleId = `case-${project.slug}`;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <article aria-labelledby={titleId} className="border-t border-line py-16 lg:py-24">
      <div className="type-label mb-8 flex flex-wrap justify-between gap-x-6 gap-y-2 text-muted">
        <span>
          {pad(index + 1)} / {pad(total)}
        </span>
        <span>
          {project.category} · {project.period}
        </span>
      </div>

      <Link href={`/work/${project.slug}`} aria-label={`Read the ${project.title} case study`} className="block">
        {/* data-cover: scrubbed open by WorkSection's scroll scene */}
        <div data-cover className="origin-bottom will-change-transform">
          <Media asset={project.cover} sizes="(min-width: 1440px) 1344px, 100vw" className="aspect-[16/10]" mediaClassName="object-top" />
        </div>
      </Link>

      <div className="section-grid mt-10 lg:mt-14">
        <div className="lg:col-span-7">
          <RevealText as="h3" id={titleId} className="type-h2 text-ink">
            {project.title}
          </RevealText>
          <Reveal delay={0.1}>
            <p className="type-lead mt-5 max-w-[30ch] text-ink">{project.tagline}</p>
            <h4 className="type-label mt-10 text-muted">The problem</h4>
            <p className="mt-3 max-w-[60ch] text-muted">{project.problem}</p>
            <h4 className="type-label mt-8 text-muted">Key decisions</h4>
            <ol className="mt-3 divide-y divide-line border-y border-line">
              {project.decisions.map((d, i) => (
                <li key={d.title} className="flex gap-4 py-3 text-ink">
                  <span className="type-label pt-1 text-muted">{pad(i + 1)}</span>
                  {d.title}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
          <dl className="grid gap-6 text-[0.9375rem]">
            {[
              ['Client', project.client],
              ['Role', project.role],
              ['Outcome', project.outcome],
            ].map(([term, value]) => (
              <div key={term} className="border-t border-line pt-4">
                <dt className="type-label text-muted">{term}</dt>
                <dd className="mt-2 text-ink">{value}</dd>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <dt className="type-label text-muted">Stack</dt>
              <dd className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-ink">{project.stack.join('  /  ')}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6">
            <ArrowLink href={`/work/${project.slug}`}>Read the case study</ArrowLink>
            {project.links.live && (
              <ArrowLink href={project.links.live} className="text-accent" aria-label={`${project.title} live site`}>
                Live
              </ArrowLink>
            )}
            {project.links.code && (
              <ArrowLink href={project.links.code} aria-label={`${project.title} source code`}>
                Code
              </ArrowLink>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

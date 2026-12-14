import Link from 'next/link';
import type { Project } from '@/content/types';
import { Media } from '@/components/primitives/Media';
import { Reveal } from '@/components/primitives/Reveal';
import { RevealText } from '@/components/primitives/RevealText';
import { ArrowLink } from '@/components/primitives/ArrowLink';
import { Lightbox, LightboxTrigger } from '@/components/primitives/Lightbox';
import type { Asset } from '@/content/types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Labelled block on the case-study page: label rail on the left, content on the right. */
function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="section-grid border-t border-line py-14 lg:py-20">
      <h2 className="type-label text-muted lg:col-span-3 lg:pt-2">{label}</h2>
      <div className="lg:col-span-8 lg:col-start-5">{children}</div>
    </section>
  );
}

/** The full write-up for one project, at /work/[slug]. */
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  // Every screen on the page opens in one full-screen viewer, in reading order.
  const viewable = [project.cover, ...project.gallery].filter((a) => a.kind === 'image' && a.src);
  const zoomable = (asset: Asset, node: React.ReactNode) => {
    const i = viewable.indexOf(asset);
    return i < 0 ? node : <LightboxTrigger index={i} label={asset.alt}>{node}</LightboxTrigger>;
  };

  return (
    <Lightbox assets={viewable}>
    <article className="shell">
      <header className="pb-14 pt-12 lg:pb-20 lg:pt-16">
        <p className="type-label text-muted">
          {project.category} · {project.period}
        </p>
        <RevealText as="h1" className="type-h2 mt-6 text-ink lg:text-[clamp(4rem,10vw,10rem)]">
          {project.title}
        </RevealText>
        <Reveal delay={0.15} as="p" className="type-lead mt-8 max-w-[36ch] text-ink">
          {project.tagline}
        </Reveal>

        <Reveal delay={0.25}>
          <dl className="mt-14 grid grid-cols-1 gap-6 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Client', project.client],
              ['Role', project.role],
              ['Period', project.period],
            ].map(([term, value]) => (
              <div key={term} className="border-t border-line pt-4">
                <dt className="type-label text-muted">{term}</dt>
                <dd className="mt-2 text-ink">{value}</dd>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <dt className="type-label text-muted">Links</dt>
              <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                {project.links.live && (
                  <ArrowLink href={project.links.live} className="text-accent">
                    Live site
                  </ArrowLink>
                )}
                {project.links.code && <ArrowLink href={project.links.code}>Source code</ArrowLink>}
                {!project.links.live && !project.links.code && <span className="text-muted">Private client work</span>}
              </dd>
            </div>
          </dl>
        </Reveal>
      </header>

      {zoomable(
        project.cover,
        <Media asset={project.cover} priority sizes="(min-width: 1440px) 1344px, 100vw" className="aspect-[16/10]" mediaClassName="object-top" />,
      )}

      <Block label="The problem">
        <p className="type-lead text-ink">{project.problem}</p>
      </Block>

      <Block label="What I built">
        <ul className="divide-y divide-line border-y border-line">
          {project.built.map((item, i) => (
            <li key={item} className="flex gap-5 py-4 text-[1.0625rem] text-ink">
              <span className="type-label pt-1.5 text-muted">{pad(i + 1)}</span>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 font-mono text-[0.8125rem] leading-relaxed text-muted">{project.stack.join('  /  ')}</p>
      </Block>

      <Block label="Decisions & why">
        <ol className="grid gap-12">
          {project.decisions.map((d, i) => (
            <Reveal as="li" key={d.title} className="grid gap-3 sm:grid-cols-[3rem_1fr]">
              <span className="type-label pt-2 text-muted">{pad(i + 1)}</span>
              <div>
                <h3 className="type-h3 text-ink">{d.title}</h3>
                <p className="mt-4 max-w-[62ch] text-muted">{d.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Block>

      {project.gallery.length > 0 && (
        <section aria-label="Screens" className="grid gap-10 border-t border-line py-14 lg:py-20">
          {project.gallery.map((asset) => (
            <figure key={asset.label}>
              {zoomable(asset, <Media asset={asset} sizes="(min-width: 1440px) 1344px, 100vw" />)}
              {asset.caption && <figcaption className="type-label mt-4 text-muted">{asset.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      <Block label="Outcome">
        <p className="type-lead text-ink">{project.outcome}</p>
      </Block>

      <Link
        href={`/work/${next.slug}`}
        className="group block border-t border-line py-16 lg:py-24"
        aria-label={`Next case study: ${next.title}`}
      >
        <span className="type-label text-muted">Next case study</span>
        <span className="type-h2 mt-6 flex items-end justify-between gap-6 text-ink transition-colors group-hover:text-accent">
          {next.title}
          <span aria-hidden="true" className="nudge nudge-right text-[0.5em]">
            →
          </span>
        </span>
      </Link>
    </article>
    </Lightbox>
  );
}

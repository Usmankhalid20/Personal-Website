import { facts, testimonials } from '@/content/proof';
import { projects } from '@/content/projects';
import { Section } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';

export default function ProofSection() {
  return (
    <Section id="proof" index="06" label="Proof" title="Evidence, not adjectives">
      <dl className="@container grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, i) => (
          <Reveal
            key={fact.label}
            delay={i * 0.06}
            className="min-w-0 border-b border-line py-8 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
          >
            <dt className="sr-only">{fact.label}</dt>
            <dd>
              {/* One size for every value, derived from the column width (list width ÷ columns,
                  minus padding), so the longest one ("2.5+ years") always fits. */}
              <span className="block whitespace-nowrap text-[min(4.75rem,calc(100cqi/4.9))] font-bold sm:text-[min(4.75rem,calc((50cqi-2rem)/4.9))] lg:text-[min(4.75rem,calc((25cqi-4rem)/4.9))] leading-none tracking-[-0.05em] text-ink">
                {fact.value}
              </span>
              <span className="mt-4 block max-w-[28ch] text-[0.9375rem] text-muted" aria-hidden="true">
                {fact.label}
              </span>
            </dd>
          </Reveal>
        ))}
      </dl>

      {testimonials.length > 0 && (
        <ul className="mt-20 grid gap-16 lg:grid-cols-2">
          {testimonials.map((t) => {
            const project = projects.find((p) => p.slug === t.project);
            return (
              <Reveal as="li" key={t.name}>
                <figure>
                  <blockquote className="type-lead text-ink">
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4 text-[0.9375rem]">
                    <span className="text-ink">{t.name}</span>
                    <span className="text-muted">
                      {' '}
                      — {t.title}, {t.company}
                      {project && ` · ${project.title}`}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </ul>
      )}
    </Section>
  );
}

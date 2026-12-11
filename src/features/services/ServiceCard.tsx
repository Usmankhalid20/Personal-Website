import type { Service } from '@/content/types';
import { Reveal } from '@/components/primitives/Reveal';

/** One service as an editorial row: what it is, who it's for, what's included, the stack. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const number = String(index + 1).padStart(2, '0');
  const titleId = `service-${service.id}`;

  return (
    <Reveal
      as="article"
      className="section-grid border-t border-line py-12 lg:py-16"
    >
      <p className="type-label text-muted lg:col-span-1 lg:pt-2" aria-hidden="true">
        {number}
      </p>

      <div className="lg:col-span-6">
        <h3 id={titleId} className="type-h3 max-w-[16ch] text-ink">
          {service.title}
        </h3>
        <p className="mt-6 max-w-[48ch] text-[1.125rem] leading-relaxed text-ink/85">{service.summary}</p>
        <div className="mt-8 max-w-[48ch]">
          <h4 className="type-label text-muted">Who it&apos;s for</h4>
          <p className="mt-2 text-muted">{service.audience}</p>
        </div>
      </div>

      <div className="grid content-start gap-10 lg:col-span-4 lg:col-start-9">
        <div>
          <h4 className="type-label text-muted">What&apos;s included</h4>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {service.included.map((item) => (
              <li key={item} className="py-3 text-[0.9375rem] text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="type-label text-muted">Stack</h4>
          <p className="mt-3 font-mono text-[0.8125rem] leading-relaxed text-ink">
            {service.stack.join('  /  ')}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

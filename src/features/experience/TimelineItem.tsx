import type { Role } from '@/content/types';
import { Reveal } from '@/components/primitives/Reveal';

export function TimelineItem({ role, current }: { role: Role; current: boolean }) {
  return (
    <Reveal as="li" className="relative grid grid-cols-1 gap-4 pl-10 lg:grid-cols-12 lg:gap-8 lg:pl-0">
      <span
        className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-accent lg:left-[calc(25%-5px)] ${
          current ? 'bg-accent' : 'bg-paper'
        }`}
        aria-hidden="true"
      />
      <div className="lg:col-span-3 lg:pr-10 lg:text-right">
        <p className="type-label text-ink">{role.period}</p>
        {role.type !== role.period && <p className="type-label mt-1 text-muted">{role.type}</p>}
      </div>
      <div className="lg:col-span-8 lg:col-start-5">
        <h3 className="type-h3 text-ink">{role.title}</h3>
        <p className="mt-2 text-[1.125rem] text-ink">
          {role.company}
          {role.location && <span className="text-muted"> · {role.location}</span>}
        </p>
        <p className="mt-5 max-w-[60ch] text-muted">{role.summary}</p>
        {role.highlights.length > 0 && (
          <ul className="mt-6 max-w-[60ch] divide-y divide-line border-y border-line">
            {role.highlights.map((h) => (
              <li key={h} className="py-3 text-[0.9375rem] text-ink">
                {h}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 font-mono text-[0.8125rem] text-muted">{role.stack.join('  /  ')}</p>
      </div>
    </Reveal>
  );
}

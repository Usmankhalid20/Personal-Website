import type { SkillGroup as Group } from '@/content/types';
import { Reveal } from '@/components/primitives/Reveal';

/** One skill category as a typeset row — label, why it matters, then the tools. */
export function SkillGroup({ group, index }: { group: Group; index: number }) {
  return (
    <Reveal
      as="li"
      delay={(index % 3) * 0.05}
      className="grid grid-cols-1 gap-3 border-t border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
    >
      <div>
        <h4 className="text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{group.label}</h4>
        <p className="mt-1 text-[0.875rem] text-muted">{group.note}</p>
      </div>
      <ul className="flex flex-wrap content-start gap-x-1 gap-y-1 text-[1.0625rem] text-ink">
        {group.items.map((item, i) => (
          <li key={item}>
            {item}
            {i < group.items.length - 1 && (
              <span className="px-2 text-line" aria-hidden="true">
                /
              </span>
            )}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

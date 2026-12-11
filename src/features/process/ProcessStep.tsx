import type { ProcessStep as Step } from '@/content/types';
import { Reveal } from '@/components/primitives/Reveal';

export function ProcessStep({ step, index }: { step: Step; index: number }) {
  return (
    <Reveal as="li" delay={index * 0.08} className="relative">
      <span
        className="absolute -left-10 top-0 h-[11px] w-[11px] rounded-full border border-accent bg-paper lg:-top-12 lg:left-0"
        aria-hidden="true"
      />
      <p className="type-label text-muted">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="mt-3 text-[1.75rem] font-semibold leading-none tracking-[-0.035em] text-ink">{step.title}</h3>
      <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{step.summary}</p>
      <p className="mt-6 border-t border-line pt-4 text-[0.9375rem] text-ink">
        <span className="type-label mb-2 block text-muted">You get</span>
        {step.output}
      </p>
    </Reveal>
  );
}

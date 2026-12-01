import { Reveal, RevealWords } from './Reveal';

/**
 * Left column of every section. Sticks beside the content on desktop so the
 * column never sits empty while the section scrolls past.
 */
export default function SectionHeader({ title, caption, as = 'h2' }) {
  return (
    <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
      <RevealWords
        as={as}
        text={title}
        className="text-[2rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[2.5rem]"
      />
      {caption && (
        <Reveal delay={0.15}>
          <p className="mt-4 max-w-[30ch] text-muted">{caption}</p>
        </Reveal>
      )}
    </div>
  );
}

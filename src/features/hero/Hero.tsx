'use client';
import { useRef } from 'react';
import { getImageProps } from 'next/image';
import { site } from '@/content/site';
import type { Asset } from '@/content/types';
import { gsap, useScrollScene } from '@/hooks/useScrollScene';
import { fade } from '@/lib/motion';
import { TextEffect } from '@/components/motion-primitives/text-effect';
import { Reveal } from '@/components/primitives/Reveal';
import { RevealText } from '@/components/primitives/RevealText';
import { ClientStrip } from './ClientStrip';

const [firstName, lastName] = site.name.split(' ');

// A 1×1 transparent GIF: what the <img> holds below lg, so phones fetch no photo.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * The portrait, loaded only at lg and up (phones get the type-only hero).
 */
function DesktopPhoto({ asset }: { asset: Asset }) {
  const {
    props: { srcSet, sizes, ...img },
  } = getImageProps({
    src: asset.src!,
    alt: asset.alt,
    fill: true,
    sizes: '100vh',
    priority: true,
    className: 'object-cover',
  });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={srcSet} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- art direction via <picture>, sources from getImageProps */}
      <img {...img} src={BLANK} alt={asset.alt} />
    </picture>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="type-label text-muted">{children}</p>;
}

/**
 * Three columns on desktop: the name on the left, the portrait in the centre
 * on plain black, the details on the right — no text ever sits on the photo.
 * Below lg the hero is type only.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // Scroll-out: the portrait sinks slightly as the hero leaves.
  useScrollScene(root, (el) => {
    gsap.to('.hero-portrait', {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      {/* ASSET: hero-portrait.webp — see site.heroPortrait. */}
      <Reveal
        variants={fade}
        className="hero-portrait hero-fade absolute left-[calc(50%-50svh)] top-0 hidden h-[100svh] w-[100svh] lg:block"
      >
        <DesktopPhoto asset={site.heroPortrait} />
      </Reveal>

      <div className="shell relative z-[4] flex flex-wrap justify-between gap-x-8 gap-y-1 pt-6 text-[0.8125rem] text-muted">
        <p>
          {site.location.city}, {site.location.country}
        </p>
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
          {site.availability}
        </p>
      </div>

      <div className="shell relative z-[4] grid flex-1 grid-cols-1 content-center gap-y-14 py-14 lg:grid-cols-12 lg:gap-x-8 lg:py-10">
        <div className="flex flex-col gap-7 lg:col-span-4 lg:self-center">
          <span className="block h-px w-14 bg-ink" aria-hidden="true" />
          <h1 id="hero-title" className="text-ink">
            <RevealText
              as="span"
              per="line"
              delay={0.15}
              className="block text-[19vw] font-extrabold uppercase leading-[0.82] tracking-[-0.055em] lg:text-[clamp(3.25rem,5.6vw,6.5rem)]"
            >
              {`${firstName}\n${lastName}`}
            </RevealText>
            <span className="mt-5 block max-w-[30ch] text-[1.0625rem] font-medium text-muted lg:max-w-[27ch]">
              {site.headline}
            </span>
          </h1>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#contact" className="btn-primary">
              Start a project
            </a>
            <a href="#work" className="group text-[0.9375rem] font-medium text-ink">
              <span className="link-underline">See the work</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-3 lg:col-start-10 lg:self-center">
          <div className="flex flex-col gap-3">
            <Eyebrow>What I do</Eyebrow>
            <TextEffect as="p" per="word" preset="fade" delay={0.5} speedReveal={2.2} className="text-[0.9375rem] leading-relaxed text-ink">
              {site.statement}
            </TextEffect>
          </div>
          <div>
            <Eyebrow>Experience</Eyebrow>
            <dl className="mt-3 border-b border-line">
              {site.highlights.map((h) => (
                <div key={h.label} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 border-t border-line py-4">
                  <dt className="text-[0.875rem] font-semibold text-ink">{h.value}</dt>
                  <dd className="text-right text-[0.8125rem] leading-snug text-muted">{h.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="relative z-[4] bg-paper">
        <div className="shell">
          <ClientStrip />
        </div>
      </div>
    </section>
  );
}

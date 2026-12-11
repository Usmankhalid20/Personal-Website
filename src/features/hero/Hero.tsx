'use client';
import { useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { site } from '@/content/site';
import { gsap, useScrollScene } from '@/hooks/useScrollScene';
import { clipUp } from '@/lib/motion';
import { TextEffect } from '@/components/motion-primitives/text-effect';
import { Reveal } from '@/components/primitives/Reveal';
import { Media } from '@/components/primitives/Media';
import { RevealText } from '@/components/primitives/RevealText';
import { HeroVisual } from '@/components/three/HeroVisual';
import { ClientStrip } from './ClientStrip';

const [firstName, lastName] = site.name.split(' ');

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  // Scroll-out: the two name lines drift apart and the sphere sinks back.
  // GSAP owns these outer elements; Motion only animates the inner word masks.
  useScrollScene(root, (el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      .to('.hero-line-1', { xPercent: -10, ease: 'none' }, 0)
      .to('.hero-line-2', { xPercent: 8, ease: 'none' }, 0)
      .to('.hero-visual', { yPercent: 18, scale: 0.86, opacity: 0.25, ease: 'none' }, 0);
  });

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      <HeroVisual className="hero-visual absolute -right-[30vw] top-[10svh] aspect-square w-[115vw] sm:-right-[12vw] sm:w-[80vw] lg:-right-[2vw] lg:top-[4svh] lg:w-[min(60vw,62rem)]" />

      <div className="shell relative flex flex-1 flex-col">
        <div className="type-label flex flex-wrap justify-between gap-x-8 gap-y-2 pt-8 text-muted">
          <p>
            Based in {site.location.city}, {site.location.country} · {site.timezone}
          </p>
          <p>
            {site.now}
          </p>
        </div>

        <h1 id="hero-title" className="mt-auto pt-20 text-ink">
          <span className="type-label mb-6 flex items-center gap-2.5 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {site.headline}
          </span>
          <RevealText as="span" per="line" delay={0.1} className="hero-line-1 type-display block">
            {firstName}
          </RevealText>
          <RevealText as="span" per="line" delay={0.22} className="hero-line-2 type-display block pl-[8vw] lg:pl-[24vw]">
            {lastName}
          </RevealText>
        </h1>

        <div className="section-grid relative z-10 mt-10 items-end pb-12 lg:mt-0">
          {/* Portrait overlaps the name on desktop — type sits behind the image. */}
          <Reveal
            variants={clipUp}
            delay={0.35}
            className="w-28 overflow-hidden bg-raised sm:w-36 lg:col-span-2 lg:-mt-[8vw] lg:w-full"
          >
            <Media
              asset={site.portrait}
              priority
              sizes="(min-width: 1024px) 15vw, 9rem"
              className="aspect-[4/5]"
              mediaClassName="object-[center_15%] grayscale-[35%]"
            />
          </Reveal>

          <TextEffect
            as="p"
            per="word"
            preset="fade"
            delay={0.5}
            speedReveal={2.2}
            className="type-lead max-w-[34ch] text-ink lg:col-span-5 lg:col-start-4"
          >
            {site.statement}
          </TextEffect>

          <div className="flex flex-col items-start gap-6 lg:col-span-3 lg:col-start-10 lg:items-end">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#contact" className="btn-primary">
                Start a project
                <FiArrowRight size={16} className="nudge nudge-right" aria-hidden="true" />
              </a>
              <a href="#work" className="group text-[0.9375rem] font-medium text-ink">
                <span className="link-underline">See the work</span>
              </a>
            </div>
            <a href="#services" className="type-label group flex items-center gap-3 text-muted hover:text-ink">
              Scroll
              <span className="relative block h-10 w-px overflow-hidden bg-line" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-ink" />
              </span>
            </a>
          </div>
        </div>

        <ClientStrip />
      </div>
    </section>
  );
}

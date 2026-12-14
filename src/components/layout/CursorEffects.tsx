'use client';
import { useEffect, useRef, useState } from 'react';

/** Elements the ring grows over. */
const INTERACTIVE = 'a, button, [role="button"], summary, label, select';
/** Text fields: the ring steps aside so the text caret stays clear. */
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]';
/** Project images that tilt toward the cursor. Home covers tilt their inner frame, which the scroll scene doesn't transform. */
const TILT = '[data-cover] > div, [data-tilt]';

const MAGNET_PULL = 0.3; // share of the cursor's offset from centre
const MAGNET_MAX = 10; // px
const TILT_MAX = 3.5; // degrees

type Spring = { x: number; y: number; tx: number; ty: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

/**
 * Pointer effects for mouse users: a soft ring that trails the cursor,
 * buttons marked `data-magnetic` that lean toward it, and project images
 * that tilt slightly under it. Nothing renders on touch screens or for
 * visitors who prefer reduced motion, and the native cursor is kept.
 */
export default function CursorEffects() {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dotEl = dot.current!;
    const ringEl = ring.current!;

    const pointer = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let ringScale = 1;
    let ringTarget = 1;
    let visible = false;

    const magnets = new Map<HTMLElement, Spring>();
    const tilts = new Map<HTMLElement, Spring>();
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const release = (map: Map<HTMLElement, Spring>, el: HTMLElement | null) => {
      const s = el && map.get(el);
      if (s) s.tx = s.ty = 0;
    };
    const springFor = (map: Map<HTMLElement, Spring>, el: HTMLElement) => {
      let s = map.get(el);
      if (!s) map.set(el, (s = { x: 0, y: 0, tx: 0, ty: 0 }));
      return s;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = pointer.x;
        ringPos.y = pointer.y;
        dotEl.style.opacity = ringEl.style.opacity = '1';
      }

      const target = e.target instanceof Element ? e.target : null;
      ringTarget = target?.closest(TEXT_FIELD) ? 0.4 : target?.closest(INTERACTIVE) ? 1.8 : 1;

      const m = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (m !== magnet) {
        release(magnets, magnet);
        magnet = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const s = springFor(magnets, m);
        s.tx = clamp((pointer.x - (r.left + r.width / 2)) * MAGNET_PULL, MAGNET_MAX);
        s.ty = clamp((pointer.y - (r.top + r.height / 2)) * MAGNET_PULL, MAGNET_MAX);
      }

      const t = target?.closest<HTMLElement>(TILT) ?? null;
      if (t !== tilt) {
        release(tilts, tilt);
        tilt = t;
      }
      if (t) {
        const r = t.getBoundingClientRect();
        const s = springFor(tilts, t);
        s.tx = clamp(((pointer.y - r.top) / r.height - 0.5) * -2 * TILT_MAX, TILT_MAX); // rotateX
        s.ty = clamp(((pointer.x - r.left) / r.width - 0.5) * 2 * TILT_MAX, TILT_MAX); // rotateY
      }
    };

    const onLeave = () => {
      visible = false;
      dotEl.style.opacity = ringEl.style.opacity = '0';
      release(magnets, magnet);
      release(tilts, tilt);
      magnet = tilt = null;
    };
    const onDown = () => (ringScale *= 0.8);

    let frame = 0;
    const tick = () => {
      ringPos.x = lerp(ringPos.x, pointer.x, 0.18);
      ringPos.y = lerp(ringPos.y, pointer.y, 0.18);
      ringScale = lerp(ringScale, ringTarget, 0.2);
      dotEl.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      ringEl.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      // `translate` is its own CSS property, so it adds to a button's hover transform instead of replacing it.
      magnets.forEach((s, el) => {
        s.x = lerp(s.x, s.tx, 0.2);
        s.y = lerp(s.y, s.ty, 0.2);
        if (Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 && !s.tx && !s.ty) {
          el.style.translate = '';
          magnets.delete(el);
        } else el.style.translate = `${s.x}px ${s.y}px`;
      });
      tilts.forEach((s, el) => {
        s.x = lerp(s.x, s.tx, 0.12);
        s.y = lerp(s.y, s.ty, 0.12);
        if (Math.abs(s.x) < 0.01 && Math.abs(s.y) < 0.01 && !s.tx && !s.ty) {
          el.style.transform = '';
          tilts.delete(el);
        } else el.style.transform = `perspective(1400px) rotateX(${s.x}deg) rotateY(${s.y}deg)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      magnets.forEach((_, el) => (el.style.translate = ''));
      tilts.forEach((_, el) => (el.style.transform = ''));
    };
  }, [enabled]);

  if (!enabled) return null;
  // White with difference blending reads as a dark ring on paper and a light one in dark mode.
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] mix-blend-difference">
      <div ref={ring} className="absolute left-0 top-0 h-8 w-8 rounded-full border border-white opacity-0 transition-opacity duration-300" />
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white opacity-0 transition-opacity duration-300" />
    </div>
  );
}

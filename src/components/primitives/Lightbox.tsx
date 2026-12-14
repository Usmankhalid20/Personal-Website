'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import type { Asset } from '@/content/types';
import { cn } from '@/lib/utils';

type LightboxApi = { open: (index: number) => void };
const LightboxContext = createContext<LightboxApi | null>(null);

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Full-screen viewer for a project's screens. Wrap the page in <Lightbox>
 * with every image in reading order; any <LightboxTrigger index={i}> opens it
 * at that image. Arrows, swipe and the thumbnail strip move between screens;
 * Esc, the close button or a click on the backdrop closes it.
 */
export function Lightbox({ assets, children }: { assets: Asset[]; children: React.ReactNode }) {
  const images = assets.filter((a) => a.kind === 'image' && a.src);
  const [index, setIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const open = useCallback(
    (i: number) => {
      opener.current = document.activeElement as HTMLElement;
      setIndex(Math.max(0, Math.min(i, images.length - 1)));
    },
    [images.length],
  );

  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => {
      setIndex(null);
      opener.current?.focus();
    }, 200);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  // Open: fade in, lock page scroll, focus the close button. Keys while open.
  useEffect(() => {
    if (index === null) return;
    const raf = requestAnimationFrame(() => setShown(true));
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const box = document.getElementById('lightbox');
        const items = box ? [...box.querySelectorAll<HTMLElement>('button')] : [];
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = overflow;
    };
    // run on open/close only, not on every step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index === null]);

  const current = index === null ? null : images[index];
  const many = images.length > 1;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {current &&
        createPortal(
          <div
            id="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Screen ${index! + 1} of ${images.length}: ${current.alt}`}
            data-lenis-prevent
            className={cn(
              'fixed inset-0 z-[100] flex flex-col bg-[#0a0a0a]/95 text-[#edece7] backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none',
              shown ? 'opacity-100' : 'opacity-0',
            )}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            {/* Top bar: counter and caption, close */}
            <div className="flex items-center justify-between gap-6 px-5 py-4 sm:px-8">
              <p className="type-label min-w-0 truncate text-[#edece7]/70">
                <span className="text-[#edece7]">{pad(index! + 1)}</span> / {pad(images.length)}
                {current.caption && <span className="ml-4 hidden sm:inline">{current.caption}</span>}
              </p>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
              >
                <FiX size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Stage */}
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
              onClick={(e) => e.target === e.currentTarget && close()}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <Image
                key={current.src}
                src={current.src!}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                quality={90}
                className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl animate-[lightbox-in_.25s_ease-out] motion-reduce:animate-none"
              />
              {many && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous screen"
                    className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/30 transition-colors hover:bg-white/10 sm:grid lg:left-6"
                  >
                    <FiChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next screen"
                    className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/30 transition-colors hover:bg-white/10 sm:grid lg:right-6"
                  >
                    <FiChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption on phones, thumbnails everywhere */}
            <div className="px-5 pb-5 pt-4 sm:px-8">
              {current.caption && <p className="mb-4 text-center text-[0.9375rem] text-[#edece7]/80 sm:hidden">{current.caption}</p>}
              {many && (
                <div className="flex justify-center gap-2 overflow-x-auto">
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show screen ${i + 1}`}
                      aria-current={i === index}
                      className={cn(
                        'relative h-12 w-[4.8rem] shrink-0 overflow-hidden rounded-md border transition-opacity sm:h-14 sm:w-[5.6rem]',
                        i === index ? 'border-white opacity-100' : 'border-white/10 opacity-45 hover:opacity-80',
                      )}
                    >
                      <Image src={img.src!} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </LightboxContext.Provider>
  );
}

/** Makes its child image open the surrounding <Lightbox> at `index`. */
export function LightboxTrigger({
  index,
  label,
  className,
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const api = useContext(LightboxContext);
  if (!api) return <>{children}</>;
  return (
    <button
      type="button"
      onClick={() => api.open(index)}
      data-tilt
      aria-label={`View full screen: ${label}`}
      className={cn('group/zoom relative block w-full cursor-zoom-in text-left', className)}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3.5 py-2 text-[0.8125rem] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 max-sm:opacity-100"
      >
        <FiMaximize2 size={13} />
        View
      </span>
    </button>
  );
}

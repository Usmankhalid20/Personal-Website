'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Asset } from '@/content/types';
import { cn } from '@/lib/utils';

type MediaProps = {
  asset: Asset;
  /** Frame classes. Give it an aspect ratio, or the asset's own ratio is used. */
  className?: string;
  mediaClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Every screenshot, video and photo on the site. The frame always reserves
 * the asset's space (no layout shift). Without a `src` it shows a labelled
 * placeholder naming the file to supply.
 */
export function Media({ asset, className, mediaClassName, sizes = '100vw', priority }: MediaProps) {
  const video = useRef<HTMLVideoElement>(null);

  // Muted loops autoplay unless the visitor prefers reduced motion.
  useEffect(() => {
    if (!video.current) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current.play().catch(() => {});
  }, []);

  return (
    <div
      className={cn('relative overflow-hidden bg-raised', className)}
      style={className?.includes('aspect-') ? undefined : { aspectRatio: `${asset.width} / ${asset.height}` }}
    >
      {asset.src && asset.kind === 'image' && (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', mediaClassName)}
        />
      )}
      {asset.src && asset.kind === 'video' && (
        <video
          ref={video}
          src={asset.src}
          poster={asset.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={asset.alt}
          className={cn('absolute inset-0 h-full w-full object-cover', mediaClassName)}
        />
      )}
      {!asset.src && (
        <div
          role="img"
          aria-label={asset.alt}
          className="absolute inset-0 flex flex-col justify-between border border-dashed border-line p-4 sm:p-6"
        >
          <span className="type-label text-muted">Asset · {asset.kind}</span>
          <span className="max-w-[40ch]">
            <span className="block font-mono text-[0.8125rem] text-ink">{asset.label}</span>
            <span className="mt-1 block text-[0.8125rem] text-muted">{asset.alt}</span>
          </span>
        </div>
      )}
    </div>
  );
}

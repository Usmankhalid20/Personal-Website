import { site } from '@/content/site';
import { ogSize, renderOg } from '@/lib/og';

export const alt = `${site.name} — ${site.headline}`;
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg({
    eyebrow: `${site.role} · ${site.location.city}, ${site.location.country}`,
    title: site.name,
    subtitle: 'MERN & Next.js web apps, 360° virtual tours and Three.js experiences.',
  });
}

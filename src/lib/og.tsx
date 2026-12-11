import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: near-black, off-white type, the panorama-sphere motif. */
export function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const ink = '#edece7';
  const muted = '#92918b';
  const ring = (w: number) => ({
    position: 'absolute' as const,
    top: 315 - 260,
    left: 900 - w / 2,
    width: w,
    height: 520,
    borderRadius: '50%',
    border: '1px solid rgba(237,236,231,0.22)',
  });

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0a0a0a', position: 'relative', padding: 72 }}>
        {[520, 420, 300, 160, 40].map((w) => (
          <div key={w} style={ring(w)} />
        ))}
        <div style={{ position: 'absolute', top: 315, left: 640, width: 520, height: 1, background: 'rgba(237,236,231,0.22)' }} />
        <div style={{ position: 'absolute', top: 232, left: 818, width: 12, height: 12, borderRadius: 6, background: '#8dbfae' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 22, color: muted, letterSpacing: 2, textTransform: 'uppercase' }}>{eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 112, fontWeight: 800, color: ink, letterSpacing: -5, lineHeight: 0.95, maxWidth: 900 }}>
              {title}
            </div>
            <div style={{ display: 'flex', marginTop: 28, fontSize: 32, color: ink, maxWidth: 760, lineHeight: 1.25 }}>{subtitle}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 22, color: muted }}>
            {site.name} · {site.url.replace('https://', '')}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}

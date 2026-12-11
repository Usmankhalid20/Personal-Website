/**
 * Static SVG of the same panorama-sphere wireframe. Server-rendered, so it is
 * what reduced-motion visitors, low-power devices and the first paint all see.
 */
const R = 100;
const TILT = 0.25;
const MERIDIANS = 12; // half of the 3D count: front and back halves overlap in projection
const PARALLELS = 11;

export function GlobeFallback({ className }: { className?: string }) {
  const meridians = Array.from({ length: MERIDIANS }, (_, i) => Math.abs(Math.sin((i / MERIDIANS) * Math.PI)) * R);
  const parallels = Array.from({ length: PARALLELS }, (_, i) => {
    const lat = -Math.PI / 2 + ((i + 1) / (PARALLELS + 1)) * Math.PI;
    return { cy: -R * Math.sin(lat) * Math.cos(TILT), rx: R * Math.cos(lat), ry: R * Math.cos(lat) * Math.sin(TILT) };
  });

  return (
    <svg viewBox="-104 -104 208 208" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke">
        <circle r={R} />
        {meridians.map((rx, i) => (
          <ellipse key={`m${i}`} rx={rx} ry={R} />
        ))}
        {parallels.map((p, i) => (
          <ellipse key={`p${i}`} cy={p.cy} rx={p.rx} ry={p.ry} />
        ))}
      </g>
    </svg>
  );
}

"use client";
import { useEffect, useRef } from 'react';

/**
 * A slowly rotating 3D point sphere (a nod to 360° panorama tours),
 * rendered on a 2D canvas with a hand-rolled perspective projection,
 * so it needs no 3D library.
 *
 * - Tilts gently toward the cursor (mouse only)
 * - Pauses when off-screen or when the tab is hidden
 * - Draws a single still frame when the user prefers reduced motion
 */
const POINTS = 900;
const HOTSPOTS = [40, 210, 455, 610, 780]; // indices drawn as accent "tour hotspots"

function fibonacciSphere(n) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
}

export default function PanoramaSphere({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const points = fibonacciSphere(POINTS);
    const hotspotSet = new Set(HOTSPOTS);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let angle = 0.6;
    let tiltX = -0.35;
    let tiltY = 0;
    let targetTiltX = -0.35;
    let targetTiltY = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const base = isDark ? '125, 211, 252' : '2, 132, 199'; // primary-300 / primary-600
      const accent = isDark ? '251, 191, 36' : '217, 119, 6'; // amber hotspots

      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;
      const camera = 2.8;

      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);
      const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);

      for (let i = 0; i < points.length; i++) {
        let [x, y, z] = points[i];
        // spin around Y
        let x1 = x * cosA - z * sinA;
        let z1 = x * sinA + z * cosA;
        // tilt around X
        let y2 = y * cosX - z1 * sinX;
        let z2 = y * sinX + z1 * cosX;
        // small extra yaw from the cursor
        let x3 = x1 * cosY - z2 * sinY;
        let z3 = x1 * sinY + z2 * cosY;

        const scale = camera / (camera - z3);
        const sx = cx + x3 * radius * scale;
        const sy = cy + y2 * radius * scale;
        const depth = (z3 + 1) / 2; // 0 = back, 1 = front

        if (hotspotSet.has(i)) {
          if (depth < 0.45) continue;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${accent}, ${0.35 + depth * 0.55})`;
          ctx.lineWidth = 1.2;
          ctx.arc(sx, sy, 5 * scale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.fillStyle = `rgba(${accent}, ${0.5 + depth * 0.5})`;
          ctx.arc(sx, sy, 1.8 * scale, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(${base}, ${0.08 + depth * 0.5})`;
        ctx.arc(sx, sy, (0.6 + depth * 1.1) * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      angle += dt * 0.12;
      tiltX += (targetTiltX - tiltX) * 0.05;
      tiltY += (targetTiltY - tiltY) * 0.05;
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduceMotion || rafId || !visible || document.hidden) return;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetTiltX = -0.35 + ny * 0.3;
      targetTiltY = nx * 0.3;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);

    // Redraw on theme toggle even when paused
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

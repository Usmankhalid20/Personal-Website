'use client';
import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';

/**
 * The hero's ambient scene: the wireframe of a 360° panorama sphere — the same
 * lat/long mesh a virtual-tour viewer maps a photo onto — with tour hotspots
 * pulsing on its surface. Lazy-loaded; see HeroVisual for when it mounts.
 */

const RADIUS = 2;
const MERIDIANS = 24;
const PARALLELS = 11;
const STEPS = 96;

// Hotspots in (latitude, longitude) degrees — where a tour would link rooms.
const HOTSPOTS: [number, number][] = [
  [8, 20],
  [-14, 95],
  [22, 170],
  [-4, 245],
  [30, 310],
];

function toVec(lat: number, lon: number, r = RADIUS) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3().setFromSphericalCoords(r, phi, theta);
}

function useGridGeometry() {
  return useMemo(() => {
    const points: number[] = [];
    const push = (a: THREE.Vector3, b: THREE.Vector3) => points.push(a.x, a.y, a.z, b.x, b.y, b.z);

    for (let m = 0; m < MERIDIANS; m++) {
      const lon = (m / MERIDIANS) * 360;
      for (let s = 0; s < STEPS; s++) {
        push(toVec(-90 + (s / STEPS) * 180, lon), toVec(-90 + ((s + 1) / STEPS) * 180, lon));
      }
    }
    for (let p = 1; p <= PARALLELS; p++) {
      const lat = -90 + (p / (PARALLELS + 1)) * 180;
      for (let s = 0; s < STEPS; s++) {
        push(toVec(lat, (s / STEPS) * 360), toVec(lat, ((s + 1) / STEPS) * 360));
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }, []);
}

function Hotspot({ lat, lon, phase, color }: { lat: number; lon: number; phase: number; color: string }) {
  const ring = useRef<THREE.Mesh>(null);
  const position = useMemo(() => toVec(lat, lon, RADIUS * 1.001), [lat, lon]);
  const quaternion = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize()),
    [position],
  );

  useFrame(({ clock }) => {
    if (!ring.current) return;
    const t = (clock.elapsedTime * 0.5 + phase) % 1;
    ring.current.scale.setScalar(1 + t * 2.4);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - t);
  });

  return (
    <group position={position} quaternion={quaternion}>
      <mesh>
        <circleGeometry args={[0.045, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.06, 0.075, 32]} />
        <meshBasicMaterial color={color} transparent depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Sphere({ lineColor, accent }: { lineColor: string; accent: string }) {
  const group = useRef<THREE.Group>(null);
  const geometry = useGridGeometry();

  useFrame(({ pointer }, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.06;
    // Ease toward the pointer: a slight "look around", like dragging a tour.
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.25 - pointer.y * 0.12, 0.04);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, pointer.x * -0.06, 0.04);
  });

  return (
    <group ref={group} rotation={[0.25, 0, 0]}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color={lineColor} transparent opacity={0.32} />
      </lineSegments>
      {HOTSPOTS.map(([lat, lon], i) => (
        <Hotspot key={i} lat={lat} lon={lon} phase={i / HOTSPOTS.length} color={accent} />
      ))}
    </group>
  );
}

export default function PanoramaSphere({
  lineColor,
  accent,
  active,
}: {
  lineColor: string;
  accent: string;
  /** Stop rendering frames while the hero is off screen. */
  active: boolean;
}) {
  // Start sharp; drop to 1x if the device can't hold frame rate.
  const [dpr, setDpr] = useState<number | [number, number]>([1, 1.75]);
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      dpr={dpr}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={active ? 'always' : 'never'}
      // The wrapper ignores pointer events so the page stays clickable; track the pointer on the body instead.
      eventSource={document.body}
      eventPrefix="client"
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <Sphere lineColor={lineColor} accent={accent} />
    </Canvas>
  );
}

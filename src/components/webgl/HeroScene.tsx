"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, ChromaticAberration } from "@react-three/postprocessing";
import * as THREE from "three";
import { isMobile } from "@/lib/utils";
import { BlendFunction } from "postprocessing";

const PARTICLE_COUNT = 600;
const CONNECTION_DIST = 1.8;
const MOUSE_REPEL_DIST = 2.2;
const MOUSE_REPEL_FORCE = 0.009;

/* ── Inline vertex shader ── */
const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute vec3  aColor;
  uniform float   uTime;
  varying vec3    vColor;
  varying float   vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    /* Curl-style drift */
    float t = uTime * aSpeed;
    pos.x += sin(t + pos.y * 1.3) * 0.012;
    pos.y += cos(t + pos.x * 0.9) * 0.012;
    pos.z += sin(t * 0.7 + pos.z) * 0.006;

    /* Depth fade */
    float depthNorm = (pos.z + 4.0) / 8.0;
    vAlpha = clamp(depthNorm * 0.85 + 0.15, 0.1, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position  = projectionMatrix * mvPos;
    gl_PointSize = aSize * (350.0 / -mvPos.z) * vAlpha;
  }
`;

/* ── Inline fragment shader ── */
const fragmentShader = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    /* Smooth circle */
    vec2  xy   = gl_PointCoord - vec2(0.5);
    float r    = dot(xy, xy);
    float a    = smoothstep(0.25, 0.18, r);
    if (a < 0.01) discard;

    /* Core + halo glow */
    float glow = smoothstep(0.25, 0.0, r);
    vec3  col  = mix(vColor * 0.5, vColor, glow);
    col += vColor * glow * 0.6;

    gl_FragColor = vec4(col, a * vAlpha);
  }
`;

function ParticleField() {
  const pointsRef  = useRef<THREE.Points>(null);
  const lineRef    = useRef<THREE.LineSegments>(null);
  const frameCount = useRef(0);

  /* Static attributes */
  const { positions, speeds, sizes, colors, initialPos } = useMemo(() => {
    const positions  = new Float32Array(PARTICLE_COUNT * 3);
    const speeds     = new Float32Array(PARTICLE_COUNT);
    const sizes      = new Float32Array(PARTICLE_COUNT);
    const colors     = new Float32Array(PARTICLE_COUNT * 3);
    const initialPos = new Float32Array(PARTICLE_COUNT * 3);

    const accent  = new THREE.Color("#6e5fff");
    const cyan    = new THREE.Color("#00cfff");
    const white   = new THREE.Color("#c8c0ff");

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 8;
      positions[i * 3]     = initialPos[i * 3]     = x;
      positions[i * 3 + 1] = initialPos[i * 3 + 1] = y;
      positions[i * 3 + 2] = initialPos[i * 3 + 2] = z;

      speeds[i] = 0.25 + Math.random() * 0.9;
      sizes[i]  = 1.2 + Math.random() * 2.8;

      /* Color: 55% accent, 35% cyan, 10% white */
      const r = Math.random();
      const c = r < 0.55 ? accent : r < 0.9 ? cyan : white;
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, speeds, sizes, colors, initialPos };
  }, []);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(1), 3));
    return g;
  }, []);

  const lineMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#00cfff"),
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  useFrame(({ clock, mouse, viewport }) => {
    frameCount.current += 1;
    const t = clock.getElapsedTime();

    /* Update shader time */
    shaderMat.uniforms.uTime.value = t;

    const pos = positions;
    const mwx = mouse.x * viewport.width  * 0.5;
    const mwy = mouse.y * viewport.height * 0.5;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      const sp  = speeds[i];

      /* Drift toward initial position with slow noise offset */
      const ox = initialPos[idx]     + Math.sin(t * sp + i * 0.02) * 0.25;
      const oy = initialPos[idx + 1] + Math.cos(t * sp + i * 0.017) * 0.22;
      const oz = initialPos[idx + 2] + Math.sin(t * sp * 0.7) * 0.12;

      pos[idx]     += (ox - pos[idx])     * 0.012;
      pos[idx + 1] += (oy - pos[idx + 1]) * 0.012;
      pos[idx + 2] += (oz - pos[idx + 2]) * 0.012;

      /* Mouse repulsion */
      const dx   = pos[idx]     - mwx;
      const dy   = pos[idx + 1] - mwy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_REPEL_DIST && dist > 0.001) {
        const force = (MOUSE_REPEL_DIST - dist) * MOUSE_REPEL_FORCE;
        pos[idx]     += (dx / dist) * force;
        pos[idx + 1] += (dy / dist) * force;
      }
    }

    /* Push updated positions to GPU */
    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      attr.needsUpdate = true;
    }

    /* Connections — throttled every 3 frames */
    if (lineRef.current && frameCount.current % 3 === 0) {
      const segs: number[] = [];
      const limit = Math.min(PARTICLE_COUNT, 300);
      for (let a = 0; a < limit; a++) {
        for (let b = a + 1; b < limit; b++) {
          const ax = pos[a * 3], ay = pos[a * 3 + 1], az = pos[a * 3 + 2];
          const bx = pos[b * 3], by = pos[b * 3 + 1], bz = pos[b * 3 + 2];
          const d  = Math.sqrt((ax-bx)**2 + (ay-by)**2 + (az-bz)**2);
          if (d < CONNECTION_DIST) {
            segs.push(ax, ay, az, bx, by, bz);
          }
        }
      }
      lineRef.current.geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(segs, 3),
      );
    }
  });

  return (
    <>
      <points ref={pointsRef} material={shaderMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} count={PARTICLE_COUNT} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-aSize"    args={[sizes,  1]} count={PARTICLE_COUNT} array={sizes}  itemSize={1} />
          <bufferAttribute attach="attributes-aSpeed"   args={[speeds, 1]} count={PARTICLE_COUNT} array={speeds} itemSize={1} />
          <bufferAttribute attach="attributes-aColor"   args={[colors, 3]} count={PARTICLE_COUNT} array={colors} itemSize={3} />
        </bufferGeometry>
      </points>
      <lineSegments ref={lineRef} geometry={lineGeo} material={lineMat} />
    </>
  );
}

export default function HeroScene() {
  if (typeof window !== "undefined" && isMobile()) return null;

  return (
    <div className="h-full w-full" style={{ minHeight: 500 }}>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 48 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ParticleField />
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
            intensity={1.4}
            mipmapBlur
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0008, 0.0008)}
            radialModulation={false}
            modulationOffset={0}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

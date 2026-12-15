"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroPointer } from "./heroPointer";

interface ParticleBackgroundProps {
  isDark: boolean;
  isCompact: boolean;
  reducedMotion: boolean;
}

const PARTICLE_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aMix;
  varying float vMix;

  void main() {
    vMix = aMix;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aScale * (210.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT = /* glsl */ `
  uniform vec3 uViolet;
  uniform vec3 uCyan;
  uniform float uOpacity;
  varying float vMix;

  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);
    if (dist > 0.5) discard;

    float glow = smoothstep(0.5, 0.05, dist);
    vec3 color = mix(uViolet, uCyan, vMix);
    gl_FragColor = vec4(color, glow * uOpacity);
  }
`;

function seededRandom(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function ParticleBackground({
  isDark,
  isCompact,
  reducedMotion,
}: ParticleBackgroundProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const count = isCompact ? 95 : 240;

  const { positions, scales, mixes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const mx = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 211);
      const r4 = seededRandom(i + 307);

      const radius = 3.2 + r1 * 5.8;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      pos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.5;

      sc[i] = 0.55 + r4 * 1.15;
      mx[i] = i % 2 === 0 ? r4 * 0.4 : 0.6 + r4 * 0.4;
    }

    return { positions: pos, scales: sc, mixes: mx };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uViolet: { value: new THREE.Color("#8B5CF6") },
      uCyan: { value: new THREE.Color("#00D9FF") },
      uOpacity: { value: 0.62 },
    }),
    []
  );

  useEffect(() => {
    const shader = shaderRef.current;
    if (!shader) return;
    shader.uniforms.uViolet.value.set(isDark ? "#8B5CF6" : "#7C3AED");
    shader.uniforms.uCyan.value.set(isDark ? "#00D9FF" : "#0284C7");
    shader.uniforms.uOpacity.value = isDark ? 0.62 : 0.42;
    shader.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
    shader.needsUpdate = true;
  }, [isDark]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * (0.026 + heroPointer.energy * 0.04);
    pointsRef.current.rotation.x += dt * 0.008;

    // Subtle inverse depth parallax opposite to cursor
    const targetX = -heroPointer.smoothX * (isCompact ? 0.16 : 0.45);
    const targetY = -heroPointer.smoothY * (isCompact ? 0.12 : 0.3);
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      targetX,
      Math.min(1, dt * 3.2)
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      targetY,
      Math.min(1, dt * 3.2)
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aMix" args={[mixes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={shaderRef}
        vertexShader={PARTICLE_VERTEX}
        fragmentShader={PARTICLE_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

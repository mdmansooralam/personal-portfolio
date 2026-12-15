"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroPointer } from "./heroPointer";

interface FloatingObjectsProps {
  isDark: boolean;
  isCompact: boolean;
  reducedMotion: boolean;
}

const SHARDS: {
  pos: [number, number, number];
  scale: number;
  phase: number;
  depth: number;
  accent: "violet" | "cyan";
}[] = [
  { pos: [-2.65, 1.3, -0.8], scale: 0.16, phase: 0.2, depth: 0.42, accent: "cyan" },
  { pos: [2.75, -1.05, -0.5], scale: 0.19, phase: 1.4, depth: 0.55, accent: "violet" },
  { pos: [2.35, 1.65, -1.2], scale: 0.13, phase: 2.5, depth: 0.32, accent: "cyan" },
  { pos: [-2.3, -1.45, -0.9], scale: 0.14, phase: 3.7, depth: 0.38, accent: "violet" },
  { pos: [0.4, 2.55, -1.4], scale: 0.11, phase: 4.8, depth: 0.28, accent: "cyan" },
];

export function FloatingObjects({
  isDark,
  isCompact,
  reducedMotion,
}: FloatingObjectsProps) {
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shardsGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = heroPointer.smoothX;
    const py = heroPointer.smoothY;
    const energy = heroPointer.energy;

    // Gyroscope counter-tilt orbital rings driven by cursor position
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * (0.14 + energy * 0.24);
      const targetX = Math.PI / 2.6 + Math.sin(t * 0.25) * 0.06 - py * 0.38;
      const targetY = 0.25 + px * 0.36;
      ringARef.current.rotation.x = THREE.MathUtils.lerp(
        ringARef.current.rotation.x,
        targetX,
        Math.min(1, dt * 4.2)
      );
      ringARef.current.rotation.y = THREE.MathUtils.lerp(
        ringARef.current.rotation.y,
        targetY,
        Math.min(1, dt * 4.2)
      );
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * (0.1 + energy * 0.2);
      const targetX = -Math.PI / 3.1 + py * 0.34;
      const targetY = Math.PI / 4 + Math.cos(t * 0.2) * 0.08 - px * 0.4;
      ringBRef.current.rotation.x = THREE.MathUtils.lerp(
        ringBRef.current.rotation.x,
        targetX,
        Math.min(1, dt * 3.8)
      );
      ringBRef.current.rotation.y = THREE.MathUtils.lerp(
        ringBRef.current.rotation.y,
        targetY,
        Math.min(1, dt * 3.8)
      );
    }

    if (shardsGroupRef.current) {
      shardsGroupRef.current.children.forEach((child, i) => {
        const meta = SHARDS[i];
        if (!meta) return;
        const desiredX = meta.pos[0] + px * meta.depth;
        const desiredY =
          meta.pos[1] + Math.sin(t * 0.75 + meta.phase) * 0.16 + py * meta.depth;

        child.position.x = THREE.MathUtils.lerp(
          child.position.x,
          desiredX,
          Math.min(1, dt * 4)
        );
        child.position.y = THREE.MathUtils.lerp(
          child.position.y,
          desiredY,
          Math.min(1, dt * 4)
        );
        child.rotation.x += dt * (0.35 + energy * 0.5);
        child.rotation.y += dt * (0.28 + energy * 0.45);
      });
    }
  });

  const violetColor = isDark ? "#8B5CF6" : "#7C3AED";
  const cyanColor = isDark ? "#00D9FF" : "#0284C7";

  return (
    <group>
      {/* Orbital Telemetry Ring A */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.25, 0]}>
        <torusGeometry args={[2.55, 0.015, 12, isCompact ? 64 : 112]} />
        <meshBasicMaterial
          color={cyanColor}
          transparent
          opacity={isDark ? 0.54 : 0.34}
        />
      </mesh>

      {/* Orbital Telemetry Ring B */}
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, Math.PI / 4, 0.3]}>
        <torusGeometry args={[2.95, 0.012, 10, isCompact ? 64 : 112]} />
        <meshBasicMaterial
          color={violetColor}
          transparent
          opacity={isDark ? 0.46 : 0.3}
        />
      </mesh>

      {/* Floating Geometric Compute Shards */}
      {!isCompact && (
        <group ref={shardsGroupRef}>
          {SHARDS.map((shard, index) => (
            <mesh key={index} position={shard.pos} scale={shard.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={shard.accent === "violet" ? violetColor : cyanColor}
                emissive={shard.accent === "violet" ? violetColor : cyanColor}
                emissiveIntensity={isDark ? 0.55 : 0.22}
                metalness={0.75}
                roughness={0.2}
                wireframe={index % 2 === 1}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

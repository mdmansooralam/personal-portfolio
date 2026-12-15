"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroPointer } from "./heroPointer";

interface NeuralCoreProps {
  isDark: boolean;
  isCompact: boolean;
  reducedMotion: boolean;
}

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying float vPointerFocus;

  float wavePattern(vec3 p, float t) {
    float w1 = sin(p.x * 2.7 + t * 0.95) * cos(p.y * 2.4 - t * 0.72);
    float w2 = sin(p.z * 3.1 + t * 1.18) * cos(p.x * 1.9 + p.y * 1.8);
    float w3 = sin((p.x + p.y + p.z) * 2.1 - t * 0.88);
    return (w1 * 0.45 + w2 * 0.35 + w3 * 0.2);
  }

  void main() {
    vec3 pDir = normalize(vec3(uPointer.x * 1.15, uPointer.y * 1.15, 0.85));
    float pointerFocus = clamp(dot(normalize(position), pDir) * 0.5 + 0.5, 0.0, 1.0);
    vPointerFocus = pointerFocus;

    float ripple = sin(length(position.xy - uPointer * 0.85) * 6.0 - uTime * 4.2) * 0.032 * uEnergy;
    float disp = wavePattern(position, uTime) * (0.095 + uEnergy * 0.065) + ripple;
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorViolet;
  uniform vec3 uColorCyan;
  uniform float uTime;
  uniform float uEnergy;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;
  varying float vPointerFocus;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 1.9);
    float coreGlow = pow(ndotv, 1.8) * 0.36;

    float mixSignal = smoothstep(-0.1, 0.14, vDisplacement + sin(uTime * 0.75) * 0.03 + (vPointerFocus - 0.5) * 0.12);
    vec3 accent = mix(uColorViolet, uColorCyan, mixSignal);

    vec3 color = mix(uColorBase, accent, clamp(fresnel * 1.15 + 0.36 + coreGlow, 0.0, 1.0));
    color += uColorViolet * fresnel * (0.55 + uEnergy * 0.28);
    color += uColorCyan * pow(fresnel, 2.5) * (0.9 + uEnergy * 0.75 + vPointerFocus * 0.35);

    float alpha = clamp(0.88 + fresnel * 0.12, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

interface EdgePair {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  offset: number;
}

export function NeuralCore({
  isDark,
  isCompact,
  reducedMotion,
}: NeuralCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const coreShaderRef = useRef<THREE.ShaderMaterial>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const pulseClockRef = useRef(0);

  const nodeCount = isCompact ? 26 : 44;
  const pulseCount = isCompact ? 10 : 18;

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorBase: { value: new THREE.Color("#1B1540") },
      uColorViolet: { value: new THREE.Color("#9D72FF") },
      uColorCyan: { value: new THREE.Color("#00E5FF") },
    }),
    []
  );

  useEffect(() => {
    const shader = coreShaderRef.current;
    if (!shader) return;
    shader.uniforms.uColorBase.value.set(isDark ? "#1B1540" : "#312468");
    shader.uniforms.uColorViolet.value.set(isDark ? "#9D72FF" : "#7C3AED");
    shader.uniforms.uColorCyan.value.set(isDark ? "#00E5FF" : "#0284C7");
  }, [isDark]);

  const { nodePositions, lineCoords, pulseEdges } = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radialShell = 1.85 + ((i * 7) % 5) * 0.085;
      positions.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * radialShell,
          y * radialShell,
          Math.sin(theta) * radiusAtY * radialShell
        )
      );
    }

    const coords: number[] = [];
    const edges: EdgePair[] = [];
    const maxDistance = isCompact ? 1.55 : 1.38;

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = positions[i].distanceTo(positions[j]);
        if (dist <= maxDistance) {
          coords.push(
            positions[i].x,
            positions[i].y,
            positions[i].z,
            positions[j].x,
            positions[j].y,
            positions[j].z
          );
          edges.push({
            start: positions[i],
            end: positions[j],
            speed: 0.35 + ((i + j) % 5) * 0.11,
            offset: ((i * 13 + j * 7) % 100) / 100,
          });
        }
      }
    }

    const step = Math.max(1, Math.floor(edges.length / pulseCount));
    const selectedPulses: EdgePair[] = [];
    for (
      let i = 0;
      i < edges.length && selectedPulses.length < pulseCount;
      i += step
    ) {
      selectedPulses.push(edges[i]);
    }

    return {
      nodePositions: positions,
      lineCoords: new Float32Array(coords),
      pulseEdges: selectedPulses,
    };
  }, [nodeCount, pulseCount, isCompact]);

  const dummyRef = useRef(new THREE.Object3D());
  const tempVecRef = useRef(new THREE.Vector3());

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const dummy = dummyRef.current;
    const violet = new THREE.Color(isDark ? "#A78BFA" : "#7C3AED");
    const cyan = new THREE.Color(isDark ? "#00D9FF" : "#0284C7");

    nodePositions.forEach((pos, idx) => {
      dummy.position.copy(pos);
      const s = 0.72 + ((idx * 3) % 4) * 0.16;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, idx % 3 === 0 ? cyan : violet);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodePositions, isDark]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const energy = heroPointer.energy;

    const shader = coreShaderRef.current;
    if (shader) {
      shader.uniforms.uEnergy.value = energy;
      shader.uniforms.uPointer.value.set(
        heroPointer.smoothX,
        heroPointer.smoothY
      );
      if (!reducedMotion) {
        shader.uniforms.uTime.value = t;
      }
    }

    // Outer cursor-tracking tilt & subtle magnetic attraction
    if (groupRef.current && !reducedMotion) {
      const targetRotX = -heroPointer.smoothY * (isCompact ? 0.22 : 0.42);
      const targetRotY = heroPointer.smoothX * (isCompact ? 0.28 : 0.52);
      const targetPosX = heroPointer.smoothX * (isCompact ? 0.12 : 0.3);
      const targetPosY =
        Math.sin(t * 0.55) * 0.08 + heroPointer.smoothY * (isCompact ? 0.1 : 0.22);

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, dt * 4.5)
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, dt * 4.5)
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetPosX,
        Math.min(1, dt * 4)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetPosY,
        Math.min(1, dt * 4)
      );

      const pulseScale = 1 + heroPointer.clickPulse * 0.065;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, pulseScale, Math.min(1, dt * 8))
      );
    }

    // Continuous autonomous spin accelerated smoothly by cursor energy
    if (spinRef.current && !reducedMotion) {
      spinRef.current.rotation.y += dt * (0.14 + energy * 0.28);
      spinRef.current.rotation.x = Math.sin(t * 0.26) * 0.1;
    }

    if (latticeRef.current && !reducedMotion) {
      latticeRef.current.rotation.y -= dt * (0.11 + energy * 0.22);
      latticeRef.current.rotation.z += dt * 0.05;
    }

    if (pulsesRef.current && pulseEdges.length > 0) {
      if (!reducedMotion) {
        pulseClockRef.current += dt * (1 + energy * 1.45);
      }
      const dummy = dummyRef.current;
      const tempVec = tempVecRef.current;
      for (let i = 0; i < pulseEdges.length; i++) {
        const edge = pulseEdges[i];
        const progress = reducedMotion
          ? edge.offset
          : (pulseClockRef.current * edge.speed + edge.offset) % 1;
        tempVec.lerpVectors(edge.start, edge.end, progress);
        dummy.position.copy(tempVec);
        const pulseScale =
          (0.75 + Math.sin(progress * Math.PI) * 0.55) * (1 + energy * 0.3);
        dummy.scale.setScalar(pulseScale);
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(i, dummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={spinRef}>
        {/* Inner Fresnel AI Compute Core */}
        <mesh>
          <icosahedronGeometry args={[1.12, isCompact ? 3 : 5]} />
          <shaderMaterial
            ref={coreShaderRef}
            vertexShader={CORE_VERTEX_SHADER}
            fragmentShader={CORE_FRAGMENT_SHADER}
            uniforms={coreUniforms}
            transparent
          />
        </mesh>

        {/* Geodesic Outer Lattice */}
        <mesh ref={latticeRef}>
          <icosahedronGeometry args={[1.56, 1]} />
          <meshBasicMaterial
            color={isDark ? "#00E5FF" : "#0284C7"}
            wireframe
            transparent
            opacity={isDark ? 0.34 : 0.26}
          />
        </mesh>

        {/* Neural Graph Connections */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[lineCoords, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={isDark ? "#A78BFA" : "#6D28D9"}
            transparent
            opacity={isDark ? 0.48 : 0.28}
          />
        </lineSegments>

        {/* Instanced Synaptic Nodes */}
        <instancedMesh
          ref={nodesRef}
          args={[undefined, undefined, nodePositions.length]}
        >
          <sphereGeometry args={[0.056, 12, 12]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        {/* Instanced Signal Pulses Travelling Along Edges */}
        <instancedMesh
          ref={pulsesRef}
          args={[undefined, undefined, Math.max(1, pulseEdges.length)]}
        >
          <sphereGeometry args={[0.044, 10, 10]} />
          <meshBasicMaterial
            color={isDark ? "#FFFFFF" : "#0284C7"}
            toneMapped={false}
          />
        </instancedMesh>
      </group>
    </group>
  );
}

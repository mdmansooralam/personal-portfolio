"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";
import { isWebGLAvailable } from "@/lib/utils";
import { NeuralCore } from "./NeuralCore";
import { FloatingObjects } from "./FloatingObjects";
import { ParticleBackground } from "./ParticleBackground";
import {
  clearHeroPointerTarget,
  heroPointer,
  resetHeroPointer,
  setHeroPointerTarget,
  stepHeroPointer,
  triggerHeroPulse,
} from "./heroPointer";

let cachedWebGLSupport: boolean | null = null;

function subscribeNever() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport === null) {
    cachedWebGLSupport = isWebGLAvailable();
  }
  return cachedWebGLSupport;
}

function getWebGLServerSnapshot(): boolean | null {
  return null;
}

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

function CameraAndLightRig({
  isCompact,
  isDark,
  reducedMotion,
}: {
  isCompact: boolean;
  isDark: boolean;
  reducedMotion: boolean;
}) {
  const targetRef = useRef(new THREE.Vector3(0, 0, 0));
  const cursorLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    stepHeroPointer(dt, reducedMotion);

    const baseX = 0;
    const baseY = isCompact ? 0.2 : 0.08;
    const baseZ = isCompact ? 7.2 : 6.15;

    const swayX = isCompact ? 0.35 : 0.9;
    const swayY = isCompact ? 0.24 : 0.52;

    const desiredX = baseX + heroPointer.smoothX * swayX;
    const desiredY = baseY + heroPointer.smoothY * swayY;
    const desiredZ = baseZ - heroPointer.energy * 0.24;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      desiredX,
      Math.min(1, dt * 4.2)
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      desiredY,
      Math.min(1, dt * 4.2)
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      desiredZ,
      Math.min(1, dt * 3.8)
    );

    targetRef.current.set(
      heroPointer.smoothX * (isCompact ? 0.12 : 0.25),
      heroPointer.smoothY * 0.14,
      0
    );
    state.camera.lookAt(targetRef.current);

    if (cursorLightRef.current) {
      const lx = (isCompact ? 0 : 1.1) + heroPointer.smoothX * 3.6;
      const ly = heroPointer.smoothY * 2.5;
      cursorLightRef.current.position.set(lx, ly, 3.6);
      const baseIntensity = isDark ? 2.6 : 1.7;
      cursorLightRef.current.intensity =
        baseIntensity + heroPointer.energy * (isDark ? 3.2 : 1.6);
    }
  });

  return (
    <pointLight
      ref={cursorLightRef}
      position={[1.5, 0.5, 3.6]}
      intensity={isDark ? 2.6 : 1.7}
      distance={12}
      color={isDark ? "#00E5FF" : "#0284C7"}
    />
  );
}

function StaticNeuralFallback({ isDark }: { isDark: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="animate-pulse-slow h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(0,217,255,0.16) 52%, transparent 75%)"
            : "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(2,132,199,0.14) 52%, transparent 75%)",
        }}
      />
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute h-[320px] w-[320px] opacity-80 sm:h-[420px] sm:w-[420px]"
      >
        <defs>
          <radialGradient id="coreFallback" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle
          cx="210"
          cy="210"
          r="150"
          fill="none"
          stroke="var(--accent-violet)"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="210"
          cy="210"
          r="112"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <circle cx="210" cy="210" r="76" fill="url(#coreFallback)" />
        <polygon
          points="210,126 283,168 283,252 210,294 137,252 137,168"
          fill="none"
          stroke="var(--accent-cyan)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export default function HeroScene() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);

  const webglSupported = useSyncExternalStore(
    subscribeNever,
    getWebGLSnapshot,
    getWebGLServerSnapshot
  );
  const isCompact = useMediaQuery("(max-width: 1023px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [inView, setInView] = useState(true);
  const [lowPerf, setLowPerf] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track pointer globally across the entire Hero viewport even over z-10 typography
  useEffect(() => {
    if (!inView || reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      setHeroPointerTarget(nx, ny);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("#hero")) return;
      if (target.closest("a, button, input, textarea, nav")) return;
      triggerHeroPulse();
    };

    const handlePointerLeave = () => {
      clearHeroPointerTarget();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [inView, reducedMotion]);

  useEffect(() => {
    return () => {
      resetHeroPointer();
    };
  }, []);

  const dpr: [number, number] = lowPerf
    ? [1, 1]
    : isCompact
      ? [1, 1.3]
      : [1, 1.75];

  if (webglSupported === false) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <StaticNeuralFallback isDark={isDark} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {webglSupported === null ? (
        <StaticNeuralFallback isDark={isDark} />
      ) : (
        <Canvas
          dpr={dpr}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          camera={{
            position: [0, isCompact ? 0.2 : 0.08, isCompact ? 7.2 : 6.15],
            fov: 44,
          }}
          gl={{
            antialias: !isCompact,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <PerformanceMonitor
            onDecline={() => setLowPerf(true)}
            onIncline={() => setLowPerf(false)}
            flipflops={2}
            onFallback={() => setLowPerf(true)}
          />
          <ambientLight intensity={isDark ? 0.65 : 0.9} />
          <pointLight
            position={[4, 3, 5]}
            intensity={isDark ? 2.2 : 1.5}
            color="#8B5CF6"
          />
          <pointLight
            position={[-4, -2, 3]}
            intensity={isDark ? 1.8 : 1.2}
            color="#00D9FF"
          />
          <CameraAndLightRig
            isCompact={isCompact}
            isDark={isDark}
            reducedMotion={reducedMotion}
          />
          <group
            position={isCompact ? [0, 0.15, 0] : [1.72, 0.02, 0]}
            scale={isCompact ? 0.9 : 1.02}
          >
            <NeuralCore
              isDark={isDark}
              isCompact={isCompact}
              reducedMotion={reducedMotion}
            />
            <FloatingObjects
              isDark={isDark}
              isCompact={isCompact}
              reducedMotion={reducedMotion}
            />
          </group>
          <ParticleBackground
            isDark={isDark}
            isCompact={isCompact}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </div>
  );
}

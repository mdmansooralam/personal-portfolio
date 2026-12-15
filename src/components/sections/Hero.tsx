"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="animate-pulse-slow h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28)_0%,rgba(0,217,255,0.12)_55%,transparent_75%)] blur-3xl" />
    </div>
  ),
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const section = sectionRef.current;
    const spot = spotlightRef.current;
    if (!section || !spot) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.setProperty("--hero-mx", `${x}px`);
    spot.style.setProperty("--hero-my", `${y}px`);
    spot.style.opacity = "1";
  };

  const handleHeroPointerLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-24 sm:pb-28"
    >
      {/* Subtle architectural background texture & ambient focal lighting */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />
      {/* Subtle dark-studio cursor spotlight illuminating grid & atmosphere */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(540px circle at var(--hero-mx, 50%) var(--hero-my, 50%), rgba(139, 92, 246, 0.13), rgba(0, 217, 255, 0.06) 42%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(0,217,255,0.12)_42%,transparent_72%)] blur-3xl"
      />

      {/* Interactive 3D WebGL Environment */}
      <motion.div
        style={{ y: sceneY }}
        className="absolute inset-0 z-0 opacity-75 lg:opacity-100"
      >
        <HeroScene />
      </motion.div>

      {/* Targeted contrast veils — top edge softens 3D behind navbar, left edge keeps typography razor-crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[var(--bg-primary)]/85 via-[var(--bg-primary)]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_75%_at_30%_50%,var(--bg-primary)_15%,transparent_80%)] lg:bg-[linear-gradient(90deg,var(--bg-primary)_0%,var(--bg-primary)_36%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent"
      />

      {/* Foreground Hero Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          {/* Identity Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-1.5 text-xs text-[var(--text-secondary)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-cyan)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
            </span>
            <span className="font-medium text-[var(--text-primary)]">
              {SITE_CONFIG.name}
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              |
            </span>
            <span>{SITE_CONFIG.designation}</span>
          </motion.div>

          {/* Main Display Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 font-display text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.35rem]"
          >
            {SITE_CONFIG.heroHeading}
          </motion.h1>

          {/* Professional Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 font-mono text-xs font-medium tracking-tight text-[var(--accent-cyan)] sm:text-sm"
          >
            {SITE_CONFIG.role}
          </motion.p>

          {/* Supporting Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {SITE_CONFIG.heroSubtitle}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Button href="/#projects" variant="primary" size="lg">
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              <Mail className="h-4 w-4" />
              <span>Let&apos;s Connect</span>
            </Button>
          </motion.div>

          {/* Grounded Context Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]"
          >
            <span>
              Currently at{" "}
              <strong className="font-medium text-[var(--text-primary)]">
                {SITE_CONFIG.organization}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
              {SITE_CONFIG.location}
            </span>
            <span className="hidden text-[var(--text-muted)] sm:inline">
              Move cursor or click to interact with the 3D neural core
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Me section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="group absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] sm:flex"
      >
        <span className="font-mono text-[11px]">Scroll</span>
        <span className="relative h-9 w-[1.5px] overflow-hidden rounded-full bg-[var(--border-strong)]">
          <span className="animate-flow-beam absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[var(--accent-cyan)] to-[var(--accent-violet)]" />
        </span>
        <ArrowDown className="h-3 w-3 transition-transform group-hover:translate-y-0.5" />
      </motion.a>
    </section>
  );
}

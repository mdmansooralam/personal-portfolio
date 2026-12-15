"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let interactive = false;
    let pressed = false;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const hitInteractive = Boolean(
        target?.closest(
          'a, button, input, textarea, select, [role="button"], [data-cursor="magnetic"], [data-cursor="interactive"]'
        )
      );
      if (hitInteractive !== interactive) {
        interactive = hitInteractive;
        ring.dataset.active = interactive ? "true" : "false";
        dot.dataset.active = interactive ? "true" : "false";
      }
    };

    const handleLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const handleDown = () => {
      pressed = true;
    };

    const handleUp = () => {
      pressed = false;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const dotScale = pressed ? 0.7 : interactive ? 0.45 : 1;
      const ringScale = pressed ? 0.85 : interactive ? 1.55 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-9 w-9 rounded-full border border-[var(--accent-cyan)]/55 opacity-0 transition-[opacity,border-color,background-color] duration-200 will-change-transform data-[active=true]:border-[var(--accent-violet)] data-[active=true]:bg-[var(--accent-violet)]/10 md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-2 w-2 rounded-full bg-[var(--accent-cyan)] opacity-0 shadow-[0_0_12px_var(--accent-cyan)] transition-opacity duration-200 will-change-transform data-[active=true]:bg-[var(--accent-violet)] md:block"
      />
    </>
  );
}

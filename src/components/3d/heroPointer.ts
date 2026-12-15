export interface HeroPointerState {
  targetX: number;
  targetY: number;
  smoothX: number;
  smoothY: number;
  velocity: number;
  clickPulse: number;
  energy: number;
  active: boolean;
}

export const heroPointer: HeroPointerState = {
  targetX: 0,
  targetY: 0,
  smoothX: 0,
  smoothY: 0,
  velocity: 0,
  clickPulse: 0,
  energy: 0,
  active: false,
};

export function setHeroPointerTarget(nx: number, ny: number) {
  const clampedX = Math.max(-1, Math.min(1, nx));
  const clampedY = Math.max(-1, Math.min(1, ny));

  if (heroPointer.active) {
    const dx = clampedX - heroPointer.targetX;
    const dy = clampedY - heroPointer.targetY;
    const impulse = Math.min(1.2, Math.hypot(dx, dy) * 7.5);
    heroPointer.velocity = Math.min(1.3, Math.max(heroPointer.velocity, impulse));
  }

  heroPointer.targetX = clampedX;
  heroPointer.targetY = clampedY;
  heroPointer.active = true;
}

export function clearHeroPointerTarget() {
  heroPointer.targetX = 0;
  heroPointer.targetY = 0;
  heroPointer.active = false;
}

export function triggerHeroPulse() {
  heroPointer.clickPulse = 1;
}

export function stepHeroPointer(dt: number, reducedMotion: boolean) {
  if (reducedMotion) {
    heroPointer.smoothX = 0;
    heroPointer.smoothY = 0;
    heroPointer.velocity = 0;
    heroPointer.clickPulse = 0;
    heroPointer.energy = 0;
    return;
  }

  const follow = Math.min(1, dt * 5.2);
  heroPointer.smoothX += (heroPointer.targetX - heroPointer.smoothX) * follow;
  heroPointer.smoothY += (heroPointer.targetY - heroPointer.smoothY) * follow;

  heroPointer.velocity = Math.max(0, heroPointer.velocity - dt * 2.1);
  heroPointer.clickPulse = Math.max(0, heroPointer.clickPulse - dt * 1.45);
  heroPointer.energy = Math.min(
    1.4,
    heroPointer.velocity * 0.55 + heroPointer.clickPulse
  );
}

export function resetHeroPointer() {
  heroPointer.targetX = 0;
  heroPointer.targetY = 0;
  heroPointer.smoothX = 0;
  heroPointer.smoothY = 0;
  heroPointer.velocity = 0;
  heroPointer.clickPulse = 0;
  heroPointer.energy = 0;
  heroPointer.active = false;
}

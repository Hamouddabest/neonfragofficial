export type MovementKind = "normal" | "dashing" | "sliding" | "wall-running" | "mantling";

export const DASH_SPEED = 22;
export const DASH_DURATION_MS = 180;
export const DASH_COOLDOWN_MS = 1400;
export const SLIDE_SPEED = 12;
export const SLIDE_DURATION_MS = 650;
export const SLIDE_COOLDOWN_MS = 900;
export const WALL_RUN_SPEED = 8.5;
export const MANTLE_DURATION_MS = 320;

/** A normal jump uses one air jump; the next airborne press is the double jump. */
export function canAirJump(jumpsUsed: number): boolean {
  return jumpsUsed === 1;
}

export function canDash(now: number, readyAt: number): boolean {
  return now >= readyAt;
}

export function canSlide(grounded: boolean, moveAmount: number, now: number, readyAt: number): boolean {
  return grounded && moveAmount > 0.2 && now >= readyAt;
}

export function canWallRun(
  grounded: boolean,
  forwardAmount: number,
  hasWall: boolean,
  now: number,
  detachedUntil: number,
): boolean {
  return !grounded && forwardAmount > 0.15 && hasWall && now >= detachedUntil;
}

/** Only low ledges are mantleable; taller walls need wall-running or another route. */
export function canMantle(feetY: number, surfaceY: number): boolean {
  const rise = surfaceY - feetY;
  return rise > 0.35 && rise <= 1.45;
}

export function dashCooldownSeconds(now: number, readyAt: number): number {
  return Math.max(0, Math.ceil((readyAt - now) / 100) / 10);
}

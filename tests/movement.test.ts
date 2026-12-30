import { describe, expect, test } from "bun:test";
import {
  canAirJump,
  canDash,
  canMantle,
  canSlide,
  canWallRun,
  dashCooldownSeconds,
} from "../src/lib/movement";

describe("NeonFrag advanced movement", () => {
  test("a normal jump grants exactly one double jump", () => {
    expect(canAirJump(0)).toBe(false);
    expect(canAirJump(1)).toBe(true);
    expect(canAirJump(2)).toBe(false);
  });

  test("dash respects its cooldown", () => {
    expect(canDash(999, 1000)).toBe(false);
    expect(canDash(1000, 1000)).toBe(true);
    expect(dashCooldownSeconds(250, 1000)).toBe(0.8);
    expect(dashCooldownSeconds(1200, 1000)).toBe(0);
  });

  test("slide requires grounded movement", () => {
    expect(canSlide(false, 1, 1000, 0)).toBe(false);
    expect(canSlide(true, 0, 1000, 0)).toBe(false);
    expect(canSlide(true, 1, 1000, 1200)).toBe(false);
    expect(canSlide(true, 1, 1200, 1200)).toBe(true);
  });

  test("wall-running requires an airborne player moving toward a wall", () => {
    expect(canWallRun(true, 1, true, 1000, 0)).toBe(false);
    expect(canWallRun(false, 0, true, 1000, 0)).toBe(false);
    expect(canWallRun(false, 1, false, 1000, 0)).toBe(false);
    expect(canWallRun(false, 1, true, 1000, 1200)).toBe(false);
    expect(canWallRun(false, 1, true, 1200, 1200)).toBe(true);
  });

  test("mantling accepts low ledges but not tall walls", () => {
    expect(canMantle(0, 0.2)).toBe(false);
    expect(canMantle(0, 1.2)).toBe(true);
    expect(canMantle(0, 2)).toBe(false);
  });
});

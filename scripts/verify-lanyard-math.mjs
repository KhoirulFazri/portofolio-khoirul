import assert from "node:assert/strict";

function shortestAngleDelta(current, target) {
  let delta = (target - current) % (Math.PI * 2);
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

// 0 -> 0 should be 0
assert.ok(Math.abs(shortestAngleDelta(0, 0)) < 1e-9);

// Slight positive yaw should restore negatively back toward 0
assert.ok(Math.abs(shortestAngleDelta(0.35, 0) - -0.35) < 1e-9);

// Near -PI when flipped (target = +PI) should wrap smoothly near 0, never jump by 2*PI
const nearNegPi = -Math.PI + 0.04;
const deltaAtSeam = shortestAngleDelta(nearNegPi, Math.PI);
assert.ok(Math.abs(deltaAtSeam - -0.04) < 1e-9, `Expected -0.04 at seam, got ${deltaAtSeam}`);

// Near +PI when flipped (target = +PI) should also be near 0
const nearPosPi = Math.PI - 0.05;
const deltaNearPi = shortestAngleDelta(nearPosPi, Math.PI);
assert.ok(Math.abs(deltaNearPi - 0.05) < 1e-9, `Expected +0.05 near PI, got ${deltaNearPi}`);

console.log("PASS: Lanyard 3D angular wrap self-check");

import assert from "node:assert/strict";
import test from "node:test";
import {
  BUILDING_RADIUS,
  ENTER_RADIUS,
  ISLAND_RADIUS,
  SPAWN,
  WALK_SPEED,
  TURN_SPEED,
  nearestBuilding,
  stepToward,
  stepWalk,
  turnYaw,
  type WalkObstacle,
} from "./walk.ts";

const hq: WalkObstacle = { id: "developer-hq", x: 0, z: 0, radius: BUILDING_RADIUS };

test("idle input leaves the walker in place", () => {
  const next = stepWalk(SPAWN, { x: 0, z: 0 }, 0, 0.016, []);
  assert.equal(next.x, SPAWN.x);
  assert.equal(next.z, SPAWN.z);
  assert.equal(next.moving, false);
});

test("forward input walks along the facing direction", () => {
  const next = stepWalk({ x: 0, z: 4 }, { x: 0, z: -1 }, 0, 0.5, []);
  assert.ok(next.z < 4);
  assert.equal(next.moving, true);
  assert.ok(Math.abs(4 - next.z - WALK_SPEED * 0.5) < 0.001);
});

test("the walker stays on the island", () => {
  const next = stepWalk({ x: ISLAND_RADIUS - 0.2, z: 0 }, { x: 1, z: 0 }, 0, 1, []);
  const distance = Math.hypot(next.x, next.z);
  assert.ok(distance <= ISLAND_RADIUS + 0.001);
});

test("the walker cannot pass through a building", () => {
  const next = stepWalk({ x: 0, z: BUILDING_RADIUS + 0.4 }, { x: 0, z: -1 }, 0, 1, [hq]);
  const distance = Math.hypot(next.x - hq.x, next.z - hq.z);
  assert.ok(distance >= BUILDING_RADIUS - 0.001);
});

test("walking up to a building selects that building", () => {
  const near = nearestBuilding({ x: 0, z: ENTER_RADIUS - 0.2 }, [hq], ENTER_RADIUS);
  const far = nearestBuilding({ x: 0, z: ENTER_RADIUS + 1 }, [hq], ENTER_RADIUS);
  assert.equal(near, "developer-hq");
  assert.equal(far, null);
});

test("turning right changes the facing without walking", () => {
  const next = turnYaw(0, 1, 0.5);
  assert.ok(Math.abs(next - TURN_SPEED * 0.5) < 0.001);
});

test("auto-walk moves closer to a destination and stops on arrival", () => {
  const start = { x: 0, z: 6 };
  const target = { x: 0, z: 3.4 };
  const stepped = stepToward(start, target, 0.2, []);
  assert.ok(stepped.z < start.z);
  assert.equal(stepped.arrived, false);

  const arrived = stepToward({ x: 0, z: 3.45 }, target, 0.2, []);
  assert.equal(arrived.arrived, true);
  assert.equal(arrived.x, target.x);
  assert.equal(arrived.z, target.z);
});

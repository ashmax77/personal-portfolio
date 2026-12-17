import assert from "node:assert/strict";
import test from "node:test";
import { destinations } from "./destinations.ts";
import {
  BUILDING_RADIUS,
  ENTER_RADIUS,
  SPAWN,
  nearestBuilding,
  stepWalk,
  type WalkObstacle,
} from "./walk.ts";
import {
  MAILBOX,
  MAILBOX_ENTER_RADIUS,
  MAILBOX_RADIUS,
  isNearMailbox,
  mailboxObstacle,
} from "./mailbox.ts";

const hq: WalkObstacle = { id: "developer-hq", x: 0, z: 0, radius: BUILDING_RADIUS };

test("the CV mailbox sits beside Developer HQ", () => {
  const distanceFromHq = Math.hypot(MAILBOX.x, MAILBOX.z);
  assert.ok(distanceFromHq > BUILDING_RADIUS + MAILBOX_RADIUS);
  assert.ok(distanceFromHq < 7);
});

test("spawn is outside the mailbox pickup range", () => {
  assert.equal(isNearMailbox(SPAWN), false);
});

test("standing at the mailbox is a pickup, not an HQ visit", () => {
  const stand = { x: MAILBOX.x, z: MAILBOX.z + MAILBOX_ENTER_RADIUS - 0.15 };
  assert.equal(isNearMailbox(stand), true);
  assert.equal(nearestBuilding(stand, [hq], ENTER_RADIUS), null);
});

test("the walker cannot pass through the mailbox", () => {
  const start = { x: MAILBOX.x, z: MAILBOX.z + MAILBOX_RADIUS + 0.35 };
  const next = stepWalk(start, { x: 0, z: -1 }, 0, 1, [mailboxObstacle]);
  const distance = Math.hypot(next.x - MAILBOX.x, next.z - MAILBOX.z);
  assert.ok(distance >= MAILBOX_RADIUS - 0.001);
});

test("the six campus destinations stay unchanged", () => {
  assert.equal(destinations.length, 6);
  assert.deepEqual(
    destinations.map((destination) => destination.id),
    [
      "developer-hq",
      "project-lab",
      "technology-center",
      "academy",
      "achievement-hall",
      "communication-hub",
    ]
  );
});

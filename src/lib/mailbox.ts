import type { WalkObstacle, WalkPoint } from "./walk";

export const MAILBOX = { x: 3.85, z: 2.35 } as const;
export const MAILBOX_RADIUS = 0.7;
export const MAILBOX_ENTER_RADIUS = 1.9;

export const mailboxObstacle: WalkObstacle = {
  id: "cv-mailbox",
  x: MAILBOX.x,
  z: MAILBOX.z,
  radius: MAILBOX_RADIUS,
};

export function isNearMailbox(point: WalkPoint): boolean {
  return Math.hypot(point.x - MAILBOX.x, point.z - MAILBOX.z) <= MAILBOX_ENTER_RADIUS;
}

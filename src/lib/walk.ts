import type { LocationId } from "@/types/portfolio";

export type WalkPoint = { x: number; z: number };

export type WalkInput = {
  x: number;
  z: number;
};

export type WalkObstacle = {
  id: LocationId | "cv-mailbox";
  x: number;
  z: number;
  radius: number;
};

export type WalkStep = WalkPoint & {
  yaw: number;
  moving: boolean;
};

export type WalkTowardStep = WalkPoint & {
  yaw: number;
  moving: boolean;
  arrived: boolean;
};

export const ISLAND_RADIUS = 14.2;
export const WALK_SPEED = 4.2;
export const TURN_SPEED = 2.15;
export const BUILDING_RADIUS = 2.35;
export const ENTER_RADIUS = 3.35;
export const ARRIVE_DISTANCE = 0.12;
export const SPAWN: WalkPoint = { x: 0, z: 10.2 };

function clampToIsland(point: WalkPoint): WalkPoint {
  const distance = Math.hypot(point.x, point.z);
  if (distance <= ISLAND_RADIUS || distance === 0) return point;
  const scale = ISLAND_RADIUS / distance;
  return { x: point.x * scale, z: point.z * scale };
}

function resolveObstacles(point: WalkPoint, obstacles: WalkObstacle[]): WalkPoint {
  let next = point;
  for (const obstacle of obstacles) {
    const dx = next.x - obstacle.x;
    const dz = next.z - obstacle.z;
    const distance = Math.hypot(dx, dz);
    if (distance >= obstacle.radius) continue;
    if (distance === 0) {
      next = { x: obstacle.x, z: obstacle.z + obstacle.radius };
      continue;
    }
    const scale = obstacle.radius / distance;
    next = { x: obstacle.x + dx * scale, z: obstacle.z + dz * scale };
  }
  return clampToIsland(next);
}

function rotateInput(input: WalkInput, yaw: number): WalkInput {
  const length = Math.hypot(input.x, input.z);
  if (length === 0) return { x: 0, z: 0 };
  const scale = length > 1 ? 1 / length : 1;
  const x = input.x * scale;
  const z = input.z * scale;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const forward = -z;
  return {
    x: x * cos + forward * sin,
    z: x * sin - forward * cos,
  };
}

export function turnYaw(yaw: number, turn: number, delta: number): number {
  return yaw + turn * TURN_SPEED * Math.max(delta, 0);
}

export function stepWalk(
  position: WalkPoint,
  input: WalkInput,
  yaw: number,
  delta: number,
  obstacles: WalkObstacle[]
): WalkStep {
  const direction = rotateInput(input, yaw);
  const moving = direction.x !== 0 || direction.z !== 0;
  if (!moving) {
    return { x: position.x, z: position.z, yaw, moving: false };
  }

  const step = WALK_SPEED * Math.max(delta, 0);
  const proposed = resolveObstacles(
    {
      x: position.x + direction.x * step,
      z: position.z + direction.z * step,
    },
    obstacles
  );

  return {
    x: proposed.x,
    z: proposed.z,
    yaw: Math.atan2(direction.x, -direction.z),
    moving: true,
  };
}

export function stepToward(
  position: WalkPoint,
  target: WalkPoint,
  delta: number,
  obstacles: WalkObstacle[]
): WalkTowardStep {
  const dx = target.x - position.x;
  const dz = target.z - position.z;
  const distance = Math.hypot(dx, dz);
  const yaw = distance === 0 ? 0 : Math.atan2(dx, -dz);

  if (distance <= ARRIVE_DISTANCE) {
    return { x: target.x, z: target.z, yaw, moving: false, arrived: true };
  }

  const step = WALK_SPEED * Math.max(delta, 0);
  if (step >= distance) {
    const landed = resolveObstacles(target, obstacles);
    return { ...landed, yaw, moving: false, arrived: true };
  }

  const proposed = resolveObstacles(
    {
      x: position.x + (dx / distance) * step,
      z: position.z + (dz / distance) * step,
    },
    obstacles
  );

  return { ...proposed, yaw, moving: true, arrived: false };
}

export function nearestBuilding(
  position: WalkPoint,
  obstacles: WalkObstacle[],
  radius: number
): LocationId | null {
  let nearest: LocationId | null = null;
  let nearestDistance = radius;

  for (const obstacle of obstacles) {
    if (obstacle.id === "cv-mailbox") continue;
    const distance = Math.hypot(position.x - obstacle.x, position.z - obstacle.z);
    if (distance <= nearestDistance) {
      nearest = obstacle.id;
      nearestDistance = distance;
    }
  }

  return nearest;
}

export function approachPoint(building: WalkPoint, from: WalkPoint): WalkPoint {
  const dx = from.x - building.x;
  const dz = from.z - building.z;
  const distance = Math.hypot(dx, dz) || 1;
  const standOff = Math.min(ENTER_RADIUS - 0.25, Math.max(BUILDING_RADIUS + 0.35, distance));
  return clampToIsland({
    x: building.x + (dx / distance) * standOff,
    z: building.z + (dz / distance) * standOff,
  });
}

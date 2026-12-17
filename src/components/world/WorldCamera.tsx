"use client";

import { useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { WalkPoint } from "@/lib/walk";

const EYE_HEIGHT = 1.58;
const LOOK_DISTANCE = 6;
const REVEAL_SECONDS = 1.6;

type WorldCameraProps = {
  player: RefObject<(WalkPoint & { yaw: number }) | null>;
  resetTrigger: number;
};

export default function WorldCamera({ player, resetTrigger }: WorldCameraProps) {
  const { camera } = useThree();
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const revealRef = useRef(0);
  const resetRef = useRef(resetTrigger);

  useFrame((_, delta) => {
    const current = player.current;
    if (!current) return;

    if (resetTrigger !== resetRef.current) {
      resetRef.current = resetTrigger;
      revealRef.current = 0;
    }

    revealRef.current = Math.min(REVEAL_SECONDS, revealRef.current + Math.min(delta, 0.05));
    const reveal = revealRef.current / REVEAL_SECONDS;
    const eased = 1 - (1 - reveal) * (1 - reveal);

    const yaw = current.yaw;
    const eyeX = current.x;
    const eyeZ = current.z;
    const lookX = current.x + Math.sin(yaw) * LOOK_DISTANCE;
    const lookZ = current.z - Math.cos(yaw) * LOOK_DISTANCE;

    const overviewX = current.x - Math.sin(yaw) * 10;
    const overviewZ = current.z + Math.cos(yaw) * 10;

    desiredPosition.current.set(
      THREE.MathUtils.lerp(overviewX, eyeX, eased),
      THREE.MathUtils.lerp(8.5, EYE_HEIGHT, eased),
      THREE.MathUtils.lerp(overviewZ, eyeZ, eased)
    );
    desiredTarget.current.set(lookX, THREE.MathUtils.lerp(1.2, EYE_HEIGHT, eased), lookZ);

    const follow = reveal < 1 ? 1 - Math.exp(-3.4 * Math.min(delta, 0.05)) : 1;
    camera.position.lerp(desiredPosition.current, follow);
    camera.lookAt(desiredTarget.current);
  });

  return null;
}

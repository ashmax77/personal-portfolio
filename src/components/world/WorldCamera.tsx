"use client";

import { useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { WalkPoint } from "@/lib/walk";

type WorldCameraProps = {
  player: RefObject<(WalkPoint & { yaw: number }) | null>;
  panelOpen: boolean;
};

export default function WorldCamera({ player, panelOpen }: WorldCameraProps) {
  const { camera } = useThree();
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const current = player.current;
    if (!current) return;

    const back = panelOpen ? 11.5 : 13.2;
    const height = panelOpen ? 8.4 : 9.6;
    const side = panelOpen ? -3.2 : 0;
    const yaw = current.yaw;
    const offsetX = -Math.sin(yaw) * back + Math.cos(yaw) * side;
    const offsetZ = Math.cos(yaw) * back - Math.sin(yaw) * side;

    desiredPosition.current.set(current.x + offsetX, height, current.z + offsetZ);
    desiredTarget.current.set(current.x, 1.15, current.z);

    const step = 1 - Math.exp(-4.2 * Math.min(delta, 0.05));
    camera.position.lerp(desiredPosition.current, step);
    camera.lookAt(desiredTarget.current);
  });

  return null;
}

"use client";

import { useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { WalkPoint } from "@/lib/walk";

const EYE_HEIGHT = 1.58;
const LOOK_DISTANCE = 6;
const REVEAL_SECONDS = 1.6;

type WorldCameraProps = {
  player: RefObject<(WalkPoint & { yaw: number; moving?: boolean }) | null>;
  resetTrigger: number;
  animate?: boolean;
  focusPoint?: [number, number, number] | null;
};

export default function WorldCamera({
  player,
  resetTrigger,
  animate = true,
  focusPoint = null,
}: WorldCameraProps) {
  const { camera } = useThree();
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const focusVecRef = useRef(new THREE.Vector3());
  const revealRef = useRef(0);
  const resetRef = useRef(resetTrigger);
  const initializedRef = useRef(false);
  const smoothXRef = useRef(0);
  const smoothZRef = useRef(0);
  const smoothYawRef = useRef(0);
  const rollRef = useRef(0);
  const bobPhaseRef = useRef(0);
  const bobAmountRef = useRef(0);
  const focusBlendRef = useRef(0);

  useFrame((state, delta) => {
    const current = player.current;
    if (!current) return;

    const dt = Math.min(delta, 0.05);

    if (!initializedRef.current || resetTrigger !== resetRef.current) {
      initializedRef.current = true;
      resetRef.current = resetTrigger;
      revealRef.current = 0;
      smoothXRef.current = current.x;
      smoothZRef.current = current.z;
      smoothYawRef.current = current.yaw;
      rollRef.current = 0;
      bobPhaseRef.current = 0;
      bobAmountRef.current = 0;
      focusBlendRef.current = 0;
    }

    revealRef.current = Math.min(REVEAL_SECONDS, revealRef.current + dt);
    const reveal = revealRef.current / REVEAL_SECONDS;
    const eased = 1 - (1 - reveal) * (1 - reveal);

    // Exponential position and shortest-arc yaw damping.
    const posAlpha = 1 - Math.exp(-14 * dt);
    smoothXRef.current = THREE.MathUtils.lerp(smoothXRef.current, current.x, posAlpha);
    smoothZRef.current = THREE.MathUtils.lerp(smoothZRef.current, current.z, posAlpha);

    const yawDiff = Math.atan2(
      Math.sin(current.yaw - smoothYawRef.current),
      Math.cos(current.yaw - smoothYawRef.current)
    );
    const yawAlpha = 1 - Math.exp(-11 * dt);
    smoothYawRef.current += yawDiff * yawAlpha;
    const yaw = smoothYawRef.current;

    const isMoving = Boolean(current.moving);
    const canAnimateMotion = animate && reveal >= 0.95;

    // Natural stride bob and idle breathing, strictly gated on animate.
    const targetBob = canAnimateMotion && isMoving ? 1 : 0;
    bobAmountRef.current = THREE.MathUtils.lerp(
      bobAmountRef.current,
      targetBob,
      1 - Math.exp(-8 * dt)
    );
    if (!animate) {
      bobAmountRef.current = 0;
    }
    if (canAnimateMotion) {
      bobPhaseRef.current += dt * (isMoving ? 9.5 : 1.6);
    }

    const bobY = canAnimateMotion
      ? bobAmountRef.current * Math.sin(bobPhaseRef.current) * 0.02 +
        (1 - bobAmountRef.current) * Math.sin(state.clock.elapsedTime * 1.5) * 0.005
      : 0;
    const bobSway = canAnimateMotion
      ? bobAmountRef.current * Math.cos(bobPhaseRef.current * 0.5) * 0.01
      : 0;

    // Horizontal right vector is (cos(yaw), 0, sin(yaw)).
    const eyeX = smoothXRef.current + Math.cos(yaw) * bobSway;
    const eyeY = EYE_HEIGHT + bobY;
    const eyeZ = smoothZRef.current + Math.sin(yaw) * bobSway;

    // Subtle yaw-invariant view-axis turn bank.
    const targetRoll = canAnimateMotion
      ? THREE.MathUtils.clamp(-yawDiff * 0.018, -0.012, 0.012)
      : 0;
    rollRef.current = THREE.MathUtils.lerp(rollRef.current, targetRoll, 1 - Math.exp(-8 * dt));
    if (!animate || Math.abs(rollRef.current) < 0.0001) {
      camera.up.set(0, 1, 0);
    } else {
      const sinRoll = Math.sin(rollRef.current);
      const cosRoll = Math.cos(rollRef.current);
      camera.up.set(Math.cos(yaw) * sinRoll, cosRoll, Math.sin(yaw) * sinRoll);
    }

    const overviewX = smoothXRef.current - Math.sin(yaw) * 10;
    const overviewZ = smoothZRef.current + Math.cos(yaw) * 10;

    desiredPosition.current.set(
      THREE.MathUtils.lerp(overviewX, eyeX, eased),
      THREE.MathUtils.lerp(8.5, eyeY, eased),
      THREE.MathUtils.lerp(overviewZ, eyeZ, eased)
    );

    const lookX = eyeX + Math.sin(yaw) * LOOK_DISTANCE;
    const lookY = THREE.MathUtils.lerp(1.2, EYE_HEIGHT + bobY * 0.45, eased);
    const lookZ = eyeZ - Math.cos(yaw) * LOOK_DISTANCE;
    desiredTarget.current.set(lookX, lookY, lookZ);

    // Gentle look-at framing toward the open panel target while stationary.
    if (focusPoint && !isMoving && reveal >= 0.95) {
      focusVecRef.current.set(focusPoint[0], focusPoint[1], focusPoint[2]);
      focusBlendRef.current = THREE.MathUtils.lerp(
        focusBlendRef.current,
        0.3,
        1 - Math.exp(-5 * dt)
      );
    } else {
      focusBlendRef.current = THREE.MathUtils.lerp(
        focusBlendRef.current,
        0,
        1 - Math.exp(-7 * dt)
      );
    }
    if (focusBlendRef.current > 0.001) {
      desiredTarget.current.lerp(focusVecRef.current, focusBlendRef.current);
    }

    const follow = reveal < 1 ? 1 - Math.exp(-3.4 * dt) : 1;
    camera.position.lerp(desiredPosition.current, follow);
    camera.lookAt(desiredTarget.current);
  });

  return null;
}

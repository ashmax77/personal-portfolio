"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

type WalkableManProps = {
  moving: boolean;
  animate: boolean;
};

export default function WalkableMan({ moving, animate }: WalkableManProps) {
  const bodyRef = useRef<Group>(null);
  const leftLegRef = useRef<Group>(null);
  const rightLegRef = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!bodyRef.current || !leftLegRef.current || !rightLegRef.current) return;
    const t = clock.getElapsedTime();
    const stride = animate && moving ? Math.sin(t * 10) : 0;
    bodyRef.current.position.y = animate && moving ? Math.abs(Math.sin(t * 10)) * 0.05 : 0;
    leftLegRef.current.rotation.x = stride * 0.55;
    rightLegRef.current.rotation.x = -stride * 0.55;
  });

  return (
    <group ref={bodyRef}>
      <mesh position={[0, 0.92, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.42, 4, 8]} />
        <meshStandardMaterial color="#123047" metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.42, 0]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#E8C7A8" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.52, 0.02]} castShadow>
        <sphereGeometry args={[0.185, 12, 8, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
        <meshStandardMaterial color="#0B1B2B" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.98, 0.2]}>
        <boxGeometry args={[0.28, 0.08, 0.04]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.3, 0.95, 0]} rotation={[0, 0, 0.2]} castShadow>
        <capsuleGeometry args={[0.06, 0.32, 3, 6]} />
        <meshStandardMaterial color="#1B3A52" roughness={0.5} />
      </mesh>
      <mesh position={[0.3, 0.95, 0]} rotation={[0, 0, -0.2]} castShadow>
        <capsuleGeometry args={[0.06, 0.32, 3, 6]} />
        <meshStandardMaterial color="#1B3A52" roughness={0.5} />
      </mesh>
      <group ref={leftLegRef} position={[-0.1, 0.62, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.34, 3, 6]} />
          <meshStandardMaterial color="#0F2740" roughness={0.55} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.1, 0.62, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.34, 3, 6]} />
          <meshStandardMaterial color="#0F2740" roughness={0.55} />
        </mesh>
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.28, 0.4, 20]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

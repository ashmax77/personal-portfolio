"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import LandmarkLabel from "./LandmarkLabel";
import { MAILBOX } from "@/lib/mailbox";

type CvMailboxProps = {
  selected: boolean;
  animate: boolean;
  onSelect: () => void;
};

export default function CvMailbox({ selected, animate, onSelect }: CvMailboxProps) {
  const [hovered, setHovered] = useState(false);
  const flagRef = useRef<THREE.Mesh>(null);
  const active = hovered || selected;

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  useFrame(({ clock }) => {
    if (!animate || !flagRef.current) return;
    flagRef.current.rotation.z = -0.18 + Math.sin(clock.getElapsedTime() * 2.4) * 0.08;
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect();
  };

  return (
    <group position={[MAILBOX.x, 0, MAILBOX.z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[0.82, 1.02, 32]} />
        <meshBasicMaterial
          color={selected ? "#10B981" : "#F8FAFC"}
          transparent
          opacity={active ? 0.9 : 0.28}
        />
      </mesh>

      <group
        scale={hovered ? 1.05 : 1}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 2.1, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.28, 0.34, 0.16, 10]} />
          <meshStandardMaterial color="#334155" roughness={0.7} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.95, 8]} />
          <meshStandardMaterial color="#64748B" roughness={0.45} metalness={0.4} />
        </mesh>
        <mesh position={[0, 1.22, 0]} castShadow>
          <boxGeometry args={[0.72, 0.48, 0.42]} />
          <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.35} />
        </mesh>
        <mesh position={[0, 1.48, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.72, 12, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#0F172A" roughness={0.35} metalness={0.45} />
        </mesh>
        <mesh position={[0, 1.18, 0.22]}>
          <boxGeometry args={[0.28, 0.08, 0.03]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
        </mesh>
        <mesh ref={flagRef} position={[0.4, 1.42, 0]} castShadow>
          <boxGeometry args={[0.04, 0.28, 0.16]} />
          <meshStandardMaterial
            color={active ? "#22D3EE" : "#F43F5E"}
            emissive={active ? "#22D3EE" : "#9F1239"}
            emissiveIntensity={active ? 0.45 : 0.18}
          />
        </mesh>
      </group>

      <LandmarkLabel
        position={[0, 2.35, 0]}
        text="MAILBOX · ROLE CVs"
        active={active}
        accentColor="#F8FAFC"
        scale={[2.35, 0.46, 1]}
      />
    </group>
  );
}

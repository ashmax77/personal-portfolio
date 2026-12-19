"use client";

import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { destinations } from "@/lib/destinations";
import { SPAWN } from "@/lib/walk";
import type { TimeOfDay } from "./WorldAtmosphere";

const DARK_METAL = "#0F172A";
const SLATE_FRAME = "#1E293B";
const TRIM_METAL = "#475569";

export function EntrancePortal({
  yaw = 0,
  offset = 1.42,
  width = 1.18,
  accent,
  active,
}: {
  yaw?: number;
  offset?: number;
  width?: number;
  accent: string;
  active: boolean;
}) {
  const innerWidth = Math.max(0.72, width - 0.26);

  return (
    <group rotation={[0, yaw, 0]}>
      <group position={[0, 0, offset]}>
        {/* Threshold welcome mat */}
        <mesh position={[0, 0.02, 0.24]} receiveShadow>
          <boxGeometry args={[width + 0.16, 0.04, 0.48]} />
          <meshStandardMaterial color={SLATE_FRAME} metalness={0.45} roughness={0.6} />
        </mesh>

        {/* Beveled doorframe */}
        <RoundedBox args={[width, 1.82, 0.16]} radius={0.04} smoothness={2} position={[0, 0.91, 0]}>
          <meshStandardMaterial color={DARK_METAL} metalness={0.65} roughness={0.3} />
        </RoundedBox>

        {/* Warm interior studio doorway glow */}
        <mesh position={[0, 0.86, 0.086]}>
          <planeGeometry args={[innerWidth, 1.56]} />
          <meshStandardMaterial
            color="#FEF3C7"
            emissive={active ? accent : "#FDE68A"}
            emissiveIntensity={active ? 0.95 : 0.55}
            roughness={0.25}
          />
        </mesh>

        {/* Center glass seam */}
        <mesh position={[0, 0.86, 0.092]}>
          <boxGeometry args={[0.035, 1.58, 0.02]} />
          <meshStandardMaterial color={DARK_METAL} metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Vertical accent sidelights */}
        {[-width / 2 + 0.05, width / 2 - 0.05].map((x) => (
          <mesh key={x} position={[x, 0.88, 0.09]}>
            <boxGeometry args={[0.045, 1.48, 0.02]} />
            <meshStandardMaterial
              color={accent}
              emissive={accent}
              emissiveIntensity={active ? 1.3 : 0.65}
            />
          </mesh>
        ))}

        {/* Overhead header bar & glowing callsign plaque */}
        <mesh position={[0, 1.82, 0.06]}>
          <boxGeometry args={[width + 0.14, 0.12, 0.24]} />
          <meshStandardMaterial color={TRIM_METAL} metalness={0.65} roughness={0.32} />
        </mesh>
        <mesh position={[0, 1.54, 0.1]}>
          <boxGeometry args={[innerWidth * 0.72, 0.1, 0.03]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={active ? 1.35 : 0.7}
          />
        </mesh>
      </group>
    </group>
  );
}

export function HoloWorkstation({
  position,
  rotationY = 0,
  accent,
  active,
  animate,
}: {
  position: [number, number, number];
  rotationY?: number;
  accent: string;
  active: boolean;
  animate: boolean;
}) {
  const screenGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!animate || !screenGroupRef.current) return;
    screenGroupRef.current.position.y = 1.06 + Math.sin(clock.getElapsedTime() * 2.1 + position[0]) * 0.025;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Twin legs */}
      {[-0.32, 0.32].map((x) => (
        <mesh key={x} position={[x, 0.36, 0]}>
          <boxGeometry args={[0.06, 0.72, 0.32]} />
          <meshStandardMaterial color={DARK_METAL} metalness={0.6} roughness={0.35} />
        </mesh>
      ))}
      {/* Cantilevered tabletop */}
      <RoundedBox args={[0.84, 0.055, 0.42]} radius={0.018} smoothness={2} position={[0, 0.72, 0]}>
        <meshStandardMaterial color={SLATE_FRAME} metalness={0.55} roughness={0.38} />
      </RoundedBox>
      {/* Keyboard/trackpad strip */}
      <mesh position={[0, 0.755, 0.08]}>
        <boxGeometry args={[0.42, 0.015, 0.14]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={active ? 0.65 : 0.25}
        />
      </mesh>
      {/* Floating dual holographic displays */}
      <group ref={screenGroupRef} position={[0, 1.06, -0.06]}>
        <mesh position={[-0.19, 0, 0.02]} rotation={[0, 0.18, 0]}>
          <boxGeometry args={[0.34, 0.22, 0.018]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={active ? 1.1 : 0.6}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh position={[0.19, 0.02, 0.02]} rotation={[0, -0.18, 0]}>
          <boxGeometry args={[0.32, 0.2, 0.018]} />
          <meshStandardMaterial
            color="#BAE6FD"
            emissive={accent}
            emissiveIntensity={active ? 0.95 : 0.5}
            transparent
            opacity={0.72}
          />
        </mesh>
      </group>
    </group>
  );
}

export function PrototypeBench({
  position,
  rotationY = 0,
  accent,
  active,
  animate,
}: {
  position: [number, number, number];
  rotationY?: number;
  accent: string;
  active: boolean;
  animate: boolean;
}) {
  const holoRef = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (!animate || !holoRef.current) return;
    holoRef.current.rotation.y += Math.min(delta, 0.05) * 0.85;
    holoRef.current.position.y = 1.18 + Math.sin(clock.getElapsedTime() * 2.2) * 0.04;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.26, 0.34, 0.68, 8]} />
        <meshStandardMaterial color={DARK_METAL} metalness={0.55} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <cylinderGeometry args={[0.48, 0.44, 0.08, 8]} />
        <meshStandardMaterial color={SLATE_FRAME} metalness={0.5} roughness={0.38} />
      </mesh>
      {/* Projector pad */}
      <mesh position={[0, 0.73, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.32, 24]} />
        <meshBasicMaterial color={accent} transparent opacity={active ? 0.9 : 0.5} />
      </mesh>
      {/* Floating wireframe prototype */}
      <group ref={holoRef} position={[0, 1.18, 0]}>
        <mesh>
          <icosahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={active ? 1.1 : 0.65}
            wireframe
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[0.32, 0.018, 6, 20]} />
          <meshStandardMaterial color="#E0F2FE" emissive={accent} emissiveIntensity={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export function ServerRackBay({
  position,
  rotationY = 0,
  accent,
  active,
}: {
  position: [number, number, number];
  rotationY?: number;
  accent: string;
  active: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox args={[0.52, 1.35, 0.36]} radius={0.03} smoothness={2} position={[0, 0.675, 0]}>
        <meshStandardMaterial color={DARK_METAL} metalness={0.65} roughness={0.32} />
      </RoundedBox>
      {/* Glass front plate */}
      <mesh position={[0, 0.68, 0.185]}>
        <boxGeometry args={[0.42, 1.18, 0.02]} />
        <meshStandardMaterial color="#0B1220" metalness={0.7} roughness={0.18} />
      </mesh>
      {/* Horizontal status LED strips */}
      {[0.28, 0.48, 0.68, 0.88, 1.08].map((y, idx) => (
        <mesh key={y} position={[0, y, 0.2]}>
          <boxGeometry args={[0.32, 0.045, 0.015]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? accent : "#34D399"}
            emissive={idx % 2 === 0 ? accent : "#10B981"}
            emissiveIntensity={active ? 1.3 : 0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

export function StudyPodium({
  position,
  rotationY = 0,
  accent,
  active,
}: {
  position: [number, number, number];
  rotationY?: number;
  accent: string;
  active: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lectern/terminal */}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[0.24, 0.92, 0.2]} />
        <meshStandardMaterial color={DARK_METAL} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.95, 0.04]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[0.42, 0.04, 0.28]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={active ? 0.9 : 0.45}
        />
      </mesh>
      {/* Companion low-poly planter */}
      <group position={[0.36, 0, -0.04]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[0.34, 0.28, 0.34]} />
          <meshStandardMaterial color={SLATE_FRAME} roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <dodecahedronGeometry args={[0.19, 0]} />
          <meshStandardMaterial color="#2A7243" roughness={0.82} flatShading />
        </mesh>
      </group>
    </group>
  );
}

export function ShowcasePedestal({
  position,
  accent,
  active,
  animate,
}: {
  position: [number, number, number];
  accent: string;
  active: boolean;
  animate: boolean;
}) {
  const emblemRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    if (!animate || !emblemRef.current) return;
    emblemRef.current.rotation.y += Math.min(delta, 0.05) * 1.1;
    emblemRef.current.position.y = 1.12 + Math.sin(clock.getElapsedTime() * 2.5 + position[0]) * 0.04;
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.39, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.78, 8]} />
        <meshStandardMaterial color={DARK_METAL} metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.05, 8]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={active ? 1.0 : 0.45}
        />
      </mesh>
      <mesh ref={emblemRef} position={[0, 1.12, 0]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={active ? 1.35 : 0.75}
          metalness={0.45}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

const PERIMETER_PLANTERS: Array<[number, number, number]> = [
  [-9.2, 0, -9.2],
  [9.5, 0, -9.4],
  [13.2, 0, -2.5],
  [-13.2, 0, 5.2],
  [7.2, 0, 11.8],
  [-7.5, 0, 11.2],
];

const CHEVRON_Z_POSITIONS = [8.4, 7.3, 6.2];

export function CampusGroundDetails({
  timeOfDay,
  animate,
}: {
  timeOfDay: TimeOfDay;
  animate: boolean;
}) {
  const isNight = timeOfDay === "night";
  const ringRef = useRef<THREE.Mesh>(null);
  const chevronGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!animate) return;
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (isNight ? 0.68 : 0.45) + Math.sin(t * 2.2) * 0.18;
    }
    if (chevronGroupRef.current) {
      chevronGroupRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        const wave = Math.sin(t * 3.0 - idx * 0.9);
        mat.opacity = (isNight ? 0.42 : 0.3) + (wave * 0.5 + 0.5) * 0.4;
      });
    }
  });

  return (
    <group>
      {/* Spawn Arrival Pad at (0, 0.02, 10.2) */}
      <group position={[SPAWN.x, 0.02, SPAWN.z]}>
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <cylinderGeometry args={[1.55, 1.65, 0.04, 24]} />
          <meshStandardMaterial color={SLATE_FRAME} metalness={0.45} roughness={0.55} />
        </mesh>
        <mesh ref={ringRef} position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.25, 1.36, 32]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={isNight ? 0.68 : 0.45} />
        </mesh>
        <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.44, 24]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={isNight ? 0.5 : 0.32} />
        </mesh>
      </group>

      {/* Directional chevron guide strips pointing north (-Z) toward Developer HQ */}
      <group ref={chevronGroupRef}>
        {CHEVRON_Z_POSITIONS.map((z) => (
          <mesh key={z} position={[0, 0.056, z]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.26, 0.38, 3, 1, Math.PI / 6, (Math.PI * 2) / 3]} />
            <meshBasicMaterial color="#00F0FF" transparent opacity={isNight ? 0.5 : 0.32} />
          </mesh>
        ))}
      </group>

      {/* Central plaza glowing accent ring */}
      <mesh position={[0, 0.057, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.34, 3.44, 48]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={isNight ? 0.45 : 0.28} />
      </mesh>

      {/* Dark-slate curb borders along radial walkways */}
      {destinations
        .filter((d) => d.id !== "developer-hq")
        .map((dest) => {
          const [x, , z] = dest.coordinates;
          const length = Math.hypot(x, z);
          const angle = Math.atan2(x, z);
          return (
            <group
              key={`trim-${dest.id}`}
              position={[x / 2, 0.053, z / 2]}
              rotation={[0, angle, 0]}
            >
              {[-0.64, 0.64].map((sideX) => (
                <mesh key={sideX} position={[sideX, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.12, length]} />
                  <meshStandardMaterial color={SLATE_FRAME} roughness={0.65} />
                </mesh>
              ))}
            </group>
          );
        })}

      {/* Perimeter greenery planters (safely clear of buildings, spawn, and mailbox) */}
      {PERIMETER_PLANTERS.map(([x, y, z]) => (
        <group key={`${x},${z}`} position={[x, y, z]}>
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.62, 0.7, 0.32, 8]} />
            <meshStandardMaterial color={SLATE_FRAME} roughness={0.8} flatShading />
          </mesh>
          <mesh position={[0, 0.44, 0]} castShadow>
            <dodecahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color="#1E5634" roughness={0.82} flatShading />
          </mesh>
          <mesh position={[0.28, 0.36, 0.18]} castShadow>
            <dodecahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#2A7243" roughness={0.82} flatShading />
          </mesh>
          <mesh position={[-0.24, 0.34, -0.16]} castShadow>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#34D399" roughness={0.8} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import { destinations } from "@/lib/destinations";
import {
  BUILDING_RADIUS,
  ENTER_RADIUS,
  SPAWN,
  approachPoint,
  turnYaw,
  nearestBuilding,
  stepToward,
  stepWalk,
  type WalkInput,
  type WalkObstacle,
  type WalkPoint,
} from "@/lib/walk";
import type { LocationId } from "@/types/portfolio";
import WorldAtmosphere, { type TimeOfDay } from "./WorldAtmosphere";
import WorldCamera from "./WorldCamera";
import WorldErrorBoundary from "./WorldErrorBoundary";
import WorldLocations from "./WorldLocations";
import WorldModel, { MODEL_URL } from "./WorldModel";
import CvMailbox from "./CvMailbox";
import { CampusGroundDetails } from "./WorkspaceProps";
import { MAILBOX, isNearMailbox, mailboxObstacle } from "@/lib/mailbox";

export type PlayerPose = WalkPoint & { yaw: number; moving: boolean };

type WorldCanvasProps = {
  selectedId: LocationId | null;
  resetTrigger: number;
  timeOfDay: TimeOfDay;
  ecoMode: boolean;
  inputRef: RefObject<WalkInput>;
  targetRef: RefObject<LocationId | null>;
  playerRef: RefObject<PlayerPose>;
  onNearby: (id: LocationId | null) => void;
  onMailboxNearby: (near: boolean) => void;
  onSelect: (id: LocationId) => void;
  onMailboxSelect: () => void;
  mailboxSelected: boolean;
  onReady: () => void;
};

const NIGHT_LIGHTING = {
  sky: new THREE.Color("#060A12"),
  fogNear: 28,
  fogFar: 78,
  ambient: 0.5,
  hemiSky: new THREE.Color("#BAE6FD"),
  hemiGround: new THREE.Color("#1E293B"),
  hemiIntensity: 0.55,
  dirColor: new THREE.Color("#E0F2FE"),
  dirIntensity: 1.35,
  dirPos: new THREE.Vector3(10, 18, 8),
  exposure: 1.05,
} as const;

const DAY_LIGHTING = {
  sky: new THREE.Color("#8ECAE6"),
  fogNear: 36,
  fogFar: 96,
  ambient: 0.72,
  hemiSky: new THREE.Color("#E0F2FE"),
  hemiGround: new THREE.Color("#334155"),
  hemiIntensity: 0.85,
  dirColor: new THREE.Color("#FFFBEB"),
  dirIntensity: 2.1,
  dirPos: new THREE.Vector3(16, 22, 12),
  exposure: 1.15,
} as const;

function SceneLightingRig({ timeOfDay, animate }: { timeOfDay: TimeOfDay; animate: boolean }) {
  const bgRef = useRef<THREE.Color>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const dirRef = useRef<THREE.DirectionalLight>(null);
  const initializedRef = useRef(false);

  useFrame((state, delta) => {
    const target = timeOfDay === "night" ? NIGHT_LIGHTING : DAY_LIGHTING;
    const dt = Math.min(delta, 0.05);
    const alpha = !initializedRef.current || !animate ? 1 : 1 - Math.exp(-4.2 * dt);
    initializedRef.current = true;

    bgRef.current?.lerp(target.sky, alpha);
    if (fogRef.current) {
      fogRef.current.color.lerp(target.sky, alpha);
      fogRef.current.near = THREE.MathUtils.lerp(fogRef.current.near, target.fogNear, alpha);
      fogRef.current.far = THREE.MathUtils.lerp(fogRef.current.far, target.fogFar, alpha);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        target.ambient,
        alpha
      );
    }
    if (hemiRef.current) {
      hemiRef.current.color.lerp(target.hemiSky, alpha);
      hemiRef.current.groundColor.lerp(target.hemiGround, alpha);
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        hemiRef.current.intensity,
        target.hemiIntensity,
        alpha
      );
    }
    if (dirRef.current) {
      dirRef.current.color.lerp(target.dirColor, alpha);
      dirRef.current.intensity = THREE.MathUtils.lerp(
        dirRef.current.intensity,
        target.dirIntensity,
        alpha
      );
      dirRef.current.position.lerp(target.dirPos, alpha);
    }
    state.gl.toneMappingExposure = THREE.MathUtils.lerp(
      state.gl.toneMappingExposure,
      target.exposure,
      alpha
    );
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={["#060A12"]} />
      <fog ref={fogRef} attach="fog" args={["#060A12", 28, 78]} />
      <ambientLight ref={ambientRef} intensity={0.5} />
      <hemisphereLight ref={hemiRef} args={["#BAE6FD", "#1E293B", 0.55]} />
      <directionalLight
        ref={dirRef}
        castShadow
        position={[10, 18, 8]}
        intensity={1.35}
        color="#E0F2FE"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={2}
        shadow-camera-far={50}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
      />
    </>
  );
}

const TREES: Array<[number, number, number]> = [
  [-12, 0, -2],
  [-11, 0, 2.5],
  [-4, 0, -11.5],
  [4.5, 0, -11],
  [12, 0, -7],
  [12.5, 0, 2],
  [3, 0, 12],
  [-3.5, 0, 11.5],
  [-11.5, 0, 9.5],
  [11.5, 0, 9.5],
];

const ROCKS: Array<[number, number, number]> = [
  [4.2, 0, -2.2],
  [-4.4, 0, -6.5],
  [-10.5, 0, -8.5],
  [10.2, 0, -8.2],
  [0.5, 0, 9.8],
];

function Island() {
  return (
    <group>
      {/* Coastal stone/sand shoreline ring */}
      <mesh position={[0, -0.45, 0]} receiveShadow>
        <cylinderGeometry args={[16.8, 17.2, 0.45, 28]} />
        <meshStandardMaterial color="#6B7280" roughness={0.92} flatShading />
      </mesh>
      {/* Main grass plateau */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <cylinderGeometry args={[16.0, 16.3, 0.42, 28]} />
        <meshStandardMaterial color="#1F4D38" roughness={0.9} flatShading />
      </mesh>
      {/* Inner terraced lawn */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[11.2, 11.6, 0.08, 28]} />
        <meshStandardMaterial color="#276344" roughness={0.86} flatShading />
      </mesh>
      {/* Rock underside */}
      <mesh position={[0, -2.1, 0]} castShadow>
        <cylinderGeometry args={[16.5, 9.5, 3.1, 20]} />
        <meshStandardMaterial color="#2A241F" roughness={0.95} flatShading />
      </mesh>
      {/* Shore cuts so the island reads less like a disc */}
      {[
        [12.4, 6.2, 2.4],
        [-13.1, -3.4, 2.8],
        [4.8, -13.6, 2.2],
        [-6.2, 12.8, 2.5],
      ].map(([x, z, scale]) => (
        <mesh key={`${x},${z}`} position={[x, -0.55, z]} scale={[scale, 0.7, scale * 0.72]} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#4B5563" roughness={0.9} flatShading />
        </mesh>
      ))}
      {/* Central plaza disc */}
      <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.4, 32]} />
        <meshStandardMaterial color="#1E293B" metalness={0.35} roughness={0.55} />
      </mesh>

      {/* Walkways radiating from Developer HQ */}
      {destinations
        .filter((d) => d.id !== "developer-hq")
        .map((dest) => {
          const [x, , z] = dest.coordinates;
          const length = Math.hypot(x, z);
          const angle = Math.atan2(x, z);
          return (
            <mesh
              key={dest.id}
              position={[x / 2, 0.052, z / 2]}
              rotation={[-Math.PI / 2, 0, angle]}
            >
              <planeGeometry args={[1.15, length]} />
              <meshStandardMaterial color="#475569" roughness={0.7} />
            </mesh>
          );
        })}
    </group>
  );
}

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 0.76, 6]} />
        <meshStandardMaterial color="#5C4033" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow>
        <coneGeometry args={[0.72, 1.0, 7]} />
        <meshStandardMaterial color="#163E28" roughness={0.82} flatShading />
      </mesh>
      <mesh position={[0, 1.48, 0]} castShadow>
        <coneGeometry args={[0.56, 0.9, 7]} />
        <meshStandardMaterial color="#1E5634" roughness={0.82} flatShading />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow>
        <coneGeometry args={[0.38, 0.75, 7]} />
        <meshStandardMaterial color="#2A6B40" roughness={0.8} flatShading />
      </mesh>
    </group>
  );
}

function Rock({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]}>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color="#64748B" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0.34, 0.12, 0.16]} scale={0.62}>
        <dodecahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#475569" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function ProceduralCampus({
  selectedId,
  timeOfDay,
  animate,
  onSelect,
}: {
  selectedId: LocationId | null;
  timeOfDay: TimeOfDay;
  animate: boolean;
  onSelect: (id: LocationId) => void;
}) {
  return (
    <>
      <Island />
      <CampusGroundDetails timeOfDay={timeOfDay} animate={animate} />
      {TREES.map((position, index) => (
        <Tree key={position.join(",")} position={position} scale={0.82 + (index % 4) * 0.12} />
      ))}
      {ROCKS.map((position) => (
        <Rock key={position.join(",")} position={position} />
      ))}
      <WorldLocations selectedId={selectedId} animate={animate} onSelect={onSelect} />
    </>
  );
}

const OBSTACLES: WalkObstacle[] = [
  ...destinations.map((destination) => ({
    id: destination.id,
    x: destination.coordinates[0],
    z: destination.coordinates[2],
    radius: BUILDING_RADIUS,
  })),
  mailboxObstacle,
];

function Walker({
  resetTrigger,
  inputRef,
  targetRef,
  playerRef,
  onNearby,
  onMailboxNearby,
}: {
  resetTrigger: number;
  inputRef: RefObject<WalkInput>;
  targetRef: RefObject<LocationId | null>;
  playerRef: RefObject<PlayerPose>;
  onNearby: (id: LocationId | null) => void;
  onMailboxNearby: (near: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const nearbyRef = useRef<LocationId | null>(null);
  const mailboxNearbyRef = useRef(false);
  const resetRef = useRef(resetTrigger);
  useFrame((_, delta) => {
    const player = playerRef.current;
    if (!player) return;

    if (resetTrigger !== resetRef.current) {
      resetRef.current = resetTrigger;
      player.x = SPAWN.x;
      player.z = SPAWN.z;
      player.yaw = 0;
      player.moving = false;
      targetRef.current = null;
    }

    const dt = Math.min(delta, 0.05);
    const targetId = targetRef.current;
    if (targetId) {
      const destination = destinations.find((item) => item.id === targetId);
      if (destination) {
        const target = approachPoint(
          { x: destination.coordinates[0], z: destination.coordinates[2] },
          player
        );
        const stepped = stepToward(player, target, dt, OBSTACLES);
        player.x = stepped.x;
        player.z = stepped.z;
        player.yaw = stepped.yaw;
        player.moving = stepped.moving;
        if (stepped.arrived) targetRef.current = null;
      }
    } else {
      const input = inputRef.current ?? { x: 0, z: 0 };
      player.yaw = turnYaw(player.yaw, input.x, dt);
      const stepped = stepWalk(player, { x: 0, z: input.z }, player.yaw, dt, OBSTACLES);
      player.x = stepped.x;
      player.z = stepped.z;
      player.moving = stepped.moving;
    }

    if (groupRef.current) {
      groupRef.current.position.set(player.x, 0, player.z);
      groupRef.current.rotation.y = player.yaw;
    }
    const buildingNearby = nearestBuilding(player, OBSTACLES, ENTER_RADIUS);
    const mailboxDistance = Math.hypot(player.x - mailboxObstacle.x, player.z - mailboxObstacle.z);
    const mailboxNearby = isNearMailbox(player);
    const building = buildingNearby
      ? destinations.find((destination) => destination.id === buildingNearby)
      : null;
    const buildingDistance = building
      ? Math.hypot(player.x - building.coordinates[0], player.z - building.coordinates[2])
      : Number.POSITIVE_INFINITY;
    const preferMailbox = mailboxNearby && mailboxDistance <= buildingDistance;
    const nearby = preferMailbox ? null : buildingNearby;
    if (nearby !== nearbyRef.current) {
      nearbyRef.current = nearby;
      onNearby(nearby);
    }
    if (preferMailbox !== mailboxNearbyRef.current) {
      mailboxNearbyRef.current = preferMailbox;
      onMailboxNearby(preferMailbox);
    }
  });

  return <group ref={groupRef} position={[SPAWN.x, 0, SPAWN.z]} />;
}

export default function WorldCanvas({
  selectedId,
  resetTrigger,
  timeOfDay,
  ecoMode,
  inputRef,
  targetRef,
  playerRef,
  onNearby,
  onMailboxNearby,
  onSelect,
  onMailboxSelect,
  mailboxSelected,
  onReady,
}: WorldCanvasProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hasCustomModel, setHasCustomModel] = useState(false);
  const cleanupContextListeners = useRef<(() => void) | null>(null);
  const cameraPlayer = useMemo(() => playerRef, [playerRef]);

  const shouldAnimate = !prefersReducedMotion && !ecoMode;
  const focusPoint = useMemo<[number, number, number] | null>(() => {
    if (mailboxSelected) {
      return [MAILBOX.x, 1.35, MAILBOX.z];
    }
    if (selectedId) {
      const destination = destinations.find((item) => item.id === selectedId);
      if (destination) {
        return [destination.coordinates[0], 1.6, destination.coordinates[2]];
      }
    }
    return null;
  }, [mailboxSelected, selectedId]);
  const isNight = timeOfDay === "night";

  useEffect(() => {
    return () => {
      cleanupContextListeners.current?.();
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch(MODEL_URL, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasCustomModel(true);
      })
      .catch(() => {
        // Keep procedural campus fallback when no GLB is present.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Canvas
      className="touch-none"
      shadows
      camera={{ position: [SPAWN.x, 8.5, SPAWN.z + 10], fov: 68, near: 0.08, far: 200 }}
      dpr={[1, 1.5]}
      frameloop="always"
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl, invalidate }) => {
        const canvas = gl.domElement;
        const handleLost = (event: Event) => {
          event.preventDefault();
        };
        const handleRestored = () => {
          invalidate();
        };
        canvas.addEventListener("webglcontextlost", handleLost);
        canvas.addEventListener("webglcontextrestored", handleRestored);
        cleanupContextListeners.current = () => {
          canvas.removeEventListener("webglcontextlost", handleLost);
          canvas.removeEventListener("webglcontextrestored", handleRestored);
        };

        requestAnimationFrame(() => onReady());
      }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <SceneLightingRig timeOfDay={timeOfDay} animate={shouldAnimate} />

      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={isNight ? 1.2 : 1.8}
          color={isNight ? "#38BDF8" : "#FEF3C7"}
          position={[0, 12, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={18}
        />
        <Lightformer
          form="rect"
          intensity={isNight ? 0.8 : 1.4}
          color="#BAE6FD"
          position={[-14, 6, -10]}
          scale={[10, 4, 1]}
        />
      </Environment>

      <WorldAtmosphere timeOfDay={timeOfDay} animate={shouldAnimate} />
      <ContactShadows position={[0, 0.015, 0]} opacity={0.35} scale={34} blur={2} far={6} frames={1} />

      {hasCustomModel ? (
        <WorldErrorBoundary onError={() => setHasCustomModel(false)}>
          <Suspense
            fallback={
              <ProceduralCampus
                selectedId={selectedId}
                timeOfDay={timeOfDay}
                animate={shouldAnimate}
                onSelect={onSelect}
              />
            }
          >
            <WorldModel onSelect={onSelect} />
          </Suspense>
        </WorldErrorBoundary>
      ) : (
        <ProceduralCampus
          selectedId={selectedId}
          timeOfDay={timeOfDay}
          animate={shouldAnimate}
          onSelect={onSelect}
        />
      )}

      <CvMailbox selected={mailboxSelected} animate={shouldAnimate} onSelect={onMailboxSelect} />

      <Walker
        resetTrigger={resetTrigger}
        inputRef={inputRef}
        targetRef={targetRef}
        playerRef={playerRef}
        onNearby={onNearby}
        onMailboxNearby={onMailboxNearby}
      />
      <WorldCamera
        player={cameraPlayer}
        resetTrigger={resetTrigger}
        animate={shouldAnimate}
        focusPoint={focusPoint}
      />
    </Canvas>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { destinations } from "@/lib/destinations";
import { CREATURE_MODELS } from "@/lib/modelManifest";
import CustomGLBAsset from "./CustomGLBAsset";
import WorldErrorBoundary from "./WorldErrorBoundary";

export type TimeOfDay = "night" | "day";

type WorldAtmosphereProps = {
  timeOfDay: TimeOfDay;
  animate: boolean;
};

const WATER_NIGHT_DEEP = new THREE.Color("#0A1F3C");
const WATER_DAY_DEEP = new THREE.Color("#0369A1");
const WATER_NIGHT_CREST = new THREE.Color("#0E7490");
const WATER_DAY_CREST = new THREE.Color("#38BDF8");
const WATER_NIGHT_FOAM = new THREE.Color("#7DD3FC");
const WATER_DAY_FOAM = new THREE.Color("#F0F9FF");

const WATER_VERTEX_SHADER = `
  uniform float uTime;
  varying float vElevation;
  varying vec2 vWorldPos;

  void main() {
    vec3 pos = position;
    float waveA = sin(pos.x * 0.22 + uTime * 1.1) * cos(pos.y * 0.18 + uTime * 0.85);
    float waveB = sin((pos.x + pos.y) * 0.12 - uTime * 0.65);
    float elevation = (waveA * 0.18) + (waveB * 0.1);
    pos.z += elevation;
    vElevation = elevation;
    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WATER_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uCrestColor;
  uniform vec3 uFoamColor;
  varying float vElevation;
  varying vec2 vWorldPos;

  void main() {
    float dist = length(vWorldPos);
    float angle = atan(vWorldPos.y, vWorldPos.x);

    float mixFactor = clamp((vElevation + 0.28) / 0.56, 0.0, 1.0);
    vec3 color = mix(uDeepColor, uCrestColor, mixFactor);

    float shimmer = smoothstep(0.68, 0.98, mixFactor) * (0.26 + 0.14 * sin(dist * 1.4 - uTime * 2.2));
    color = mix(color, uFoamColor, shimmer);

    float coastWave = sin(angle * 7.0 + uTime * 1.3) * 0.28 + cos(angle * 11.0 - uTime * 0.9) * 0.18;
    float shoreDist = dist + coastWave;
    float primaryFoam = smoothstep(15.6, 17.15, shoreDist) * (1.0 - smoothstep(17.3, 18.45, shoreDist));
    float ripplePhase = sin((shoreDist - 17.2) * 3.4 - uTime * 2.4);
    float outerRipples = smoothstep(0.35, 0.92, ripplePhase)
      * smoothstep(17.0, 17.6, shoreDist)
      * (1.0 - smoothstep(18.2, 19.8, shoreDist))
      * 0.55;
    float foamMask = clamp(primaryFoam * 0.84 + outerRipples, 0.0, 1.0);

    color = mix(color, uFoamColor, foamMask);
    float alpha = mix(0.88, 0.97, foamMask);
    gl_FragColor = vec4(color, alpha);
  }
`;

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function StylizedWater({ timeOfDay, animate }: WorldAtmosphereProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const initializedRef = useRef(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color("#0A1F3C") },
      uCrestColor: { value: new THREE.Color("#0E7490") },
      uFoamColor: { value: new THREE.Color("#7DD3FC") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    const dt = Math.min(delta, 0.05);
    if (animate) {
      materialRef.current.uniforms.uTime.value += dt;
    }

    const isNight = timeOfDay === "night";
    const targetDeep = isNight ? WATER_NIGHT_DEEP : WATER_DAY_DEEP;
    const targetCrest = isNight ? WATER_NIGHT_CREST : WATER_DAY_CREST;
    const targetFoam = isNight ? WATER_NIGHT_FOAM : WATER_DAY_FOAM;
    const alpha = !initializedRef.current || !animate ? 1 : 1 - Math.exp(-4.0 * dt);
    initializedRef.current = true;

    (materialRef.current.uniforms.uDeepColor.value as THREE.Color).lerp(targetDeep, alpha);
    (materialRef.current.uniforms.uCrestColor.value as THREE.Color).lerp(targetCrest, alpha);
    (materialRef.current.uniforms.uFoamColor.value as THREE.Color).lerp(targetFoam, alpha);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.85, 0]}>
      <planeGeometry args={[120, 120, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={WATER_VERTEX_SHADER}
        fragmentShader={WATER_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

function FloatingSpores({
  count = 160,
  timeOfDay,
  animate,
}: {
  count?: number;
  timeOfDay: TimeOfDay;
  animate: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededValue(i * 3 + 1) - 0.5) * 34;
      pos[i * 3 + 1] = 0.4 + seededValue(i * 3 + 2) * 6.5;
      pos[i * 3 + 2] = (seededValue(i * 3 + 3) - 0.5) * 34;
      spd[i] = 0.25 + seededValue(i * 3 + 4) * 0.45;
    }
    return [pos, spd];
  }, [count]);

  useFrame((_, delta) => {
    if (!animate || !pointsRef.current) return;
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const step = Math.min(delta, 0.05);

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * step;
      if (arr[i * 3 + 1] > 7.2) {
        arr[i * 3 + 1] = 0.4;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        color={timeOfDay === "night" ? "#38BDF8" : "#FDE68A"}
        transparent
        opacity={timeOfDay === "night" ? 0.72 : 0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function WalkwayLamps({ timeOfDay, animate }: WorldAtmosphereProps) {
  const emitterRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const poolRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([]);
  const initializedRef = useRef(false);

  const bollards = useMemo(() => {
    return destinations
      .filter((d) => d.id !== "developer-hq")
      .map((d) => {
        const [x, , z] = d.coordinates;
        const angle = Math.atan2(x, z);
        const bx = x * 0.52 - Math.cos(angle) * 0.82;
        const bz = z * 0.52 + Math.sin(angle) * 0.82;
        return {
          id: d.id,
          position: [bx, 0, bz] as [number, number, number],
          angle,
        };
      });
  }, []);

  const poolTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
      gradient.addColorStop(0, "rgba(186, 230, 253, 0.95)");
      gradient.addColorStop(0.38, "rgba(56, 189, 248, 0.48)");
      gradient.addColorStop(0.72, "rgba(14, 165, 233, 0.14)");
      gradient.addColorStop(1, "rgba(14, 165, 233, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, []);

  useEffect(() => {
    return () => {
      poolTexture.dispose();
    };
  }, [poolTexture]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = !initializedRef.current || !animate ? 1 : 1 - Math.exp(-4.0 * dt);
    initializedRef.current = true;

    const targetGlow = timeOfDay === "night" ? 1.8 : 0.22;
    const targetPoolOpacity = timeOfDay === "night" ? 0.48 : 0.04;

    for (let i = 0; i < bollards.length; i++) {
      const emitter = emitterRefs.current[i];
      if (emitter) {
        emitter.emissiveIntensity = THREE.MathUtils.lerp(
          emitter.emissiveIntensity,
          targetGlow,
          alpha
        );
      }
      const pool = poolRefs.current[i];
      if (pool) {
        pool.opacity = THREE.MathUtils.lerp(pool.opacity, targetPoolOpacity, alpha);
      }
    }
  });

  return (
    <group>
      {bollards.map((bollard, index) => (
        <group key={bollard.id} position={bollard.position}>
          {/* Base mounting flange */}
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.11, 0.13, 0.05, 8]} />
            <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Metallic bollard post */}
          <mesh position={[0, 0.39, 0]}>
            <cylinderGeometry args={[0.052, 0.068, 0.62, 8]} />
            <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
          </mesh>
          {/* Glowing lantern emitter core */}
          <mesh position={[0, 0.76, 0]}>
            <cylinderGeometry args={[0.046, 0.046, 0.15, 8]} />
            <meshStandardMaterial
              ref={(el) => {
                emitterRefs.current[index] = el;
              }}
              color="#BAE6FD"
              emissive="#38BDF8"
              emissiveIntensity={timeOfDay === "night" ? 1.8 : 0.22}
            />
          </mesh>
          {/* Hooded cap */}
          <mesh position={[0, 0.88, 0]}>
            <coneGeometry args={[0.14, 0.11, 8]} />
            <meshStandardMaterial color="#0F172A" metalness={0.72} roughness={0.28} />
          </mesh>
          {/* Underside reflector ring */}
          <mesh position={[0, 0.826, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.05, 0.125, 16]} />
            <meshBasicMaterial color="#38BDF8" side={THREE.DoubleSide} />
          </mesh>
          {/* Soft ground light-pool disc spilling onto adjacent walkway */}
          <mesh
            position={[Math.cos(bollard.angle) * 0.28, 0.056, -Math.sin(bollard.angle) * 0.28]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[1.35, 24]} />
            <meshBasicMaterial
              ref={(el) => {
                poolRefs.current[index] = el;
              }}
              map={poolTexture}
              transparent
              opacity={timeOfDay === "night" ? 0.48 : 0.04}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DriftingClouds({ timeOfDay, animate }: WorldAtmosphereProps) {
  const cloudsRef = useRef<THREE.Group>(null);
  const cloudColor = timeOfDay === "night" ? "#1E293B" : "#F1F5F9";

  useFrame(({ clock }, delta) => {
    if (!animate || !cloudsRef.current) return;
    const step = Math.min(delta, 0.05) * 0.45;
    const t = clock.getElapsedTime();
    cloudsRef.current.children.forEach((child, idx) => {
      child.position.x += step;
      child.position.y += Math.sin(t * 0.6 + idx * 1.5) * 0.0025;
      if (child.position.x > 26) child.position.x = -26;
    });
  });

  const clouds: Array<{ pos: [number, number, number]; scale: number }> = [
    { pos: [-14, 11, -12], scale: 1.1 },
    { pos: [4, 12.5, 10], scale: 0.9 },
    { pos: [16, 10.5, -5], scale: 1.25 },
  ];

  return (
    <group ref={cloudsRef}>
      {clouds.map((cloud, index) => (
        <group key={index} position={cloud.pos} scale={cloud.scale}>
          <mesh position={[0, 0, 0]}>
            <dodecahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color={cloudColor} flatShading transparent opacity={0.78} />
          </mesh>
          <mesh position={[1.05, -0.15, 0.2]}>
            <dodecahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color={cloudColor} flatShading transparent opacity={0.78} />
          </mesh>
          <mesh position={[-1.0, -0.2, -0.15]}>
            <dodecahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial color={cloudColor} flatShading transparent opacity={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const DRONE_WAYPOINTS: Array<[number, number, number]> = destinations.map((d) => [
  d.coordinates[0] + (d.id === "developer-hq" ? 2.4 : 0),
  4.8,
  d.coordinates[2] + (d.id === "developer-hq" ? 2.4 : 0),
]);

function CampusDrone({ animate }: { animate: boolean }) {
  const droneRef = useRef<THREE.Group>(null);
  const rotorsRef = useRef<THREE.Group>(null);
  const waypointIndexRef = useRef(0);
  const dwellTimerRef = useRef(0);
  const targetVec = useMemo(() => new THREE.Vector3(...DRONE_WAYPOINTS[0]), []);
  const directionVec = useMemo(() => new THREE.Vector3(), []);
  const [glbFailed, setGlbFailed] = useState(false);
  const droneSpec = CREATURE_MODELS.drone;
  const useCustomDrone = Boolean(droneSpec) && !glbFailed;

  useFrame(({ clock }, delta) => {
    if (!animate) return;
    const dt = Math.min(delta, 0.05);

    if (droneRef.current) {
      dwellTimerRef.current += dt;
      if (dwellTimerRef.current > 4.6) {
        dwellTimerRef.current = 0;
        waypointIndexRef.current = (waypointIndexRef.current + 1) % DRONE_WAYPOINTS.length;
        targetVec.set(...DRONE_WAYPOINTS[waypointIndexRef.current]);
      }

      const hoverY = targetVec.y + Math.sin(clock.getElapsedTime() * 2.4) * 0.24;
      directionVec.set(targetVec.x, hoverY, targetVec.z);

      const moveAlpha = 1 - Math.exp(-1.4 * dt);
      droneRef.current.position.lerp(directionVec, moveAlpha);

      const dx = targetVec.x - droneRef.current.position.x;
      const dz = targetVec.z - droneRef.current.position.z;
      if (dx * dx + dz * dz > 0.05) {
        const desiredYaw = Math.atan2(dx, dz);
        const currentYaw = droneRef.current.rotation.y;
        const diff = Math.atan2(Math.sin(desiredYaw - currentYaw), Math.cos(desiredYaw - currentYaw));
        droneRef.current.rotation.y += diff * (1 - Math.exp(-3.5 * dt));
      }
    }

    if (!useCustomDrone && rotorsRef.current) {
      const spin = dt * 18;
      for (const rotor of rotorsRef.current.children) {
        rotor.rotation.y += spin;
      }
    }
  });

  const armOffsets: Array<[number, number, number]> = [
    [0.24, 0.04, 0.24],
    [-0.24, 0.04, 0.24],
    [0.24, 0.04, -0.24],
    [-0.24, 0.04, -0.24],
  ];

  const proceduralDrone = (
    <>
      <mesh>
        <boxGeometry args={[0.28, 0.12, 0.34]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.68, 0.04, 0.06]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 4, 0]}>
        <boxGeometry args={[0.68, 0.04, 0.06]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} />
      </mesh>
      <group ref={rotorsRef}>
        {armOffsets.map((pos, i) => (
          <mesh key={i} position={pos}>
            <boxGeometry args={[0.24, 0.015, 0.04]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, -0.09, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.6} />
      </mesh>
    </>
  );

  return (
    <group ref={droneRef} position={[5.4, 3.9, 0]}>
      {useCustomDrone && droneSpec ? (
        <WorldErrorBoundary onError={() => setGlbFailed(true)}>
          <Suspense fallback={proceduralDrone}>
            <CustomGLBAsset spec={droneSpec} animate={animate} />
          </Suspense>
        </WorldErrorBoundary>
      ) : (
        proceduralDrone
      )}
    </group>
  );
}

function FlockingBirds({ timeOfDay, animate }: WorldAtmosphereProps) {
  const flockRef = useRef<THREE.Group>(null);
  const [glbFailed, setGlbFailed] = useState(false);
  const birdColor = timeOfDay === "night" ? "#94A3B8" : "#F8FAFC";
  const birdSpec = CREATURE_MODELS.bird;
  const useCustomBird = Boolean(birdSpec) && !glbFailed;

  const birdStateRef = useRef(
    [0, 1, 2, 3].map((idx) => ({
      target: new THREE.Vector3(
        (seededValue(idx * 7 + 1) - 0.5) * 24,
        6.8 + seededValue(idx * 7 + 2) * 3.0,
        (seededValue(idx * 7 + 3) - 0.5) * 24
      ),
      timer: idx * 1.1,
      step: idx + 1,
    }))
  );

  useFrame(({ clock }, delta) => {
    if (!animate || !flockRef.current) return;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    flockRef.current.children.forEach((bird, idx) => {
      const state = birdStateRef.current[idx];
      if (!state) return;

      state.timer += dt;
      if (state.timer > 4.2 + idx * 0.45) {
        state.timer = 0;
        state.step += 1;
        const seed = state.step * 17 + idx * 31;
        state.target.set(
          (seededValue(seed + 1) - 0.5) * 26,
          6.4 + seededValue(seed + 2) * 3.4,
          (seededValue(seed + 3) - 0.5) * 26
        );
      }

      const glideAlpha = 1 - Math.exp(-(0.75 + idx * 0.08) * dt);
      bird.position.lerp(state.target, glideAlpha);
      bird.position.y += Math.sin(t * 2.2 + idx) * 0.008;

      const dx = state.target.x - bird.position.x;
      const dz = state.target.z - bird.position.z;
      if (dx * dx + dz * dz > 0.08) {
        const desiredYaw = Math.atan2(dx, dz);
        const currentYaw = bird.rotation.y;
        const diff = Math.atan2(Math.sin(desiredYaw - currentYaw), Math.cos(desiredYaw - currentYaw));
        bird.rotation.y += diff * (1 - Math.exp(-3.0 * dt));
      }

      if (!useCustomBird) {
        const leftWing = bird.children[1];
        const rightWing = bird.children[2];
        const flap = Math.sin(t * 7.5 + idx * 2) * 0.55;
        if (leftWing) leftWing.rotation.z = flap;
        if (rightWing) rightWing.rotation.z = -flap;
      }
    });
  });

  const renderProceduralBird = () => (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.08, 0.36, 5]} />
        <meshStandardMaterial color={birdColor} flatShading />
      </mesh>
      <mesh position={[-0.18, 0, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.32, 0.025, 0.14]} />
        <meshStandardMaterial color={birdColor} flatShading />
      </mesh>
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.32, 0.025, 0.14]} />
        <meshStandardMaterial color={birdColor} flatShading />
      </mesh>
    </>
  );

  return (
    <group ref={flockRef}>
      {[0, 1, 2, 3].map((idx) => (
        <group key={idx} position={[10, 7.5, 0]}>
          {useCustomBird && birdSpec ? (
            <WorldErrorBoundary onError={() => setGlbFailed(true)}>
              <Suspense fallback={renderProceduralBird()}>
                <CustomGLBAsset spec={birdSpec} animate={animate} />
              </Suspense>
            </WorldErrorBoundary>
          ) : (
            renderProceduralBird()
          )}
        </group>
      ))}
    </group>
  );
}

export default function WorldAtmosphere({ timeOfDay, animate }: WorldAtmosphereProps) {
  return (
    <>
      {timeOfDay === "night" && (
        <Stars radius={55} depth={30} count={1400} factor={2.8} saturation={0.2} fade speed={0} />
      )}
      <StylizedWater timeOfDay={timeOfDay} animate={animate} />
      <FloatingSpores timeOfDay={timeOfDay} animate={animate} />
      <WalkwayLamps timeOfDay={timeOfDay} animate={animate} />
      <DriftingClouds timeOfDay={timeOfDay} animate={animate} />
      <CampusDrone animate={animate} />
      <FlockingBirds timeOfDay={timeOfDay} animate={animate} />
    </>
  );
}

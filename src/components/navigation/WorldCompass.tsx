"use client";

import { useEffect, useRef, type RefObject } from "react";
import { destinations } from "@/lib/destinations";
import { ENTER_RADIUS } from "@/lib/walk";
import { MAILBOX, MAILBOX_ENTER_RADIUS } from "@/lib/mailbox";
import type { PlayerPose } from "@/components/world/WorldCanvas";

type WorldCompassProps = {
  playerRef: RefObject<PlayerPose>;
};

type CompassTarget = {
  id: string;
  label: string;
  shortTag: string;
  x: number;
  z: number;
  color: string;
  approachRadius: number;
};

type DegreeTick = {
  deg: number;
  rad: number;
  label?: string;
  isCardinal: boolean;
};

const LOGICAL_WIDTH = 288;
const LOGICAL_HEIGHT = 42;
const HALF_SPAN = (95 * Math.PI) / 180;
const TRACK_PAD = 18;

const CARDINAL_LABELS: Record<number, string> = {
  0: "N",
  45: "NE",
  90: "E",
  135: "SE",
  180: "S",
  225: "SW",
  270: "W",
  315: "NW",
};

const DEGREE_TICKS: DegreeTick[] = Array.from({ length: 24 }, (_, idx) => {
  const deg = idx * 15;
  const label = CARDINAL_LABELS[deg];
  return {
    deg,
    rad: (deg * Math.PI) / 180,
    label,
    isCardinal: deg % 90 === 0,
  };
});

const COMPASS_TARGETS: CompassTarget[] = [
  ...destinations.map((d) => ({
    id: d.id,
    label: d.label.toUpperCase(),
    shortTag: d.shortCode.split("-")[0],
    x: d.coordinates[0],
    z: d.coordinates[2],
    color: d.accentColor,
    approachRadius: ENTER_RADIUS + 2.5,
  })),
  {
    id: "cv-mailbox",
    label: "CV MAILBOX",
    shortTag: "CV",
    x: MAILBOX.x,
    z: MAILBOX.z,
    color: "#38BDF8",
    approachRadius: MAILBOX_ENTER_RADIUS + 2.5,
  },
];

function wrapAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

export default function WorldCompass({ playerRef }: WorldCompassProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = LOGICAL_WIDTH * dpr;
      canvas.height = LOGICAL_HEIGHT * dpr;
    };
    resize();

    const lastPose = { x: Number.NaN, z: Number.NaN, yaw: Number.NaN };
    const handleResize = () => {
      resize();
      lastPose.x = Number.NaN;
    };
    window.addEventListener("resize", handleResize);

    const centerX = LOGICAL_WIDTH / 2;
    const trackHalfWidth = centerX - TRACK_PAD;
    const baselineY = 20;

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      const pose = playerRef.current;
      if (!pose) return;

      if (
        Math.abs(pose.x - lastPose.x) < 0.0005 &&
        Math.abs(pose.z - lastPose.z) < 0.0005 &&
        Math.abs(pose.yaw - lastPose.yaw) < 0.0005
      ) {
        return;
      }

      lastPose.x = pose.x;
      lastPose.z = pose.z;
      lastPose.yaw = pose.yaw;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // Subtle horizontal baseline.
      ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(TRACK_PAD, baselineY);
      ctx.lineTo(LOGICAL_WIDTH - TRACK_PAD, baselineY);
      ctx.stroke();

      // Center heading hairline and top caret.
      ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
      ctx.beginPath();
      ctx.moveTo(centerX, 9);
      ctx.lineTo(centerX, 26);
      ctx.stroke();

      ctx.fillStyle = "#22D3EE";
      ctx.beginPath();
      ctx.moveTo(centerX, 8);
      ctx.lineTo(centerX - 3.5, 3);
      ctx.lineTo(centerX + 3.5, 3);
      ctx.closePath();
      ctx.fill();

      // Cardinal, intercardinal, and 15-degree tick marks.
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const tick of DEGREE_TICKS) {
        const rel = wrapAngle(tick.rad - pose.yaw);
        if (Math.abs(rel) > HALF_SPAN) continue;

        const edgeRatio = Math.max(0, (Math.abs(rel) / HALF_SPAN - 0.72) / 0.28);
        const alpha = 1 - edgeRatio * edgeRatio;
        const tx = centerX + (rel / HALF_SPAN) * trackHalfWidth;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = tick.isCardinal
          ? "rgba(226, 232, 240, 0.65)"
          : tick.label
            ? "rgba(148, 163, 184, 0.45)"
            : "rgba(100, 116, 139, 0.3)";
        ctx.lineWidth = tick.isCardinal ? 1.2 : 1;
        const tickHalf = tick.isCardinal ? 3.5 : tick.label ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, baselineY - tickHalf);
        ctx.lineTo(tx, baselineY + tickHalf);
        ctx.stroke();

        if (tick.label) {
          ctx.font = tick.isCardinal
            ? "700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace"
            : "600 8px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillStyle =
            tick.label === "N" ? "#22D3EE" : tick.isCardinal ? "#E2E8F0" : "#64748B";
          ctx.fillText(tick.label, tx, 11.5);
        }
        ctx.restore();
      }

      // Landmark and CV mailbox blips + nearest approach telemetry.
      let nearestApproach: { label: string; color: string; dist: number } | null = null;
      for (const target of COMPASS_TARGETS) {
        const dx = target.x - pose.x;
        const dz = target.z - pose.z;
        const dist = Math.hypot(dx, dz);

        if (
          dist <= target.approachRadius &&
          (!nearestApproach || dist < nearestApproach.dist)
        ) {
          nearestApproach = { label: target.label, color: target.color, dist };
        }

        const bearing = Math.atan2(dx, -dz);
        const rel = wrapAngle(bearing - pose.yaw);
        if (Math.abs(rel) > HALF_SPAN) continue;

        const edgeRatio = Math.max(0, (Math.abs(rel) / HALF_SPAN - 0.72) / 0.28);
        const alpha = 1 - edgeRatio * edgeRatio;
        const bx = centerX + (rel / HALF_SPAN) * trackHalfWidth;
        const closeness = Math.max(0, Math.min(1, 1 - (dist - 2.5) / 14));
        const radius = 3.2 + closeness * 1.4;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = target.color;
        ctx.strokeStyle = "#060A12";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(bx, baselineY - radius);
        ctx.lineTo(bx + radius, baselineY);
        ctx.lineTo(bx, baselineY + radius);
        ctx.lineTo(bx - radius, baselineY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Bottom telemetry micro-readout.
      const headingDeg = String(
        Math.round(((((pose.yaw * 180) / Math.PI) % 360) + 360) % 360) % 360
      ).padStart(3, "0");

      ctx.font = "600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace";
      if (nearestApproach) {
        ctx.fillStyle = nearestApproach.color;
        ctx.fillText(
          `${headingDeg}° · ${nearestApproach.label} (${nearestApproach.dist.toFixed(1)}m)`,
          centerX,
          35
        );
      } else {
        ctx.fillStyle = "rgba(148, 163, 184, 0.88)";
        ctx.fillText(`${headingDeg}° · CAMPUS COMPASS`, centerX, 35);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [playerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-[6.25rem] z-20 -translate-x-1/2 sm:top-[7.75rem] xl:top-16"
    >
      <div className="hud-panel rounded-full px-2.5 py-1 shadow-lg">
        <canvas ref={canvasRef} className="block h-[38px] w-60 sm:h-[42px] sm:w-72" />
      </div>
    </div>
  );
}

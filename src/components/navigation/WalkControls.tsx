"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";

type Direction = "forward" | "back" | "left" | "right";

type WalkControlsProps = {
  onHold: (direction: Direction, pressed: boolean) => void;
};

type ActiveMap = Record<Direction, boolean>;

const EMPTY_ACTIVE: ActiveMap = {
  forward: false,
  back: false,
  left: false,
  right: false,
};

const BUTTONS = [
  { id: "forward", label: "Walk forward", icon: ChevronUp, className: "col-start-2" },
  { id: "left", label: "Turn left", icon: ChevronLeft, className: "col-start-1 row-start-2" },
  { id: "back", label: "Walk back", icon: ChevronDown, className: "col-start-2 row-start-2" },
  { id: "right", label: "Turn right", icon: ChevronRight, className: "col-start-3 row-start-2" },
] as const;

function mapKeyToDirection(key: string): Direction | null {
  const lower = key.toLowerCase();
  if (lower === "w" || lower === "arrowup") return "forward";
  if (lower === "s" || lower === "arrowdown") return "back";
  if (lower === "a" || lower === "arrowleft") return "left";
  if (lower === "d" || lower === "arrowright") return "right";
  return null;
}

export default function WalkControls({ onHold }: WalkControlsProps) {
  const [pointerActive, setPointerActive] = useState<ActiveMap>(EMPTY_ACTIVE);
  const [keyActive, setKeyActive] = useState<ActiveMap>(EMPTY_ACTIVE);
  const pointerDownRef = useRef<ActiveMap>({ ...EMPTY_ACTIVE });

  // Passively mirror WASD/Arrow state onto the D-pad without intercepting input.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent, pressed: boolean) => {
      const direction = mapKeyToDirection(event.key);
      if (!direction) return;
      setKeyActive((prev) =>
        prev[direction] === pressed ? prev : { ...prev, [direction]: pressed }
      );
    };
    const onDown = (event: KeyboardEvent) => handleKey(event, true);
    const onUp = (event: KeyboardEvent) => handleKey(event, false);
    const onBlur = () => setKeyActive({ ...EMPTY_ACTIVE });

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const releasePointer = (direction: Direction) => {
    if (!pointerDownRef.current[direction]) return;
    pointerDownRef.current[direction] = false;
    setPointerActive((prev) =>
      prev[direction] ? { ...prev, [direction]: false } : prev
    );
    onHold(direction, false);
  };

  return (
    <div
      className="pointer-events-auto grid grid-cols-3 gap-1.5"
      role="group"
      aria-label="Walk controls"
    >
      {BUTTONS.map((button) => {
        const Icon = button.icon;
        const isPressed = pointerActive[button.id] || keyActive[button.id];
        return (
          <button
            key={button.id}
            type="button"
            aria-label={button.label}
            aria-pressed={isPressed}
            className={`hud-panel flex h-11 w-11 select-none items-center justify-center rounded-xl transition-all duration-100 focus-visible:outline focus-visible:outline-cyan-400 ${
              isPressed
                ? "scale-95 border-cyan-300/80 bg-cyan-400/20 text-white shadow-[0_0_14px_rgba(34,211,238,0.35)]"
                : "text-cyan-100 hover:border-cyan-400/50 hover:text-white"
            } ${button.className}`}
            onPointerDown={(event) => {
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              pointerDownRef.current[button.id] = true;
              setPointerActive((prev) =>
                prev[button.id] ? prev : { ...prev, [button.id]: true }
              );
              onHold(button.id, true);
            }}
            onPointerUp={() => releasePointer(button.id)}
            onPointerCancel={() => releasePointer(button.id)}
            onLostPointerCapture={() => releasePointer(button.id)}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

"use client";

import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";

type WalkControlsProps = {
  onHold: (direction: "forward" | "back" | "left" | "right", pressed: boolean) => void;
};

const BUTTONS = [
  { id: "forward", label: "Walk forward", icon: ChevronUp, className: "col-start-2" },
  { id: "left", label: "Turn left", icon: ChevronLeft, className: "col-start-1 row-start-2" },
  { id: "back", label: "Walk back", icon: ChevronDown, className: "col-start-2 row-start-2" },
  { id: "right", label: "Turn right", icon: ChevronRight, className: "col-start-3 row-start-2" },
] as const;

export default function WalkControls({ onHold }: WalkControlsProps) {
  return (
    <div
      className="pointer-events-auto grid grid-cols-3 gap-1.5"
      role="group"
      aria-label="Walk controls"
    >
      {BUTTONS.map((button) => {
        const Icon = button.icon;
        return (
          <button
            key={button.id}
            type="button"
            aria-label={button.label}
            className={`hud-panel flex h-11 w-11 items-center justify-center rounded-xl text-cyan-100 ${button.className}`}
            onPointerDown={(event) => {
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              onHold(button.id, true);
            }}
            onPointerUp={() => onHold(button.id, false)}
            onPointerCancel={() => onHold(button.id, false)}
            onPointerLeave={() => onHold(button.id, false)}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { AlertTriangle, LayoutList, Play, SkipForward } from "lucide-react";
import BootHud from "@/components/onboarding/BootHud";
import { bootLines, bootReadyLine, bootWelcomeLine } from "@/content/boot";
import { DECRYPT_MS, bootProgress, revealedCharsAt, streamText } from "@/lib/bootDecrypt";
import { readBootMotionHint } from "@/lib/bootMotionHint";
import { withBasePath } from "@/lib/modelManifest";

const TOTAL_CHARS = bootLines.reduce((sum, line) => sum + line.length, 0);

type BootSequenceProps = {
  /** True once the 3D engine chunk has loaded and the WebGL context rendered its first frame. */
  worldReady: boolean;
  /** `null` while unknown, `false` when the browser cannot create a WebGL context. */
  webglSupported: boolean | null;
  /** Set when the 3D experience threw during loading. */
  worldError: boolean;
  onEnter: () => void;
  onClassicView: () => void;
};

const emptySubscribe = () => () => {};

function lineWindow(revealedChars: number) {
  if (revealedChars <= 0) {
    return { visibleCount: 1, revealed: 0, activeLine: bootLines[0] };
  }

  let remaining = revealedChars;
  let visibleCount = 0;
  let revealed = 0;

  for (const line of bootLines) {
    visibleCount += 1;
    if (remaining < line.length) {
      return { visibleCount, revealed: remaining, activeLine: line };
    }
    remaining -= line.length;
    revealed = line.length;
    if (remaining === 0) {
      return { visibleCount, revealed, activeLine: line };
    }
  }

  return {
    visibleCount: bootLines.length,
    revealed: bootLines[bootLines.length - 1].length,
    activeLine: bootLines[bootLines.length - 1],
  };
}

export default function BootSequence({
  worldReady,
  webglSupported,
  worldError,
  onEnter,
  onClassicView,
}: BootSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  // useReducedMotion() is null on the server and can be true on the client's first paint.
  const reduceMotion = hydrated && Boolean(prefersReducedMotion);
  const motionHint = useSyncExternalStore(emptySubscribe, readBootMotionHint, () => null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const enterButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!hydrated || reduceMotion) return;

    const start = performance.now();
    let frame = 0;
    let lastChars = -1;
    let lastTick = -1;

    const step = (now: number) => {
      const nextElapsed = Math.min(DECRYPT_MS, now - start);
      const nextChars = revealedCharsAt(nextElapsed, TOTAL_CHARS);
      const nextTick = Math.floor(nextElapsed / 56);
      const complete = nextElapsed >= DECRYPT_MS;

      if (nextChars !== lastChars || nextTick !== lastTick || complete) {
        lastChars = nextChars;
        lastTick = nextTick;
        setElapsedMs(nextElapsed);
      }

      if (!complete) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [hydrated, reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    void video.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setVideoFailed(true);
    });
  }, [reduceMotion]);

  const revealedChars = reduceMotion ? TOTAL_CHARS : revealedCharsAt(elapsedMs, TOTAL_CHARS);
  const streamTick = Math.floor(elapsedMs / 56);
  const windowState = lineWindow(reduceMotion ? TOTAL_CHARS : revealedChars);
  const visibleCount = hydrated || reduceMotion ? windowState.visibleCount : 0;
  const activeLine = windowState.activeLine;
  const revealed = reduceMotion ? activeLine.length : windowState.revealed;
  const linesComplete = revealedChars >= TOTAL_CHARS;
  const hasFailure = webglSupported === false || worldError;
  const systemReady = linesComplete && worldReady && !hasFailure;
  const decrypting = !systemReady && !hasFailure;

  useEffect(() => {
    if (systemReady) enterButtonRef.current?.focus();
  }, [systemReady]);

  const progress = bootProgress(revealedChars, TOTAL_CHARS, worldReady, linesComplete);

  return (
    <section
      aria-label="Ashen's World boot sequence"
      className="absolute inset-0 z-50 flex flex-col overflow-hidden p-4 sm:p-6"
    >
      <Image
        src="/images/boot-cipher-video.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {!videoFailed && (
        <video
          ref={videoRef}
          className="cipher-video absolute inset-0 h-full w-full object-cover"
          src={withBasePath("/videos/boot-cipher.mp4")}
          poster={withBasePath("/images/boot-cipher-video.jpg")}
          muted
          loop
          playsInline
          autoPlay
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      )}
      <div className="absolute inset-0 bg-[#040810]/34" />
      <div className="hud-scanlines pointer-events-none absolute inset-0" />
      <div
        className="cipher-scan pointer-events-none absolute inset-x-0 h-24"
        aria-hidden="true"
      />
      <BootHud ready={systemReady} sealed={hasFailure} />

      <div className="relative z-10 flex min-h-0 w-full flex-1 items-center justify-center overflow-y-auto">
        <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-300/30 bg-[#071018]/78 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-cyan-300/15 px-4 py-2.5">
          <p className="font-mono text-[11px] tracking-[0.22em] text-cyan-200/80">ASHEN://CIPHER</p>
          <button
            type="button"
            onClick={onEnter}
            disabled={hasFailure}
            className="inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline focus-visible:outline-cyan-400 disabled:pointer-events-none disabled:opacity-40"
          >
            Skip Intro
            <SkipForward className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <div
          className="min-h-[260px] space-y-2 px-5 py-5 font-mono text-sm sm:text-[15px]"
          role="log"
          aria-live="polite"
        >
          {bootLines.slice(0, visibleCount).map((line, index) => {
            const isActive = index === visibleCount - 1 && !linesComplete && !reduceMotion;
            const display = isActive ? streamText(line, revealed, streamTick) : line;
            const showOk = !isActive && (index < visibleCount - 1 || linesComplete);

            return (
              <p
                key={line}
                className={
                  index === 0
                    ? "cipher-line flex items-start justify-between gap-3 pb-2 font-semibold tracking-[0.16em] text-cyan-300"
                    : "cipher-line flex items-start justify-between gap-3 text-slate-300"
                }
              >
                <span>
                  <span className="mr-2 text-cyan-500/70" aria-hidden="true">
                    {index === 0 ? "#" : ">"}
                  </span>
                  {display}
                  {isActive && (
                    <span className="ml-1 inline-block animate-pulse text-cyan-300" aria-hidden="true">
                      _
                    </span>
                  )}
                </span>
                {showOk && (
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-emerald-400">
                    OK
                  </span>
                )}
              </p>
            );
          })}

          {linesComplete && !worldReady && !hasFailure && (
            <p className="text-slate-400">
              <span className="mr-2 text-cyan-500/70" aria-hidden="true">
                &gt;
              </span>
              awaiting world key
              <span className="ml-1 inline-block animate-pulse">_</span>
            </p>
          )}

          {systemReady && (
            <>
              <p className="flex items-start justify-between gap-3 pt-3 font-semibold tracking-wide text-emerald-400">
                <span>
                  <span className="mr-2 text-emerald-500/70" aria-hidden="true">
                    &gt;
                  </span>
                  {bootReadyLine}
                </span>
                <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-emerald-300">
                  OPEN
                </span>
              </p>
              <p className="pt-2 text-lg font-semibold text-slate-50 sm:text-xl">{bootWelcomeLine}</p>
            </>
          )}

          {hasFailure && (
            <div
              role="alert"
              className="mt-3 flex gap-3 rounded-lg border border-amber-400/30 bg-amber-500/10 p-3 text-amber-200"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="text-sm leading-relaxed">
                {webglSupported === false
                  ? "WebGL is unavailable on this device or browser. The 3D world cannot start, but the full portfolio is available in Classic View."
                  : "The 3D environment failed to load. You can continue in Classic View."}
              </p>
            </div>
          )}

          {visibleCount === 0 && !hasFailure && (
            <span className="inline-block animate-pulse text-cyan-300" aria-hidden="true">
              _
            </span>
          )}
        </div>

        <div className="space-y-4 border-t border-cyan-300/15 px-5 py-4">
          <div>
            <div className="mb-1.5 flex justify-between font-mono text-[11px] text-slate-400">
              <span>{hasFailure ? "CHANNEL SEALED" : systemReady ? "CHANNEL OPEN" : "DECRYPTING"}</span>
              <span>{hasFailure ? "--" : `${progress}%`}</span>
            </div>
            <div
              className="relative h-1.5 overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-label="World loading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hasFailure ? 0 : progress}
            >
              <div
                className={`cipher-progress-fill h-full rounded-full ${
                  hasFailure ? "bg-amber-400" : "bg-gradient-to-r from-sky-500 to-cyan-300"
                }`}
                style={{ width: `${hasFailure ? 100 : progress}%` }}
              />
              {decrypting && progress > 0 && (
                <div className="cipher-progress-scan pointer-events-none absolute inset-y-0 w-16" />
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={onClassicView}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600/60 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-400 hover:text-white focus-visible:outline focus-visible:outline-cyan-400"
            >
              <LayoutList className="h-4 w-4" aria-hidden="true" />
              Classic View
            </button>

            {!hasFailure && (
              <button
                ref={enterButtonRef}
                type="button"
                onClick={onEnter}
                disabled={!systemReady}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-40 ${
                  systemReady
                    ? "cipher-enter-ready border-cyan-200/80 bg-cyan-400/25 text-cyan-50"
                    : "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
                }`}
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Enter World
              </button>
            )}
          </div>
        </div>
        </div>
      </div>

      {motionHint && (
        <p className="relative z-10 mx-auto mt-3 w-full max-w-xl shrink-0 px-1 text-center font-mono text-[11px] leading-relaxed text-cyan-50 [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] sm:mt-4 sm:text-xs">
          To watch the video play, the letter stream, and the bar climb from 0 to 100:
          <br />
          {motionHint === "windows"
            ? "Open Windows Settings → Accessibility → Visual effects → Animation effects, and turn it on."
            : "Open System Settings → Accessibility → Motion → Reduce motion, and turn it off. On macOS Sequoia and earlier, use Accessibility → Display."}
        </p>
      )}
    </section>
  );
}

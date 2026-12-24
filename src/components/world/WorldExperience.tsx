"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Loader2 } from "lucide-react";
import BootSequence from "@/components/onboarding/BootSequence";
import WorldHUD from "@/components/navigation/WorldHUD";
import InformationPanel from "@/components/panels/InformationPanel";
import AboutPanelContent from "@/components/panels/AboutPanelContent";
import ProjectPanelContent from "@/components/panels/ProjectPanelContent";
import SkillPanelContent from "@/components/panels/SkillPanelContent";
import EducationPanelContent from "@/components/panels/EducationPanelContent";
import AchievementPanelContent from "@/components/panels/AchievementPanelContent";
import CommunicationPanelContent from "@/components/panels/CommunicationPanelContent";
import MailboxPanelContent from "@/components/panels/MailboxPanelContent";
import ClassicPortfolioView from "@/components/common/ClassicPortfolioView";
import WorldErrorBoundary from "@/components/world/WorldErrorBoundary";
import WorldMusic from "@/components/world/WorldMusic";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { destinations } from "@/lib/destinations";
import { playDiscoveryComplete, playPanelClose, playSelectChime } from "@/lib/sound";
import WalkControls from "@/components/navigation/WalkControls";
import type { WalkInput } from "@/lib/walk";
import { SPAWN } from "@/lib/walk";
import type { PlayerPose } from "@/components/world/WorldCanvas";
import type { LocationId } from "@/types/portfolio";
import type { TimeOfDay } from "@/components/world/WorldAtmosphere";

const WorldCanvas = dynamic(() => import("@/components/world/WorldCanvas"), {
  ssr: false,
  loading: () => null,
});

type View = "boot" | "world" | "classic";

export default function WorldExperience() {
  const webglSupported = useWebGLSupport();
  const [view, setView] = useState<View>("boot");
  const [worldReady, setWorldReady] = useState(false);
  const [worldError, setWorldError] = useState(false);
  const [selectedId, setSelectedId] = useState<LocationId | null>(null);
  const [mailboxOpen, setMailboxOpen] = useState(false);
  const [visitedIds, setVisitedIds] = useState<LocationId[]>([]);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("night");
  const [ecoMode, setEcoMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const inputRef = useRef<WalkInput>({ x: 0, z: 0 });
  const targetRef = useRef<LocationId | null>(null);
  const playerRef = useRef<PlayerPose>({ x: SPAWN.x, z: SPAWN.z, yaw: 0, moving: false });
  const keysRef = useRef({ forward: false, back: false, left: false, right: false });
  const classicScrollRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef<LocationId | null>(null);
  const mailboxDismissedRef = useRef(false);

  const selectDestination = useCallback(
    (id: LocationId) => {
      setMailboxOpen(false);
      mailboxDismissedRef.current = false;
      setSelectedId(id);
      setVisitedIds((prev) => {
        if (prev.includes(id)) {
          playSelectChime(soundEnabled);
          return prev;
        }
        const next = [...prev, id];
        if (next.length === destinations.length) {
          playDiscoveryComplete(soundEnabled);
        } else {
          playSelectChime(soundEnabled);
        }
        return next;
      });
    },
    [soundEnabled]
  );

  const handleReady = useCallback(() => setWorldReady(true), []);
  const handleError = useCallback(() => setWorldError(true), []);

  const syncInput = useCallback(() => {
    const keys = keysRef.current;
    inputRef.current = {
      x: Number(keys.right) - Number(keys.left),
      z: Number(keys.back) - Number(keys.forward),
    };
  }, []);

  const handleHold = useCallback(
    (direction: "forward" | "back" | "left" | "right", pressed: boolean) => {
      keysRef.current[direction] = pressed;
      targetRef.current = null;
      syncInput();
    },
    [syncInput]
  );

  const handleNearby = useCallback(
    (id: LocationId | null) => {
      if (!id) {
        dismissedRef.current = null;
        return;
      }
      if (dismissedRef.current === id) return;
      selectDestination(id);
    },
    [selectDestination]
  );

  const openMailbox = useCallback(() => {
    mailboxDismissedRef.current = false;
    setSelectedId(null);
    setMailboxOpen(true);
    playSelectChime(soundEnabled);
  }, [soundEnabled]);

  const handleMailboxNearby = useCallback(
    (near: boolean) => {
      if (!near) {
        mailboxDismissedRef.current = false;
        return;
      }
      if (mailboxDismissedRef.current) return;
      setSelectedId(null);
      setMailboxOpen(true);
    },
    []
  );

  const handleClosePanel = useCallback(() => {
    dismissedRef.current = selectedId;
    if (mailboxOpen) mailboxDismissedRef.current = true;
    setSelectedId(null);
    setMailboxOpen(false);
    playPanelClose(soundEnabled);
  }, [mailboxOpen, selectedId, soundEnabled]);

  const handleEnter = useCallback(() => {
    setView("world");
    setSoundEnabled(true);
  }, []);
  const handleClassic = useCallback(() => setView("classic"), []);
  const handleToggleTimeOfDay = useCallback(
    () => setTimeOfDay((prev) => (prev === "night" ? "day" : "night")),
    []
  );
  const handleToggleEcoMode = useCallback(() => setEcoMode((prev) => !prev), []);
  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playSelectChime(true);
      return next;
    });
  }, []);

  const handleResetCamera = useCallback(() => {
    setSelectedId(null);
    setMailboxOpen(false);
    dismissedRef.current = null;
    mailboxDismissedRef.current = false;
    targetRef.current = null;
    setResetTrigger((n) => n + 1);
    playPanelClose(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const clearKeys = () => {
      keysRef.current = { forward: false, back: false, left: false, right: false };
      syncInput();
    };

    if (view !== "world") {
      clearKeys();
      return;
    }

    const setKey = (event: KeyboardEvent, pressed: boolean) => {
      const key = event.key.toLowerCase();
      if (key === "w" || key === "arrowup") keysRef.current.forward = pressed;
      else if (key === "s" || key === "arrowdown") keysRef.current.back = pressed;
      else if (key === "a" || key === "arrowleft") keysRef.current.left = pressed;
      else if (key === "d" || key === "arrowright") keysRef.current.right = pressed;
      else return;
      event.preventDefault();
      targetRef.current = null;
      syncInput();
    };
    const down = (event: KeyboardEvent) => setKey(event, true);
    const up = (event: KeyboardEvent) => setKey(event, false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clearKeys);
      clearKeys();
    };
  }, [syncInput, view]);

  useEffect(() => {
    if (view !== "classic") return;

    const scroller = classicScrollRef.current;
    scroller?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (!scroller || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      // Native arrow scrolling only moves this overlay when focus is inside it.
      // Opening Classic View leaves focus on the page, so scroll the overlay directly.
      if (scroller.contains(document.activeElement)) return;

      const page = Math.max(40, Math.round(scroller.clientHeight * 0.9));
      if (event.key === "ArrowDown") scroller.scrollBy(0, 40);
      else if (event.key === "ArrowUp") scroller.scrollBy(0, -40);
      else if (event.key === "PageDown" || event.key === " ") scroller.scrollBy(0, page);
      else if (event.key === "PageUp") scroller.scrollBy(0, -page);
      else if (event.key === "Home") scroller.scrollTo(0, 0);
      else if (event.key === "End") scroller.scrollTo(0, scroller.scrollHeight);
      else return;

      event.preventDefault();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view]);

  const canRenderWorld = webglSupported === true && !worldError;
  const showBoot = view === "boot" || (view === "world" && worldError);
  const selectedDestination = destinations.find((d) => d.id === selectedId) ?? null;

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#060A12]">
      {canRenderWorld && (
        <div className="absolute inset-0" aria-hidden={view !== "world"}>
          <WorldErrorBoundary onError={handleError}>
            <WorldCanvas
              selectedId={selectedId}
              resetTrigger={resetTrigger}
              timeOfDay={timeOfDay}
              ecoMode={ecoMode}
              inputRef={inputRef}
              targetRef={targetRef}
              playerRef={playerRef}
              onNearby={handleNearby}
              onMailboxNearby={handleMailboxNearby}
              mailboxSelected={mailboxOpen}
              onMailboxSelect={openMailbox}
              onSelect={selectDestination}
              onReady={handleReady}
            />
          </WorldErrorBoundary>
        </div>
      )}

      <WorldMusic active={view === "world" && canRenderWorld && soundEnabled} />

      {view === "world" && canRenderWorld && (
        <>
          <WorldHUD
            playerRef={playerRef}
            visitedIds={visitedIds}
            timeOfDay={timeOfDay}
            ecoMode={ecoMode}
            soundEnabled={soundEnabled}
            onToggleTimeOfDay={handleToggleTimeOfDay}
            onToggleEcoMode={handleToggleEcoMode}
            onToggleSound={handleToggleSound}
            onResetCamera={handleResetCamera}
            onClassicView={handleClassic}
          />

          <div className="absolute bottom-20 right-3 z-20 sm:bottom-16 sm:right-5">
            <WalkControls onHold={handleHold} />
          </div>

          {!worldReady && (
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <p className="hud-panel inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs text-slate-300">
                <Loader2 className="h-4 w-4 animate-spin text-cyan-400" aria-hidden="true" />
                Loading 3D environment…
              </p>
            </div>
          )}
        </>
      )}

      <InformationPanel
        open={view === "world" && (selectedDestination !== null || mailboxOpen)}
        eyebrow={
          mailboxOpen
            ? "MAIL // ROLE CVs"
            : selectedDestination
              ? `${selectedDestination.shortCode} // ${selectedDestination.subtitle.toUpperCase()}`
              : ""
        }
        title={mailboxOpen ? "CV Mailbox" : (selectedDestination?.label ?? "")}
        subtitle={mailboxOpen ? "Pick a CV for the role you want" : selectedDestination?.subtitle}
        onClose={handleClosePanel}
      >
        {mailboxOpen && <MailboxPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "about" && <AboutPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "projects" && <ProjectPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "skills" && <SkillPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "education" && <EducationPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "achievements" && <AchievementPanelContent />}
        {!mailboxOpen && selectedDestination?.section === "contact" && <CommunicationPanelContent />}
      </InformationPanel>

      <AnimatePresence>
        {showBoot && (
          <motion.div
            key="boot"
            className="absolute inset-0 z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <BootSequence
              worldReady={worldReady}
              webglSupported={webglSupported}
              worldError={worldError}
              onEnter={handleEnter}
              onClassicView={handleClassic}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {view === "classic" && (
        <div
          ref={classicScrollRef}
          tabIndex={-1}
          aria-label="Classic View"
          className="absolute inset-0 z-[60] overflow-y-auto outline-none"
        >
          <ClassicPortfolioView
            onReturnToWorld={canRenderWorld ? () => setView(worldReady ? "world" : "boot") : undefined}
          />
        </div>
      )}
    </div>
  );
}

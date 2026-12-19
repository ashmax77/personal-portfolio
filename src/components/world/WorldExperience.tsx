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
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { destinations } from "@/lib/destinations";
import {
  playDiscoveryComplete,
  playPanelClose,
  playSelectChime,
  playTourStep,
} from "@/lib/sound";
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
  const [tourActive, setTourActive] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const inputRef = useRef<WalkInput>({ x: 0, z: 0 });
  const targetRef = useRef<LocationId | null>(null);
  const playerRef = useRef<PlayerPose>({ x: SPAWN.x, z: SPAWN.z, yaw: 0, moving: false });
  const keysRef = useRef({ forward: false, back: false, left: false, right: false });
  const dismissedRef = useRef<LocationId | null>(null);
  const mailboxDismissedRef = useRef(false);

  const selectDestination = useCallback(
    (id: LocationId, isTour = false) => {
      setMailboxOpen(false);
      mailboxDismissedRef.current = false;
      setSelectedId(id);
      setVisitedIds((prev) => {
        if (prev.includes(id)) {
          if (isTour) {
            playTourStep(soundEnabled);
          } else {
            playSelectChime(soundEnabled);
          }
          return prev;
        }
        const next = [...prev, id];
        if (next.length === destinations.length) {
          playDiscoveryComplete(soundEnabled);
        } else if (isTour) {
          playTourStep(soundEnabled);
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
    setTourActive(false);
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

  const handleWalkTo = useCallback((id: LocationId) => {
    dismissedRef.current = null;
    mailboxDismissedRef.current = false;
    setMailboxOpen(false);
    targetRef.current = id;
    setTourActive(false);
  }, []);

  const handleClosePanel = useCallback(() => {
    dismissedRef.current = selectedId;
    if (mailboxOpen) mailboxDismissedRef.current = true;
    setSelectedId(null);
    setMailboxOpen(false);
    setTourActive(false);
    playPanelClose(soundEnabled);
  }, [mailboxOpen, selectedId, soundEnabled]);

  const handleEnter = useCallback(() => setView("world"), []);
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

  const handleStartTour = useCallback(() => {
    setTourActive(true);
    setTourIndex(0);
    dismissedRef.current = null;
    mailboxDismissedRef.current = false;
    setMailboxOpen(false);
    targetRef.current = destinations[0].id;
  }, []);

  const handleTourStep = useCallback((direction: -1 | 1) => {
    setTourIndex((prev) => {
      const next = (prev + direction + destinations.length) % destinations.length;
      dismissedRef.current = null;
      mailboxDismissedRef.current = false;
      setMailboxOpen(false);
      targetRef.current = destinations[next].id;
      return next;
    });
  }, []);

  const handleExitTour = useCallback(() => {
    setTourActive(false);
  }, []);

  const handleResetCamera = useCallback(() => {
    setSelectedId(null);
    setMailboxOpen(false);
    setTourActive(false);
    dismissedRef.current = null;
    mailboxDismissedRef.current = false;
    targetRef.current = null;
    setResetTrigger((n) => n + 1);
    playPanelClose(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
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
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [syncInput]);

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
              onSelect={(id) => {
                setTourActive(false);
                selectDestination(id);
              }}
              onReady={handleReady}
            />
          </WorldErrorBoundary>
        </div>
      )}

      {view === "world" && canRenderWorld && (
        <>
          <WorldHUD
            playerRef={playerRef}
            selectedId={selectedId}
            visitedIds={visitedIds}
            timeOfDay={timeOfDay}
            ecoMode={ecoMode}
            soundEnabled={soundEnabled}
            tourActive={tourActive}
            tourIndex={tourIndex}
            onToggleTimeOfDay={handleToggleTimeOfDay}
            onToggleEcoMode={handleToggleEcoMode}
            onToggleSound={handleToggleSound}
            onStartTour={handleStartTour}
            onTourStep={handleTourStep}
            onExitTour={handleExitTour}
            onSelect={handleWalkTo}
            onResetCamera={handleResetCamera}
            onClassicView={handleClassic}
          />

          <div className="absolute bottom-36 right-3 z-20 sm:bottom-28 sm:right-5">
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
        <div className="absolute inset-0 z-[60] overflow-y-auto">
          <ClassicPortfolioView
            onReturnToWorld={canRenderWorld ? () => setView(worldReady ? "world" : "boot") : undefined}
          />
        </div>
      )}
    </div>
  );
}

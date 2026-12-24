"use client";

import { useEffect, useRef, useState } from "react";
import { WORLD_MUSIC_VOLUME, nextTrackIndex, worldMusicTracks } from "@/lib/worldMusic";
import { withBasePath } from "@/lib/modelManifest";

type WorldMusicProps = {
  active: boolean;
};

export default function WorldMusic({ active }: WorldMusicProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = WORLD_MUSIC_VOLUME;
    audio.src = withBasePath(worldMusicTracks[trackIndex]);

    if (!active) {
      audio.pause();
      return;
    }

    void audio.play().catch(() => {
      // Autoplay can still fail if the enter click did not unlock audio.
    });
  }, [active, trackIndex]);

  return (
    <audio
      ref={audioRef}
      preload="auto"
      aria-hidden="true"
      onEnded={() => setTrackIndex((current) => nextTrackIndex(current))}
    />
  );
}

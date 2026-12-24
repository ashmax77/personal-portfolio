export const worldMusicTracks = [
  "/audio/quiet-campus.mp3",
  "/audio/still-water.mp3",
  "/audio/soft-horizon.mp3",
] as const;

export const WORLD_MUSIC_VOLUME = 0.22;

export function nextTrackIndex(current: number, total = worldMusicTracks.length): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

const GLYPHS = "0123456789ABCDEF#$%*";

export const DECRYPT_MS = 7000;

export function revealedCharsAt(elapsedMs: number, totalChars: number, durationMs = DECRYPT_MS): number {
  if (totalChars <= 0 || elapsedMs <= 0) return 0;
  if (elapsedMs >= durationMs) return totalChars;
  return Math.floor((elapsedMs / durationMs) * totalChars);
}

export function streamText(source: string, revealed: number, tick: number): string {
  const safeReveal = Math.max(0, Math.min(revealed, source.length));
  if (safeReveal >= source.length) return source;

  const locked = source.slice(0, safeReveal);
  const next = source[safeReveal];
  if (next === " ") return `${locked} `;
  return `${locked}${GLYPHS[(tick + safeReveal * 7) % GLYPHS.length]}`;
}

export function bootProgress(
  revealedChars: number,
  totalChars: number,
  worldReady: boolean,
  streamComplete: boolean
): number {
  return Math.round(bootProgressWidth(revealedChars, totalChars, worldReady, streamComplete));
}

export function bootProgressWidth(
  _revealedChars: number,
  _totalChars: number,
  worldReady: boolean,
  streamComplete: boolean
): number {
  return streamComplete && worldReady ? 100 : 0;
}

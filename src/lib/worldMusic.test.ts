import assert from "node:assert/strict";
import test from "node:test";
import { nextTrackIndex, worldMusicTracks } from "./worldMusic.ts";

test("world music playlist uses only the calm ambient tracks", () => {
  assert.deepEqual(worldMusicTracks, [
    "/audio/quiet-campus.mp3",
    "/audio/still-water.mp3",
    "/audio/soft-horizon.mp3",
  ]);
});

test("playlist advances and wraps to the first track", () => {
  assert.equal(nextTrackIndex(0), 1);
  assert.equal(nextTrackIndex(2), 0);
});

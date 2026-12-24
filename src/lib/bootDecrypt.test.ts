import assert from "node:assert/strict";
import test from "node:test";
import { bootProgress, bootProgressWidth, revealedCharsAt, streamText } from "./bootDecrypt.ts";

test("stream shows only locked letters and one live glyph", () => {
  const partial = streamText("AB CD", 3, 3);
  assert.equal(partial.slice(0, 3), "AB ");
  assert.equal(partial.length, 4);
  assert.notEqual(partial[3], "C");
  assert.equal(streamText("A B", 1, 4), "A ");
  assert.equal(streamText("OPEN", 4, 4), "OPEN");
  assert.equal(streamText("OPEN", 0, 1).length, 1);
});

test("decrypt reveal finishes across a seven second clock", () => {
  assert.equal(revealedCharsAt(0, 100), 0);
  assert.equal(revealedCharsAt(3500, 100), 50);
  assert.equal(revealedCharsAt(7000, 100), 100);
  assert.equal(revealedCharsAt(8400, 100), 100);
});

test("progress stays at zero until the cipher stream is complete", () => {
  assert.equal(bootProgress(0, 100, false, false), 0);
  assert.equal(bootProgress(50, 100, false, false), 0);
  assert.equal(bootProgress(99, 100, true, false), 0);
  assert.equal(bootProgress(100, 100, false, true), 0);
  assert.equal(bootProgress(100, 100, true, true), 100);
});

test("progress bar width stays empty until decrypt finishes", () => {
  assert.equal(bootProgressWidth(0, 100, false, false), 0);
  assert.equal(bootProgressWidth(50, 100, true, false), 0);
  assert.equal(bootProgressWidth(100, 100, false, true), 0);
  assert.equal(bootProgressWidth(100, 100, true, true), 100);
});

import assert from "node:assert/strict";
import test from "node:test";
import { bootLines, bootReadyLine, bootWelcomeLine } from "./boot.ts";

test("boot log is the cryptographic unlock sequence", () => {
  assert.deepEqual(bootLines, [
    "ASHEN://CIPHER",
    "opening sealed channel...",
    "deriving session key  7F A2 19 C4",
    "verifying cipher hash...",
    "unlocking six sectors...",
  ]);
  assert.equal(bootReadyLine, "CHANNEL OPEN.");
  assert.equal(bootWelcomeLine, "The cipher is decrypted. Walk it yourself.");

  const serialized = [...bootLines, bootReadyLine, bootWelcomeLine].join("\n");
  assert.equal(serialized.includes("INITIALIZING ASHEN'S WORLD"), false);
  assert.equal(serialized.includes("Loading developer environment"), false);
  assert.equal(serialized.includes("Loading projects"), false);
  assert.equal(serialized.includes("Loading achievements"), false);
  assert.equal(serialized.includes("SYSTEM READY"), false);
});

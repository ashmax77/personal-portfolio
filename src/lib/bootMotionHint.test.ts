import assert from "node:assert/strict";
import test from "node:test";
import { bootMotionHint } from "./bootMotionHint.ts";

test("Windows computers get the Windows animation instruction", () => {
  assert.equal(
    bootMotionHint({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      platform: "Windows",
      maxTouchPoints: 0,
    }),
    "windows"
  );
});

test("Mac computers get the Mac motion instruction", () => {
  assert.equal(
    bootMotionHint({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
      platform: "MacIntel",
      maxTouchPoints: 0,
    }),
    "mac"
  );
});

test("phones and tablets get no animation instruction", () => {
  assert.equal(
    bootMotionHint({
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
      platform: "iPhone",
      maxTouchPoints: 5,
    }),
    null
  );
  assert.equal(
    bootMotionHint({
      userAgent:
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
      platform: "Linux armv8l",
      maxTouchPoints: 5,
    }),
    null
  );
  assert.equal(
    bootMotionHint({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
      platform: "MacIntel",
      maxTouchPoints: 5,
    }),
    null
  );
});

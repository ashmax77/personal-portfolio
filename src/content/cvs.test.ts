import assert from "node:assert/strict";
import test from "node:test";
import { roleCvs } from "./cvs.ts";

test("role CVs offer software, AI, and ML downloads", () => {
  assert.equal(roleCvs.length, 3);
  assert.deepEqual(
    roleCvs.map((cv) => cv.role),
    ["software", "ai", "ml"]
  );

  for (const cv of roleCvs) {
    assert.ok(cv.label.length > 0);
    assert.match(cv.href, /^\/cv\/.+\.pdf$/);
    assert.ok(cv.fileName.endsWith(".pdf"));
  }
});

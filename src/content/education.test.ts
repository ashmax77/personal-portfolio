import assert from "node:assert/strict";
import test from "node:test";
import { education } from "./education.ts";

test("Academy education matches the Moratuwa CV record", () => {
  assert.equal(education.length, 1);

  const item = education[0];
  assert.equal(item.institution, "Faculty of Information Technology, University of Moratuwa");
  assert.equal(item.degree, "BSc (Hons) Information Technology");
  assert.equal(item.field, "Information Technology");
  assert.equal(item.period, "2024 — Present");
  assert.equal(item.status, "in-progress");
  assert.equal(item.cgpa, "3.69/4.00");
  assert.deepEqual(item.highlights, []);
  assert.deepEqual(item.coursework, []);

  const serialized = JSON.stringify(item).toLowerCase();
  assert.equal(serialized.includes("garbo"), false);
  assert.equal(serialized.includes("2023"), false);
  assert.equal(serialized.includes("undergraduate computing program"), false);
  assert.equal(serialized.includes("software engineering / computer science"), false);
  assert.equal(serialized.includes("data structures"), false);
});

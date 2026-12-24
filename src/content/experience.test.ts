import assert from "node:assert/strict";
import test from "node:test";
import { experience } from "./experience.ts";

test("Communication Hub experience matches the CV roles", () => {
  assert.equal(experience.length, 2);
  assert.deepEqual(
    experience.map((item) => item.role),
    [
      "Team Leader & Full-Stack Contributor",
      "Member — IES Labs",
    ]
  );
  assert.equal(experience[0].organization, "Garbo Smart Waste Platform (Group Project)");
  assert.equal(experience[0].period, "2026");
  assert.match(experience[0].summary, /^Coordinated /);
  assert.equal(experience[0].summary.includes("Present"), false);
  assert.equal(experience[1].organization, "Faculty of IT, University of Moratuwa");
  assert.equal(experience[1].period, "2025 — Present");
  assert.match(experience[1].summary, /Faculty of IT/);
  assert.match(experience[1].summary, /engineering team/);

  const serialized = JSON.stringify(experience).toLowerCase();
  assert.equal(serialized.includes("independent software"), false);
  assert.equal(serialized.includes("618 5127"), false);
  assert.equal(serialized.includes("chaman@uom.lk"), false);
  assert.equal(serialized.includes("pavanpasidumh@gmail.com"), false);
});

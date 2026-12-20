import assert from "node:assert/strict";
import test from "node:test";
import { achievements, schoolAchievements } from "./achievements.ts";

test("Achievement Hall lists certificate placements and the participation certificate", () => {
  assert.equal(achievements.length, 6);
  assert.deepEqual(
    achievements.map((item) => item.title),
    [
      "4th Runner-Up — Mini Hackathon 2025",
      "Top 8 Finalist — OctWave 2.0",
      "Finalist — MoraXtreme 10.0",
      "Top 10 Finalist — GenZipher Hackathon",
      "Finalist — Devthon 3.0",
      "Participant — Inter University Hackathon 2025/26",
    ]
  );
  assert.deepEqual(
    achievements.map((item) => item.date),
    ["2025", "October 2025", "2025", "February 2026", "2026", "2025/26"]
  );
  assert.equal(achievements[5].category, "certification");
  assert.equal(
    achievements.slice(0, 5).every((item) => item.category === "competition"),
    true
  );

  const serialized = JSON.stringify(achievements);
  assert.match(serialized, /Insight AI/);
  assert.match(serialized, /Code Titans/);
  assert.match(serialized, /OCTAVE/);
  assert.match(serialized, /IEEE IAS Student Branch/);
  assert.match(serialized, /CSSL GenZ Chapter/);
  assert.match(serialized, /A Plus IIT/);
  assert.equal(achievements.some((item) => item.title === "Finalist — OctWave 2.0"), false);
  assert.equal(achievements.some((item) => item.title === "Finalist — GenZipher"), false);

  const lowered = serialized.toLowerCase();
  assert.equal(lowered.includes("garbo"), false);
  assert.equal(lowered.includes("ashen's world"), false);
  assert.equal(lowered.includes("self-directed"), false);
});

test("school achievements stay in their own list with certificate proofs", () => {
  assert.equal(schoolAchievements.length, 3);
  assert.deepEqual(
    schoolAchievements.map((item) => item.title),
    [
      "Participant — National Mathematics Olympiad 2016",
      "Participant — National Mathematics Olympiad 2017",
      "High Distinction — ANCQ 2019",
    ]
  );
  assert.deepEqual(
    schoolAchievements.map((item) => item.date),
    ["March 2016", "April 2017", "2019"]
  );
  assert.deepEqual(
    schoolAchievements.map((item) => item.category),
    ["competition", "competition", "award"]
  );
  assert.deepEqual(
    schoolAchievements.map((item) => item.credentialUrl ?? null),
    [
      "/certificates/maths-olympiad-2016.jpg",
      "/certificates/maths-olympiad-2017.jpg",
      "/certificates/ancq-2019.jpg",
    ]
  );

  const serialized = JSON.stringify(schoolAchievements);
  assert.match(serialized, /Ministry of Education, Sri Lanka/);
  assert.match(serialized, /Dharmashoka College, Ambalangoda/);
  assert.match(serialized, /Category II/);
  assert.match(serialized, /Category III \(Grades 9–11\)/);
  assert.match(serialized, /Royal Australian Chemical Institute/);
  assert.match(serialized, /Junior Division, Year 10/);
  assert.match(serialized, /Participated/);

  const lowered = serialized.toLowerCase();
  assert.equal(lowered.includes("winner"), false);
  assert.equal(lowered.includes("medal"), false);
  assert.equal(lowered.includes("finalist"), false);
  assert.equal(
    achievements.some((item) => item.title.includes("Olympiad") || item.title.includes("ANCQ")),
    false
  );
});

test("certificate results link to their proof photos", () => {
  assert.deepEqual(
    achievements.map((item) => item.credentialUrl ?? null),
    [
      "/certificates/mini-hackathon-2025.jpg",
      "/certificates/octwave-2.jpg",
      null,
      "/certificates/genzipher-2026.jpg",
      null,
      "/certificates/inter-university-hackathon-2025-26.jpg",
    ]
  );
});

import assert from "node:assert/strict";
import test from "node:test";
import { projects } from "./projects.ts";

const completedSlugs = [
  "shieldbot",
  "whatsapp-ordering",
  "student-performance-ml",
  "moranet",
  "aureli",
  "garbo",
];

test("portfolio projects use short problem-and-outcome descriptions", () => {
  assert.equal(projects.length, 10);

  for (const project of projects) {
    assert.ok(project.tagline.length > 0);
    assert.ok(project.description.length >= 80);
    assert.ok(project.description.length <= 420);
    assert.ok(project.problem && project.problem.length > 0);
    assert.ok(project.role.length > 0);
    assert.ok(project.contributions.length >= 2);
    assert.equal(project.architectureSummary, undefined);
    assert.equal(project.techDecisions, undefined);
    assert.equal(project.implementationHighlights, undefined);
    assert.equal(project.challenges, undefined);
    assert.equal(project.lessonsLearned, undefined);
    assert.equal(project.futureImprovements, undefined);
  }
});

test("named builds are completed and MoveWell is shipped", () => {
  for (const slug of completedSlugs) {
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project, slug);
    assert.equal(project.status, "completed");
  }

  const movewell = projects.find((item) => item.slug === "movewell");
  assert.ok(movewell);
  assert.equal(movewell.status, "shipped");
});

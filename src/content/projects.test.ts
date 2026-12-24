import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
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
  assert.equal(movewell.demo, "https://physiotherapist-portfolio.web.app/");
});

test("featured lead projects are four finished builds with public links", () => {
  const featured = projects.filter((project) => project.featured);
  assert.equal(featured.length, 4);
  for (const project of featured) {
    assert.ok(project.status === "completed" || project.status === "shipped");
    assert.ok(project.github || project.demo);
    assert.ok(project.thumbnail);
  }

  const shieldbot = projects.find((item) => item.slug === "shieldbot");
  assert.equal(shieldbot?.demo, "https://ashenimalsha7-shieldbot.hf.space");

  for (const project of projects) {
    if (project.status === "in-progress" || project.status === "prototype") {
      assert.equal(project.thumbnail, undefined);
      assert.equal(project.featured, false);
    }
    if (project.status === "completed" || project.status === "shipped") {
      assert.ok(project.github || project.demo, project.slug);
    }
    if (project.thumbnail) {
      assert.equal(project.thumbnail.startsWith("/images/projects/"), true, project.slug);
      assert.equal(
        existsSync(join(process.cwd(), "public", project.thumbnail)),
        true,
        project.thumbnail,
      );
    }
  }

  for (const slug of ["garbo", "aureli", "shieldbot", "student-performance-ml", "movewell", "moranet"]) {
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project?.thumbnail, slug);
  }
});

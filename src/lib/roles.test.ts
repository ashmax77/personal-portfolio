import assert from "node:assert/strict";
import test from "node:test";
import {
  parseRoleFilter,
  projectMatchesRole,
  roleFilterHref,
  skillCategoryMatchesRole,
} from "./roles.ts";

test("parseRoleFilter accepts the three role ids and falls back to all", () => {
  assert.equal(parseRoleFilter("software"), "software");
  assert.equal(parseRoleFilter("ml"), "ml");
  assert.equal(parseRoleFilter("ai"), "ai");
  assert.equal(parseRoleFilter("robotics"), "all");
  assert.equal(parseRoleFilter(null), "all");
  assert.equal(parseRoleFilter(undefined), "all");
});

test("Dengue matches both ML and AI filters", () => {
  const dengueRoles = ["ml", "ai"] as const;
  assert.equal(projectMatchesRole(dengueRoles, "all"), true);
  assert.equal(projectMatchesRole(dengueRoles, "ml"), true);
  assert.equal(projectMatchesRole(dengueRoles, "ai"), true);
  assert.equal(projectMatchesRole(dengueRoles, "software"), false);
});

test("skill categories match any of their roles", () => {
  assert.equal(skillCategoryMatchesRole(["software"], "software"), true);
  assert.equal(skillCategoryMatchesRole(["ml"], "ai"), false);
  assert.equal(skillCategoryMatchesRole(["ml", "ai"], "all"), true);
});

test("roleFilterHref follows the current path and drops the query for all", () => {
  assert.equal(roleFilterHref("/projects", "ml"), "/projects?role=ml");
  assert.equal(roleFilterHref("/about", "ai"), "/about?role=ai");
  assert.equal(roleFilterHref("/personal-portfolio/projects", "software"), "/personal-portfolio/projects?role=software");
  assert.equal(roleFilterHref("/projects", "all"), "/projects");
});

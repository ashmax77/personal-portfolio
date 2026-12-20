import assert from "node:assert/strict";
import test from "node:test";
import { profile } from "./profile.ts";

test("Developer HQ profile stays a short who-I-am and what-I-am-looking-for intro", () => {
  assert.equal("tagline" in profile, false);
  assert.match(profile.bio.join(" "), /Faculty of Information Technology/);
  assert.match(profile.bio.join(" "), /University of Moratuwa/);
  assert.equal(profile.availability, "Open to Software Engineering and AI/ML internships");
  assert.equal(
    profile.socials.linkedin,
    "https://www.linkedin.com/in/ashen-imalsha-46595a266/"
  );
  assert.deepEqual(profile.interests, [
    "Software Engineering",
    "Machine Learning",
    "Applied AI",
    "Full-Stack Systems",
  ]);
});

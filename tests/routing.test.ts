import assert from "node:assert/strict";
import test from "node:test";
import { commandFromHash, hashForCommand } from "../app/routing.ts";

// Confirms a shared projects URL opens the Projects section directly.
test("portfolio section hashes map to their commands", () => {
  assert.equal(commandFromHash("#projects"), "projects");
  assert.equal(commandFromHash("#resume"), "resume");
  assert.equal(hashForCommand("projects"), "#projects");
});

// Confirms an unknown or empty hash falls back to the About section.
test("unknown portfolio hashes use the safe default section", () => {
  assert.equal(commandFromHash(""), "about");
  assert.equal(commandFromHash("#not-a-section"), "about");
});

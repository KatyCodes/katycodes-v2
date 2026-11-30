import assert from "node:assert/strict";
import test from "node:test";
import { runCommand } from "../app/terminal.ts";

// Confirms Ask Katy appears as the first featured portfolio project.
test("projects feature the public Ask Katy demo", () => {
  const result = runCommand("projects");

  assert.equal(result.kind, "content");
  assert.equal(result.projects?.[0]?.title, "Ask Katy");
  assert.equal(result.projects?.[0]?.href, "https://katycodes.com/for/test-company/ai-solutions-engineer");
  assert.equal(result.projects?.[0]?.linkLabel, "try Ask Katy ↗");
  assert.match(result.projects?.[0]?.stack.join(" ") ?? "", /OpenAI/i);
});

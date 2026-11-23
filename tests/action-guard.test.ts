import assert from "node:assert/strict";
import test from "node:test";
import { RapidActionGuard } from "../app/action-guard.ts";

// Confirms an accidental double click runs one action while separate controls remain responsive.
test("rapid action guard blocks only repeated activation of the same control", () => {
  const guard = new RapidActionGuard(500);
  const createButton = {};
  const previewButton = {};

  assert.equal(guard.allow(createButton, 1_000), true);
  assert.equal(guard.allow(createButton, 1_100), false);
  assert.equal(guard.allow(previewButton, 1_100), true);
  assert.equal(guard.allow(createButton, 1_500), true);
});

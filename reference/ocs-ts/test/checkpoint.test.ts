import assert from "node:assert/strict";
import test from "node:test";
import { selectCheckpoint } from "../src/checkpoint.ts";

const points = [{ n: 1, commit: "2abcd0" }, { n: 2, commit: "2abcd1" }];

test("numeric checkpoint beats a commit prefix", () => {
  assert.equal(selectCheckpoint(points, "2"), points[1]);
});

test("a hash must identify one checkpoint", () => {
  assert.equal(selectCheckpoint(points, "2abcd0"), points[0]);
  assert.throws(() => selectCheckpoint(points, "2abc"), /ambiguous/);
  assert.equal(selectCheckpoint(points, ""), undefined);
  assert.equal(selectCheckpoint(points, "missing"), undefined);
});

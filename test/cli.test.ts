import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { run, USAGE } from "../src/cli.ts";

const SAMPLE = fileURLToPath(new URL("../examples/sample.ledger", import.meta.url));

test("no command prints the usage", () => {
  assert.equal(run([]), USAGE);
  assert.equal(run(["--help"]), USAGE);
});

test("balance prints the overall balance of the sample", () => {
  assert.equal(run(["balance", SAMPLE]), "2242.45");
});

test("balance --category prints only that category's balance, ignoring case", () => {
  assert.equal(run(["balance", SAMPLE, "--category", "coffee"]), "-13.10");
  assert.equal(run(["balance", SAMPLE, "--category", "Coffee"]), "-13.10");
});

test("balance --category with an unknown category prints 0.00", () => {
  assert.equal(run(["balance", SAMPLE, "--category", "yachts"]), "0.00");
});

test("balance --category without a name is an error", () => {
  assert.throws(() => run(["balance", SAMPLE, "--category"]), /expected --category <name>/);
});

test("report lists rent first", () => {
  const lines = run(["report", SAMPLE]).split("\n");
  assert.match(lines[2], /^rent/);
});

test("top rejects a count that is not a positive whole number", () => {
  assert.throws(() => run(["top", SAMPLE, "zero"]), /positive whole number/);
});

test("an unknown command is an error that shows the usage", () => {
  assert.throws(() => run(["frobnicate", SAMPLE]), /Unknown command "frobnicate"/);
});

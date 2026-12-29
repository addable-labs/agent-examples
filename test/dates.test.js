import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidDate } from "../src/dates.js";

test("a date written as YYYY-MM-DD is accepted", () => {
  assert.equal(isValidDate("1990-12-10"), true);
});

test("a date written another way is refused", () => {
  assert.equal(isValidDate("10/12/1990"), false);
  assert.equal(isValidDate(""), false);
});

test("month 13 and day 32 are refused", () => {
  assert.equal(isValidDate("1990-13-01"), false);
  assert.equal(isValidDate("1990-01-32"), false);
});

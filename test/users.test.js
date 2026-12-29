import assert from "node:assert/strict";
import { test } from "node:test";
import { openDatabase } from "../src/db.js";
import { addUser } from "../src/users.js";

const ada = { name: "Ada", email: "ada@example.com", birthDate: "1990-12-10" };

test("a new user is saved in the database", () => {
  const db = openDatabase(":memory:");
  const { id } = addUser(db, ada);
  const row = db.prepare("SELECT name, email, birth_date FROM users WHERE id = ?").get(id);
  assert.deepEqual({ ...row }, { name: "Ada", email: "ada@example.com", birth_date: "1990-12-10" });
});

test("a user with errors is not saved", () => {
  const db = openDatabase(":memory:");
  const { errors } = addUser(db, { name: "", email: "ada", birthDate: "soon" });
  assert.deepEqual(Object.keys(errors), ["name", "email", "birthDate"]);
  assert.deepEqual(Object.keys(addUser(db, { name: 1, email: [], birthDate: {} }).errors), ["name", "email", "birthDate"]);
  assert.equal(db.prepare("SELECT count(*) AS n FROM users").get().n, 0);
});

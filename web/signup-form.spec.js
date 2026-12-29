import assert from "node:assert/strict";
import { test } from "node:test";
import { messageFor, readForm } from "./signup-form.js";

test("spaces around the answers are removed", () => {
  const data = new FormData();
  data.set("name", " Ada ");
  data.set("email", "ada@example.com ");
  data.set("birthDate", "1990-12-10");
  assert.deepEqual(readForm(data), { name: "Ada", email: "ada@example.com", birthDate: "1990-12-10" });
});

test("every error gets a line of its own", () => {
  assert.equal(messageFor({ errors: { name: "Enter your name.", email: "Enter an email address." } }), "Enter your name.\nEnter an email address.");
});

test("a finished sign-up gets a thank you", () => {
  assert.equal(messageFor({ id: 1 }), "Thank you, you are signed up.");
});

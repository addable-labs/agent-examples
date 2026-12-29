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

test("a form with errors gets a message", () => {
  assert.equal(messageFor({ errors: { name: "Enter your name." } }), "Some fields are wrong.");
});

test("a finished sign-up gets a thank you", () => {
  assert.equal(messageFor({ id: 1 }), "Thank you, you are signed up.");
});

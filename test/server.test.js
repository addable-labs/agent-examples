import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { openDatabase } from "../src/db.js";
import { createApp } from "../src/server.js";

let app;
let address;

before(async () => {
  app = createApp(openDatabase(":memory:")).listen(0, "127.0.0.1");
  await once(app, "listening");
  address = `http://127.0.0.1:${app.address().port}`;
});

after(() => app.close());

const signUp = (body) => fetch(`${address}/sign-up`, { method: "POST", body });

test("the sign-up page opens", async () => {
  const response = await fetch(address);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<h1>Sign up<\/h1>/);
});

test("a correct form is saved", async () => {
  const response = await signUp(JSON.stringify({ name: "Ada", email: "ada@example.com", birthDate: "1990-12-10" }));
  assert.equal(response.status, 201);
});

test("a form with errors, or one that cannot be read, is refused", async () => {
  assert.equal((await signUp(JSON.stringify({ name: "Ada" }))).status, 400);
  assert.equal((await signUp("not json")).status, 400);
});

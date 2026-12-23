// Runs against the database in .env. It adds two accounts and removes them.
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { after, before, test } = require("node:test");
process.env.JWT_SECRET ||= "test-secret";
const app = require("../app");
const db = require("../db");
const createTables = require("../db/setup");
const { budget } = require("./example");

const emails = [1, 2].map(() => `test-${randomUUID()}@example.com`);
let server;

async function call(method, path, { token, body } = {}) {
  const res = await fetch(
    `http://localhost:${server.address().port}/api${path}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    }
  );
  return { status: res.status, ...(await res.json()) };
}

const signUp = (email) =>
  call("POST", "/register", {
    body: { name: "Sam Lee", email, password: "correct horse" },
  });
const logIn = (email, password) =>
  call("POST", "/auth/login", { body: { email, password } });

before(async () => {
  await createTables();
  await new Promise((done) => (server = app.listen(0, done)));
});

after(async () => {
  await db.query("DELETE FROM users WHERE email IN (?)", [emails]);
  server.close();
  await db.end();
});

test("someone who signs up can log back in", async () => {
  assert.equal((await signUp(emails[0])).status, 201);
  assert.equal((await logIn(emails[0], "correct horse")).status, 200);
  assert.equal((await logIn(emails[0], "wrong")).status, 401);
});

test("two people can share a name but not an email", async () => {
  assert.equal((await signUp(emails[1])).status, 201);
  assert.equal((await signUp(emails[1])).status, 409);
});

test("a readable password works once, then is hashed", async () => {
  await db.execute("UPDATE logins SET password = 'plain' WHERE email = ?", [
    emails[1],
  ]);
  assert.equal((await logIn(emails[1], "plain")).status, 200);
  const [[row]] = await db.execute(
    "SELECT password FROM logins WHERE email = ?",
    [emails[1]]
  );
  assert.match(row.password, /^\$2/);
  assert.equal((await logIn(emails[1], "plain")).status, 200);
});

test("budgets are private, saved, and safe from stale devices", async () => {
  const { token } = await logIn(emails[0], "correct horse");
  const other = await logIn(emails[1], "plain");
  const save = (version, data = budget()) =>
    call("PUT", "/budget", { token, body: { version, data } });

  assert.equal((await call("GET", "/budget")).status, 401);
  assert.equal((await call("GET", "/budget", { token: "nope" })).status, 401);
  assert.equal((await call("GET", "/budget", { token })).data, null);

  assert.equal((await save(0)).version, 1);
  assert.equal((await save(0)).status, 409);
  assert.equal((await save(1)).version, 2);
  assert.equal((await save(1)).status, 409);
  assert.equal((await save(2, { ...budget(), cards: "x" })).status, 400);

  const saved = await call("GET", "/budget", { token });
  assert.deepEqual(saved.data, budget());
  assert.equal(saved.version, 2);
  assert.equal(
    (await call("GET", "/budget", { token: other.token })).data,
    null
  );
});

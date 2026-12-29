// Runs against the database in .env. It adds three accounts and removes them.
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { after, before, test } = require("node:test");
process.env.JWT_SECRET ||= "test-secret";
const jwt = require("jsonwebtoken");
const app = require("../app");
const db = require("../db");
const createTables = require("../db/setup");
const { budget } = require("./example");

const emails = [1, 2, 3].map(() => `test-${randomUUID()}@example.com`);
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
  try {
    await db.query("DELETE FROM attempts");
    await db.query("DELETE FROM users WHERE email IN (?)", [emails]);
  } finally {
    server?.close();
    await db.end();
  }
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

test("budgets are private, saved, and safe from stale devices", async () => {
  const { token } = await logIn(emails[0], "correct horse");
  const other = await logIn(emails[1], "correct horse");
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

test("sign-up checks what it's given, and ignores capitals in emails", async () => {
  const register = (body) => call("POST", "/register", { body });
  const good = { name: "Sam Lee", email: emails[2], password: "correct horse" };
  assert.equal((await register({ ...good, name: " " })).status, 400);
  assert.equal((await register({ ...good, email: "sam@home" })).status, 400);
  assert.equal((await register({ ...good, password: "short" })).status, 400);
  assert.equal(
    (await register({ ...good, password: "x".repeat(73) })).status,
    400
  );
  assert.equal(
    (await register({ ...good, email: emails[2].toUpperCase() })).status,
    201
  );
  assert.equal((await register(good)).status, 409);
});

test("a name can be changed", async () => {
  const { token } = await logIn(emails[2], "correct horse");
  const res = await call("PATCH", "/account", { token, body: { name: "Al" } });
  assert.equal(jwt.decode(res.token).full_name, "Al");
  assert.equal(
    (await call("PATCH", "/account", { token, body: { name: "" } })).status,
    400
  );
});

test("a new password signs out older sessions", async () => {
  const { token } = await logIn(emails[2], "correct horse");
  const change = (currentPassword, newPassword) =>
    call("PUT", "/account/password", {
      token,
      body: { currentPassword, newPassword },
    });
  assert.equal((await change("wrong", "battery staple")).status, 403);
  assert.equal((await change("correct horse", "short")).status, 400);
  const changed = await change("correct horse", "battery staple");
  assert.equal(changed.status, 200);

  assert.equal((await call("GET", "/budget", { token })).status, 401);
  assert.equal(
    (await call("GET", "/budget", { token: changed.token })).status,
    200
  );
  assert.equal((await logIn(emails[2], "correct horse")).status, 401);
  assert.equal((await logIn(emails[2], "battery staple")).status, 200);
});

test("deleting an account removes everything", async () => {
  const { token } = await logIn(emails[2], "battery staple");
  const { user_id } = jwt.decode(token);
  await call("PUT", "/budget", { token, body: { version: 0, data: budget() } });
  const remove = (currentPassword) =>
    call("DELETE", "/account", { token, body: { currentPassword } });

  assert.equal((await remove("wrong")).status, 403);
  assert.equal((await remove("battery staple")).status, 200);
  assert.equal((await call("GET", "/budget", { token })).status, 401);
  for (const table of ["logins", "user_budgets"]) {
    const [rows] = await db.query("SELECT * FROM ?? WHERE user_id = ?", [
      table,
      user_id,
    ]);
    assert.equal(rows.length, 0);
  }
});

test("guessing passwords is cut off", async () => {
  const guess = () => logIn("nobody@example.com", "guess");
  for (let i = 0; i < 10; i++) assert.equal((await guess()).status, 401);
  assert.equal((await guess()).status, 429);
  // Other people on the same network can still log in.
  assert.equal((await logIn(emails[0], "correct horse")).status, 200);
});

test("bad addresses and broken requests get a clear answer", async () => {
  assert.equal((await call("GET", "/health")).status, "ok");
  assert.equal((await call("GET", "/nothing")).message, "Not found");
  const res = await fetch(
    `http://localhost:${server.address().port}/api/register`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{broken",
    }
  );
  assert.equal(res.status, 400);
  assert.equal((await res.json()).message, "Invalid request");
});

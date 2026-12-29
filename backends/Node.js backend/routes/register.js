const { randomUUID } = require("node:crypto");
const express = require("express");
const db = require("../db");
const { allowAttempt, tooMany } = require("../lib/attempts");
const { hashPassword, passwordProblem } = require("../lib/passwords");
const { createToken } = require("../lib/session");

const router = express.Router();

const isEmail = (value) =>
  typeof value === "string" &&
  value.length <= 255 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

router.post("/register", async (req, res) => {
  const body = req.body || {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!name || name.length > 100) {
    return res.status(400).json({ message: "Enter your name." });
  }
  if (!isEmail(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  const problem = passwordProblem(body.password);
  if (problem) return res.status(400).json({ message: problem });
  if (!(await allowAttempt(20, "register", req.ip))) return tooMany(res);

  const user = {
    user_id: randomUUID(),
    full_name: name,
    email,
    password: await hashPassword(body.password),
  };

  const connection = await db.getConnection();
  try {
    // Both rows or neither, so a failure can't leave half an account.
    await connection.beginTransaction();
    await connection.execute(
      "INSERT INTO users (id, full_name, email) VALUES (?, ?, ?)",
      [user.user_id, user.full_name, user.email]
    );
    // Usernames must be unique and names aren't, so use the email address.
    await connection.execute(
      `INSERT INTO logins (id, email, username, password, login_source, user_id)
       VALUES (?, ?, ?, ?, 'web', ?)`,
      [randomUUID(), user.email, user.email, user.password, user.user_id]
    );
    await connection.commit();
  } catch (err) {
    await connection.rollback();
    if (err.code !== "ER_DUP_ENTRY") throw err;
    return res
      .status(409)
      .json({ message: "There's already an account with that email." });
  } finally {
    connection.release();
  }
  res.status(201).json({ token: createToken(user) });
});

module.exports = router;

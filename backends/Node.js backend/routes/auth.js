const express = require("express");
const db = require("../db");
const { allowAttempt, clearAttempts, tooMany } = require("../lib/attempts");
const { passwordMatches } = require("../lib/passwords");
const { createToken } = require("../lib/session");

const router = express.Router();

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  const address = email.trim().toLowerCase();
  const allowed =
    (await allowAttempt(10, "login", address, req.ip)) &&
    (await allowAttempt(100, "login", req.ip));
  if (!allowed) return tooMany(res);

  const [[login]] = await db.execute(
    `SELECT logins.*, users.full_name
     FROM logins
     JOIN users ON logins.user_id = users.id
     WHERE logins.email = ?`,
    [address]
  );
  if (!(await passwordMatches(password, login?.password)) || !login) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  await clearAttempts("login", address, req.ip);
  res.json({ token: createToken(login) });
});

module.exports = router;

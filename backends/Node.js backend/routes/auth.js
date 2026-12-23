const bcrypt = require("bcrypt");
const express = require("express");
const db = require("../db");
const { createToken } = require("../lib/session");

const router = express.Router();

/** The example accounts in the SQL file were stored without hashing. */
const isHashed = (stored) => /^\$2[aby]\$/.test(stored);

async function passwordMatches(login, password) {
  if (isHashed(login.password)) return bcrypt.compare(password, login.password);
  if (login.password !== password) return false;
  // Hash it now, so the readable password doesn't stay in the database.
  await db.execute("UPDATE logins SET password = ? WHERE id = ?", [
    await bcrypt.hash(password, 10),
    login.id,
  ]);
  return true;
}

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required." });
  }

  try {
    const [rows] = await db.execute(
      `SELECT logins.*, users.full_name
       FROM logins
       JOIN users ON logins.user_id = users.id
       WHERE logins.email = ?`,
      [email.trim()]
    );

    if (rows.length === 0 || !(await passwordMatches(rows[0], password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ token: createToken(rows[0]) });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

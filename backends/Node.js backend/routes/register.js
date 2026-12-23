const bcrypt = require("bcrypt");
const express = require("express");
const { v4: uuidv4 } = require("uuid");
const db = require("../db");
const { createToken } = require("../lib/session");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every((v) => typeof v === "string" && v.trim())) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required." });
  }
  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "Use at least 8 characters for the password." });
  }

  const user = {
    user_id: uuidv4(),
    full_name: name.trim(),
    email: email.trim(),
    // Usernames must be unique and names aren't, so use the email address.
    username: email.trim(),
  };

  let connection;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    connection = await db.getConnection();
    // Both rows or neither, so a failure can't leave half an account.
    await connection.beginTransaction();
    await connection.execute(
      "INSERT INTO users (id, full_name, email) VALUES (?, ?, ?)",
      [user.user_id, user.full_name, user.email]
    );
    await connection.execute(
      `INSERT INTO logins (id, email, username, password, login_source, user_id)
       VALUES (?, ?, ?, ?, 'web', ?)`,
      [uuidv4(), user.email, user.username, hashedPassword, user.user_id]
    );
    await connection.commit();
    res.status(201).json({ token: createToken(user) });
  } catch (err) {
    await connection?.rollback();
    if (err.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ message: "There's already an account with that email." });
    }
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error during registration" });
  } finally {
    connection?.release();
  }
});

module.exports = router;

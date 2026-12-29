const express = require("express");
const db = require("../db");
const { allowAttempt, clearAttempts, tooMany } = require("../lib/attempts");
const {
  hashPassword,
  passwordMatches,
  passwordProblem,
} = require("../lib/passwords");
const { createToken, requireUser } = require("../lib/session");

const router = express.Router();

/** Asks for the current password again before anything that can't be undone. */
async function confirmPassword(req, res, next) {
  const { user } = req;
  const current = req.body?.currentPassword;
  if (!(await allowAttempt(10, "confirm", user.user_id))) return tooMany(res);
  if (
    typeof current !== "string" ||
    !(await passwordMatches(current, user.password))
  ) {
    // Not a 401, because the session itself is fine.
    return res.status(403).json({ message: "That isn't your password." });
  }
  await clearAttempts("confirm", user.user_id);
  next();
}

/** Changes the name, and answers with a token that carries it. */
router.patch("/account", requireUser, async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!name || name.length > 100) {
    return res.status(400).json({ message: "Enter your name." });
  }
  await db.execute("UPDATE users SET full_name = ? WHERE id = ?", [
    name,
    req.user.user_id,
  ]);
  res.json({ token: createToken({ ...req.user, full_name: name }) });
});

/** Every other device is signed out, because tokens depend on the password. */
router.put(
  "/account/password",
  requireUser,
  confirmPassword,
  async (req, res) => {
    const problem = passwordProblem(req.body.newPassword);
    if (problem) return res.status(400).json({ message: problem });
    const password = await hashPassword(req.body.newPassword);
    await db.execute("UPDATE logins SET password = ? WHERE user_id = ?", [
      password,
      req.user.user_id,
    ]);
    res.json({ token: createToken({ ...req.user, password }) });
  }
);

/** Deletes the account. The login and budget rows go with it. */
router.delete("/account", requireUser, confirmPassword, async (req, res) => {
  await db.execute("DELETE FROM users WHERE id = ?", [req.user.user_id]);
  res.json({ deleted: true });
});

module.exports = router;

const express = require("express");
const db = require("../db");
const { cleanBudget, InvalidBudget } = require("../lib/cleanBudget");
const { requireUser } = require("../lib/session");

const router = express.Router();

/** The signed-in person's budget. `data` is null until they first save. */
router.get("/budget", requireUser, async (req, res) => {
  const [[row]] = await db.execute(
    "SELECT data, version FROM user_budgets WHERE user_id = ?",
    [req.user.user_id]
  );
  res.json(row || { data: null, version: 0 });
});

/**
 * Saves the whole budget. `version` is the one the change was based on, so a
 * second device can't silently overwrite newer changes: it gets a 409.
 */
router.put("/budget", requireUser, async (req, res) => {
  const { user_id } = req.user;
  const { version } = req.body || {};
  const conflict = () =>
    res.status(409).json({ message: "Changed on another device" });

  try {
    if (!Number.isInteger(version) || version < 0) {
      throw new InvalidBudget("Invalid version");
    }
    const data = JSON.stringify(cleanBudget(req.body.data));

    if (version === 0) {
      await db.execute(
        "INSERT INTO user_budgets (user_id, data) VALUES (?, ?)",
        [user_id, data]
      );
    } else {
      const [result] = await db.execute(
        `UPDATE user_budgets SET data = ?, version = version + 1
         WHERE user_id = ? AND version = ?`,
        [data, user_id, version]
      );
      if (result.affectedRows === 0) return conflict();
    }
  } catch (err) {
    if (err instanceof InvalidBudget) {
      return res.status(400).json({ message: err.message });
    }
    if (err.code === "ER_DUP_ENTRY") return conflict();
    throw err;
  }
  res.json({ version: version + 1 });
});

module.exports = router;

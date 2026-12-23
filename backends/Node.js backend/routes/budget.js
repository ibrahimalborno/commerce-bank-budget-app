const express = require("express");
const db = require("../db");
const { cleanBudget, InvalidBudget } = require("../lib/cleanBudget");
const { requireUser } = require("../lib/session");

const router = express.Router();

/** The signed-in person's budget. `data` is null until they first save. */
router.get("/budget", requireUser, async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT data, version FROM user_budgets WHERE user_id = ?",
      [req.userId]
    );
    res.json(rows[0] || { data: null, version: 0 });
  } catch (err) {
    console.error("Loading a budget failed:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * Saves the whole budget. `version` is the one the change was based on, so a
 * second device can't silently overwrite newer changes: it gets a 409.
 */
router.put("/budget", requireUser, async (req, res) => {
  const { version } = req.body || {};
  try {
    if (!Number.isInteger(version) || version < 0) {
      throw new InvalidBudget("Invalid version");
    }
    const data = JSON.stringify(cleanBudget(req.body.data));

    if (version === 0) {
      await db.execute(
        "INSERT INTO user_budgets (user_id, data) VALUES (?, ?)",
        [req.userId, data]
      );
    } else {
      const [result] = await db.execute(
        `UPDATE user_budgets SET data = ?, version = version + 1
         WHERE user_id = ? AND version = ?`,
        [data, req.userId, version]
      );
      if (result.affectedRows === 0) {
        return res.status(409).json({ message: "Changed on another device" });
      }
    }
    res.json({ version: version + 1 });
  } catch (err) {
    if (err instanceof InvalidBudget) {
      return res.status(400).json({ message: err.message });
    }
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Changed on another device" });
    }
    if (err.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(401).json({ message: "Please log in again." });
    }
    console.error("Saving a budget failed:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

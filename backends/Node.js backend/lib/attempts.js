const { createHash } = require("node:crypto");
const db = require("../db");

const MINUTES = 15;

// Hashed, so the table doesn't list addresses or emails.
const idOf = (parts) =>
  createHash("sha256").update(parts.join("\n")).digest("hex");

/**
 * Counts one more try and says if it's allowed. The count is kept in the
 * database, because the hosted backend can run as several copies at once.
 */
async function allowAttempt(max, ...parts) {
  const id = idOf(parts);
  await db.execute(
    `INSERT INTO attempts (id, tries, resets_at)
     VALUES (?, 1, NOW() + INTERVAL ${MINUTES} MINUTE)
     ON DUPLICATE KEY UPDATE
       tries = IF(resets_at < NOW(), 1, tries + 1),
       resets_at = IF(resets_at < NOW(), VALUES(resets_at), resets_at)`,
    [id]
  );
  const [[row]] = await db.execute("SELECT tries FROM attempts WHERE id = ?", [
    id,
  ]);
  return row.tries <= max;
}

/** Forgets the count after a success, and tidies up old ones. */
async function clearAttempts(...parts) {
  await db.execute("DELETE FROM attempts WHERE id = ? OR resets_at < NOW()", [
    idOf(parts),
  ]);
}

function tooMany(res) {
  res.set("Retry-After", String(MINUTES * 60));
  res
    .status(429)
    .json({
      message: `Too many tries. Wait ${MINUTES} minutes, then try again.`,
    });
}

module.exports = { allowAttempt, clearAttempts, tooMany };

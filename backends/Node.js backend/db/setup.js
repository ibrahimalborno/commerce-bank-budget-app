const db = require("./index");

/** Adds the table that holds each person's budget, if it isn't there yet. */
module.exports = async function createTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS user_budgets (
      user_id char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
      data json NOT NULL,
      version int unsigned NOT NULL DEFAULT 1,
      updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id),
      CONSTRAINT user_budgets_user FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE
    )
  `);
};

const db = require("./index");

const TEXT = "CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci";

/**
 * Adds the tables the app uses, if they aren't there yet. `users` and `logins`
 * match MintConditionExampleDB.sql, without its example accounts.
 */
module.exports = async function createTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id char(36) NOT NULL,
      full_name varchar(255) NOT NULL,
      email varchar(255) NOT NULL,
      created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY email (email)
    ) ${TEXT}
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS logins (
      id char(36) NOT NULL,
      email varchar(255) NOT NULL,
      username varchar(255) NOT NULL,
      password varchar(255) NOT NULL,
      login_source enum('web','search engine','app','browser') NOT NULL,
      user_id char(36) DEFAULT NULL,
      created_at timestamp NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY email (email),
      UNIQUE KEY username (username),
      KEY user_id (user_id),
      CONSTRAINT logins_user FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE
    ) ${TEXT}
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS user_budgets (
      user_id char(36) NOT NULL,
      data json NOT NULL,
      version int unsigned NOT NULL DEFAULT 1,
      updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id),
      CONSTRAINT user_budgets_user FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE
    ) ${TEXT}
  `);
  // How often someone has tried to log in lately. See lib/attempts.js.
  await db.query(`
    CREATE TABLE IF NOT EXISTS attempts (
      id char(64) NOT NULL,
      tries int unsigned NOT NULL,
      resets_at datetime NOT NULL,
      PRIMARY KEY (id)
    )
  `);
};

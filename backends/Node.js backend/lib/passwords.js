const bcrypt = require("bcrypt");

const ROUNDS = 12;
// bcrypt ignores everything after 72 bytes, so don't accept more.
const MAX_BYTES = 72;

const hashPassword = (password) => bcrypt.hash(password, ROUNDS);

/** What's wrong with a new password, or null if it's fine. */
function passwordProblem(password) {
  if (typeof password !== "string" || password.length < 8) {
    return "Use at least 8 characters for the password.";
  }
  if (Buffer.byteLength(password) > MAX_BYTES) {
    return "Use a shorter password.";
  }
  return null;
}

// Compared when there's no such account, so that takes as long as a real one.
const nobody = bcrypt.hashSync("nobody", ROUNDS);

const passwordMatches = (password, hash) =>
  bcrypt.compare(password, hash ?? nobody);

module.exports = { hashPassword, passwordMatches, passwordProblem };

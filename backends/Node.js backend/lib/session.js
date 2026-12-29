const { createHash } = require("node:crypto");
const jwt = require("jsonwebtoken");
const db = require("../db");

/** Changes with the password, so a new password ends every older session. */
const stamp = (passwordHash) =>
  createHash("sha256").update(passwordHash).digest("base64url").slice(0, 16);

/** Makes the token that keeps someone signed in for a week. */
function createToken({ email, user_id, full_name, password }) {
  return jwt.sign(
    { email, user_id, full_name, stamp: stamp(password) },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function readToken(req) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer") return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return null;
  }
}

/** Lets a request through only when signed in, and sets req.user. */
async function requireUser(req, res, next) {
  const claims = readToken(req);
  if (claims) {
    const [[user]] = await db.execute(
      `SELECT logins.user_id, logins.email, logins.password, users.full_name
       FROM logins
       JOIN users ON logins.user_id = users.id
       WHERE logins.user_id = ?`,
      [claims.user_id]
    );
    if (user && claims.stamp === stamp(user.password)) {
      req.user = user;
      return next();
    }
  }
  res.status(401).json({ message: "Please log in again." });
}

module.exports = { createToken, requireUser };

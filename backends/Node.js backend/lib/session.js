const jwt = require("jsonwebtoken");

/** Makes the token that keeps someone signed in for a week. */
function createToken({ email, user_id, username, full_name }) {
  return jwt.sign(
    { email, user_id, username, full_name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

/** Lets a request through only with a valid token, and sets req.userId. */
function requireUser(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  try {
    if (scheme !== "Bearer") throw new Error("No token");
    req.userId = jwt.verify(token, process.env.JWT_SECRET).user_id;
    next();
  } catch {
    res.status(401).json({ message: "Please log in again." });
  }
}

module.exports = { createToken, requireUser };

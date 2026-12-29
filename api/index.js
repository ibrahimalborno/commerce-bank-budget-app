// Runs the backend as one Vercel Function. Locally, use backends/ instead.
import app from "../backends/Node.js backend/app.js";
import createTables from "../backends/Node.js backend/db/setup.js";

let ready;

export default async function handler(req, res) {
  if (!process.env.JWT_SECRET) {
    console.error(
      "JWT_SECRET is missing. Add it in the Vercel project settings.",
    );
    return res.status(500).json({ message: "Server error" });
  }
  try {
    // Once per running copy. A failure is forgotten, so the next request retries.
    ready ??= createTables();
    await ready;
  } catch (error) {
    ready = undefined;
    console.error(
      "Could not reach the database. Check the DB_ settings.",
      error,
    );
    return res.status(500).json({ message: "Server error" });
  }
  return app(req, res);
}

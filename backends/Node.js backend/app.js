const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();
const db = require("./db");

const app = express();
// On Vercel, one proxy sits in front and passes on the visitor's address.
if (process.env.VERCEL) app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
// Years of purchases fit well inside this.
app.use(express.json({ limit: "4mb" }));
app.use("/api", (req, res, next) => {
  // Answers hold private data, so nothing on the way may keep a copy.
  res.set("Cache-Control", "no-store");
  next();
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok" });
  } catch (err) {
    console.error("Health check failed:", err);
    res.status(503).json({ status: "database unavailable" });
  }
});
app.use("/api", require("./routes/register"));
app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/account"));
app.use("/api", require("./routes/budget"));

app.use((req, res) => res.status(404).json({ message: "Not found" }));

// Four arguments, so Express treats it as the error handler.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.status >= 400 && err.status < 500) {
    const tooBig = err.type === "entity.too.large";
    return res
      .status(err.status)
      .json({ message: tooBig ? "That's too much data" : "Invalid request" });
  }
  console.error(`${req.method} ${req.path} failed:`, err);
  res.status(500).json({ message: "Server error" });
});

module.exports = app;

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
// Years of purchases fit well inside this.
app.use(express.json({ limit: "5mb" }));

app.use("/api", require("./routes/register"));
app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/budget"));
app.use("/api", require("./routes/gemini"));

module.exports = app;

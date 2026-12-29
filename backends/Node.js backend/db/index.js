const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Hosted databases need an encrypted connection.
  ...(process.env.DB_SSL === "true" && { ssl: { minVersion: "TLSv1.2" } }),
  connectionLimit: 5,
  maxIdle: 1,
  // Hosts drop quiet connections after a few minutes, so let go of them first.
  idleTimeout: 60_000,
  enableKeepAlive: true,
});

module.exports = db;

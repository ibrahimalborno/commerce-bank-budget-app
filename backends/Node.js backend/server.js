require("dotenv").config();

if (!process.env.JWT_SECRET) {
  console.error(
    "JWT_SECRET is missing. Copy .env.example to .env and fill it in."
  );
  process.exit(1);
}

const app = require("./app");
const createTables = require("./db/setup");

const port = process.env.PORT || 5000;

createTables()
  .then(() => {
    app.listen(port, () => console.log(`✅ Server running on port ${port}`));
  })
  .catch((err) => {
    console.error(
      "Could not reach the database. Check the DB_ values in .env."
    );
    console.error(err.message);
    process.exit(1);
  });

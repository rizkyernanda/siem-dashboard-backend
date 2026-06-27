const fs = require("fs");
const path = require("path");
const db = require("../../config/connections/postgres");

async function runMigrations() {
  const migrationDir = __dirname;
  const migrationFiles = fs
    .readdirSync(migrationDir)
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of migrationFiles) {
    const sql = fs.readFileSync(path.join(migrationDir, file), "utf8");
    console.log(`Running migration ${file}`);
    await db.query(sql);
  }

  await db.pool.end();
  console.log("Migrations completed");
}

runMigrations().catch(async (error) => {
  console.error("Migration failed");
  console.error(error);
  await db.pool.end();
  process.exit(1);
});

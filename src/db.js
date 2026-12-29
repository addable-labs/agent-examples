import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const folder = new URL("../migrations/", import.meta.url);

// Opens the database and runs the migrations that have not run in it yet,
// in the order of their numbers.
export function openDatabase(path) {
  const db = new DatabaseSync(path);
  db.exec("CREATE TABLE IF NOT EXISTS migrations (file TEXT PRIMARY KEY)");
  const done = new Set(db.prepare("SELECT file FROM migrations").all().map((row) => row.file));

  for (const file of readdirSync(folder).filter((name) => name.endsWith(".sql")).sort()) {
    if (done.has(file)) continue;
    db.exec(readFileSync(new URL(file, folder), "utf8"));
    db.prepare("INSERT INTO migrations (file) VALUES (?)").run(file);
  }
  return db;
}

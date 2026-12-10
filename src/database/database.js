import Database from "better-sqlite3";

const db = new Database("./logs.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT NOT NULL,
    level TEXT NOT NULL,
    service TEXT NOT NULL,
    message TEXT NOT NULL,
    UNIQUE(timestamp, level, service, message)
  );
`);

// Remove duplicatas antigas
db.exec(`
  DELETE FROM logs
  WHERE id NOT IN (
    SELECT MIN(id)
    FROM logs
    GROUP BY timestamp, level, service, message
  );
`);

// Garante que não haverá duplicatas futuras
db.exec(`
  CREATE UNIQUE INDEX IF NOT EXISTS idx_logs_unique
  ON logs(timestamp, level, service, message);
`);

export default db;
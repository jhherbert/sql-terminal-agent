import fs from "node:fs";
import readline from "node:readline";
import db from "../database/database.js";

async function readLogs() {
  const stream = fs.createReadStream("./logs/app.log");

  const reader = readline.createInterface({
    input: stream,
    crlfDelay: Infinity
  });

  const insertLog = db.prepare(`
    INSERT OR IGNORE INTO logs (timestamp, level, service, message)
    VALUES (?, ?, ?, ?)
  `);

  for await (const line of reader) {
    if (!line.trim()) continue;

    const log = JSON.parse(line);

    insertLog.run(
      log.timestamp,
      log.level,
      log.service,
      log.message
    );
  }

  console.log("Logs armazenados no SQLite!");
}

export { readLogs };
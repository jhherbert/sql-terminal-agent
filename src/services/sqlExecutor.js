import Database from "better-sqlite3";
import { validateSQL } from "./sqlValidator.js";

// Abre uma conexão exclusivamente para leitura
const db = new Database("./logs.db", {
  readonly: true,
  fileMustExist: true
});

function executeSQL(sql) {
  const safeSQL = validateSQL(sql);

  const statement = db.prepare(safeSQL);

  return statement.all();
}

function closeSQLExecutor() {
  db.close();
}

export { executeSQL, closeSQLExecutor };
import db from "./database.js";

// Conta todos os erros
function getErrorCount() {
  return db.prepare(`
    SELECT COUNT(*) AS total
    FROM logs
    WHERE level = 'ERROR'
  `).get();
}

// Conta todos os registros
function getLogCount() {
  return db.prepare(`
    SELECT COUNT(*) AS total
    FROM logs
  `).get();
}

// Conta os WARNING
function getWarningCount() {
  return db.prepare(`
    SELECT COUNT(*) AS total
    FROM logs
    WHERE level = 'WARNING'
  `).get();
}

// Lista os erros por serviço
function getErrorsByService() {
  return db.prepare(`
    SELECT service, COUNT(*) AS total
    FROM logs
    WHERE level = 'ERROR'
    GROUP BY service
    ORDER BY total DESC
  `).all();
}

function getLogsByService() {
  return db.prepare(`
    SELECT service, COUNT(*) AS total
    FROM logs
    GROUP BY service
    ORDER BY total DESC
  `).all();
}

export {
  getErrorCount,
  getLogCount,
  getWarningCount,
  getErrorsByService,
  getLogsByService
};
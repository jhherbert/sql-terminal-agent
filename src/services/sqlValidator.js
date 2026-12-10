function validateSQL(sql) {
  if (typeof sql !== "string" || !sql.trim()) {
    throw new Error("SQL vazio ou inválido.");
  }

  const query = sql.trim().replace(/;\s*$/, "");

  // Somente SELECT
  if (!/^SELECT\b/i.test(query)) {
    throw new Error("Apenas consultas SELECT são permitidas.");
  }

  // Bloqueia múltiplas instruções
  if (query.includes(";")) {
    throw new Error("Múltiplas instruções não são permitidas.");
  }

  // Bloqueia comentários SQL
  if (/--|\/\*/.test(query)) {
    throw new Error("Comentários SQL não são permitidos.");
  }

  // Confere as tabelas utilizadas
  const tables = [
    ...query.matchAll(/\b(?:FROM|JOIN)\s+([a-zA-Z_][a-zA-Z0-9_]*)/gi)
  ];

  if (
    tables.length === 0 ||
    tables.some((match) => match[1].toLowerCase() !== "logs")
  ) {
    throw new Error("A consulta só pode acessar a tabela logs.");
  }

  return query;
}

export { validateSQL };
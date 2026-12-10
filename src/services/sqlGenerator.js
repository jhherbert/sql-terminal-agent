import { askAI } from "./aiService.js";

async function generateSQL(question) {
  const prompt = `
Você é um especialista em SQL e SQLite.

O banco possui somente esta tabela:

Tabela: logs
- id: INTEGER
- timestamp: TEXT
- level: TEXT
- service: TEXT
- message: TEXT

Regras obrigatórias:
1. Gere apenas uma consulta SQL.
2. Utilize somente a tabela logs.
3. Gere somente comandos SELECT.
4. Não utilize INSERT, UPDATE, DELETE, DROP ou ALTER.
5. Não invente tabelas ou colunas.
6. Não explique o SQL.
7. Retorne somente o código SQL, sem markdown.
8. Sempre utilize aliases claros em consultas agregadas.
   Exemplo: COUNT(*) AS total.

Pergunta do usuário:
${question}
`;

  const response = await askAI(prompt);

  return response
    .replace(/^```sql\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
}

export { generateSQL };
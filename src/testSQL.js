import { generateSQL } from "./services/sqlGenerator.js";
import { executeSQL } from "./services/sqlExecutor.js";

console.log("1. Recebendo pergunta...");

try {
  const question = "Quantos erros existem?";

  const sql = await generateSQL(question);

  console.log("\n2. SQL gerado pelo Gemini:");
  console.log(sql);

  console.log("\n3. Executando consulta no SQLite...");

  const result = executeSQL(sql);

  console.log("\n4. Resultado:");
  console.log(result);

} catch (error) {
  console.error("\nErro:", error.message);
}
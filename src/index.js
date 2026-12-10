import { formatResponse } from "./services/responseFormatter.js";
import readline from "node:readline";
import { readLogs } from "./services/logReader.js";
import { generateSQL } from "./services/sqlGenerator.js";
import {
  executeSQL,
  closeSQLExecutor
} from "./services/sqlExecutor.js";
import db from "./database/database.js";
import { validateQuestion } from "./services/questionValidator.js";

console.log("\n🤖 SQL Terminal Agent iniciado!\n");

await readLogs();

const terminal = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("\nDigite sua pergunta.");
console.log("Digite 'sair' para encerrar.\n");

let processing = false;

terminal.on("line", async (question) => {
  const cleanQuestion = question.trim();

  if (!cleanQuestion) {
    console.log("\nDigite uma pergunta válida.");
    return;
  }

  if (cleanQuestion.toLowerCase() === "sair") {
    if (processing) {
      console.log("\nAguarde o processamento terminar.");
      return;
    }

    console.log("\nEncerrando agente... Até a próxima!");

    terminal.close();
    db.close();
    closeSQLExecutor();

    return;
  }

  if (processing) {
    console.log("\nAinda estou processando. Aguarde...");
    return;
  }

  processing = true;

 try {
  validateQuestion(cleanQuestion);

  console.log("\n🤖 Analisando sua pergunta...");

  const sql = await generateSQL(cleanQuestion);

    console.log("\nSQL gerado:");
    console.log(sql);

    console.log("\nConsultando o banco de dados...");

    const result = executeSQL(sql);

    console.log("\n🤖 Resposta:");

    const formattedResult = formatResponse(result);

   if (typeof formattedResult === "string") {
   console.log(formattedResult);
   }  else {
   console.table(formattedResult);
   }

  } catch (error) {
    console.error("\nNão foi possível responder:", error.message);

  } finally {
    processing = false;

    console.log("\nFaça outra pergunta ou digite 'sair':");
  }
});
import { askAI } from "./services/aiService.js";

console.log("1. Iniciando teste...");

try {
  const answer = await askAI(
    "Responda apenas: Gemini funcionando!"
  );

  console.log("2. Resposta da IA:", answer);
} catch (error) {
  console.error("Erro na chamada:", error.message);
}
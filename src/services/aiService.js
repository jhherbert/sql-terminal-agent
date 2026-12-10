import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Chave GEMINI_API_KEY não encontrada no .env");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function askAI(question) {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: question
      });

      return response.text;

    } catch (error) {
      if (error.status !== 503 || attempt === maxAttempts) {
        throw error;
      }

      const waitTime = attempt * 3000;

      console.log(
        `Gemini indisponível. Nova tentativa em ${waitTime / 1000}s...`
      );

      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
}

export { askAI };
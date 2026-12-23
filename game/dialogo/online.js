import { GoogleGenAI } from "@google/genai";
import { readFileSync } from "node:fs";

export function criarChat(npc, person, monstro) {
  const lore = readFileSync(npc.lore, "utf8");

  process.loadEnvFile("./.env");

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const chat = ai.chats.create({
    config: {
      systemInstruction: `${lore} ${npc.contextoOnline?.(person, monstro) ?? ""}`,
      maxOutputTokens: 150,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          resposta: {
            type: "STRING",
          },
          tipo: {
            type: "STRING",
            enum: ["dialogo", "despedida"],
          },
        },
        required: ["resposta", "tipo"],
      },
    },
    model: "gemini-3.5-flash-lite",
  });

  return chat;
}

export async function dialogoOnline(pergunta, chat, npc) {
  try {
    const resposta = await chat.sendMessage({
      message: pergunta,
    });

    const dados = JSON.parse(resposta.text);

    return [dados.resposta, dados.tipo];
  } catch {
    return [npc?.erroOnline ?? "Calma Devagar", "invalido"];
  }
}

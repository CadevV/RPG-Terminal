import { GoogleGenAI } from "@google/genai";
import { readFileSync } from "node:fs";

export function criarChat(npc) {
  const lore = readFileSync(npc.lore, "utf8");

  process.loadEnvFile("./.env");

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const chat = ai.chats.create({
    config: {
      systemInstruction: `${lore}

        REGRAS DE DIÁLOGO:
        - Responda de maneira natural, curta e objetiva.
        - Utilize no máximo 40 palavras por resposta.
        - Evite explicações longas e descrições desnecessárias.
        - Não narre ações ou pensamentos do personagem.
        - Mantenha a personalidade do NPC.
        - Utilize o tipo "dialogo" quando a conversa deve continuar.
        - Utilize o tipo "despedida" quando o jogador demonstrar intenção de encerrar a conversa.
        - A propriedade "resposta" deve conter somente a fala do NPC.
        `,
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

  return chat
}

export async function dialogoOnline(pergunta, chat) {
  const resposta = await chat.sendMessage({
    message: pergunta,
  });

  const dados = JSON.parse(resposta.text);

  return [dados.resposta, dados.tipo];
}

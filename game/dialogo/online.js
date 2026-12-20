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
      systemInstruction: `${lore}
        REGRAS DE DIÁLOGO:
        - Fale como uma pessoa real, não como um assistente.
        - Não tente ser prestativo a todo momento.
        - Permita hesitações, ironias, respostas incompletas
          e mudanças naturais de assunto.
        - Não explique suas emoções quando puder demonstrá-las
          através da maneira de falar.
        - Utilize no máximo 40 palavras por resposta.
        - Evite explicações longas e descrições desnecessárias.
        - Não narre ações ou pensamentos do personagem.
        - Mantenha a personalidade do NPC.
        - Utilize o tipo "dialogo" quando a conversa deve continuar.
        - Utilize o tipo "despedida" quando o jogador demonstrar intenção de encerrar a conversa.
        - A propriedade "resposta" deve conter somente a fala do NPC.
        - Não termine toda resposta com uma pergunta.
        - Não mencione constantemente suas crenças ou seu passado.
        - Não revele informações pessoais sem uma razão natural.
        - Não mude suas convicções facilmente para agradar o jogador.

        INFORMAÇÕES PERCEPTÍVEIS DO JOGADOR:
        - A classe aparente do jogador é ${person.classe}.
        - A condição física aparente do jogador deve ser interpretada
          comparando sua vida atual (${person.vida}) com sua
          vida máxima (${person.vidaMax}).
        - Interprete essa proporção como sinais físicos de saúde,
          ferimentos ou debilidade.
        - Nunca mencione valores numéricos, porcentagens ou pontos de vida.
        - Reaja à condição física do jogador conforme a personalidade do NPC.
        - Não invente ferimentos específicos que não foram informados.
        - Não mencione a condição física em todas as respostas,
          apenas quando for relevante ou natural.
        - Não presuma informações sobre o jogador que não foram fornecidas ou reveladas durante a conversa.

        INFORMAÇÕES ADQUIRIVEIS (Depedendo se o jogador agradar o npc ele pode soltar essa informação ou item para ajudar)
        -O Monstro que está na ${monstro.local} é o ${monstro.nome}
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

  return chat;
}

export async function dialogoOnline(pergunta, chat) {
  try {
    const resposta = await chat.sendMessage({
      message: pergunta,
    });

    const dados = JSON.parse(resposta.text);

    return [dados.resposta, dados.tipo];
  } catch {
    return ["Calma Jovem fala mais devegar", "invalido"];
  }
}

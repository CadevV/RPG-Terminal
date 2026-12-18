import { normalizarTexto } from "../../components/normalizarTexto.js";

export function conversar(pergunta, npc) {
  pergunta = normalizarTexto(pergunta);

  let maiorPontuacao = 0;
  let melhorResposta = null;

  for (const key of npc) {
    const encontrou = key.palavras.filter((palavra) =>
      pergunta.includes(normalizarTexto(palavra)),
    );

    for (const palavra of encontrou) {
      if (palavra.length > maiorPontuacao) {
        maiorPontuacao = palavra.length;
        melhorResposta = key;
      }
    }
  }

  if (melhorResposta) {
    return [melhorResposta.resposta, melhorResposta.tipo];
  }

  const naoEntendi = npc.find((el) => el.tipo === "invalido");
  return [naoEntendi.resposta, naoEntendi.tipo];
}

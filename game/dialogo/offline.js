export function conversar(pergunta, npc) {
  pergunta = pergunta.toLowerCase();

  let maiorPontuacao = 0;
  let melhorResposta = null;

  for (const key of npc) {
    const encontrou = key.palavras.filter((palavra) =>
      pergunta.includes(palavra),
    );

    for (const palavra of encontrou) {
      if (palavra.length > maiorPontuacao) {
        maiorPontuacao = palavra.length;
        melhorResposta = key;
      }
    }

    if (melhorResposta) {
      return [melhorResposta.resposta, melhorResposta.tipo];
    }
  }

  const naoEntendi = npc.find((el) => el.tipo === "invalido");
  return [naoEntendi.resposta, naoEntendi.tipo];
}

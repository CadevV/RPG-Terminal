import { normalizarTexto } from "../../components/normalizarTexto.js";

export function adicionarAssuntoDinamico(
  tipo /* Topico (String) */,
  palavrasChave /* As palavras que acionam a conversa (Array de String) */,
  resposta /* Resposta que o npc dá (String) */,
  npc /* Objeto do npc (Array de Object) */,
) {
  const verificarDuplicidade = npc.find((el) => el.tipo === tipo);

  if (verificarDuplicidade) {
    verificarDuplicidade.palavras = palavrasChave;
    verificarDuplicidade.resposta = resposta;
    return;
  }

  const newAssunto = {
    tipo: tipo,
    palavras: palavrasChave,
    resposta: resposta,
  };

  npc.push(newAssunto);
}

function sortearReposta(resposta){
  if(!Array.isArray(resposta)){
    return resposta
  }

  const index = Math.floor(Math.random() * resposta.length)

  return resposta[index]
}

export function conversar(pergunta, npc, infos) {
  adicionarAssuntoDinamico(
    "ajudaInfo",
    ["monstro", "ajudar", infos.nome, "caçar", "desafio", infos.local],
    ` 
    Tem um ${infos.nome} ${
      //Buscar uma solução melhor depois
      infos.vidaMax <= 10
        ? "Acho que é um otimo alvo para iniciantes"
        : infos.vidaMax <= 30
          ? `Não Recomendo ir para a ${infos.local} a não ser que queira um desafio`
          : `Não vá a ${infos.local} não quero ter que recolher seus restos mortais`
    }`,
    npc,
  );
  pergunta = normalizarTexto(pergunta);

  let maiorPontuacao = 0;
  let melhorResposta = null;

  for (const key of npc) {
    const encontrou = key.palavras.filter((palavra) =>
      new RegExp(`\\b${normalizarTexto(palavra)}\\b`).test(pergunta)
    );

    for (const palavra of encontrou) {
      if (palavra.length > maiorPontuacao) {
        maiorPontuacao = palavra.length;
        melhorResposta = key;
      }
    }
  }

  if (melhorResposta) {
    return [sortearReposta(melhorResposta.resposta), melhorResposta.tipo];
  }

  const naoEntendi = npc.find((el) => el.tipo === "invalido");
  return [sortearReposta(naoEntendi.resposta), naoEntendi.tipo];
}

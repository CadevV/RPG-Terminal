import { adicionarAssuntoDinamico } from "../../../game/dialogo/offline.js";
import { clodoaldo } from "./clodoaldo.js";

export function seedClodoaldo(infos) {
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
    clodoaldo,
  );
}
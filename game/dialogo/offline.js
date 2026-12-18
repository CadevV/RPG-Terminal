import { clodoaldo } from "../../data/npcs/clodoaldo.js";

export function conversar(pergunta) {
    pergunta = pergunta.toLowerCase();

    for (const key of clodoaldo) {
        const encontrou = key.palavras.some(
            palavra => pergunta.includes(palavra)
        );

        if (encontrou) {
            return key.resposta;
        }
    }

    return "Não entendi.";
}
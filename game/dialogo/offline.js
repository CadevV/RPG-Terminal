export function conversar(pergunta, npc) {
    pergunta = pergunta.toLowerCase();

    for (const key of npc) {
        const encontrou = key.palavras.some(
            palavra => pergunta.includes(palavra)
        );

        if (encontrou) {
            return key.resposta;
        }
    }

    return "Não entendi.";
}
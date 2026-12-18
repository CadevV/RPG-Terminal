export function conversar(pergunta, npc) {
    pergunta = pergunta.toLowerCase();

    for (const key of npc) {
        const encontrou = key.palavras.some(
            palavra => pergunta.includes(palavra)
        );

        if (encontrou) {
            return [key.resposta, key.tipo];
        }
    }

    const naoEntendi = npc.find((el) => el.tipo === "invalido")
    return [naoEntendi.resposta, naoEntendi.tipo];
}
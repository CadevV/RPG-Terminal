import { regrasDialogo } from "../regras.js";

export function contextoClodoaldo(person, monstro) {
    return `
        ${regrasDialogo(person)}
        INFORMAÇÕES ADQUIRIVEIS (Depedendo se o jogador agradar o npc ele pode soltar essa informação ou item para ajudar)
        -O Monstro que está na ${monstro.local} é o ${monstro.nome}`
} 
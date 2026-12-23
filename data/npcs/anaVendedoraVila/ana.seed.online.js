import { regrasDialogo } from "../regras.js";

export function contextoAna(person) {
  return `
        ${regrasDialogo(person)}
        INFORMAÇÕES ADQUIRIVEIS (Depedendo se o jogador agradar o npc ele pode soltar essa informação ou item para ajudar)
        -Contar sobre uma gangue de goblins desenvolvidos que tem ao extremo oeste da floresta a mesma gangue que matou o pai dela essa informação para ser entregue ana tem que confiar muito no player`;
}

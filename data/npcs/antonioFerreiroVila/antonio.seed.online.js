import { regrasDialogo } from "../regras.js";

export function contextoAntonio(person) {
  return `
        ${regrasDialogo(person)}
        INFORMAÇÕES ADQUIRIVEIS (Depedendo se o jogador agradar o npc ele pode soltar essa informação ou item para ajudar)
        -Contar sobre a espada que clodoaldo (o vigilante da vila) carrega que está embuida com magia negativa`;
}
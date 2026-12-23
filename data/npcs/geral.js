import { clodoaldo } from "./clodoaldoVila/clodoaldo.js";
import { seedClodoaldo } from "./clodoaldoVila/clodoaldo.seed.js";
import { contextoClodoaldo } from "./clodoaldoVila/clodoaldo.seed.online.js";

export const npcs = [
  {
    idGlobal: 1,
    nome: "Clodoaldo",
    seed: seedClodoaldo,
    contextoOnline: contextoClodoaldo,
    descricao:
      "Você encontra um camponês vestindo armadura e carregando uma espada velha.",
    infos: clodoaldo,
    lore: "./lore/npcs/clodoaldo.md",
    regiao: "vila",
    local: "lavoura",
    emocional: {insultado: 2}
  },
];
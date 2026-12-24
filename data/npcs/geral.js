import { ana } from "./anaVendedoraVila/ana.js";
import { contextoAna } from "./anaVendedoraVila/ana.seed.online.js";
import { antonio } from "./antonioFerreiroVila/antonio.js";
import { contextoAntonio } from "./antonioFerreiroVila/antonio.seed.online.js";
import { clodoaldo } from "./clodoaldoVila/clodoaldo.js";
import { seedClodoaldo } from "./clodoaldoVila/clodoaldo.seed.js";
import { contextoClodoaldo } from "./clodoaldoVila/clodoaldo.seed.online.js";
import { anaComerciante, antonioFerreiro } from "./comerciantes.js";

export const npcs = [
  {
    idGlobal: 1,
    nome: "Clodoaldo",
    seed: seedClodoaldo,
    contextoOnline: contextoClodoaldo,
    erroOnline: "Calma Jovem fala mais devegar",
    descricao:
      "Você encontra um camponês vestindo armadura e carregando uma espada velha.",
    infos: clodoaldo,
    lore: "./lore/npcs/vila/clodoaldo.md",
    regiao: "vila",
    local: "lavoura",
    comerciante: null,
    emocional: {insultado: 3}
  },
  {
    idGlobal: 2,
    nome: "Ana",
  //seed: ,
    contextoOnline: contextoAna,
    erroOnline: "Calma deixa eu ver entendi pode repetir?",
    descricao:
      "Você vê uma jovem vendendora andando carregando uma grande bolsa",
    infos: ana,
    lore: "./lore/npcs/vila/ana.md",
    regiao: "vila",
    local: "centro",
    comerciante: anaComerciante,
    emocional: {insultado: 1}
  },
  {
    idGlobal: 3,
    nome: "antonio",
  //seed: ,
    contextoOnline: contextoAntonio,
    erroOnline: "A fala é que nem temperar um metal não pode ser apressado ent por favor repita",
    descricao:
      "Você vê um homum maduro batendo o martelo em sua forja com um semblante concentrado",
    infos: antonio,
    lore: "./lore/npcs/vila/antonio.md",
    regiao: "vila",
    local: "ferreiro",
    comerciante: antonioFerreiro,
    emocional: {insultado: 9}
  },
];
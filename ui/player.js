import chalk from "chalk";
import { condicaoFisica, personActive } from "../game/player.js";
import { barra } from "../components/barraVida.js";
import { verificarProximoLevel } from "../game/level/xp.js";
import { gerarExibirMenu } from "../components/box.js";

export function exibirPlayer() {
  const infos = [
    `Nome: ${personActive.nome}`,
    `Classe: ${personActive.classe}`,
    `xp: ${personActive.xp}/${verificarProximoLevel()}`,
    `Moedas: ${personActive.moeda}`,
    `${"─".repeat(8)}Atributos Atuais${"─".repeat(8)}`,
    `Vida: ${personActive.vida}/${personActive.vidaMax} ${barra(personActive.vida, personActive.vidaMax)}`,
    `Condição: ${condicaoFisica(personActive.vida, personActive.vidaMax)}`,
    `Defesa: ${personActive.defesa}`,
    `Dano: ${personActive.dano}`,
    `Velocidade: ${personActive.velocidade}`,
  ];

  gerarExibirMenu("FICHA PERSONAGEM", [...infos]);
}

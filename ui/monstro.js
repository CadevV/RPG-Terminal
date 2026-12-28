import chalk from "chalk";
import { barra } from "../components/barraVida.js";
import { condicaoFisica } from "../game/player.js";
import { gerarExibirMenu } from "../components/box.js";

export function exibirMonstro(monstro) {
  const infos = [
    `Nome: ${monstro.nome}`,
    `Vida: ${monstro.vida}/${monstro.vidaMax} ${barra(monstro.vida, monstro.vidaMax)}`,
    `Condição: ${condicaoFisica(monstro.vida, monstro.vidaMax)}`,
    `Dano: ${monstro.dano}`,
    `Velocidade: ${monstro.velocidade}`,
    "Descrição:",
    monstro.desc
  ];

  gerarExibirMenu(chalk.red("INFOS MONSTRO"), [...infos])
}

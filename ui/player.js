import chalk from "chalk";
import { condicaoFisica, personActive } from "../game/player.js";
import { barra } from "../components/barraVida.js";
import { verificarProximoLevel } from "../game/level/xp.js";

export function exibirPlayer() {
  console.log(
    `${"=".repeat(10)}${chalk.blue("INFOS PLAYER")}${"=".repeat(10)}`,
  );

  console.log(`Nome: ${personActive.nome}`);
  console.log(`Classe: ${personActive.classe}`);
  console.log(`Level: ${personActive.level}`);
  console.log(`xp: ${personActive.xp}/${verificarProximoLevel()}`);
  console.log(`Moedas: ${personActive.moeda}`)

  console.log()
  console.log(`${"-".repeat(8)}Atributos Atuais${"-".repeat(8)}`)
  console.log()

  console.log(
    `Vida: ${personActive.vida}/${personActive.vidaMax} ${barra(personActive.vida, personActive.vidaMax)}`,
  );
  console.log(`Condição: ${condicaoFisica(personActive.vida, personActive.vidaMax)}`)
  console.log(`Defesa: ${personActive.defesa}`);
  console.log(`Dano: ${personActive.dano}`);
  console.log(`Velocidade: ${personActive.velocidade}`);

  console.log(`${"=".repeat(32)}`);
}

import { monstros } from "../data/monstros.js";
import chalk from "chalk";

let registro = [];

export function getRegistro() {
  return registro;
}

export function limparRegistro() {
  registro = [];
}

export function selectMonster() {
  const monsterRandom = Math.floor(Math.random() * monstros.length);

  const newMonster = {
    ...monstros[monsterRandom],
  };

  return newMonster;
}

export function verificarVitoria(player, monster) {
  if (player.vida <= 0 && monster.vida > 0) {
    return "monstro";
  } else if (player.vida > 0 && monster.vida <= 0) {
    return "player";
  }
}

export function atacar(alvo, atacante) {
  if (alvo.vida <= 0 || atacante.vida <= 0) {
    return [0, alvo.vida];
  }

  let dano = 0;

  // Gambiarra Refatorar depois
  if (alvo.defendendo) {
    alvo.defendendo = false;
    alvo.riposta = true;
    if (!atacante.riposta) {
      dano = Math.max(0, atacante.dano - alvo.defesa);
    } else {
      dano = Math.max(
        0,
        atacante.dano - alvo.defesa + Math.round(atacante.defesa * 0.9),
      );
    }

    alvo.vida -= dano;
  } else {
    if (atacante.riposta) {
      dano = atacante.dano + Math.round(atacante.defesa * 0.9);
      atacante.riposta = false;
    } else {
      dano = atacante.dano;
    }
    alvo.vida -= dano;
  }

  const action = `${chalk.blue(atacante.nome)} Atacou ${chalk.red(alvo.nome)} causou ${chalk.red(dano)} pontos de dano`;
  registro.push(action);

  return [dano, alvo.vida];
}

export function defender(defensor) {
  defensor.defendendo = true;

  const action = `${chalk.blue(defensor.nome)} Defendeu e Ignorou ${defensor.defesa} de dano e abriu uma brecha no inimigo`;

  registro.push(action);

  return defensor
}

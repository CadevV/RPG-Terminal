import { personActive } from "../player.js";

export function verificarProximoLevel() {
  const proximoLevel = (personActive.level + 50 * personActive.level) * 2; // regra de xp por nivel

  return proximoLevel;
}

export function verificarUpou() {
  let upou = false;
  let leveis = 0

  while (personActive.xp >= verificarProximoLevel()) {
    personActive.xp -= verificarProximoLevel();
    personActive.level++;
    leveis += 1
    upou = true;
  }

  return {status: upou, quantia: leveis};
}

export function adicionarXp(min, max) {
  const total = Math.floor(Math.random() * (max - min + 1)) + min;

  personActive.xp += total;

  const upou = verificarUpou();

  return { xpObtido: total, upou: upou };
}

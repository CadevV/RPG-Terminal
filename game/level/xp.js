import { personActive } from "../player.js";

export function verificarProximoLevel() {
  const proximoLevel = (personActive.level + 50 * personActive.level) * 2;

  return proximoLevel;
}

export function verificarUpou() {
  let xpNescessario = verificarProximoLevel();
  while (xpNescessario <= personActive.xp) {
    xpNescessario = verificarProximoLevel();
    personActive.xp -= xpNescessario;
    personActive.level++;
    if (xpNescessario >= personActive.xp) {
      return true;
    }
  }

  return false;
}

export function adicionarXp(min, max) {
  const total = Math.floor(Math.random() * (max - min + 1)) + min;

  personActive.xp += total;

  const upou = verificarUpou();

  return { xpObtido: total, upou: upou };
}

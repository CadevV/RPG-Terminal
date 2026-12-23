import { personActive } from "../player.js";

export function acresentarMoeda(min, max) {
  const total = Math.floor(Math.random() * (max - min + 1)) + min;

  personActive.moeda += total;

  return total;
}

export function removerMoeda(quantia) {
  if (personActive.moeda - quantia < 0 || quantia <= 0) {
    return false;
  }

  personActive.moeda -= quantia;

  return true;
}

export function consultarMoeda() {
  return personActive.moeda;
}

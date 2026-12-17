import chalk from "chalk";

export function barra(vidaAtual, vidaMaxima) {
  const prop = vidaMaxima > 0 ? Math.max(0, Math.min(1, vidaAtual / vidaMaxima)) : 0;
  const tam = Math.round(prop * 20);

  let barra = "█".repeat(tam);
  const preencher = 20 - barra.length;

  if (preencher >= 0) {
    barra = chalk.green(barra) + chalk.red("░".repeat(preencher));
  }

  return barra;
}

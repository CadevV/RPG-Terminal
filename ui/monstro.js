import chalk from "chalk";
import { barra } from "../components/barraVida.js";

export function exibirMonstro(monstro){
    console.log(`${"=".repeat(10)}${chalk.red("INFOS MONSTRO")}${"=".repeat(10)}`)

    console.log(`Nome: ${monstro.nome}`);
    console.log(`Vida: ${monstro.vida}/${monstro.vidaMax} ${barra(monstro.vida, monstro.vidaMax)}`)
    console.log(`Dano: ${monstro.dano}`)
    console.log(`Velocidade: ${monstro.velocidade}`)

    console.log(`${"=".repeat(33)}`)
}
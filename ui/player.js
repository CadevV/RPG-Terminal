import chalk from "chalk";
import { personActive } from "../game/player.js";
import { exibirInfoClass } from "./classe.js"

export function exibirPlayer(){
    console.log(`${"=".repeat(10)}${chalk.blue("INFOS PLAYER")}${"=".repeat(10)}`)
    console.log(`Nome: ${personActive.nome}`);

    exibirInfoClass()
    console.log(`${"=".repeat(32)}`)
}
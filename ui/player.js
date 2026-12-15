import { personActive } from "../game/player.js";
import { exibirInfoClass } from "./classe.js"

export function exibirPlayer(){
    console.log(`${"=".repeat(10)} INFOS ${"=".repeat(10)}`)
    console.log(`Nome: ${personActive.nome}`);

    exibirInfoClass()
    console.log(`${"=".repeat(27)}`)
}
import { exibirInfoClass } from "./classe.js"

export function exibirPlayer(nome, classe){
    console.log(`${"=".repeat(10)} INFOS ${"=".repeat(10)}`)
    console.log(`Nome: ${nome}`);

    exibirInfoClass(classe)
    console.log(`${"=".repeat(27)}`)
}
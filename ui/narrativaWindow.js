import { enterContinue } from "../components/enterContinue.js"
import { falar } from "../game/dialogo/dialogoGeral.js"
import { limparTela } from "./limparTela.js"

export async function narrativa(input, textos){
    limparTela()
    for(const i of textos){
        console.log()
        await falar(i.toUpperCase() + "...")
        await enterContinue(input)
    }
    limparTela()
}
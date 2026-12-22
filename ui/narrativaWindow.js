import { enterContinue } from "../components/enterContinue.js"
import { readConfig } from "../components/readJson.js"
import { falar } from "../game/dialogo/dialogoGeral.js"
import { limparTela } from "./limparTela.js"

export async function narrativa(input, textos){
    const atual = readConfig()

    if(atual.narrativa === "off"){
        return
    }

    limparTela()
    
    for(const i of textos){
        console.log()
        await falar(i.toUpperCase() + "...")
        await enterContinue(input)
    }
    limparTela()
}
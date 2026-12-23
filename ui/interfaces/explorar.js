import chalk from "chalk"
import { locais, localActive } from "../../game/explorar.js"

export async function explorar(input){
    console.log(`${"=".repeat(10)}Explorar${"=".repeat(10)}`)

    console.log(`Local Geral: ${chalk.green(localActive.host)}`)
    console.log(`Sub Local: ${chalk.greenBright(localActive.subHost == "" ? "Nenhum" : localActive.subHost)}`)

    console.log()

    console.log(`Locais Dentro de ${localActive.host}`)
    for(const local of locais){
        if(local.nome === localActive.host){
            const lista = local.cont.map((el, index) => ({...el, id: index + 1}))
            for(const sub of lista){
                console.log(`[${sub.id}] - ${sub.sub}`)
            }
        }
    }
    await input.question("Caminhar até: ")
}
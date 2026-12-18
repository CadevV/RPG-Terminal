import { conversar } from "../../game/dialogo/offline.js"

export async function dialogo(input){
    console.log("Você Encontra um campones vestindo armadura e carregando uma espada velha")

    const pergunta = await input.question("Oque vc fala: ")

    const resposta = conversar(pergunta)

    console.log(resposta)
}
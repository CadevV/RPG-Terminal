import { limparTela } from "./limparTela.js"

export async function actionItem(input, item) {
    limparTela()

    let action = [
        {nome: "Equipar/Desequipar", break: false},
        {nome: "Jogar Fora", break: true},
        {nome: "Sair", break: true},
    ]
    action = action.map((el, index) => ({...el, id: index + 1}))

    console.log(item.nome)

    while (true) {
        for(const ac of action){
            console.log(`[${ac.id}] - ${ac.nome}`)
        }

        const selecionarAcao = await input.question("Selecione uma ação: ")

        const achar = action.find(el => el.id === Number(selecionarAcao))

        if(!achar){
            return
        }

        if(achar.break){
            break
        }
    }

    limparTela()
}
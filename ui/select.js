import { exibirInfoClass } from "./classe.js";
import { exibirErro } from "./erro.js";
import { limparTela } from "./limparTela.js";

export async function select(input, titulo, infos) {
  console.log(`${"=".repeat(10)}${titulo}${"=".repeat(10)}`);

  while (true) {
    let options
    if (!infos.classe) {
        options = [{
            id: 1,
            nome: "Confirmar Seleção",
            retorno: true
        }, {id: 2, nome: "Voltar Para Seleção", retorno: false}]
        exibirInfoClass(infos);
    }  

    console.log("Opções: ")
    for(const opt of options){
        console.log(`[${opt.id}] - ${opt.nome}`)
    }

    const resposta = await input.question("Escolha uma opção: ")

    const selecionado = options.find(el => Number(resposta) === el.id)

    console.log("=".repeat(titulo.length + 20));
    limparTela()
    
    if(selecionado?.retorno === true){
        return true        
    } else if(selecionado?.retorno === false) {
        return false
    } else {
        exibirErro("Invalido", "Reposta Invalida Tente novamente")
    }
  }
}

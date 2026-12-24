import chalk from "chalk";
import { enterContinue } from "../../components/enterContinue.js";
import { atualizarAtributos, personActive } from "../../game/player.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";

export async function uparLevel(input) {
  const optsUpar = [
    {
      nome: "Dano",
      atual: personActive.atributosBase.dano,
      novo: 1,
      func: () => (personActive.atributosBase.dano += 1),
    },
    {
      nome: "Defesa",
      atual: personActive.atributosBase.defesa,
      novo: 1,
      func: () => (personActive.atributosBase.defesa += 1),
    },
    {
      nome: "Velocidade",
      atual: personActive.atributosBase.velocidade,
      novo: 1,
      func: () => (personActive.atributosBase.velocidade += 1),
    },
    {
      nome: "Vida Maxima",
      atual: personActive.atributosBase.vidaMax,
      novo: 5,
      func: () => (
        (personActive.atributosBase.vidaMax += 5),
        (personActive.vida += 5)
      ),
    },
  ].map((el, index) => ({...el, id: index + 1}));
  while (true) {
    limparTela()
    console.log(`${"=".repeat(15)}Melhorar Atributos${"=".repeat(15)}`);

    console.log("")

    console.log("Selecione um atributo para upar")

    for(const opt of optsUpar){
        console.log(`[${opt.id}] - ${opt.nome} ${chalk.green(`"UPAR [+${opt.novo}]"`)}`)
    }

    const select = await input.question("Selecione um Atributo para upar: ")

    const encontrar = optsUpar.find((el) => el.id === Number(select))

    if(!encontrar){
        exibirErro("Erro", "Opção invalida")
        await enterContinue(input)
        continue
    }

    encontrar.func()
    console.log(`Upou ${encontrar.novo} pontos do atributo ${encontrar.nome}`)
    atualizarAtributos()

    await enterContinue(input)
    limparTela();
    break
  }
}
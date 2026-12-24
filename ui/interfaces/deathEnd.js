import chalk from "chalk";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { narrativa } from "../narrativaWindow.js";
import { falar } from "../../game/dialogo/dialogoGeral.js";
import { deletePerson, personActive } from "../../game/player.js";

export async function TelaMorte(input) {
  const option = [
    { nome: "Sair", func: falar, params: "Saindo...", continua: false },
    { nome: "Excluir", func: deletePerson, params: personActive.id, continua: false },
  ].map((el, index) => ({ ...el, id: index++ }));

  await narrativa(input, [
    "Você... Morreu",
    "Toda historia tem inicio meio e fim",
    "A sua encontrou o fim aqui",
    "Mas nunca é um adeus",
    "a historia de quem vc jogou acabou mas a sua está so começando",
  ]);

  while (true) {
    limparTela();
    console.log(`${"=".repeat(10)}Tela de morte${"=".repeat(10)}`);
    console.log();
    console.log("Você Morreu");
    console.log("Opções");
    for (const opt of option) {
      console.log(`[${opt.id}] - ${opt.nome}`);
    }

    const select = await input.question("Selecione um metodo para continuar: ");

    const encontrar = option.find((el) => el.id === Number(select));

    if (!encontrar) {
      exibirErro("Invalido", "Opção invalida");
      continue;
    }

    limparTela();
    console.log(
      `${"=".repeat(10)}${chalk.red(encontrar.nome)}${"=".repeat(10)}`,
    );
    await encontrar.func(encontrar.params);
    console.log()
    if(!encontrar.continua){
        process.exit(0)
    }
  }
}

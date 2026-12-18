import chalk from "chalk";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

const options = [
  { nome: "Modo Dialogo", atual: "offline", id: 0 },
  {
    nome: "Cadastrar Chave De API",
    atual: "Nenhuma api key cadastrada",
    id: 1,
  },
  {
    nome: "Sair",
    atual: "Selecione para sair",
    id: 2,
  },
];
export async function configs(input) {
  do {
    limparTela();
    console.log(`${"=".repeat(10)}CONFIGURAÇÔES${"=".repeat(10)}`);

    console.log("Opções");
    for (const opt of options) {
      console.log(`[${opt.id}] - ${opt.nome}: ${opt.atual}`);
    }

    let opcaoSelecionada;

    while (true) {
      const select = await input.question(
        "Selecione uma opção para configurar: ",
      );

      opcaoSelecionada = options.find((el) => el.id === Number(select));

      if (opcaoSelecionada) {
        break;
      }
      exibirErro("Não encontrado", "Seleção invalida selecione outro");
    }

    console.log(opcaoSelecionada.nome);
    if (opcaoSelecionada.nome === "sair") {
      const confirma = await input.question(
        `${chalk.red("Certeza")} que quer ${chalk.red("sair")} das configurações? (0 - sair): `,
      );

      if (confirma === "0") {
        break;
      }
    }

    console.log("=".repeat(33));
  } while (true);
}

import chalk from "chalk";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { patchConfig, readConfig } from "../../components/readJson.js";

export async function configs(input) {
  do {
    const configsInfos = readConfig();

    const options = [
      {
        nome: "Modo Dialogo",
        key: "dialogo",
        atual: configsInfos.dialogo,
        id: 0,
        act: ["online", "offline"],
      },
      {
        nome: "Cadastrar Chave De API",
        key: "apiKey",
        atual: configsInfos.apiKey,
        id: 1,
        act: ["Chave Cadastrada", "Nenhuma Chave de api cadastrada"],
      },
    ];
    limparTela();
    console.log(`${"=".repeat(10)}CONFIGURAÇÔES${"=".repeat(10)}`);

    console.log("Opções");
    for (const opt of options) {
      console.log(`[${opt.id}] - ${opt.nome}: ${opt.atual}`);
    }
    console.log("[-1] - Sair");

    let opcaoSelecionada;
    let select;

    while (true) {
      select = await input.question("Selecione uma opção para configurar: ");

      if (select === "-1") {
        break;
      }

      opcaoSelecionada = options.find((el) => el.id === Number(select));

      if (opcaoSelecionada) {
        break;
      }
      exibirErro("Não encontrado", "Seleção invalida selecione outro");
    }

    if (opcaoSelecionada) {
      console.log(opcaoSelecionada.nome);

      const [off, on] = opcaoSelecionada.act;

      configsInfos[opcaoSelecionada.key] =
        off === configsInfos[opcaoSelecionada.key] ? on : off;
      patchConfig(configsInfos);
    }

    if (select === "-1") {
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

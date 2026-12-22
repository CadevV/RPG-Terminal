import chalk from "chalk";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { patchConfig, readConfig } from "../../components/readJson.js";
import { alterarDialogo, genericConfig, getApiKey } from "../../game/cadastroConfigs.js";

export async function configs(input) {
  do {
    const configsInfos = readConfig();

    const options = [
      {
        nome: "Modo Dialogo",
        key: "dialogo",
        atual: configsInfos.dialogo,
        id: 0,
        act: [
          { nome: "online", estado: true },
          { nome: "offline", estado: false },
        ],
        data: alterarDialogo,
      },
      {
        nome: "Cadastrar Chave De API",
        key: "apiKey",
        atual: configsInfos.apiKey,
        id: 1,
        act: [
          { nome: "Chave Cadastrada", estado: true },
          { nome: "Nenhuma Chave de api cadastrada", estado: false },
        ],
        data: getApiKey,
      },

      {
        nome: "Ativar ou Desativar Narrativa",
        key: "narrativa",
        atual: configsInfos.narrativa,
        id: 2,
        act: [
          { nome: "on", estado: true },
          { nome: "off", estado: false },
        ],
        data: genericConfig,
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
      const state = off.nome === configsInfos[opcaoSelecionada.key] ? on : off;

      const dados = await opcaoSelecionada.data(input, state.estado);

      if (dados) {
        configsInfos[opcaoSelecionada.key] = state.nome;
        patchConfig(configsInfos);
      }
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

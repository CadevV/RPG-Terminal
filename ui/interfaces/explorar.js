import chalk from "chalk";
import { locais, localActive, trocarLocalSub } from "../../game/explorar.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { gerarExibirMenu } from "../../components/box.js";
import { Menu } from "../../components/menu.js";

export async function explorar(input) {
  while (true) {
    const infos = [
      `Local Geral: ${chalk.green(localActive.host)}`,
      `Sub Local: ${chalk.greenBright(localActive.subHost == "" ? "Nenhum" : localActive.subHost)}`,
      chalk.gray(localActive.descricao),
    ];

    limparTela();

    gerarExibirMenu("Explorar", [...infos]);

    let lista = [];
    for (const local of locais) {
      if (local.nome === localActive.host) {
        lista = local.cont.map((el, index) => ({
          ...el,
          id: index + 1,
          nome: el.sub === localActive.subHost ? `${el.sub} [${chalk.whiteBright('Você')}]` : el.sub,
        }));
      }
    }

    const locaisExploraveis = new Menu(`Locais Dentro de ${localActive.host}`, [
      ...lista,
    ]);
    locaisExploraveis.exibir();

    console.log();
    const caminhada = await locaisExploraveis.selecionar(input);
    if (caminhada?.id === 0) {
      break;
    }

    if (!caminhada) {
      exibirErro("Invalido", "Local Invalido");
      continue;
    }

    trocarLocalSub(caminhada.sub);
  }
}

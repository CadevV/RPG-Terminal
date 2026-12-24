import chalk from "chalk";
import { carregarInventario } from "../../game/inventario.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";
import { actionItem } from "../actionInventario.js";

function corRaridade(raridade) {
  const cores = [
    { nome: "comum", cor: chalk.gray(raridade) },
    { nome: "incomum", cor: chalk.green(raridade) },
    { nome: "raro", cor: chalk.blue(raridade) },
    { nome: "epico", cor: chalk.magenta(raridade) },
    { nome: "mitico", cor: chalk.red(raridade) },
    { nome: "lendario", cor: chalk.yellow(raridade) },
  ];

  const achou = cores.find((el) => el.nome === raridade);

  return achou.cor;
}

export async function inventario(input, personagem) {
  limparTela();

  while (true) {
    const inv = carregarInventario(personagem.id).map((el, index) => ({
      ...el,
      idLocal: index + 1,
    }));
    console.log(`${"=".repeat(30)}INVENTARIO${"=".repeat(30)}`);

    for (const item of inv) {
      console.log(
        `[${item.idLocal}] - Nome: ${item.nome} | Raridade: ${corRaridade(item.raridade)} | quantidade: ${item.quantidade} ${item.tipo !== "pocao" ? `[${item.equipado == 1 ? "Equipado" : "Desequipado"}]` : ""} `,
      );
    }
    console.log("[0] - SAIR");
    const selecionarItem = await input.question("Selecione um item: ");

    if (selecionarItem === "0") {
      break;
    }

    const achou = inv.find((el) => el.idLocal === Number(selecionarItem));
    if (achou) {
      await actionItem(input, achou);
    } else {
      exibirErro("Invalido", "Esse Item não Existe");
    }
  }
}

import chalk from "chalk";
import { carregarInventario } from "../../game/inventario.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";
import { actionItem } from "../actionInventario.js";
import { Menu } from "../../components/menu.js";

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
      id: index + 1,
      nomePadrao: el.nome,
      nome: `Nome: ${el.nome} | Raridade: ${corRaridade(el.raridade)} | quantidade: ${el.quantidade} ${el.tipo !== "pocao" ? `[${el.equipado == 1 ? "Equipado" : "Desequipado"}]` : ""} `,
    }));

    const menuInv = new Menu("INVENTARIO", [...inv]);

    menuInv.exibir();

    const achou = await menuInv.selecionar(input);

    if (achou?.id === 0) {
      break;
    }

    if (achou) {
      await actionItem(input, achou);
    } else {
      exibirErro("Invalido", "Esse Item não Existe");
    }
  }
}

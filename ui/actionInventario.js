import chalk from "chalk";
import { alterarEquipamento, excluirItem } from "../game/inventario.js";
import { atualizarAtributos, personActive } from "../game/player.js";
import { exibirErro } from "./erro.js";
import { limparTela } from "./limparTela.js";
import { gerarExibirMenu } from "../components/box.js";
import { Menu } from "../components/menu.js";

export async function actionItem(input, item) {
  limparTela();

  let action = [
    {
      nome: item.tipo === "pocao" ? "Consumir" : "Equipar/Desequipar",
      break: true,
      act: alterarEquipamento,
      params: [personActive.id, item.idItem, 1 - item.equipado],
    },
    {
      nome: "Jogar Fora",
      break: true,
      act: excluirItem,
      params: [personActive.id, item.idItem, 1, item.equipado],
    },
  ];
  action = action.map((el, index) => ({ ...el, id: index + 1 }));

  gerarExibirMenu("Item", [
    chalk.whiteBright(
      `${item.nomePadrao} | Dano: ${item.bonusDano} | Defesa: ${item.bonusDefesa} | Vida Maxima: ${item.bonusVidaMax} | Velocidade: ${item.bonusVelocidade} | Cura: ${item.bonusVida}`,
    ),
    chalk.gray(`Descrição: ${item.descricao}`),
  ]);

  const menuOptAction = new Menu("Opções", [...action])

  while (true) {
    menuOptAction.exibir()

    const achar = await menuOptAction.selecionar(input)

    if(achar?.id === 0){
      break
    }

    if (!achar) {
      exibirErro("Invalido", "Ação não existente");
      continue;
    }

    const resultado = achar.act(...achar.params);

    if (resultado === true) {
      atualizarAtributos();
    }

    if (achar?.break) {
      break;
    }
  }

  limparTela();
}

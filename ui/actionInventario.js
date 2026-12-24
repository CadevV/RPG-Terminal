import chalk from "chalk";
import { alterarEquipamento, excluirItem } from "../game/inventario.js";
import { atualizarAtributos, personActive } from "../game/player.js";
import { exibirErro } from "./erro.js";
import { limparTela } from "./limparTela.js";

export async function actionItem(input, item) {
  limparTela();

  let action = [
    {
      nome: item.tipo === "pocao" ? "Consumir" :"Equipar/Desequipar",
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
    { nome: "Sair", break: true, act: () => true, params: [] },
  ];
  action = action.map((el, index) => ({ ...el, id: index + 1 }));

  console.log()
  console.log(chalk.whiteBright(`${item.nome} | Dano: ${item.bonusDano} | Defesa: ${item.bonusDefesa} | Vida Maxima: ${item.bonusVidaMax} | Velocidade: ${item.bonusVelocidade} | Cura: ${item.bonusVida}`));
  console.log(chalk.gray(`Descrição: ${item.descricao}`))
  console.log()
  while (true) {
    for (const ac of action) {
      console.log(`[${ac.id}] - ${ac.nome}`);
    }

    const selecionarAcao = await input.question("Selecione uma ação: ");

    const achar = action.find((el) => el.id === Number(selecionarAcao));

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

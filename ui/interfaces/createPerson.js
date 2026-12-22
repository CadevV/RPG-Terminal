import { selectClass } from "../../game/classe.js";
import { classes } from "../../data/classes.js";
import { exibirPlayer } from "../player.js";
import { montarPersonagem } from "../../game/player.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";
import { select } from "../select.js";
import { narrativa } from "../narrativaWindow.js";

export async function createPerson(input) {
  const name = await input.question("Digite o Nome: ");
  let classe;
  let infoClass;

  while (true) {
    console.log(`Biblioteca de classe: [${classes.map((el) => el.nome)}]`);

    classe = await input.question("Entre Com a Classe: ");

    infoClass = selectClass(classe);

    if (infoClass) {
      const confirmSelect = await select(input, "Confirmar Seleção", infoClass);
      if (confirmSelect) {
        break;
      }
    } else {
      exibirErro("Classe", "Classe Invalida");
    }
  }

  limparTela();
  montarPersonagem(name, infoClass);
  await narrativa(input, [
    `Você é um jovem ${infoClass.nome}!, e acabou de sair de sua terra natal.`,
    `No inicio de sua jornada você se vê barrado geograficamente por uma densa floresta e um pouco antes uma pequena vila.`,
    `Ao perguntar para um nativo ele fala que para chegar até o continente deveria passar por aquela floresta.`,
    `Sua jornada se inicia no meio de uma pequena vila com 5 casas e 8 habitantes.`
  ]);
  exibirPlayer(name, infoClass);
}

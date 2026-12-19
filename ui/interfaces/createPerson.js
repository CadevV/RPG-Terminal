import { selectClass } from "../../game/classe.js";
import { classes } from "../../data/classes.js";
import { exibirPlayer } from "../player.js";
import { montarPersonagem } from "../../game/player.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";
import { select } from "../select.js";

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
  exibirPlayer(name, infoClass);
}

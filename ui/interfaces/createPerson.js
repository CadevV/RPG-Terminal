import { selectClass } from "../../game/classe.js";
import { classes } from "../../data/classes.js";
import { exibirPlayer } from "../player.js";
import { montarPersonagem } from "../../game/player.js";
import { limparTela } from "../limparTela.js";
import { exibirErro } from "../erro.js";

export async function createPerson(input) {
  const name = await input.question("Digite o Nome: ");
  let classe;
  let infoClass;

  while (true) {
    console.log(`Biblioteca de classe: [${classes.map((el) => el.nome)}]`);

    classe = await input.question("Entre Com a Classe: ");

    infoClass = selectClass(classe);

    if (infoClass) {
      break;
    }
    exibirErro("Classe","Classe Invalida")
  }

  limparTela()
  montarPersonagem(name, infoClass);
  exibirPlayer(name, infoClass);
}

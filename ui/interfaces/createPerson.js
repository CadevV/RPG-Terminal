import readline from "node:readline/promises";
import { selectClass } from "../../game/classe.js";
import { classes } from "../../data/classes.js";
import { exibirPlayer } from "../player.js";
import { montarPersonagem } from "../../game/player.js";
import { db } from "../../database/connection.js";

export async function createPerson() {
  const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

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
    console.log("Classe Invalida");
  }

  montarPersonagem(name, infoClass);
  exibirPlayer(name, infoClass);

  input.close();
  db.close();
}

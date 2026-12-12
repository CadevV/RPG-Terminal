import readline from "node:readline/promises";
import { exibirInfo, selectClass } from "./game/classe.js";
import { classes } from "./data/classes.js";

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const name = await input.question("Digite o Nome: ");
let classe
let infoClass

while (true) {
  console.log(`Biblioteca de classe: [${classes.map((el) => el.nome)}]`);

  classe = await input.question("Entre Com a Classe: ");

  infoClass = selectClass(classe);

  if(infoClass){
    break
  }
  console.log("Classe Invalida")
}

console.log(name);
exibirInfo(classe)

input.close();

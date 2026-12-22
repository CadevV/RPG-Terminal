import readline from "node:readline/promises";
import "./database/seed.js";
import { createPerson } from "./ui/interfaces/createPerson.js";
import { db } from "./database/connection.js";
import { continuePerson } from "./ui/interfaces/continuePerson.js";
import { menu } from "./ui/interfaces/menu.js";
import { configs } from "./ui/interfaces/configs.js";
import { narrativa } from "./ui/narrativaWindow.js";

console.clear();

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

await narrativa(input, [
  "Ola bem vindo ao RPG TERMINAL",
  "O foco aqui é liberdade total",
  "Mate, roube, conquiste, sobreviva seu limite é você",
]);

while (true) {
  console.log(`${`=`.repeat(10)} INICIO ${`=`.repeat(10)} `);

  console.log("[1] - Criar Personagem");
  console.log("[2] - Continuar Campanha");
  console.log("[3] - Configurações");
  console.log("[4] - Sair");
  const page = await input.question("Qual Pagina Deseja Acessar?: ");

  console.log(`${`=`.repeat(28)}`);

  //gambiarra preguiça de refatorar
  if (page === "1") {
    console.log("Entrando...");
    await createPerson(input);
    break;
  } else if (page === "2") {
    console.log("Entrando...");
    const result = await continuePerson(input);
    if (result) {
      break;
    }
  } else if (page === "3") {
    console.log("Entrando...");
    await configs(input);
  } else if (page == "4") {
    console.log("Saindo...");
    process.exit(0);
  } else {
    console.log("Pagina Invalida");
  }
}

await menu(input);

input.close();
db.close();

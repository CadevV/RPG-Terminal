import readline from "node:readline/promises";
import { createPerson } from "./ui/interfaces/createPerson.js";

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(`${`=`.repeat(10)} INICIO ${`=`.repeat(10)} `);

console.log("[1 - Criar Personagem, 2 - Continuar Campanha 3 - Sair]");

const page = await input.question("Qual Pagina Deseja Acessar?: ");

console.log(`${`=`.repeat(28)}`);

input.close();

if (page === "1") {
  await createPerson();
} else if (page === "2") {
  console.log("Continuar Campanha");
} else if (page === "3") {
  console.log("Saiu");
} else {
  console.log("Pagina Invalida");
}

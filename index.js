import readline from "node:readline/promises";
import "./database/seed.js";
import { createPerson } from "./ui/interfaces/createPerson.js";
import { db } from "./database/connection.js";
import { continuePerson } from "./ui/interfaces/continuePerson.js";
import { menu } from "./ui/interfaces/menu.js";
import { configs } from "./ui/interfaces/configs.js";
import { narrativa } from "./ui/narrativaWindow.js";
import { formatarOptions, gerarExibirMenu } from "./components/box.js";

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

const opts = [
  {
    nome: "Criar Personagem",
    func: createPerson,
    break: true,
    condicaoBreak: false,
  },
  {
    nome: "Continuar Campanha",
    func: continuePerson,
    break: false,
    condicaoBreak: true,
  },
  { nome: "Configurações", func: configs, break: false, condicaoBreak: false },
].map((el, index) => ({ ...el, id: ++index }));

opts.push({ nome: "Sair", id: 0 });

while (true) {
  const nomesTabela = formatarOptions(opts); // Retorna um array com strings

  gerarExibirMenu("INICIO", [...nomesTabela]);

  const page = await input.question("Qual Pagina Deseja Acessar?: ");

  if (page === "0") {
    console.log("Saindo...");
    process.exit(0);
  }

  const achar = opts.find((el) => el.id === Number(page));

  const result = await achar.func(input);
  
  if (achar.break) {
    break;
  }

  if (achar.condicaoBreak && result) {
    break;
  }
}

await menu(input);

input.close();
db.close();

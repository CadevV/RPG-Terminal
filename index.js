import readline from "node:readline/promises";
import "./database/seed.js";
import { createPerson } from "./ui/interfaces/createPerson.js";
import { db } from "./database/connection.js";
import { continuePerson } from "./ui/interfaces/continuePerson.js";
import { menu } from "./ui/interfaces/menu.js";
import { configs } from "./ui/interfaces/configs.js";
import { narrativa } from "./ui/narrativaWindow.js";
import { Menu } from "./components/menu.js";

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

const inicioMenu = new Menu("INICIO", [...opts]);

while (true) {
  inicioMenu.exibir();

  const achar = await inicioMenu.selecionar(input);

  if (achar?.id === 0) {
    console.log("Saindo...")
    process.exit(0);
  }

  if (!achar || !achar.func) {
    console.log("Página inválida");
    continue;
  }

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

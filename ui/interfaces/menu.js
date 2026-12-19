import { selectMonster } from "../../game/combate.js";
import { saveDatabase } from "../../game/player.js";
import { combate } from "./combate.js";
import { configs } from "./configs.js";
import { escolhaNpc } from "./dialogo.js";

const pages = [
  {
    nome: "Batalhar",
    id: 1,
    action: combate,
    break: false,
  },
  { nome: "Salvar", id: 2, action: saveDatabase, break: false },
  { nome: "Conversar", id: 3, action: escolhaNpc, break: false },
  { nome: "Configurações", id: 4, action: configs, break: false},
  { nome: "Sair", id: 5, action: () => console.log("Saindo..."), break: true },
];

export async function menu(input) {
  let monstro = selectMonster();

  console.log(`${"=".repeat(10)}RPG${"=".repeat(10)}`);
  while (true) {
    console.log("OPCOES");

    pages.map((el) => console.log(`[${el.id}] - ${el.nome}`));

    const page = await input.question("Selecione: ");
    const selected = pages.find((el) => el.id === Number(page));
    if (selected) {
      await selected.action(input, monstro);
      if (monstro.vida <= 0) {
        monstro = selectMonster();
      }

      if (selected.break) {
        break;
      }
    } else {
      console.log("Opção inválida! Tente novamente");
    }
  }

  console.log("=".repeat(23));
}

import { enterContinue } from "../../components/enterContinue.js";
import { selectMonster } from "../../game/combate.js";
import { personActive, saveDatabase } from "../../game/player.js";
import { limparTela } from "../limparTela.js";
import { exibirPlayer } from "../player.js";
import { combate } from "./combate.js";
import { configs } from "./configs.js";
import { TelaMorte } from "./deathEnd.js";
import { escolhaNpc } from "./dialogo.js";
import { explorar } from "./explorar.js";
import { inventario } from "./inventario.js";

let id = 1;
const pages = [
  {
    nome: "Batalhar",
    id,
    action: combate,
    break: false,
  },
  { nome: "Inventario", id, action: inventario, break: false, userParam: true },
  { nome: "Salvar", id, action: saveDatabase, break: false },
  { nome: "Explorar", id, action: explorar, break: false },
  { nome: "Conversar", id, action: escolhaNpc, break: false },
  { nome: "Configurações", id, action: configs, break: false },
  { nome: "Sair", id, action: () => console.log("Saindo..."), break: true },
];

pages.map((el) => (el.id = id++));

export async function menu(input) {
  if (personActive.id === null) {
    saveDatabase();
  }
  let monstro = selectMonster();

  console.log(`${"=".repeat(10)}RPG${"=".repeat(10)}`);
  while (true) {
    limparTela();
    exibirPlayer();
    console.log("OPCOES");

    pages.map((el) => console.log(`[${el.id}] - ${el.nome}`));
    let page
    if (personActive.vida <= 0) {
      await enterContinue(input)
      await TelaMorte(input);
    } else {
      page = await input.question("Selecione: ");
    }

    const selected = pages.find((el) => el.id === Number(page));
    if (selected) {
      await selected.action(input, selected.userParam ? personActive : monstro);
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

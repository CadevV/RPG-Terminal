import { enterContinue } from "../../components/enterContinue.js";
import { Menu } from "../../components/menu.js";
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
];

pages.map((el) => (el.id = id++));

export async function menu(input) {
  if (personActive.id === null) {
    saveDatabase();
  }
  let monstro = selectMonster();

  const opcoesMenu = new Menu("OPÇÔES", [...pages]);

  while (true) {
    limparTela();
    exibirPlayer();

    opcoesMenu.exibir();

    if (personActive.vida <= 0) {
      await enterContinue(input);
      await TelaMorte(input);
      return;
    }

    const page = await opcoesMenu.selecionar(input);

    if (page?.id === 0) {
      break;
    }

    if (page) {
      await page.action(input, page.userParam ? personActive : monstro);
      if (monstro.vida <= 0) {
        monstro = selectMonster();
      }

      if (page.break) {
        break;
      }
    } else {
      console.log("Opção inválida! Tente novamente");
    }
  }

  console.log("=".repeat(23));
}

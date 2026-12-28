import chalk from "chalk";
import { db } from "../../database/connection.js";
import { carregarPersonagem, montarPersonagem } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { exibirPlayer } from "../player.js";
import { Menu } from "../../components/menu.js";

export async function continuePerson(input) {
  const verify = db.prepare(
    `
    SELECT * FROM tbPerson    
`,
  );

  console.log(`${"=".repeat(10)}SAVES${"=".repeat(10)}`);

  if (verify.all().length <= 0) {
    exibirErro("Inexistente", "Nenhum Personagem Encontrada");
    return false;
  }

  let info = verify.all();

  info = info.map((el, index) => ({
    ...el,
    nomePadrao: el.nome,
    idBanco: el.id,
    id: index + 1,
    nome: `Nome: ${el.nome} - [${el.vida > 0 ? chalk.greenBright("vivo") : chalk.redBright("morto")}] - ${el.classe}`,
  }));

  const menuSaves = new Menu("Saves", [...info]);

  while (true) {
    limparTela();

    menuSaves.exibir();

    const save = await menuSaves.selecionar(input);

    if (save?.id == 0) {
      return false;
    }

    if (save) {
      const classe = {
        nome: save.classe,
        life: save.vida,
        lifeMax: save.vidaMax,
        dmg: save.dano,
      };

      limparTela();
      carregarPersonagem({
        ...save,
        id: save.idBanco,
        nome: save.nomePadrao,
      });
      exibirPlayer(save.nome, classe);
      break;
    } else {
      exibirErro("Inexistente", "Save Nao encontrado");
      console.log("=".repeat(25));
    }
  }
  return true;
}

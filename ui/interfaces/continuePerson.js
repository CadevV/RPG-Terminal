import chalk from "chalk";
import { db } from "../../database/connection.js";
import { carregarPersonagem, montarPersonagem } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { exibirPlayer } from "../player.js";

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

  const info = verify.all();
  console.log("Saves");

  info.map((el) => console.log(`[${el.id}] - Nome: ${el.nome} | [${el.vida > 0 ? chalk.greenBright("vivo") : chalk.redBright("morto")}] | ${el.classe}`));
  console.log("[-1] - SAIR");

  while (true) {
    const save = await input.question(
      "Selecione um Save Para continuar ou Escolha Sair: ",
    );

    if (save == "-1") {
      return false;
    }

    const select = info.find((el) => el.id === Number(save));

    if (select) {
      const classe = {
        nome: select.classe,
        life: select.vida,
        lifeMax: select.vidaMax,
        dmg: select.dano,
      };

      limparTela()
      carregarPersonagem(select)
      exibirPlayer(select.nome, classe);
      break;
    } else {
      exibirErro("Inexistente", "Save Nao encontrado");
      console.log("=".repeat(25));
    }
  }
  return true;
}

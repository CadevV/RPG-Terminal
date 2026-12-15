import { db } from "../../database/connection.js";
import { montarPersonagem } from "../../game/player.js";
import { exibirErro } from "../erro.js";

export async function continuePerson(input) {
  const verify = db.prepare(
    `
    SELECT * FROM tbPerson    
`,
  );

  if (verify.all().length <= 0) {
    exibirErro("Inexistente", "Nenhum Personagem Encontrada");
    return false;
  }

  const info = verify.all();
  console.log("Saves");

  console.log("[-1] - SAIR")
  info.map((el) => console.log(`[${el.id}] - Nome: ${el.nome}`));

  while (true) {
    const save = await input.question(
      "Selecione um Save Para continuar ou Escolha Sair: ",
    );

    if(save == "-1"){
        return false
    }

    const select = info.find((el) => el.id === Number(save));

    if (select) {
      montarPersonagem(select.nome, select.classe);
      break;
    } else {
      exibirErro("Inexistente", "Save Nao encontrado");
    }
  }

  return true;
}

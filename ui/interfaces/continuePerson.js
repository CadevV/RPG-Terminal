import { db } from "../../database/connection.js";
import { montarPersonagem } from "../../game/player.js";
import { exibirErro } from "../erro.js";

export function continuePerson(input) {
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
  const opt = -1;
  console.log("Saves");

  console.log("[-1] SAIR")
  info.map((el) => console.log(`[${opt++}] Nome: ${el.nome}`));

  while (true) {
    const save = input.question(
      "Selecione um Save Para continuar ou Escolha Sair",
    );

    if(save == "-1"){
        return true
    }

    const select = info.find((el) => el.id === Number(save));

    if (select.length > 0) {
      montarPersonagem(select.nome, select.classe);
      break;
    } else {
      exibirErro("Inexistente", "Save Nao encontrado");
    }
  }

  return true;
}

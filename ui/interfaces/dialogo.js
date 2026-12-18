import { clodoaldo } from "../../data/npcs/clodoaldo.js";
import { conversar } from "../../game/dialogo/offline.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

const npcs = [
    {
        id: 0,
        nome: "Clodoaldo",
        descricao: "Você encontra um camponês vestindo armadura e carregando uma espada velha.",
        infos: clodoaldo
    }
];

export async function escolhaNpc(input) {
  console.log("NPCS proximos");
  for (const npc of npcs) {
    console.log(`[${npc.id}] - ${npc.nome}`);
  }

  let npc = {};

  while (true) {
    const select = await input.question("Selecione um NPC para conversar: ");

    npc = npcs.find((el) => el.id === Number(select));

    if (npc) {
      break;
    }

    exibirErro(
      "Não encontrado",
      "Npc não encontrado Digite novamente o numero",
    );
  }

  await dialogo(input, npc);
}

export async function dialogo(input, npc) {
    limparTela();

    console.log(npc.descricao);

    do {
        const pergunta = await input.question("Oque vc fala: ");

        const [resposta, tipo] = conversar(pergunta, npc.infos);

        console.log(resposta);

        if (tipo === "despedida") {
            break;
        }
    } while (true);
}

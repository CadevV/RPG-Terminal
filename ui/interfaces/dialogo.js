import { clodoaldo } from "../../data/npcs/clodoaldo.js";
import { conversar } from "../../game/dialogo/offline.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

const npcs = [{ nome: "clodoaldo", infos: clodoaldo, id: 0 }];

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

  await dialogo(input, npc.infos);
}

export async function dialogo(input, npc) {
  limparTela();
  console.log(
    "Você Encontra um campones vestindo armadura e carregando uma espada velha",
  );

  let continuar = "";
  do {
    const pergunta = await input.question("Oque vc fala: ");

    const resposta = conversar(pergunta, npc);

    console.log(resposta);

    continuar = await input.question(
      "Deseja continuar a conversa? (SIM OU NÃO): ",
    );
  } while (continuar.trim().toUpperCase() === "SIM");
}

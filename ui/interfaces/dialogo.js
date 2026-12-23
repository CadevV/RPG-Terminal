import { enterContinue } from "../../components/enterContinue.js";
import { readConfig } from "../../components/readJson.js";
import { clodoaldo } from "../../data/npcs/clodoaldo.js";
import { falar } from "../../game/dialogo/dialogoGeral.js";
import { conversar } from "../../game/dialogo/offline.js";
import { criarChat, dialogoOnline } from "../../game/dialogo/online.js";
import { localActive } from "../../game/explorar.js";
import { personActive } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

const npcs = [
  {
    nome: "Clodoaldo",
    descricao:
      "Você encontra um camponês vestindo armadura e carregando uma espada velha.",
    infos: clodoaldo,
    lore: "./lore/npcs/clodoaldo.md",
    regiao: "vila",
    local: "lavoura",
  },
];

export async function escolhaNpc(input, monstro) {
  if (personActive.vida <= 0) {
    console.log("Personagem Morto");
    return;
  }
  console.log("NPCS proximos");
  let npcsPerto = npcs.filter(el => el.local === localActive.subHost && el.regiao === localActive.host)
  npcsPerto = npcsPerto.map((el, index) => ({...el, id: index + 1}))

  for (const npc of npcsPerto) {
    console.log(`[${npc.id}] - ${npc.nome}`);
  }
  console.log("[0] - SAIR")

  let npc = {};

  while (true) {
    if(npcsPerto.length <= 0){
      console.log()
      console.log("Nenhum NPC proximo")
      await enterContinue(input)
      limparTela()
      return
    }
    const select = await input.question("Selecione um NPC para conversar: ");

    if(select === "0"){
      return
    }

    npc = npcsPerto.find((el) => el.id === Number(select));

    if (npc) {
      break;
    }

    exibirErro(
      "Não encontrado",
      "Npc não encontrado Digite novamente o numero",
    );
  }

  await dialogo(input, npc, monstro);
}

export async function dialogo(input, npc, monstro) {
  const modoEscolhido = readConfig();
  const chat =
    modoEscolhido.dialogo === "online"
      ? criarChat(npc, personActive, monstro)
      : null;
  limparTela();

  console.log(npc.descricao);

  let insultado = 0
  do {
    console.log(" ");

    const pergunta = await input.question("Oque vc fala: ");

    const [resposta, tipo] =
      modoEscolhido.dialogo === "offline"
        ? conversar(pergunta, npc.infos, monstro /* Informações dinamicas NPC`s */)
        : await dialogoOnline(pergunta, chat);

    await falar(resposta);
    console.log()

    if(tipo === "ofendido"){
      insultado++
    }

    if (tipo === "despedida" || insultado > 2) {
      break;
    }
  } while (true);
}

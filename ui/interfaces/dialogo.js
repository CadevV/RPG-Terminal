import { enterContinue } from "../../components/enterContinue.js";
import { readConfig } from "../../components/readJson.js";
import { npcs } from "../../data/npcs/geral.js";
import { falar } from "../../game/dialogo/dialogoGeral.js";
import { conversar } from "../../game/dialogo/offline.js";
import { criarChat, dialogoOnline } from "../../game/dialogo/online.js";
import { localActive } from "../../game/explorar.js";
import { personActive } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { comercio } from "./comercio.js";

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

  let actions = [
    {nome: "conversar", func: dialogo, disponivel: true},
    {nome: "negociar", func: comercio, disponivel: !!npc.comerciante}
  ]

  actions = actions.filter(el => el.disponivel).map((el, index) => ({...el, id: index + 1}))

  limparTela()
  console.log("Opções de interação")
  for(const opt of actions){
    console.log(`[${opt.id}] - ${opt.nome}`)
  }
  console.log("[0] - Sair")

  while (true){
    const select = await input.question("Selecione uma interação: ")
    
    if(select === "0"){
      return
    }

    const encontrou = actions.find((el) => el.id === Number(select))

    if(!encontrou){
      exibirErro("Invalido", "Entrada Invalida")
      continue
    }

    await encontrou.func(input, npc, monstro)
    break
  }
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
        ? conversar(pergunta, npc, monstro /* Informações dinamicas NPC`s */)
        : await dialogoOnline(pergunta, chat, npc);

    await falar(resposta);
    console.log()

    if(tipo === "ofendido"){
      insultado++
    }

    if (tipo === "despedida" || insultado > npc.emocional.insultado) {
      await enterContinue(input)
      break;
    }
  } while (true);
}

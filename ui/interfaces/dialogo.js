import { enterContinue } from "../../components/enterContinue.js";
import { Menu } from "../../components/menu.js";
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
  limparTela();

  if (personActive.vida <= 0) {
    console.log("Personagem Morto");
    return;
  }

  let npcsPerto = npcs.filter(
    (el) => el.local === localActive.subHost && el.regiao === localActive.host,
  );
  npcsPerto = npcsPerto.map((el, index) => ({ ...el, id: index + 1 }));

  const menuNpcPerto = new Menu("NPCS proximos", [...npcsPerto]);

  menuNpcPerto.exibir();

  let npc = {};

  while (true) {
    if (npcsPerto.length <= 0) {
      console.log();
      console.log("Nenhum NPC proximo");
      await enterContinue(input);
      limparTela();
      return;
    }

    const select = await menuNpcPerto.selecionar(input)

    if (select?.id === 0) {
      return;
    }

    if (select) {
      npc = select
      break;
    }

    exibirErro(
      "Não encontrado",
      "Npc não encontrado Digite novamente o numero",
    );
  }

  let actions = [
    { nome: "conversar", func: dialogo, disponivel: true },
    { nome: "negociar", func: comercio, disponivel: !!npc.comerciante },
  ];

  actions = actions
    .filter((el) => el.disponivel)
    .map((el, index) => ({ ...el, id: index + 1 }));

  const menuActions = new Menu("Opções de interação", [...actions])

  limparTela();

  menuActions.exibir()

  while (true) {
    const select = await menuActions.selecionar(input)

    if (select?.id === 0) {
      return;
    }

    if (!select) {
      exibirErro("Invalido", "Entrada Invalida");
      continue;
    }

    await select.func(input, npc, monstro);
    break;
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

  let insultado = 0;
  do {
    console.log(" ");

    const pergunta = await input.question("Oque vc fala: ");

    const [resposta, tipo] =
      modoEscolhido.dialogo === "offline"
        ? conversar(pergunta, npc, monstro /* Informações dinamicas NPC`s */)
        : await dialogoOnline(pergunta, chat, npc);

    await falar(resposta);
    console.log();

    if (tipo === "ofendido") {
      insultado++;
    }

    if (tipo === "despedida" || insultado > npc.emocional.insultado) {
      await enterContinue(input);
      break;
    }
  } while (true);
}

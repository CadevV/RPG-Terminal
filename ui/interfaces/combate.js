import { enterContinue } from "../../components/enterContinue.js";
import {
  atacar,
  defender,
  getRegistro,
  limparRegistro,
  verificarVitoria,
} from "../../game/combate.js";
import { drop } from "../../game/dropMonster.js";
import { acresentarMoeda } from "../../game/economia/economia.js";
import { adicionarXp } from "../../game/level/xp.js";
import { personActive, saveDatabase } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { exibirMonstro } from "../monstro.js";
import { exibirPlayer } from "../player.js";
import { uparLevel } from "./uparLevel.js";

export async function combate(input, monstro) {
  limparTela();

  if (personActive.vida <= 0) {
    console.log("Personagem Morto");
    return;
  }

  const actions = [
    { nome: "atacar", act: atacar, params: [monstro, personActive] },
    { nome: "Defender", act: defender, params: [personActive] },
  ];

  personActive.defendendo = false;
  personActive.riposta = false;

  console.log(
    `Andando Por uma ${monstro.local} vc encontra um ${monstro.nome} e ele te vê e avança em vc`,
  );

  limparRegistro();
  exibirMonstro(monstro);
  exibirPlayer();

  await enterContinue(input);

  const ordem =
    personActive.velocidade > monstro.velocidade
      ? [personActive, monstro]
      : [monstro, personActive];

  async function turnoPlayer(input, atacante, alvo) {
    const actions = [
      { nome: "Atacar", act: atacar, params: [alvo, atacante] },
      { nome: "Defender", act: defender, params: [atacante] },
    ];

    console.log("Ações: ");

    actions.forEach((el, index) => {
      console.log(`${index + 1} - ${el.nome.toUpperCase()}`);
    });

    while (true) {
      const select = await input.question("Selecione uma Ação: ");

      const funcSelect = actions[Number(select) - 1];

      if (funcSelect) {
        funcSelect.act(...funcSelect.params);
        break;
      }

      exibirErro("Não Encontrado", "Ação inválida");
    }
  }

  let turnos = 0;

  while (monstro.vida > 0 && personActive.vida > 0) {
    for (const atacante of ordem) {
      const alvo = atacante === personActive ? monstro : personActive;

      if (atacante.vida <= 0 || alvo.vida <= 0) {
        break;
      }

      const turnosPlayer =
        turnos < 3
          ? Math.max(
              1,
              Math.min(
                3,
                Math.floor(personActive.velocidade / monstro.velocidade),
              ),
            )
          : 1;
      const turnosMonstro =
        turnos < 3
          ? Math.max(
              1,
              Math.min(
                3,
                Math.floor(monstro.velocidade / personActive.velocidade),
              ),
            )
          : 1;

      if (atacante === personActive) {
        for (let i = 0; i < turnosPlayer; i++) {
          await turnoPlayer(input, atacante, alvo);
        }
      } else {
        for (let i = 0; i < turnosMonstro; i++) {
          atacar(alvo, atacante);
        }
      }

      limparTela();

      exibirMonstro(monstro);
      exibirPlayer();

      getRegistro()
        .slice(-5)
        .forEach((el) => {
          console.log(el);
        });
    }

    turnos++;
  }

  const result = verificarVitoria(personActive, monstro);

  if (result === "player") {
    const dropou = drop(monstro);
    const moedas = acresentarMoeda(
      monstro.dropMoeda.min,
      monstro.dropMoeda.max,
    );
    const xp = adicionarXp(monstro.dropXp.min, monstro.dropXp.max);

    console.log(
      `${monstro.nome} ${!dropou ? "Não dropou nada" : "Dropou um item"}`,
    );

    if (dropou) {
      console.log("Dropou: ");
      for (const drop of dropou) {
        console.log(drop);
      }
    }
    console.log(`Dropou ${moedas} Moedas`);
    console.log(
      `Ganhou ${xp.xpObtido} pontos de xp e${xp.upou.status ? "" : " Não"} upou ${xp.upou.status ? xp.upou.quantia : "de"} level`,
    );
    if (xp.upou.status) {
      await enterContinue(input);
      for (let i = 0; i < xp.upou.quantia; i++) {
        await uparLevel(input);
      }
    }
  }

  console.log(`o ${result} Ganhou`);

  await enterContinue(input);
  limparTela();
  saveDatabase();
}

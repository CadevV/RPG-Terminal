import {
  atacar,
  defender,
  getRegistro,
  limparRegistro,
  selectMonster,
  verificarVitoria,
} from "../../game/combate.js";
import { personActive } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";
import { exibirMonstro } from "../monstro.js";
import { exibirPlayer } from "../player.js";

export async function combate(input) {
  limparTela();

  if (personActive.vida <= 0) {
    console.log("Personagem Morto");
    return;
  }

  const monstro = selectMonster();

  const actions = [
    { nome: "atacar", act: atacar, params: [monstro, personActive] },
    { nome: "Defender", act: defender, params: [personActive] },
  ];

  personActive.defendendo = false;
  personActive.riposta = false;

  console.log(
    `Andando Por uma floresta magica vc encontra um ${monstro.nome} e ele te vê e avança em vc`,
  );

  limparRegistro();
  exibirMonstro(monstro);
  exibirPlayer();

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

  while (monstro.vida > 0 && personActive.vida > 0) {
    for (const atacante of ordem) {
      const alvo = atacante === personActive ? monstro : personActive;

      if (atacante.vida <= 0 || alvo.vida <= 0) {
        break;
      }

      if (atacante === personActive) {
        await turnoPlayer(input, atacante, alvo);
      } else {
        atacar(alvo, atacante);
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
  }

  const result = verificarVitoria(personActive, monstro);

  console.log(`o ${result} Ganhou`);
}

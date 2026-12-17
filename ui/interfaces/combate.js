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

  personActive.defendendo = false
  personActive.riposta = false

  console.log(
    `Andando Por uma floresta magica vc encontra um ${monstro.nome} e ele te vê e avança em vc`,
  );

  limparRegistro();
  exibirMonstro(monstro);
  exibirPlayer();
  while (monstro.vida > 0 && personActive.vida > 0) {
    console.log("Ações: ");

    actions.forEach((el, index) => {
      actions[index] = { ...el, id: index + 1 };
      console.log([index + 1] + " - " + el.nome.toUpperCase());
    });

    while (true) {
      const select = await input.question("Selecione uma Ação: ");

      const funcSelect = actions.find((el) => el.id === Number(select));

      if (funcSelect) {
        funcSelect.act(...funcSelect.params);
        break;
      }
      exibirErro("Não Encontrado", "Ação invalida Selecione outra");
    }

    limparTela();

    atacar(personActive, monstro);

    exibirMonstro(monstro);
    exibirPlayer();
    const registro = getRegistro();

    registro.slice(-5).forEach((el) => {
      console.log(el);
    });
  }

  const result = verificarVitoria(personActive, monstro);

  console.log(`o ${result} Ganhou`);
}

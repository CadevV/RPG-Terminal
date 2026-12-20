import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { atacar, defender } from "../game/combate.js";

const alvoOri = {
  id: 0,

  // Core
  nome: "CaueTestGuerreiro",
  classe: "guerreiro",
  vida: 30,
  vidaMax: 30,
  dano: 5,
  defesa: 6,
  velocidade: 3,

  //Variables in-game
  defendendo: false,
  riposta: false,
};

const atacanteOri = {
  id: 1,

  // Core
  nome: "CaueTestLadino",
  classe: "ladino",
  vida: 12,
  vidaMax: 12,
  dano: 7,
  defesa: 3,
  velocidade: 10,

  //Variables in-game
  defendendo: false,
  riposta: false,
};

describe("atacar", () => {
  it("Deve receber as informações e retornar o dano corretamente sem nenhuma alteração externa", (t) => {
    t.mock.method(Math, "random", () => 0.9)
    const alvo = { ...alvoOri };
    const atacante = { ...atacanteOri };

    const [dano, vida] = atacar(alvo, atacante);

    assert.deepEqual([dano, vida], [atacante.dano, alvo.vidaMax - dano]);
  });

  it("Deve receber as informações e retornar o dano corretamente enquanto o alvo está se defendendo", (t) => {
    t.mock.method(Math, "random", () => 0.9)
    const alvo = { ...alvoOri, defendendo: true };
    const atacante = { ...atacanteOri };

    const [dano, vida] = atacar(alvo, atacante);

    assert.deepEqual(
      [dano, vida],
      [atacante.dano - alvo.defesa, alvo.vidaMax - dano],
    );
  });

  it("Deve receber as informações e retornar o dano corretamente enquanto o atacante está com um ataque riposta", (t) => {
    t.mock.method(Math, "random", () => 0.9)
    const alvo = { ...alvoOri };
    const atacante = { ...atacanteOri, riposta: true };

    const [dano, vida] = atacar(alvo, atacante);

    assert.deepEqual(
      [dano, vida],
      [atacante.dano + Math.round(atacante.defesa * 0.9), alvo.vidaMax - dano],
    );
  });

  it("Deve receber as informações e retornar o dano corretamente enquanto o atacante está com um ataque riposta enquanto o alvo esta defendendo", (t) => {
    t.mock.method(Math, "random", () => 0.9)
    const alvo = { ...alvoOri, defendendo: true };
    const atacante = { ...atacanteOri, riposta: true };

    const [dano, vida] = atacar(alvo, atacante);

    assert.deepEqual(
      [dano, vida],
      [
        atacante.dano + Math.round(atacante.defesa * 0.9) - alvo.defesa,
        alvo.vidaMax - dano,
      ],
    );
  });
});

describe("defender", ()=>{
    it("Deve receber um defensor e devolver ele defendendo como true", ()=>{
        const defensor = { ...alvoOri };

        const result = defender(defensor)

        assert.equal(result.defendendo, true);
    })
})

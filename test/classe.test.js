import { describe, it } from "node:test";
import assert from "node:assert";
import { selectClass } from "../game/classe.js";

describe("selectClass", () => {
  it("Deve Receber o nome da classe e Retornar as informações", () => {
    const result = selectClass("guerreiro");

    assert.deepEqual(result, { nome: "Guerreiro", life: 20, dmg: 5 });
  });

  it("Deve Receber algo invalido e retornar Indefinido", ()=>{
    const result = selectClass("batata");

    assert.equal(result, undefined)
  })
});

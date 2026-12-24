import { db } from "../../database/connection.js";
import { catalogo, darItem, excluirItem } from "../inventario.js";
import { personActive, saveDatabase } from "../player.js";
import { acresentarMoeda, removerMoeda } from "./economia.js";

export class Comerciante {
  constructor(nome, catalogo) {
    this.nome = nome;
    this.catalogo = catalogo;
    /* 
        Entrada Esperada:
        new comerciantes("fulano", [{item: 4, valorVenda: 30, valorCompra: 15}])
        */
  }

  vender(idItem) {
    const valor = this.catalogo.find((el) => el.item === idItem);

    if (!valor) return false;

    const saldoAnterior = personActive.moeda;

    db.exec("BEGIN");

    try {
      if (!removerMoeda(valor.valorVenda)) {
        throw new Error("Saldo insuficiente");
      }

      if (!darItem(personActive.id, idItem, 1)) {
        throw new Error("Erro na entrega do item");
      }

      saveDatabase();

      db.exec("COMMIT");

      return true;
    } catch (erro) {
      db.exec("ROLLBACK");

      personActive.moeda = saldoAnterior;

      return false;
    }
  }

  comprar(idItem) {
    const valor = this.catalogo.find((el) => el.item === idItem);

    if (!valor) return false;

    const saldoAnterior = personActive.moeda;

    db.exec("BEGIN");

    try {
      if (!excluirItem(personActive.id, idItem, 1)) {
        throw new Error("Erro na retirada do item");
      }

      acresentarMoeda(valor.valorCompra, valor.valorCompra);

      saveDatabase();

      db.exec("COMMIT");

      return true;
    } catch (erro) {
      db.exec("ROLLBACK");

      personActive.moeda = saldoAnterior;

      return false;
    }
  }

  consultarCatalogo() {
    return this.catalogo.map((el) => ({
      ...catalogo.find((i) => i.id === el.item),
      ...el,
    }));
  }
}

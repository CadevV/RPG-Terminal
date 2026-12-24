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

    const compra = removerMoeda(valor.valorVenda);

    if (!compra) return false;

    const entregar = darItem(personActive.id, idItem, 1);

    if (!entregar) {
      acresentarMoeda(valor.valorVenda, valor.valorVenda);
      return false;
    }

    saveDatabase()

    return true;
  }

  comprar(idItem) {
    const valor = this.catalogo.find((el) => el.item === idItem);

    if (!valor) return false;
    if (!excluirItem(personActive.id, idItem, 1)) return false;

    acresentarMoeda(valor.valorCompra, valor.valorCompra);

    saveDatabase()

    return true;
  }

  consultarCatalogo() {
    return this.catalogo.map((el) => ({
      ...catalogo.find((i) => i.id === el.item),
      ...el,
    }));
  }
}

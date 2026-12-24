import { Comerciante } from "../../game/economia/comerciante.js";

export const anaComerciante = new Comerciante("ana", [
  {
    item: 5 /* Poção de cura baixa Qualidade */,
    valorVenda: 100,
    valorCompra: 70,
  },
  {
    item: 1 /* Espada de madeira */,
    valorVenda: 10,
    valorCompra: 2,
  },
  {
    item: 7 /* Botas de Trambiqueiro Usadas */,
    valorVenda: 30,
    valorCompra: 10,
  },
]);

export const antonioFerreiro = new Comerciante ("antonio", [
  {
    item: 1, /* Espada de madeira */
    valorVenda: 5,
    valorCompra: 3
  },
  {
    item: 2, /* Arco Simples Usado */
    valorVenda: 7,
    valorCompra: 4
  },
  {
    item: 3, /* Armadura de couro batido */
    valorVenda: 15,
    valorCompra: 10
  },
  {
    item: 4, /* Espada de ferro impuro */
    valorVenda: 50,
    valorCompra: 35
  },
])

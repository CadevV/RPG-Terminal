import { db } from "../database/connection.js";
import { personActive, saveDatabase } from "./player.js";

export const catalogo = db.prepare(`SELECT * FROM tbItem`).all();

export function verificarItemExistente(idItem) {
  const item = catalogo.find((el) => el.id === idItem);

  if (!item) return { id: "Item Invalido", condicao: false };

  return { id: idItem, condicao: true };
}

export function carregarInventario(idUsuario) {
  const inventario = db
    .prepare(
      `
      SELECT tbInventario.id AS idInventario, 
             tbInventario.idUsuario,
             tbInventario.idItem,
             tbInventario.quantidade,
             tbInventario.equipado,
             tbItem.*
      FROM tbInventario
      INNER JOIN tbItem ON tbInventario.idItem = tbItem.id
      WHERE idUsuario = ?
    `,
    )
    .all(idUsuario);

  return inventario;
}

export function darItem(idUsuario, idItem, quantidadeItem, equipado = 0) {
  if (!Number.isInteger(quantidadeItem) || quantidadeItem <= 0) {
    return false;
  }

  if (![0, 1].includes(equipado)) return false;

  const verificar = verificarItemExistente(idItem);

  if (!verificar.condicao) return false;

  const verificarInventario = db
    .prepare(
      `
      SELECT * FROM tbInventario
      WHERE idItem = ? AND idUsuario = ? AND equipado = ?
    `,
    )
    .get(idItem, idUsuario, equipado);

  if ((verificarInventario?.quantidade ?? 0) + quantidadeItem > 999) {
    return false;
  }

  if (verificarInventario) {
    const query = db.prepare(`
      UPDATE tbInventario
      SET quantidade = quantidade + ?
      WHERE idItem = ? AND idUsuario = ? AND equipado = ?
    `);

    query.run(quantidadeItem, idItem, idUsuario, equipado);
  } else {
    const query = db.prepare(`
      INSERT INTO tbInventario
      (idUsuario, idItem, quantidade, equipado)
      VALUES (?, ?, ?, ?)
    `);

    query.run(idUsuario, idItem, quantidadeItem, equipado);
  }

  return true;
}

export function excluirItem(idUsuario, idItem, quantidadeItem, equipado = 0) {
  if (!Number.isInteger(quantidadeItem) || quantidadeItem <= 0) {
    return false;
  }

  if (![0, 1].includes(equipado)) return false;

  const verificar = verificarItemExistente(idItem);

  if (!verificar.condicao) return false;

  const verificarInventario = db
    .prepare(
      `
      SELECT * FROM tbInventario
      WHERE idItem = ? AND idUsuario = ? AND equipado = ?
    `,
    )
    .get(idItem, idUsuario, equipado);

  if (!verificarInventario) return false;

  if (verificarInventario.quantidade < quantidadeItem) {
    return false;
  }

  if (verificarInventario.quantidade - quantidadeItem > 0) {
    const query = db.prepare(`
      UPDATE tbInventario
      SET quantidade = quantidade - ?
      WHERE idItem = ? AND idUsuario = ? AND equipado = ?
    `);

    query.run(quantidadeItem, idItem, idUsuario, equipado);
  } else {
    db.prepare(
      `
      DELETE FROM tbInventario
      WHERE idItem = ? AND idUsuario = ? AND equipado = ?
    `,
    ).run(idItem, idUsuario, equipado);
  }

  return true;
}

export function alterarEquipamento(idUsuario, idItem, equipado) {
  if (![0, 1].includes(equipado)) return false;

  const item = catalogo.find((el) => el.id === idItem);

  if (!item) return false;

  // Consumíveis
  if (item.tipo === "pocao") {
    if (equipado !== 1 || idUsuario !== personActive.id) return false;
    if (personActive.vida <= 0) return false;
    if (personActive.vida >= personActive.vidaMax) return false;

    const vidaAnterior = personActive.vida;

    db.exec("BEGIN");

    try {
      if (!excluirItem(idUsuario, idItem, 1)) {
        db.exec("ROLLBACK");
        return false;
      }

      personActive.vida = Math.min(
        personActive.vida + item.bonusVida,
        personActive.vidaMax,
      );

      saveDatabase();
      db.exec("COMMIT");

      return true;
    } catch (erro) {
      db.exec("ROLLBACK");
      personActive.vida = vidaAnterior;

      console.log(erro.message);
      return false;
    }
  }

  // Equipamentos convencionais
  const origem = 1 - equipado;

  if (equipado === 1) {
    const inventario = carregarInventario(idUsuario);

    const tipoOcupado = inventario.some(
      (i) => i.tipo === item.tipo && i.equipado === 1,
    );

    if (tipoOcupado) return false;
  }

  db.exec("BEGIN");

  try {
    if (!excluirItem(idUsuario, idItem, 1, origem)) {
      db.exec("ROLLBACK");
      return false;
    }

    if (!darItem(idUsuario, idItem, 1, equipado)) {
      db.exec("ROLLBACK");
      return false;
    }

    db.exec("COMMIT");

    return true;
  } catch (erro) {
    db.exec("ROLLBACK");

    console.log(erro.message);

    return false;
  }
}

export function calcularBonusEquipamentos(idUsuario) {
  return db
    .prepare(
      `
    SELECT
      COALESCE(SUM(tbItem.bonusDano * tbInventario.quantidade), 0) AS bonusDano,
      COALESCE(SUM(tbItem.bonusVida * tbInventario.quantidade), 0) AS bonusVida,
      COALESCE(SUM(tbItem.bonusVidaMax * tbInventario.quantidade), 0) AS bonusVidaMax,
      COALESCE(SUM(tbItem.bonusDefesa * tbInventario.quantidade), 0) AS bonusDefesa,
      COALESCE(SUM(tbItem.bonusVelocidade * tbInventario.quantidade), 0) AS bonusVelocidade
    FROM tbInventario
    INNER JOIN tbItem ON tbInventario.idItem = tbItem.id
    WHERE tbInventario.idUsuario = ?
    AND tbInventario.equipado = 1
  `,
    )
    .get(idUsuario);
}

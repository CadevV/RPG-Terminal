import { db } from "../database/connection.js";

const catalogo = db.prepare(`SELECT * FROM tbItem`).all();

export function verificarItemExistente(idItem) {
  const item = catalogo.find((el) => el.id === idItem);

  if (!item) return { id: "Item Invalido", condicao: false };

  return { id: idItem, condicao: true };
}

export function carregarInventario(idUsuario) {
  const inventario = db
    .prepare(
      "SELECT * FROM tbInventario INNER JOIN tbItem ON tbInventario.idItem = tbItem.id WHERE idUsuario = ?",
    )
    .all(idUsuario);

  return inventario;
}

export function darItem(idPerson, idItem, quantidadeItem) {
  if (!Number.isInteger(quantidadeItem) || quantidadeItem <= 0) {
    return "Quantidade Invalida";
  }

  const verificar = verificarItemExistente(idItem);

  if (!verificar.condicao) {
    return verificar.id;
  }

  const verificarInventario = db
    .prepare(
      `SELECT * FROM tbInventario WHERE idItem = ? AND idUsuario = ? AND equipado = 0`,
    )
    .get(idItem, idPerson);

  if (verificarInventario) {
    const query = db.prepare(
      `UPDATE tbInventario SET quantidade = quantidade + ? WHERE idItem = ? AND idUsuario = ? AND equipado = 0`,
    );

    query.run(quantidadeItem, idItem, idPerson);
  } else {
    const query = db.prepare(
      `INSERT INTO tbInventario (idUsuario, idItem, quantidade) VALUES (?, ?, ?)`,
    );

    query.run(idPerson, idItem, quantidadeItem);
  }
}

export function excluirItem(idUsuario, idItem, quantidadeItem) {
  if (!Number.isInteger(quantidadeItem) || quantidadeItem <= 0) {
    return "Quantidade Invalida";
  }
  const verificar = verificarItemExistente(idItem);

  if (!verificar.condicao) {
    return verificar.id;
  }

  const verificarInventario = db
    .prepare(
      `SELECT * FROM tbInventario WHERE idItem = ? AND idUsuario = ? AND equipado = 0`,
    )
    .get(idItem, idUsuario);

  if (!verificarInventario) return;

  if (verificarInventario.quantidade < quantidadeItem) {
    return "Item Insuficientes";
  }

  if (verificarInventario.quantidade - quantidadeItem > 0) {
    const query = db.prepare(
      `UPDATE tbInventario SET quantidade = quantidade - ? WHERE idItem = ? AND idUsuario = ? AND equipado = 0`,
    );

    query.run(quantidadeItem, idItem, idUsuario);
  } else if (verificarInventario.quantidade - quantidadeItem === 0) {
    db.prepare(
      "DELETE FROM tbInventario WHERE idItem = ? AND idUsuario = ? AND equipado = 0",
    ).run(idItem, idUsuario);
  }
}

export function equiparItem(idItem, idUsuario) {
  const guardado = db.prepare(`
    SELECT * FROM tbInventario
    WHERE idItem = ? AND idUsuario = ? AND equipado = 0
  `).get(idItem, idUsuario);

  if (!guardado) return "Item indisponivel";

  db.exec("BEGIN");

  try {
    excluirItem(idUsuario, idItem, 1);

    db.prepare(`
      INSERT INTO tbInventario
      (idUsuario, idItem, quantidade, equipado)
      VALUES (?, ?, 1, 1)
      ON CONFLICT (idUsuario, idItem, equipado)
      DO UPDATE SET quantidade = quantidade + 1
    `).run(idUsuario, idItem);

    db.exec("COMMIT");

    return true;
  } catch (erro) {
    db.exec("ROLLBACK");
    console.log(erro.message);

    return false;
  }
}

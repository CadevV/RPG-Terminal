import { itens } from "../data/itens.js";
import { db } from "./connection.js";

const stmt = db.prepare(`
    INSERT INTO tbItem (nome, descricao, tipo, raridade, bonusDano, bonusVelocidade, bonusVida, bonusVidaMax, bonusDefesa) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (nome) DO NOTHING
`);

for(const item of itens){
    stmt.run(
        item.nome,
        item.descricao,
        item.tipo,
        item.raridade,
        item.bonusDano ?? 0,
        item.bonusVelocidade ?? 0,
        item.bonusVida ?? 0,
        item.bonusVidaMax ?? 0,
        item.bonusDefesa ?? 0
    )
}

import { db } from "../database/connection.js";

export function montarPersonagem(nome, classe) {
    const query = db.prepare(`
        INSERT INTO tbPerson (nome, classe, vida, dano) VALUES (?, ?, ?, ?)
    `)

    query.run(nome, classe.nome, classe.life, classe.dmg)
}
import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync(
    new URL("./rpg.db", import.meta.url)
)

/*
    ATENÇÃO: Apaga todos os personagens salvos.
    Caso a tabela esteja desatualizada, descomente,
    execute o jogo uma vez e comente novamente.

db.exec(`
    DROP TABLE IF EXISTS tbPerson
`)
*/

db.exec(`
    CREATE TABLE IF NOT EXISTS tbPerson(
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        classe TEXT NOT NULL,
        vida NUMBER NOT NULL,
        vidaMax NUMBER NOT NULL,
        dano NUMBER NOT NULL,
        defesa NUMBER NOT NULL,
        velocidade NUMBER NOT NULL
    )    
`)
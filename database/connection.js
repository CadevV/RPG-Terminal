import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync(
    new URL("./rpg.db", import.meta.url)
)

/*
db.exec(`
    DROP TABLE tbPerson    
`)
*/

db.exec(`
    CREATE TABLE IF NOT EXISTS tbPerson(
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        classe TEXT NOT NULL,
        vida NUMBER NOT NULL,
        vidaMax NUMBER NOT NULL,
        dano NUMBER NOT NULL
    )    
`)
import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync(
    new URL("./rpg.db", import.meta.url)
)

/* 
db.exec(`
    DROP TABLE tbPerson    
`)
*/

/*
db.exec(`
    CREATE TABLE tbPerson(
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        classe TEXT NOT NULL,
        vida NUMBER NOT NULL,
        dano NUMBER NOT NULL
    )    
`) 
*/
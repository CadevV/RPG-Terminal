import { DatabaseSync } from 'node:sqlite'

export const db = new DatabaseSync(
    new URL("./rpg.db", import.meta.url)
)

db.exec(`
    PRAGMA foreign_keys = ON;    
`)

// ATENÇÃO: descomentar apenas para resetar completamente o banco.
// Todos os personagens, itens e inventários serão apagados.

// db.exec(`
//     DROP TABLE IF EXISTS tbInventario;
//     DROP TABLE IF EXISTS tbItem;
//     DROP TABLE IF EXISTS tbPerson;
// `)

db.exec(`
    CREATE TABLE IF NOT EXISTS tbPerson(
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        classe TEXT NOT NULL,
        vida NUMBER NOT NULL,
        vidaMax NUMBER NOT NULL,
        dano NUMBER NOT NULL,
        defesa NUMBER NOT NULL,
        velocidade NUMBER NOT NULL,
        moeda INTEGER NOT NULL DEFAULT 0,
        regiao TEXT NOT NULL,
        local TEXT NOT NULL,
        level INTEGER NOT NULL DEFAULT 1,
        xp INTEGER NOT NULL DEFAULT 0
    )    
`)

db.exec(`
    CREATE TABLE IF NOT EXISTS tbItem(
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL UNIQUE,
        descricao TEXT NOT NULL,
        tipo TEXT NOT NULL,
        raridade TEXT NOT NULL DEFAULT 'comum',
        bonusDano INTEGER NOT NULL DEFAULT 0,
        bonusVida INTEGER NOT NULL DEFAULT 0,
        bonusVidaMax INTEGER NOT NULL DEFAULT 0,
        bonusDefesa INTEGER NOT NULL DEFAULT 0,
        bonusVelocidade INTEGER NOT NULL DEFAULT 0,
        CHECK (tipo IN ('armadura', 'armaMarcial', 'armaDistancia', 'pocao')),
        CHECK (raridade IN ('comum', 'incomum', 'raro', 'epico', 'mitico', 'lendario'))
    )    
`)

db.exec(`
    CREATE TABLE IF NOT EXISTS tbInventario(
        id INTEGER PRIMARY KEY,
        idUsuario INTEGER NOT NULL,
        idItem INTEGER NOT NULL,
        quantidade INTEGER NOT NULL,
        equipado INTEGER NOT NULL DEFAULT 0,
        FOREIGN KEY (idUsuario) REFERENCES tbPerson(id) ON DELETE CASCADE,
        FOREIGN KEY (idItem) REFERENCES tbItem(id) ON DELETE CASCADE,
        CHECK (equipado IN (0, 1)),
        CHECK (quantidade BETWEEN 1 AND 999),
        UNIQUE (idUsuario, idItem, equipado)
    )    
`)
import { monstros } from "../data/monstros.js";
import chalk from "chalk";

let registro = []

export function getRegistro(){
    return registro
}

export function limparRegistro(){
    registro = []
}

export function selectMonster(){
    const monsterRandom = Math.floor(Math.random() * monstros.length)

    const newMonster = {
        ...monstros[monsterRandom]
    }

    return newMonster
}

export function verificarVitoria(player, monster){
    if(player.vida <= 0 && monster.vida > 0){
        return "monstro"
    } else if(player.vida > 0 && monster.vida <= 0){
        return "player"
    }
}

export function atacar(alvo, atacante){
    if(alvo.vida <= 0 || atacante.vida <= 0){
        return
    }
    alvo.vida -= atacante.dano
    
    const action = `${chalk.blue(atacante.nome)} Atacou ${chalk.red(alvo.nome)} e causou ${chalk.red(atacante.dano)} pontos de dano`

    registro.push(action)
}
import { personActive } from "../game/player.js"

export function exibirInfoClass() {
    console.log(`Classe: ${personActive.classe}`)
    console.log(`Vida: ${personActive.vida}`)
    console.log(`Dano: ${personActive.dano}`)
}
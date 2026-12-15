import { atacar, selectMonster, verificarVitoria } from "../../game/combate.js"
import { personActive } from "../../game/player.js"
import { exibirMonstro } from "../monstro.js"
import { exibirPlayer } from "../player.js"

export async function combate() { 
    if(personActive.vida <= 0){
        console.log("Personagem Morto")
        return
    }

    const monstro = selectMonster()
    console.log(`Andando Por uma floresta magica vc encontra um ${monstro.nome} e ele te vê e avança em vc`)

    exibirMonstro(monstro)
    exibirPlayer()

    while (monstro.vida > 0 && personActive.vida > 0){
        atacar(monstro, personActive)
        atacar(personActive, monstro)
    }

    const result = verificarVitoria(personActive, monstro)

    console.log(`o ${result} Ganhou`)
}
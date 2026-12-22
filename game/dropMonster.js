import { catalogo, darItem } from "./inventario.js"
import { personActive } from "./player.js"

export function drop(monstro) {
    const teste = Math.random()
    const drop = []

    for(const itens of monstro.drop ?? []){
        if(itens.chance >= teste){
            const itemDrop = catalogo.find(el => el.nome === itens.item);
            if (!itemDrop) continue;
            darItem(personActive.id, itemDrop.id, 1)
            drop.push(itemDrop.nome)
        }
    }

    if(drop.length <= 0){
        return false
    }
    return drop
}
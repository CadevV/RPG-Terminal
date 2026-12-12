import { classes } from "../data/classes.js";

export function selectClass(classe) {
    const select = classes.find((el) => el.nome === classe)

    return select
}

export function exibirInfo(classe) {
    console.log(classes[classe].nome)
    console.log(classes[classe].life)
    console.log(classes[classe].dmg)
}
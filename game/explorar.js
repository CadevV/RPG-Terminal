import { vila } from "../data/explorar/locais.js"

export const localActive = {host: "vila", subHost: ""}

export const locais = [{nome: "vila", cont: vila}]

export function trocarLocalSub(subHost){
    const procurarSubLocal = locais.cont.find(el => el.sub === subHost)

    if(!procurarSubLocal) return

    localActive.subHost = subHost
}
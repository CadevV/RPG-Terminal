import { vila } from "../data/explorar/locais.js"

export const localActive = { host: "vila", subHost: "centro" }

export const locais = [{ nome: "vila", cont: vila }]

export function trocarLocalSub(subHost) {
    const local = locais.find(el => el.nome === localActive.host)

    const procurarSubLocal = local?.cont.find(el => el.sub === subHost)

    if (!procurarSubLocal) return false

    localActive.subHost = subHost
    return true
}
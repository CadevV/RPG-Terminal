import { vila } from "../data/explorar/locais.js"

export const localActive = { host: "vila", subHost: "centro", descricao: "Cinco casas humildes cercam um pequeno caminho de terra." }

export const locais = [{ nome: "vila", cont: vila }]

export function trocarLocalSub(subHost) {
    const local = locais.find(el => el.nome === localActive.host)

    const procurarSubLocal = local?.cont.find(el => el.sub === subHost)

    if (!procurarSubLocal) return false

    localActive.subHost = subHost
    localActive.descricao = procurarSubLocal.descricao
    return true
}

export function saveLocation(){
    return localActive
}

export function carregarLocation(host, subHost){
    localActive.host = host
    localActive.subHost = subHost

    const local = locais.find(el => el.nome === localActive.host)

    const procurarDescricao = local?.cont.find(el => el.sub === subHost)

    localActive.descricao = procurarDescricao.descricao
}
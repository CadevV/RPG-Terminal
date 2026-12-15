export function exibirErro(titulo, erro){
    console.clear()
    console.log(`${">".repeat(10)}${titulo}${"<".repeat(10)}`)

    console.log(`Erro: ${erro}`)

    console.log(`${">".repeat(20 + titulo.length)}`)
}
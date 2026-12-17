import chalk from "chalk"

export function exibirErro(titulo, erro){
    console.log(`${chalk.red(">").repeat(10)}${chalk.bold(titulo)}${chalk.red("<").repeat(10)}`)

    console.log(`${chalk.red("Erro")}:${chalk.italic(erro)}`)

    console.log(`${chalk.red(">").repeat(20 + titulo.length)}`)
}
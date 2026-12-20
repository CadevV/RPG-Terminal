export async function enterContinue(input){
    console.log()
    await input.question("Pressione enter para Continuar".toUpperCase())
    console.log()
}
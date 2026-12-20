export async function enterContinue(input){
    console.log()
    await input.question("Precione enter para Continuar".toUpperCase())
    console.log()
}
function velocidadeFala(msTime) {
  return new Promise((resolve) => {
    setTimeout(resolve, msTime);
  });
}

export async function falar(texto) {
  const velocidade = 50;
  const pausa = 100;

  const pausadores = [".", "!", "?", ":", ";"];

  for (const letra of texto) {
    process.stdout.write(letra);
    const verificar = pausadores.find((el) => el === letra);

    if (verificar) {
      await velocidadeFala(pausa);
    } else {
      await velocidadeFala(velocidade);
    }
  }

  console.log();
}

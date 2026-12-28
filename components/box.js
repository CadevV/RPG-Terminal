export function gerarExibirMenu(
  titulo = "menu exemplo",
  linhas = ["exemplo", "exemplo2"],
) {
  const largura = Math.max(titulo.length, ...linhas.map((el) => el.length)) + 2;

  const linha = "─".repeat(largura);
  const formatar = (texto) => `│ ${texto.padEnd(largura - 2)} │`;

  console.log(
    [
      `┌${linha}┐`,
      formatar(titulo),
      `├${linha}┤`,
      ...linhas.map(formatar),
      `└${linha}┘`,
    ].join("\n"),
  );
}

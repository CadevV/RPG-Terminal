import { stripVTControlCharacters } from "node:util";

export function gerarExibirMenu(
  titulo = "menu exemplo",
  linhas = ["exemplo", "exemplo2"],
) {
  const tamanhoVisivel = (texto) =>
    stripVTControlCharacters(texto).length;

  const largura = Math.max(
    tamanhoVisivel(titulo),
    ...linhas.map(tamanhoVisivel)
  ) + 2;

  const linha = "─".repeat(largura);

  const formatar = (texto) =>
    `│ ${texto}${" ".repeat(largura - 2 - tamanhoVisivel(texto))} │`;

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
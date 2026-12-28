import { gerarExibirMenu } from "./box.js";

export function formatarOptions(
  options = [
    { nome: "Exemplo", id: 1, func: () => console.log("exemplo") },
    { nome: "Exemplo2", id: 2, func: () => console.log("exemplo") },
  ],
) {
  const nomes = options.map((el) => `[${el.id}] - ${el.nome}`);

  return nomes;
}

export class Menu {
  constructor(titulo, options = []) {
    this.titulo = titulo;
    this.options = [...options, { nome: "Sair", id:"0" }];
  }

  exibir() {
    const optString = formatarOptions(this.options);

    gerarExibirMenu(this.titulo, optString);
  }

  async selecionar(input) {
    const page = await input.question("Qual Pagina Deseja Acessar?: ");

    if (page === "0") {
      console.log("Saindo...");
      process.exit(0);
    }

    const achar = this.options.find((el) => el.id === Number(page));

    return achar;
  }
}

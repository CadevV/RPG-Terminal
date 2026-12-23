import chalk from "chalk";
import { locais, localActive, trocarLocalSub } from "../../game/explorar.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

export async function explorar(input) {
  while (true) {
    limparTela();
    console.log(`${"=".repeat(10)}Explorar${"=".repeat(10)}`);

    console.log(`Local Geral: ${chalk.green(localActive.host)}`);
    console.log(
      `Sub Local: ${chalk.greenBright(localActive.subHost == "" ? "Nenhum" : localActive.subHost)}`,
    );
    console.log(chalk.gray(localActive.descricao))

    console.log();

    console.log(`Locais Dentro de ${localActive.host}`);
    let lista = [];
    for (const local of locais) {
      if (local.nome === localActive.host) {
        lista = local.cont.map((el, index) => ({ ...el, id: index + 1 }));
        for (const sub of lista) {
          if (sub.sub !== localActive.subHost) {
            console.log(`[${sub.id}] - ${sub.sub}`);
          }
        }
      }
    }
    console.log("[0] - Sair");

    console.log();
    const caminhada = await input.question("Caminhar até: ");
    if (caminhada === "0") {
      break;
    }

    const caminhadaValida = lista.find((el) => el.id === Number(caminhada));

    if (!caminhadaValida) {
      exibirErro("Invalido", "Local Invalido");
      continue;
    }

    trocarLocalSub(caminhadaValida.sub);
  }
}

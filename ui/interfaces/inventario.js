import { carregarInventario } from "../../game/inventario.js";
import { limparTela } from "../limparTela.js";

export async function inventario(input, personagem) {
  limparTela();
  const inv = carregarInventario(personagem.id).map((el, index) => ({
    ...el,
    idLocal: index + 1,
  }));

  console.log(`${"=".repeat(30)}INVENTARIO${"=".repeat(30)}`);
  for (const item of inv) {
    console.log(
      `[${item.idLocal}] - Nome: ${item.nome} | Raridade: ${item.raridade} | quantidade: ${item.quantidade} [${item.equipado == 1 ? "Equipado" : "Desequipado"}] `,
    );
  }
  const action = await input.question("Selecione um item: ");
  console.log(action);
}

import { enterContinue } from "../../components/enterContinue.js";
import { carregarInventario } from "../../game/inventario.js";
import { personActive } from "../../game/player.js";
import { exibirErro } from "../erro.js";
import { limparTela } from "../limparTela.js";

export async function comercio(input, npc) {
  let actions = [
    { nome: "comprar", func: comprar },
    { nome: "vender", func: vender },
  ];
  while (true) {
    actions = actions.map((el, index) => ({ ...el, id: index + 1 }));
    limparTela();
    console.log(`${"=".repeat(10)}Comerciante${"=".repeat(10)}`);

    console.log(`Carteira: ${personActive.moeda}`);

    console.log("Ações");

    for (const act of actions) {
      console.log(`[${act.id}] - ${act.nome}`);
    }
    console.log("[0] - SAIR");

    const select = await input.question("Selecione uma opção: ");

    if (select === "0") {
      return true;
    }

    const achar = actions.find((el) => el.id === Number(select));

    if (!achar) {
      exibirErro("Invalido", "Selecione uma opção valida");
      continue;
    }

    await achar.func(input, npc);
  }
}

async function comprar(input, npc) {
  while (true) {
    limparTela();

    console.log(`Carteira: ${personActive.moeda}`);

    let catalogo = npc.comerciante.consultarCatalogo();
    catalogo = catalogo.map((el, index) => ({ ...el, idLocal: index + 1 }));

    console.log("Catalogo");
    for (const produto of catalogo) {
      console.log(
        `[${produto.idLocal}] - ${produto.nome} | ${produto.valorVenda} Moedas`,
      );
    }
    console.log("[0] - SAIR");

    const selecionarItem = await input.question(
      "Selecione um Item para compra: ",
    );

    if (selecionarItem === "0") {
      break;
    }

    const procurarItem = catalogo.find(
      (el) => el.idLocal === Number(selecionarItem),
    );

    if (!procurarItem) {
      exibirErro("Não encontrado", "Item não encontrado");
      continue;
    }

    const compra = npc.comerciante.vender(procurarItem.item);
    if (compra) {
      break;
    } else {
      exibirErro("Erro", "Algum erro na finalização da compra");
      await enterContinue(input);
      continue;
    }
  }
}

async function vender(input, npc) {
  while (true) {
    limparTela();

    console.log(`Carteira: ${personActive.moeda}`);
    let catalogo = npc.comerciante.consultarCatalogo();
    const inventarioTotal = carregarInventario(personActive.id).map(
      (el, index) => ({
        ...el,
        valorCompra: catalogo.find((i) => i.id === el.idItem)?.valorCompra,
        idLocal: index + 1,
      }),
    );

    const inventario = inventarioTotal.filter((el) =>
      Number.isFinite(el.valorCompra),
    );

    console.log("Inventario");
    for (const produto of inventario) {
      if (inventario.length === 0) {
        break;
      }
      console.log(
        `[${produto.idLocal}] - ${produto.nome} | ${produto.valorCompra} Moedas | ${produto.quantidade}x`,
      );
    }
    if (inventario.length === 0) {
      console.log("O Vendedor não compra nenhum item do seu inventario atual");
    }
    console.log("[0] - SAIR");

    const selecionarItem = await input.question(
      "Selecione um Item do seu inventario para vender: ",
    );

    if (selecionarItem === "0") {
      break;
    }

    const procurarItem = inventario.find(
      (el) => el.idLocal === Number(selecionarItem),
    );

    if (!procurarItem) {
      exibirErro("Não encontrado", "Item não encontrado");
      continue;
    }

    const venda = npc.comerciante.comprar(procurarItem.idItem);
    if (venda) {
      break;
    } else {
      exibirErro("Erro", "Algum erro na finalização da Venda");
      await enterContinue(input);
      continue;
    }
  }
}

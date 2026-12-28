import { barra } from "../components/barraVida.js";
import { gerarExibirMenu } from "../components/box.js";

export function exibirInfoClass(classe) {
  const infos = [
    `Classe: ${classe.nome}`,
    `Vida: ${classe.life}/${classe.lifeMax} ${barra(classe.life, classe.lifeMax)}`,
    `Defesa: ${classe.def}`,
    `Dano: ${classe.dmg}`,
    `Velocidade: ${classe.velocidade}`,
  ];

  gerarExibirMenu("Classe Selecionada", [...infos])
}

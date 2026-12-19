import { barra } from "../components/barraVida.js";

export function exibirInfoClass(classe) {
  console.log(`Classe: ${classe.nome}`);
  console.log(
    `Vida: ${classe.life}/${classe.lifeMax} ${barra(classe.life, classe.lifeMax)}`,
  );
  console.log(`Defesa: ${classe.def}`);
  console.log(`Dano: ${classe.dmg}`);
  console.log(`Velocidade: ${classe.velocidade}`)
}

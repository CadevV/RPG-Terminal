import { barra } from "../components/barraVida.js";
import { personActive } from "../game/player.js";

export function exibirInfoClass() {
  console.log(`Classe: ${personActive.classe}`);
  console.log(
    `Vida: ${personActive.vida}/${personActive.vidaMax} ${barra(personActive.vida, personActive.vidaMax)}`,
  );
  console.log(`Defesa: ${personActive.defesa}`);
  console.log(`Dano: ${personActive.dano}`);
  console.log(`Velocidade: ${personActive.velocidade}`)
}

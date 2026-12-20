import { db } from "../database/connection.js";

export const personActive = {
  id: null,

  // Core
  nome: "",
  classe: "",
  vida: 0,
  vidaMax: 0,
  dano: 0,
  defesa: 0,
  velocidade: 0,

  //Variables in-game
  defendendo: false,
  riposta: false,
};

export function montarPersonagem(nome, classe) {
  personActive.id = null;
  ((personActive.nome = nome), (personActive.classe = classe.nome));
  ((personActive.vida = classe.life), (personActive.dano = classe.dmg));
  ((personActive.vidaMax = classe.lifeMax), (personActive.defesa = classe.def));
  personActive.velocidade = classe.velocidade;
}

export function carregarPersonagem(person) {
  Object.assign(personActive, person);
}

export function saveDatabase() {
  const update = db.prepare(`
        UPDATE tbPerson 
        SET 
            nome = ?,
            classe = ?,
            vida = ?,
            vidaMax = ?,
            dano = ?,
            defesa = ?,
            velocidade = ?
        WHERE id = ?
    `);

  const infoUp = update.run(
    personActive.nome,
    personActive.classe,
    personActive.vida,
    personActive.vidaMax,
    personActive.dano,
    personActive.defesa,
    personActive.velocidade,
    personActive.id,
  );

  if (infoUp.changes <= 0) {
    const query = db.prepare(`
        INSERT INTO tbPerson (nome, classe, vida, vidaMax, dano, defesa, velocidade) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id
    `);
    const result = query.get(
      personActive.nome,
      personActive.classe,
      personActive.vida,
      personActive.vidaMax,
      personActive.dano,
      personActive.defesa,
      personActive.velocidade,
    );

    personActive.id = result.id;
  }

  console.log("Personagem Salvo");
}

export function deletePerson(id) {
  const verifica = db.prepare(`SELECT * FROM tbPerson WHERE id = ?`);
  const personagem = verifica.get(id);

  if (!personagem) {
    return false;
  }

  db.prepare(`
    DELETE FROM tbPerson WHERE id = ?  
  `);

  db.run(personagem.id);

  return true;
}

export function condicaoFisica(vida, vidaMax) {
  const proporcao = (vida / vidaMax) * 100;

  const tabela = [
    { nome: "Saudável", porcentagem: 100 },
    { nome: "Machucado", porcentagem: 75 },
    { nome: "Ferido", porcentagem: 50 },
    { nome: "Gravemente ferido", porcentagem: 25 },
    { nome: "À beira da morte", porcentagem: 1 },
  ];

  const achou = tabela.find((el) => el.porcentagem <= proporcao);

  return achou?.nome ?? "Morto";
}

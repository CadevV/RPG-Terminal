import { db } from "../database/connection.js";
import { carregarLocation, saveLocation } from "./explorar.js";
import { calcularBonusEquipamentos, darItem } from "./inventario.js";

export const personActive = {
  id: null,

  // Core
  nome: "",
  classe: "",
  level: 1,
  xp: 0,
  vida: 0,
  vidaMax: 0,
  dano: 0,
  defesa: 0,
  velocidade: 0,
  atributosBase: {
    dano: 0,
    defesa: 0,
    vidaMax: 0,
    velocidade: 0,
  },
  moeda: 0,

  //Variables in-game
  defendendo: false,
  riposta: false,
};

export function atualizarAtributos() {
  const equipamentos = calcularBonusEquipamentos(personActive.id ?? 0);
  /*
  Equipamentos retorna:
  {
    bonusDano: 0,
    bonusVida: 0,
    bonusVidaMax: 0,
    bonusDefesa: 0,
    bonusVelocidade: 0
  }
  */

  personActive.dano = personActive.atributosBase.dano + equipamentos.bonusDano;

  personActive.vidaMax =
    personActive.atributosBase.vidaMax + equipamentos.bonusVidaMax;

  personActive.velocidade =
    personActive.atributosBase.velocidade + equipamentos.bonusVelocidade;

  personActive.defesa =
    personActive.atributosBase.defesa + equipamentos.bonusDefesa;

  personActive.vida = Math.min(personActive.vida, personActive.vidaMax);
}

export function montarPersonagem(nome, classe) {
  personActive.id = null;
  ((personActive.nome = nome), (personActive.classe = classe.nome));
  ((personActive.vida = classe.life),
    (personActive.atributosBase.dano = classe.dmg));
  ((personActive.atributosBase.vidaMax = classe.lifeMax),
    (personActive.atributosBase.defesa = classe.def));
  personActive.atributosBase.velocidade = classe.velocidade;
  atualizarAtributos();
}

export function carregarPersonagem(person) {
  Object.assign(personActive, person);
  personActive.atributosBase.dano = person.dano;
  personActive.atributosBase.velocidade = person.velocidade;
  personActive.atributosBase.vidaMax = person.vidaMax;
  personActive.atributosBase.defesa = person.defesa;

  carregarLocation(person.regiao, person.local);

  atualizarAtributos();
}

export function saveDatabase() {
  const localizacao = saveLocation();

  const update = db.prepare(`
        UPDATE tbPerson 
        SET 
            nome = ?,
            classe = ?,
            vida = ?,
            vidaMax = ?,
            dano = ?,
            defesa = ?,
            velocidade = ?,
            regiao = ?,
            local = ?,
            moeda = ?,
            level = ?,
            xp = ?
        WHERE id = ?
    `);

  const infoUp = update.run(
    personActive.nome,
    personActive.classe,
    personActive.vida,
    personActive.atributosBase.vidaMax,
    personActive.atributosBase.dano,
    personActive.atributosBase.defesa,
    personActive.atributosBase.velocidade,
    localizacao.host,
    localizacao.subHost,
    personActive.moeda,
    personActive.level,
    personActive.xp,
    personActive.id,
  );

  if (infoUp.changes <= 0) {
    const query = db.prepare(`
        INSERT INTO tbPerson (nome, classe, vida, vidaMax, dano, defesa, velocidade, regiao, local, moeda, level, xp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id
    `);
    const result = query.get(
      personActive.nome,
      personActive.classe,
      personActive.vida,
      personActive.atributosBase.vidaMax,
      personActive.atributosBase.dano,
      personActive.atributosBase.defesa,
      personActive.atributosBase.velocidade,
      localizacao.host,
      localizacao.subHost,
      personActive.moeda,
      personActive.level,
      personActive.xp,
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

  const query = db.prepare(`
    DELETE FROM tbPerson WHERE id = ?
  `);

  query.run(personagem.id);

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

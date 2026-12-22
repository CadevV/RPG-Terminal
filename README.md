# RPG DE TERMINAL

Um RPG de terminal focado na liberdade do jogador, feito inicialmente para treinar conceitos de SQLite e testes unitários.

Todo caminho é caminho, basta o player escolher.

# FUNCIONALIDADES

- Criar Personagem
- Carregar Jogo Salvo
- Combate de Turnos
- Diálogo com NPCs
- Sistema de Narrativa
- Inventário Persistente
- Sistema de Equipamentos
- Sistema de Drop de Itens
- Configurações

## Classes

```
MAGO
LADINO
GUERREIRO
```

## Monstros

```
CICLOPE
OGRO
GOBLIN
LOBO
JAVALI
```

## NPCs

```
CLODOALDO
```

# INVENTÁRIO

O jogador pode adquirir, armazenar, equipar, desequipar e descartar itens durante sua aventura.

Os equipamentos modificam os atributos do personagem e são armazenados no banco de dados.

## Tipos de itens

- Armas Marciais
- Armas à Distância
- Armaduras
- Poções (categoria reservada para futuras atualizações)

## Raridades

- Comum
- Incomum
- Raro
- Épico
- Mítico
- Lendário

O jogador pode equipar apenas um item de cada tipo simultaneamente. Alguns monstros podem conceder itens após serem derrotados.

# AVISOS

## VERSÃO

### MVP (v1.0.0)

Primeira versão funcional do RPG com criação de personagem, persistência de dados e combate básico.

### COMBATE UPDATE (v1.1.0)

Atualização focada em novas mecânicas de combate e consolidação do combate de turnos.

### DIÁLOGO UPDATE (v1.2.0)

Atualização que adicionou diálogos com NPCs de forma offline e online utilizando a API do Google Gemini. Os NPCs possuem personalidade própria e podem interpretar informações do jogador e do mundo.

### REFINEMENT UPDATE (v1.2.1)

Atualização focada no refinamento das funcionalidades existentes. Adiciona ataques críticos, chances de erro, múltiplas ações por rodada, novos monstros, diálogos dinâmicos, condições físicas e um sistema de narrativa.

### INVENTORY UPDATE (v1.3.0) - ATUAL

Atualização focada na implementação de um sistema de inventário persistente.

- Catálogo de itens.
- Sistema de equipamentos.
- Bônus de atributos.
- Raridades coloridas.
- Gerenciamento e descarte de itens.
- Drop de itens após combates.
- Separação entre atributos base e atributos efetivos.
- Nova introdução da aventura.
- Opção para ativar ou desativar narrativas.
- Inicialização automática do catálogo de itens.

## BALANCEAMENTO

### MVP (v1.0.0)

Versão focada em fazer um RPG funcional, sem grandes preocupações com o balanceamento.

### v1.1.0

Rebalanceamento das classes e introdução de novas mecânicas de combate.

### v1.2.1

Novas mecânicas que tornam o combate mais imprevisível e estratégico.

### v1.3.0

Introdução de equipamentos que modificam os atributos dos personagens e possibilitam diferentes estilos de combate.

O balanceamento continua em desenvolvimento.

## Requisitos

- Node.js 24 ou superior.
- Git (caso queira clonar o repositório).
- API Key do Google Gemini (opcional).

## Instalação

```bash
git clone https://github.com/CadevV/RPG-Terminal.git
cd RPG-Terminal
npm install
```

## Executando

```bash
npm start
```

No Windows, também é possível executar o arquivo `Iniciar.bat`.

## Diálogos

- Offline: Sistema de diálogo baseado em palavras-chave, assuntos dinâmicos e respostas variadas.
- Online: Sistema de diálogo utilizando a API do Google Gemini com memória durante a conversa e interpretação de informações do jogador e do mundo.

Para utilizar o modo online basta cadastrar uma API Key no menu de configurações e alterar o modo de diálogo para online.

Não é necessário possuir uma API Key para jogar no modo offline.

## Testes

```bash
npm test
```

O banco de dados SQLite, o catálogo de itens e o arquivo de configurações são inicializados automaticamente durante a execução do jogo.

**AVISO: RESETAR O BANCO DE DADOS ATRAVÉS DO DROP APAGARÁ TODOS OS PERSONAGENS E INVENTÁRIOS SALVOS.**

### DESENVOLVIMENTO

Feito por CADEVV
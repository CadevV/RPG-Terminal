# RPG DE TERMINAL
Um simples RPG de terminal focado na criação de personagem feito para treinar conceitos de SQLite

# FUNCIONALIDADES
- Criar Personagem
- Carregar Jogo Salvo
- Combate
- Diálogo com NPCs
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
```

## NPCs

```
CLODOALDO
```

# AVISOS

## VERSÃO

### MVP (v1.0.0)
Esta é uma MVP logo não tem todas as funcionalidades planejadas porém já está com as Features core

### COMBATE UPDATE (v1.1.0)
Atualização de combate que adicionou mecânicas focadas no combate e consolidação do combate de turnos

### DIÁLOGO UPDATE (v1.2.0) - ATUAL
Atualização que adicionou diálogos com NPCs de forma offline e online utilizando a API do Google Gemini. Os NPCs possuem personalidade própria e podem interpretar informações do jogador e do mundo

## BALANCEAMENTO

### MVP (v1.0.0)
Está bem desbalanceado por enquanto pois o foco era fazer um RPG funcional em futuras versões o balanceamento será ajustado

### v1.1.0
Rebalanceamentos com novas mecânicas que visam deixar as classes mais equiparadas ainda com falhas porém mais justo com o jogador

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
node index.js
```

No Windows, também é possível executar o arquivo `Iniciar.bat`.

## Diálogos

- Offline: Sistema de diálogo baseado em palavras-chave.
- Online: Sistema de diálogo utilizando a API do Google Gemini com memória durante a conversa.

Para utilizar o modo online basta cadastrar uma API Key no menu de configurações e alterar o modo de diálogo para online.

Não é necessário possuir uma API Key para jogar no modo offline.

## Testes

```bash
npm test
```

O banco de dados SQLite é criado automaticamente durante a execução do jogo.

AVISO: CASO TENHA BAIXADO UMA VERSÃO ANTERIOR DESCOMENTE O DROP E EXECUTE O PROGRAMA E COMENTE DE NOVO!!!

### DESENVOLVIMENTO
Feito por CADEVV
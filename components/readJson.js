import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

export function readConfig() {
  if (!existsSync("./configs/config.json")) {
    copyFileSync("./configs/config.example.json", "./configs/config.json");
  }

  const conteudo = readFileSync("./configs/config.json", "utf8");

  const traduzido = JSON.parse(conteudo);

  return traduzido;
}

export function patchConfig(config) {
  const result = JSON.stringify(config, null, 4);

  writeFileSync("./configs/config.json", result, "utf8");
}

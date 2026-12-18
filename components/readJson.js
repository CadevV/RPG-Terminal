import { readFileSync, writeFileSync } from "node:fs";

export function readConfig(){
    const conteudo = readFileSync("./configs/config.json", "utf8");

    const traduzido = JSON.parse(conteudo)

    return traduzido
}

export function patchConfig(config){
    const result = JSON.stringify(config, null, 4);

    writeFileSync("./configs/config.json", result, "utf8")
}
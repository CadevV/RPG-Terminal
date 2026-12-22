import { existsSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";

export async function getApiKey(input, state) {
  if (state === false) {
    await writeFile("./.env", "GEMINI_API_KEY=", "utf8");
    return true;
  }

  console.log("Entre com uma api key do gemini");
  const pergunta = await input.question("Entre com sua api Key: ");

  if (pergunta.trim().length === 53) {
    const vars = {
      GEMINI_API_KEY: pergunta.trim(),
    };

    const conteudo =
      Object.entries(vars)
        .map(([chave, valor]) => `${chave}=${valor}`)
        .join("\n") + "\n";

    await writeFile("./.env", conteudo, { encoding: "utf8" });

    return true;
  }
  return false;
}

export async function alterarDialogo(input, state) {
  if (state === false) {
    return true;
  }
  const verificar = existsSync("./.env");

  if (!verificar) {
    return false;
  }
  const conteudo = readFileSync("./.env", "utf8");

  const [chave, valor] = conteudo.split("=");

  if (!valor?.trim()) {
    return false;
  }

  return true;
}

export async function narrativa(input, state) {
  if (state === false) {
    return true;
  }
  const verificar = existsSync("./.env");

  if (!verificar) {
    return false;
  }
  const conteudo = readFileSync("./.env", "utf8");

  const [chave, valor] = conteudo.split("=");

  if (!valor?.trim()) {
    return false;
  }

  return true;
}

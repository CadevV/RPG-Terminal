import { writeFile } from "node:fs/promises";

export async function getApiKey(input, state) {
  if (state === false) {
    return true;
  }

  console.log("Entre com uma api key do gemini");
  const pergunta = await input.question("Entre com sua api Key: ");

  if (pergunta.trim().length === 53) {
    const vars = {
      GEMINI_API_KEY: pergunta,
    };

    const conteudo =
      Object.entries(vars)
        .map(([chave, valor]) => `${chave}=${valor}`)
        .join("\n") + "\n";
    
    await writeFile("./.env", conteudo, { encoding: "utf8", flag: "wx" })
    
    return true;
  }
  return false;
}

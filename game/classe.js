import { classes } from "../data/classes.js";

export function selectClass(classe) {
  const select = classes.find(
    (el) => el.nome.toUpperCase() === classe.trim().toUpperCase(),
  );

  return select;
}

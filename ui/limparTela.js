import { cursorTo, clearScreenDown } from "node:readline";
import { stdout as output } from 'node:process';

export function limparTela() {
  cursorTo(output, 0, 0);
  clearScreenDown(output);
  console.clear()
}

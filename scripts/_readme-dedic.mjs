#!/usr/bin/env node
/**
 * _readme-dedic.mjs — inserta la DEDICATORIA de la versión 2.x a Katxikamo
 * en los 8 README (el de CurseForge es el README.md, fuente de la
 * descripción del proyecto en publish.json).
 *
 * Idempotente: si la dedicatoria ya está, no hace nada. Se pincha justo
 * después de la línea «*Made by pMingo*» (posición visible arriba del todo).
 *
 * Uso: node scripts/_readme-dedic.mjs [--ensayo]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

const ANCLA = "*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*";

const FRASES = {
  "README.md": "> *Dedicated to my friend **Katxikamo** — this one's for you.*",
  "README.es.md": "> *Dedicada a mi amigo **Katxikamo**. Esta va por ti.*",
  "README.fr.md": "> *Dédiée à mon ami **Katxikamo**. Celle-ci est pour toi.*",
  "README.de.md": "> *Meinem Freund **Katxikamo** gewidmet. Diese Version ist für dich.*",
  "README.pt.md": "> *Dedicado ao meu amigo **Katxikamo**. Esta é para ti.*",
  "README.ru.md": "> *Посвящается моему другу **Katxikamo**. Эта версия для тебя.*",
  "README.zh.md": "> *谨以此版本献给我的好友 **Katxikamo**。*",
  "README.ko.md": "> *제 친구 **Katxikamo**에게 바칩니다. 이 버전은 당신을 위한 것입니다.*",
};

let tocados = 0;
for (const [fich, frase] of Object.entries(FRASES)) {
  const ruta = path.join(RAIZ, fich);
  let src = fs.readFileSync(ruta, "utf8");
  if (src.includes("Katxikamo")) {
    console.log(`  · ${fich}: ya tiene la dedicatoria`);
    continue;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lineas = src.split(/\r?\n/);
  const idx = lineas.findIndex((l) => l.trim() === ANCLA);
  if (idx < 0) {
    console.error(`  ✗ ${fich}: no encuentro la línea «Made by»`);
    process.exit(1);
  }
  lineas.splice(idx + 1, 0, "", frase);
  const out = lineas.join(eol);
  if (!ENSAYO) fs.writeFileSync(ruta, out, "utf8");
  console.log(`  ✓ ${fich}: dedicatoria insertada`);
  tocados++;
}
console.log(
  ENSAYO
    ? `\n  (ensayo) ${tocados} fichero(s) sin escribir.\n`
    : `\n  ${tocados} fichero(s) actualizados.\n`,
);

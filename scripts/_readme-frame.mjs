#!/usr/bin/env node
/**
 * _readme-frame.mjs — añade a los 8 READMEs la frase nueva del frame de
 * alerta (1.0.29: retrato del jefe, cabecera con encuentro y zona, cinco
 * estilos de acento).
 *
 * Idempotente: si la frase ya está, no hace nada.
 *
 * Uso: node scripts/_readme-frame.mjs [--ensayo]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

// fichero → { marca: fragmento que identifica la viñeta, frase: lo que se añade }
const FICHEROS = {
  "README.md": {
    marca: "**Your own alert frame**",
    frase:
      " — it also shows the boss portrait, a header with the encounter you are in and the zone you are in, and five accent styles to choose from (gold, red, blue, green, violet)",
  },
  "README.es.md": {
    marca: "**Tu propio frame de alerta**",
    frase:
      " — además muestra el retrato del jefe, una cabecera con el encuentro en curso y la zona en la que estás, y cinco estilos de acento para elegir (dorado, rojo, azul, verde, violeta)",
  },
  "README.fr.md": {
    marca: "**Votre propre cadre d'alerte**",
    frase:
      " — il affiche en plus le portrait du boss, un en-tête avec la rencontre en cours et la zone où vous êtes, et cinq styles d'accent au choix (doré, rouge, bleu, vert, violet)",
  },
  "README.de.md": {
    marca: "**Ihr eigenes Warnfenster**",
    frase:
      " — zeigt außerdem das Porträt des Bosses, eine Kopfzeile mit dem laufenden Encounter und der Zone, in der Sie sind, sowie fünf Akzentstile zur Auswahl (Gold, Rot, Blau, Grün, Violett)",
  },
  "README.pt.md": {
    marca: "**Seu próprio frame de alerta**",
    frase:
      " — além disso mostra o retrato do chefe, um cabeçalho com o encontro em curso e a zona onde você está, e cinco estilos de acento à escolha (dourado, vermelho, azul, verde, violeta)",
  },
  "README.ru.md": {
    marca: "**Своё окно оповещений**",
    frase:
      " — также показывает портрет босса, заголовок с текущим столкновением и зоной, где вы находитесь, и пять стилей акцента на выбор (золотой, красный, синий, зелёный, фиолетовый)",
  },
  "README.zh.md": {
    marca: "**你自己的警报框**",
    frase:
      "——还会显示首领头像、带当前遭遇和所在区域的标题栏，以及五种可选的强调色（金、红、蓝、绿、紫）",
  },
  "README.ko.md": {
    marca: "**자체 경고 프레임**",
    frase:
      " — 또한 보스의 초상화, 현재 인카운터와 지역이 표시되는 머리글, 그리고 다섯 가지 강조 스타일(금색, 빨강, 파랑, 초록, 보라)을 선택할 수 있습니다",
  },
};

let tocados = 0;
for (const [fich, d] of Object.entries(FICHEROS)) {
  const ruta = path.join(RAIZ, fich);
  let src = fs.readFileSync(ruta, "utf8");
  if (src.includes(d.frase.trim())) {
    console.log(`  · ${fich}: ya tiene la frase (no se toca)`);
    continue;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lineas = src.split(/\r?\n/);
  let idx = -1;
  for (let i = 0; i < lineas.length; i++) {
    if (lineas[i].includes(d.marca)) {
      idx = i;
      break;
    }
  }
  if (idx < 0) {
    console.error(`  ✗ ${fich}: no encuentro la viñeta «${d.marca}»`);
    process.exit(1);
  }
  lineas[idx] = lineas[idx] + d.frase;
  const out = lineas.join(eol);
  if (!ENSAYO) fs.writeFileSync(ruta, out, "utf8");
  console.log(`  ✓ ${fich}: viñeta actualizada`);
  tocados++;
}
console.log(
  ENSAYO
    ? `\n  (ensayo) ${tocados} fichero(s) sin escribir.\n`
    : `\n  ${tocados} fichero(s) actualizados.\n`,
);

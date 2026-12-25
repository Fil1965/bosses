#!/usr/bin/env node
/**
 * _loc-estilos.mjs — inserta las claves de la casa del ESTILO DE ACENTO del
 * frame de alerta en los 8 ficheros de localización (core + 7 idiomas).
 *
 * Idempotente: si la clave ya está, no hace nada (se puede repetir sin
 * miedo). Conserva el final de línea de cada fichero (CRLF o LF).
 *
 * Las claves:
 *   "Accent style" → el rótulo de la fila del panel de opciones
 *   "Gold"/"Red"/"Blue"/"Green"/"Purple" → los cinco estilos de acento
 *
 * Uso:  node scripts/_loc-estilos.mjs [--ensayo]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

// clave → traducción por fichero
const CLAVES = [
  ["Accent style", "Accent style"],
  ["Gold", "Gold"],
  ["Red", "Red"],
  ["Blue", "Blue"],
  ["Green", "Green"],
  ["Purple", "Purple"],
];

const FICHEROS = {
  "localization.core.lua": {
    "Accent style": "Accent style",
    Gold: "Gold",
    Red: "Red",
    Blue: "Blue",
    Green: "Green",
    Purple: "Purple",
  },
  "localization.es.lua": {
    "Accent style": "Estilo de acento",
    Gold: "Dorado",
    Red: "Rojo",
    Blue: "Azul",
    Green: "Verde",
    Purple: "Violeta",
  },
  "localization.fr.lua": {
    "Accent style": "Style d'accent",
    Gold: "Doré",
    Red: "Rouge",
    Blue: "Bleu",
    Green: "Vert",
    Purple: "Violet",
  },
  "localization.de.lua": {
    "Accent style": "Akzentstil",
    Gold: "Gold",
    Red: "Rot",
    Blue: "Blau",
    Green: "Grün",
    Purple: "Violett",
  },
  "localization.pt.lua": {
    "Accent style": "Estilo de acento",
    Gold: "Dourado",
    Red: "Vermelho",
    Blue: "Azul",
    Green: "Verde",
    Purple: "Violeta",
  },
  "localization.ru.lua": {
    "Accent style": "Стиль акцента",
    Gold: "Золотой",
    Red: "Красный",
    Blue: "Синий",
    Green: "Зелёный",
    Purple: "Фиолетовый",
  },
  "localization.zh.lua": {
    "Accent style": "强调色样式",
    Gold: "金色",
    Red: "红色",
    Blue: "蓝色",
    Green: "绿色",
    Purple: "紫色",
  },
  "localization.ko.lua": {
    "Accent style": "강조 스타일",
    Gold: "금색",
    Red: "빨강",
    Blue: "파랑",
    Green: "초록",
    Purple: "보라",
  },
};

let tocados = 0;
for (const [fich, tr] of Object.entries(FICHEROS)) {
  const ruta = path.join(RAIZ, fich);
  let src = fs.readFileSync(ruta, "utf8");
  if (src.includes('L["Accent style"]')) {
    console.log(`  · ${fich}: ya tiene las claves (no se toca)`);
    continue;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lineas = src.split(/\r?\n/);
  // El bloque de claves va justo DESPUÉS de la última clave del bloque del
  // frame de alerta (la línea L["Next"]). Anclar en esa línea (y no en un
  // "end") importa: el core tiene un `end` más tarde que NO cierra el bloque
  // de idioma (el de la función de fallback), y una inserción por "end" se
  // colaba dentro de la función.
  let idx = -1;
  for (let i = lineas.length - 1; i >= 0; i--) {
    if (/^\s*L\["Next"\]\s*=/.test(lineas[i])) {
      idx = i;
      break;
    }
  }
  if (idx < 0) {
    console.error(`  ✗ ${fich}: no encuentro la línea L["Next"]`);
    process.exit(1);
  }
  const nuevas = [];
  nuevas.push("    -- Frame de alerta: estilo de acento (1.0.29)");
  for (const [clave] of CLAVES) {
    const valor = tr[clave];
    nuevas.push(`    L["${clave}"] = "${valor}";`);
  }
  lineas.splice(idx + 1, 0, ...nuevas);
  const out = lineas.join(eol);
  if (!ENSAYO) fs.writeFileSync(ruta, out, "utf8");
  console.log(`  ✓ ${fich}: ${nuevas.length - 1} claves`);
  tocados++;
}
console.log(
  ENSAYO
    ? `\n  (ensayo) ${tocados} fichero(s) sin escribir.\n`
    : `\n  ${tocados} fichero(s) actualizados.\n`,
);

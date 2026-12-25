#!/usr/bin/env node
/**
 * _loc-paridad.mjs — comprueba que los 8 ficheros de localización tienen
 * EXACTAMENTE las mismas claves (regla de la casa).
 *
 * Uso: node scripts/_loc-paridad.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FICHEROS = [
  "localization.core.lua",
  "localization.es.lua",
  "localization.fr.lua",
  "localization.de.lua",
  "localization.pt.lua",
  "localization.ru.lua",
  "localization.zh.lua",
  "localization.ko.lua",
];

const RE = /L\[\"([^\"]+)\"\]\s*=/g;
const conjuntos = new Map();

for (const f of FICHEROS) {
  const src = fs.readFileSync(path.join(RAIZ, f), "utf8");
  const claves = new Set([...src.matchAll(RE)].map((m) => m[1]));
  conjuntos.set(f, claves);
}

// Referencia de los idiomas: el español (el fichero de idioma con más
// historia de la casa). El core se compara aparte (tiene las globales).
const ref = conjuntos.get(FICHEROS[1]);
let roto = 0;

// El core (enUS/enGB) tiene además las claves GLOBALES de la casa (las
// Cortesia*, que viven FUERA del condicional de idioma: deben existir en
// todos los clientes). La paridad se compara, por tanto, entre los 7
// ficheros de idioma, y el core debe Contener todas sus claves.
for (const f of FICHEROS.slice(1)) {
  const k = conjuntos.get(f);
  const falta = [...ref].filter((r) => !k.has(r));
  const sobra = [...k].filter((r) => !ref.has(r));
  if (falta.length || sobra.length) {
    roto = 1;
    console.log(`  ✗ ${f} (${k.size} claves)`);
    if (falta.length) console.log(`      falta: ${falta.join(", ")}`);
    if (sobra.length) console.log(`      sobra: ${sobra.join(", ")}`);
  } else {
    console.log(`  ✓ ${f} (${k.size} claves)`);
  }
}

// El core: debe tener TODAS las claves de los idiomas (y de más, las
// globales de la casa: eso es lo esperado, no un error).
const refIdioma = ref;
const core = conjuntos.get(FICHEROS[0]);
const faltaEnCore = [...refIdioma].filter((r) => !core.has(r));
if (faltaEnCore.length) {
  roto = 1;
  console.log(
    `  ✗ ${FICHEROS[0]} (${ref.size} claves): le faltan ${faltaEnCore.join(", ")}`,
  );
} else {
  const globales = [...core].filter((r) => !refIdioma.has(r));
  console.log(
    `  ✓ ${FICHEROS[0]} (${ref.size} claves; ${globales.length} globales de la casa: ${globales.join(", ")})`,
  );
}

console.log(roto ? "\n✗ PARIDAD ROTA\n" : "\n✓ PARIDAD OK\n");
process.exit(roto);

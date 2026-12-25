#!/usr/bin/env node
/** _loc-fuente.mjs — claves de los botones rápidos de tamaño de letra
 *  (Small / Normal / Large) en los 8 ficheros de localización. Idempotente.
 *  Uso: node scripts/_loc-fuente.mjs [--ensayo] */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

const TR = {
  "localization.core.lua": ["Small", "Normal", "Large"],
  "localization.es.lua": ["Pequeña", "Normal", "Grande"],
  "localization.fr.lua": ["Petite", "Normale", "Grande"],
  "localization.de.lua": ["Klein", "Normal", "Groß"],
  "localization.pt.lua": ["Pequena", "Normal", "Grande"],
  "localization.ru.lua": ["Мелкий", "Обычный", "Крупный"],
  "localization.zh.lua": ["小", "标准", "大"],
  "localization.ko.lua": ["작게", "보통", "크게"],
};

let tocados = 0;
for (const [fich, [peq, nor, gra]] of Object.entries(TR)) {
  const ruta = path.join(RAIZ, fich);
  let src = fs.readFileSync(ruta, "utf8");
  if (src.includes('L["Small"]')) {
    console.log(`  · ${fich}: ya tiene las claves`);
    continue;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lineas = src.split(/\r?\n/);
  let idx = -1;
  for (let i = lineas.length - 1; i >= 0; i--) {
    if (/^\s*L\["Font scale"\]\s*=/.test(lineas[i])) {
      idx = i;
      break;
    }
  }
  if (idx < 0) {
    console.error(`  ✗ ${fich}: no encuentro L["Font scale"]`);
    process.exit(1);
  }
  lineas.splice(idx + 1, 0, `    L["Small"] = "${peq}";`, `    L["Normal"] = "${nor}";`, `    L["Large"] = "${gra}";`);
  if (!ENSAYO) fs.writeFileSync(ruta, lineas.join(eol), "utf8");
  console.log(`  ✓ ${fich}`);
  tocados++;
}
console.log(ENSAYO ? `\n  (ensayo) ${tocados} sin escribir.\n` : `\n  ${tocados} fichero(s) actualizados.\n`);

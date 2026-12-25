#!/usr/bin/env node
/**
 * _loc-guardar.mjs — añade las claves del botón de GUARDAR del editor
 * in-game a los 8 ficheros de localización (core + 7 idiomas).
 *
 * Idempotente. El bloque va justo después de la línea de `EditorQuitar` de
 * cada fichero (así queda junto al resto de claves del editor).
 *
 * Uso: node scripts/_loc-guardar.mjs [--ensayo]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

const TR = {
  "localization.core.lua": ["Save", "note saved"],
  "localization.es.lua": ["Guardar", "nota guardada"],
  "localization.fr.lua": ["Enregistrer", "note enregistrée"],
  "localization.de.lua": ["Speichern", "Notiz gespeichert"],
  "localization.pt.lua": ["Salvar", "nota salva"],
  "localization.ru.lua": ["Сохранить", "заметка сохранена"],
  "localization.zh.lua": ["保存", "笔记已保存"],
  "localization.ko.lua": ["저장", "노트 저장됨"],
};

let tocados = 0;
for (const [fich, [guardar, guardado]] of Object.entries(TR)) {
  const ruta = path.join(RAIZ, fich);
  let src = fs.readFileSync(ruta, "utf8");
  if (src.includes('L["EditorGuardar"]')) {
    console.log(`  · ${fich}: ya tiene las claves`);
    continue;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lineas = src.split(/\r?\n/);
  let idx = -1;
  for (let i = lineas.length - 1; i >= 0; i--) {
    if (/^\s*L\["EditorQuitar"\]\s*=/.test(lineas[i])) {
      idx = i;
      break;
    }
  }
  if (idx < 0) {
    console.error(`  ✗ ${fich}: no encuentro L["EditorQuitar"]`);
    process.exit(1);
  }
  lineas.splice(
    idx + 1,
    0,
    `    L["EditorGuardar"] = "${guardar}";`,
    `    L["EditorGuardado"] = "${guardado}";`,
  );
  if (!ENSAYO) fs.writeFileSync(ruta, lineas.join(eol), "utf8");
  console.log(`  ✓ ${fich}`);
  tocados++;
}
console.log(
  ENSAYO ? `\n  (ensayo) ${tocados} sin escribir.\n` : `\n  ${tocados} fichero(s) actualizados.\n`,
);

// scripts/package.mjs
// Empaqueta el addon Bosses en DOS zips por versión (requisito de CurseForge):
//   packages/Bosses_<v>_retail.zip   -> Bosses/ + los packs de retail/Classic
//   packages/Bosses_<v>_forever.zip  -> Bosses/ + los packs de la línea Forever
// Estructura de cada zip (requisito CurseForge):
//   Bosses_<v>_<cliente>.zip
//   ├── Bosses/            (core; el MISMO en los dos zips)
//   ├── Bosses_<Pack>/     (packs de datos, carpetas top-level)
//   └── PMingLib/          (SEGUNDA carpeta raíz: la librería común de la
//       ├── PMingLib.toc        casa `..\_lib\PMingLib`, para que quien
//       ├── PMingLib.lua        instala desde CurseForge no tenga que
//       ├── Modules/             instalar nada aparte)
//       └── Media/
// El core declara en su .toc todas las versiones (120105, 50504, 20506,
// 11509, 16001): cada cliente carga el suyo por coincidencia exacta y los
// packs retail NO declaran 16001 → en Forever no cargan (y por eso el zip
// de Forever lleva solo los packs de su línea).
// Uso: npm run package [--solo=retail|forever] [--force]
//
// Un zip ya subido no se regenera: si el de esta versión ya existe en
// packages/, el empaquetado se NIEGA (--force solo si nunca se publicó).

import { execFileSync } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ADDON_FILES, LINEAS } from "./_constantes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(__dirname, "..");
const PACKAGES_DIR = path.join(SRC_DIR, "packages");
const STAGING_DIR = path.join(PACKAGES_DIR, ".staging");
const ADDON_NAME = "Bosses";

// ADDON_FILES y LINEAS vienen de ./_constantes.mjs (antes duplicados aquí y en
// update.mjs; la fuente de verdad de los ficheros del core es package.json -> files).

// ------------------------------------------------------------------ librería
// La librería común de la casa (`..\_lib\PMingLib`) viaja DENTRO del zip como
// SEGUNDA carpeta raíz (decisión del dueño 28/11/2026: quien instala desde
// CurseForge no instala nada aparte; el precedente son los packs de Bosses).
// Solo viajan sus ficheros de JUEGO: el `.toc`, el núcleo, los módulos y los
// medios. Ni scripts/, ni package.json, ni README, ni CHANGELOG.
const LIB_NAME = "PMingLib";
const LIB_DIR = path.resolve(SRC_DIR, "..", "_lib", LIB_NAME);

async function readPackageVersion() {
  const pkgRaw = await fs.readFile(path.join(SRC_DIR, "package.json"), "utf8");
  return JSON.parse(pkgRaw).version;
}

function psEscape(str) {
  // Escapa comillas simples para PowerShell (usando comilla simple como delimitador)
  return str.replace(/'/g, "''");
}

/** Lista recursivamente los ficheros de un directorio (relativos, con "/"). */
async function listarFicheros(dir, base = dir) {
  const salida = [];
  let entradas;
  try {
    entradas = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return salida;
  }
  for (const e of entradas) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) salida.push(...(await listarFicheros(full, base)));
    else if (e.isFile()) salida.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return salida;
}

/**
 * Ficheros de juego de la librería, tal y como los declara su `package.json`
 * (la fuente de verdad de lo que se empaqueta) y validados contra el disco:
 *
 *   · todos los declarados existen;
 *   · ningún módulo de `Modules/` ni textura de `Media/` se queda fuera de la
 *     lista (la librería es un todo coherente: cada módulo lleva su guarda de
 *     versión; dejarla a medias NO es una opción);
 *   · todo lo que declara el `.toc` de la lib viaja también en el zip;
 *   · la versión del `.toc` y la del `package.json` coinciden.
 *
 * Devuelve { ficheros, version }.
 */
async function leerFicherosLib() {
  let declarados;
  let versionPkg;
  try {
    const raw = await fs.readFile(path.join(LIB_DIR, "package.json"), "utf8");
    const pkg = JSON.parse(raw);
    declarados = pkg.files ?? [];
    versionPkg = pkg.version ?? null;
  } catch (err) {
    throw new Error(
      `No se puede leer la lista de ficheros de la librería (${LIB_DIR}\\package.json): ${err.message}`,
    );
  }
  if (!declarados.length) {
    throw new Error(`${LIB_DIR}\\package.json no declara la clave "files".`);
  }

  const ficheros = declarados.map((f) => String(f).replace(/\\/g, "/")).sort();

  const faltan = [];
  for (const f of ficheros) {
    try {
      const st = await fs.stat(path.join(LIB_DIR, ...f.split("/")));
      if (!st.isFile()) faltan.push(f);
    } catch {
      faltan.push(f);
    }
  }
  if (faltan.length) {
    throw new Error(
      `Faltan ficheros de la librería en ${LIB_DIR}: ${faltan.join(", ")}. ` +
        "Sin ellos el zip llevaría una librería a medias.",
    );
  }

  const fuera = [];
  for (const sub of ["Modules", "Media"]) {
    for (const f of await listarFicheros(path.join(LIB_DIR, sub), LIB_DIR)) {
      if (!ficheros.includes(f)) fuera.push(f);
    }
  }
  if (fuera.length) {
    throw new Error(
      `Estos ficheros de la librería NO están en su package.json ("files"): ${fuera.join(", ")}. ` +
        "Actualiza la lista de la librería antes de empaquetar.",
    );
  }

  // El .toc de la lib no puede declarar un fichero que no viaje en el zip.
  const tocLib = await fs.readFile(path.join(LIB_DIR, `${LIB_NAME}.toc`), "utf8");
  for (const linea of tocLib.split(/\r?\n/)) {
    const t = linea.trim();
    if (!t || t.startsWith("#")) continue;
    const f = t.replace(/\\/g, "/");
    if (!ficheros.includes(f)) {
      throw new Error(`El ${LIB_NAME}.toc declara "${f}", que no viajaría en el zip.`);
    }
  }

  const m = tocLib.match(/^##\s*Version:\s*(\S+)\s*$/m);
  const versionToc = m ? m[1] : null;
  if (!versionToc) {
    throw new Error(`El ${LIB_NAME}.toc no declara "## Version:".`);
  }
  if (versionPkg && versionPkg !== versionToc) {
    throw new Error(
      `Las versiones de la librería no coinciden: package.json dice ${versionPkg} y ` +
        `${LIB_NAME}.toc dice ${versionToc}.`,
    );
  }

  return { ficheros, version: versionToc };
}

async function empaquetar(linea, version, lib, force) {
  const versionTag = version.replace(/\./g, "_");
  const zipName = `${ADDON_NAME}_${versionTag}_${linea.id}.zip`;
  const zipPath = path.join(PACKAGES_DIR, zipName);
  const coreStaging = path.join(STAGING_DIR, ADDON_NAME);
  const libStaging = path.join(STAGING_DIR, LIB_NAME);

  console.log(`\nEmpaquetando ${ADDON_NAME} v${version} (${linea.id}) -> packages/${zipName}`);
  console.log(`  ${ADDON_FILES.length} fichero(s) del core, ${linea.packs.length} pack(s)`);
  console.log(
    `  ${lib.ficheros.length} fichero(s) de ${LIB_NAME} v${lib.version} (segunda carpeta raíz)\n`,
  );

  // Un zip ya subido NO se regenera ni se reutiliza: si el de esta versión ya
  // está en packages/, el empaquetado se NIEGA. `--force` queda solo para una
  // versión que nunca se publicó.
  let tamanoPrevio = null;
  try {
    tamanoPrevio = (await fs.stat(zipPath)).size;
  } catch {
    // no existía todavía: primera vez que se empaqueta esta versión
  }
  if (tamanoPrevio !== null && !force) {
    console.error(`\n✗ ${zipName} ya existe en packages/ (${tamanoPrevio} B).`);
    console.error("  Una versión publicada no se reutiliza y un zip ya subido no se regenera.");
    console.error(
      "  Sube la versión (npm run release) o usa --force SOLO si esa versión nunca se publicó.",
    );
    process.exit(1);
  }

  // Limpieza previa del staging de esta línea
  await fs.rm(STAGING_DIR, { recursive: true, force: true });
  await fs.mkdir(coreStaging, { recursive: true });

  // Copiar archivos del core al staging
  for (const file of ADDON_FILES) {
    const src = path.join(SRC_DIR, file);
    const dest = path.join(coreStaging, file);
    try {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.copyFile(src, dest);
      console.log(`  ✓ ${file}`);
    } catch (err) {
      if (err.code === "ENOENT") {
        console.warn(`  ! No existe el archivo origen: ${file} (omitido)`);
        continue;
      }
      throw err;
    }
  }

  // Copiar packs (cada uno va como carpeta top-level dentro del zip)
  const staged = [coreStaging];
  for (const folder of linea.packs) {
    const dest = path.join(STAGING_DIR, folder);
    try {
      await fs.cp(path.join(SRC_DIR, folder), dest, { recursive: true });
      staged.push(dest);
      console.log(`  ✓ ${folder}/`);
    } catch (err) {
      if (err.code === "ENOENT") {
        console.warn(`  ! No existe la carpeta origen: ${folder} (omitida)`);
        continue;
      }
      throw err;
    }
  }

  // Copiar la librería (segunda carpeta raíz del zip). Se copia TAL CUAL
  // desde `_lib\PMingLib`: es un todo coherente (cada módulo lleva su guarda
  // de versión), nunca un módulo suelto.
  await fs.mkdir(libStaging, { recursive: true });
  for (const file of lib.ficheros) {
    const src = path.join(LIB_DIR, ...file.split("/"));
    const dest = path.join(libStaging, ...file.split("/"));
    try {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.copyFile(src, dest);
      console.log(`  ✓ ${LIB_NAME}/${file}`);
    } catch (err) {
      if (err.code === "ENOENT") {
        console.warn(`  ! No existe el archivo origen: ${LIB_NAME}/${file} (omitido)`);
        continue;
      }
      throw err;
    }
  }
  staged.push(libStaging);

  // Comprimir con PowerShell (Compress-Archive). execFileSync SIN shell:
  // los argumentos van en array, así que ningún carácter de las rutas (ni
  // comillas, ni %, ni backticks) puede reinterpretarse como comando.
  console.log(`\nComprimiendo...`);
  const psPaths = staged.map((p) => `'${psEscape(p)}'`).join(",");
  const psCommand = `Compress-Archive -Path ${psPaths} -DestinationPath '${psEscape(zipPath)}' -Force`;
  try {
    execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", psCommand], {
      stdio: "inherit",
    });
  } catch (err) {
    console.error("\nError al crear el zip con PowerShell Compress-Archive:", err.message);
    process.exit(1);
  }

  const tamano = (await fs.stat(zipPath)).size;
  if (tamanoPrevio !== null) {
    console.log(
      `\n⚠ AVISO: ${zipName} ya existía (${tamanoPrevio} B) y se ha regenerado con --force (${tamano} B).`,
    );
    console.log(`  Si esa versión ya está subida a CurseForge, NO la vuelvas a subir.`);
  }

  console.log(`\n¡Listo! Paquete creado: packages/${zipName} (${tamano} B)`);
  console.log(`  Raíces del zip: ${ADDON_NAME}/, ${linea.packs.map((p) => `${p}/`).join(", ")} y ${LIB_NAME}/`);
}

async function main() {
  const version = await readPackageVersion();
  const arg = process.argv.slice(2).find((a) => a.startsWith("--solo="));
  const solo = arg ? arg.slice("--solo=".length) : null;
  const force = process.argv.includes("--force");
  // zip: false = líneas de solo-instalación (classic reutiliza el zip de
  // retail); no se empaquetan salvo que se pidan explícitamente con --solo=.
  const lineas = solo
    ? LINEAS.filter((l) => l.id === solo)
    : LINEAS.filter((l) => l.zip !== false);
  if (!lineas.length) {
    console.error(`Línea desconocida: ${solo} (usa retail o forever)`);
    process.exit(1);
  }

  // NO se borra PACKAGES_DIR entero: los zips de versiones ya subidas a
  // CurseForge no deben desaparecer si falla el empaquetado de la nueva (y
  // regenerarlos está prohibido). Solo se crea si falta. El staging sí se
  // limpia (es temporal).
  // La librería se valida ANTES de tocar nada: si está a medias, el zip
  // llevaría una lib que no carga (cada módulo lleva su guarda de versión).
  let lib;
  try {
    lib = await leerFicherosLib();
  } catch (err) {
    console.error(`\n✗ ${err.message}`);
    process.exit(1);
  }

  await fs.mkdir(PACKAGES_DIR, { recursive: true });

  for (const linea of lineas) {
    await empaquetar(linea, version, lib, force);
  }

  // Eliminar el staging (solo queremos los zips)
  await fs.rm(STAGING_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error("\nError durante el empaquetado:", err);
  process.exit(1);
});

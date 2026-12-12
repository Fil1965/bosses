#!/usr/bin/env node
/**
 * publicar.mjs — publica este addon en CurseForge.
 *
 *   node publicar.mjs             → ENSAYO: dice exactamente qué haría, sin subir nada
 *   node publicar.mjs --publicar   → sube de verdad
 *
 * El publicador NO está en este repo. Vive en el workspace principal, en
 * `<raíz del workspace>/_tools/curseforge/publish.mjs`, y de ahí salen también
 * el token y la configuración de cada proyecto (`publish.json`). Este fichero
 * es solo un atajo: busca el publicador hacia arriba y lo llama.
 *
 * Por qué el token no está aquí: `_tools/` está FUERA de todo repo git, así
 * el secreto no puede colarse en un commit por accidente. Cada repo tiene su
 * lanzador; el secreto y la configuración, uno solo para toda la casa.
 *
 * REGLAS que este atajo no salta (ver el bloque "Publicar en CurseForge" del
 * CLAUDE.md de este repo):
 *   · Un número de versión publicado NO se reutiliza jamás.
 *   · NO se regenera un zip que ya esté subido.
 *   · El changelog se escribe ANTES de empaquetar.
 *   · El ensayo (sin `--publicar`) no sube nada: úsalo primero.
 */
'use strict';

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** Nombre del proyecto en `_tools/curseforge/publish.json`. */
const PROYECTO = 'Bosses';

/** Sube directorios hasta 5 niveles buscando el publicador del workspace principal.
 *  Se aceptan las dos ubicaciones que ha tenido: <raíz>/_tools/curseforge/ y
 *  <raíz>/_WOW/_tools/curseforge/ (ubicación actual). */
function buscarPublicador() {
	let dir = HERE;
	for (let i = 0; i < 5; i++) {
		const p = path.join(dir, '_tools', 'curseforge', 'publish.mjs');
		if (fs.existsSync(p)) return p;
		const wow = path.join(dir, '_WOW', '_tools', 'curseforge', 'publish.mjs');
		if (fs.existsSync(wow)) return wow;
		const padre = path.dirname(dir);
		if (padre === dir) break;
		dir = padre;
	}
	return null;
}

const publicador = buscarPublicador();
if (!publicador) {
	console.error(
		'\n  No encuentro el publicador de CurseForge.\n' +
			'  Se busca en <workspace>/_tools/curseforge/publish.mjs, subiendo desde:\n' +
			`    ${HERE}\n` +
			'  Ese directorio vive en el workspace principal, junto a este repo.\n',
	);
	process.exit(2);
}

const args = process.argv.slice(2);
const publicar = args.includes('--publicar');
const sinRed = args.includes('--sin-red');

const cmd = [publicador, '--proyecto', PROYECTO];
if (publicar) cmd.push('--publicar');
if (sinRed) cmd.push('--sin-red');

console.log(`\n  Publicador: ${publicador}`);
console.log(`  Proyecto:   ${PROYECTO}`);
console.log(
	`  Modo:       ${publicar ? 'SUBIR DE VERDAD a CurseForge' : 'ensayo (no sube nada)'}\n`,
);

if (!publicar) {
	console.log('  Esto es un ensayo. Añade --publicar cuando quieras subir de verdad.\n');
}

const r = spawnSync(process.execPath, cmd, { stdio: 'inherit' });
process.exit(r.status ?? 1);

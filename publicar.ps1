# publicar.ps1 — atajo hacia el CLI de CurseForge de la casa (motor en Rust).
#
#   .\publicar.ps1              → ENSAYO: dice qué haría, sin subir nada
#   .\publicar.ps1 --publicar   → sube de verdad
#   .\publicar.ps1 --sin-red    → no consulta nada
#
# El motor vive FUERA de este repo: <raíz>\_WOW\_tools\rust\bin\curseforge-rs.exe
# El token y la configuración siguen en <raíz>\_WOW\_tools\curseforge\ (.env, publish.json).
# Node y su curseforge.mjs quedan como oráculo y respaldo, no como motor.
#
# REGLAS que este atajo no salta (ver el bloque «Publicar en CurseForge» del CLAUDE.md):
#   · Un número de versión publicado NO se reutiliza jamás.
#   · NO se regenera un zip que ya esté subido.
#   · El changelog se escribe ANTES de empaquetar.
#   · El ensayo (sin --publicar) no sube nada: úsalo primero.

param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Resto = @())

$ErrorActionPreference = 'Stop'

# Nombre del proyecto en _WOW\_tools\curseforge\publish.json.
$PROYECTO = 'Bosses'

$exe = $null
$dir = $PSScriptRoot
for ($i = 0; $i -lt 5; $i++) {
  foreach ($cand in @(
      (Join-Path $dir '_WOW\_tools\rust\bin\curseforge-rs.exe'),
      (Join-Path $dir '_tools\rust\bin\curseforge-rs.exe'))) {
    if (Test-Path -LiteralPath $cand) { $exe = $cand; break }
  }
  if ($exe) { break }
  $padre = Split-Path -Parent $dir
  if ($padre -eq $dir) { break }
  $dir = $padre
}

if (-not $exe) {
  Write-Error "No encuentro el publicador (<raíz>\_WOW\_tools\rust\bin\curseforge-rs.exe) subiendo desde $PSScriptRoot"
  exit 2
}

$modo = if ($Resto -contains '--publicar') { 'SUBIR DE VERDAD a CurseForge' } else { 'ensayo (no sube nada)' }
Write-Host ''
Write-Host "  Publicador: $exe"
Write-Host "  Proyecto:   $PROYECTO"
Write-Host "  Modo:       $modo"
Write-Host ''

& $exe publish --proyecto $PROYECTO @Resto
exit $LASTEXITCODE

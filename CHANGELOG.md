# Changelog

All notable changes to Bosses are documented here.

## [2.0.04] - 2026-12-27
- **Boss kill metrics:** Bosses now stores persistent per-character statistics for successful boss encounters. `/bosses METRICAS` lists kills, last/average/best time from detection to victory, and `/bosses METRICAS clear` resets the metric table. Detection starts at `ENCOUNTER_START`, `IEEU`, or a known Monster Say/Yell, and success is recorded by `ENCOUNTER_END` or `BOSS_KILL` without double-counting.

## [2.0.03] - 2026-12-27
- Zul'Farrak: the pyramid pair, described right. Nekrum & Sezz'ziz never cast a Divine Shield — spell 13704 is Psychic Scream, the fear that panics the nearby melee: hold range and lean on a tremor totem when one is around. Fevered Plague (8600) is Nekrum's and keeps coming back, so the line names him. Fixed in the Vanilla and Forever packs, all 8 languages.
- Forever: Ruuzlu, Ukorz's right hand, is explained now. His id (7797) shares Ukorz's entry, so targeting him at the pyramid top explains the fight instead of warning about a missing entry; the old (no entry of its own) wording is gone.

## [2.0.02] - 2026-12-25
- **Fix: the alert frame's auto-hide countdown.** The progress bar along the bottom edge now drains smoothly instead of jumping back to full every tick. The countdown is a single deadline and the bar width is always a function of it (remaining / 15), while pausing keeps the remaining time, so a mouse-over pause or a layout change can no longer restart it. The window is no longer closed while the pointer is over it, and reopening it does not close instantly on a stale deadline. Also removed the temporary hover diagnostics and the retired timer handles.

## [2.0.01] - 2026-12-25
- **The boss explanation window, redesigned** — the biggest UI update of the addon:
- A house header for the boss window: banded background, large name, encounter and zone line, and the boss portrait (creature display ID via the encounter journal, target portrait as fallback, hidden when it cannot be painted).
- Five accent styles chosen with colour swatches; title, bullets, underline and border follow the style.
- Configurable font size for the whole window, with Small / Normal / Large presets.
- The in-game editor is now a house window — wider, resizable, the standard close button — with a Save button; saving refreshes the live window; the auto-hide timer pauses while you edit or while the mouse is over the window, and resets when it moves away.
- Spell names in the text show the game spell tooltip on hover, with a gold underline under the hovered link (measured by hand: the client hyperlink hit-test never fires there).
- The settings panel gets colour sections, colour swatches and the new font controls.
- Requires PMingLib 12.1.010 for the new look; with older versions the window keeps its previous appearance.
- Dedicated to my friend Katxikamo. This one is for you.

## [1.0.29] - 2026-12-25
- **The boss explanation window gets a new look** (PMingLib 12.1.010).
- **Boss portrait.** The window now carries the portrait of the boss it is explaining — the client own creature art — in a square with a thin frame in the accent colour, on the right of the header.
- **A real header.** The header is the house header now: a banded background, the small gold BOSSES label, the boss name in a large font, a grey secondary line with the encounter you are in and the zone you are in (both names come from the client, already localized), and the accent divider under it. Collapsed, only the label and the name stay.
- **Five accent styles.** A new row in the alert-frame section of the options panel picks the accent of the window: Gold (default), Red, Blue, Green or Violet. The choice is saved per character and applied to the live window. The palette itself now lives in the shared library (PMingLib NS.TEMA / NS.ESTILOS), so every panel of the family shares one look.
- **House buttons.** The header buttons (close, history, collapse, lock) and the footer buttons (To chat, Edit) are built by the shared library, with the same inline fallback as before when the library is not there.
- **Better finish.** The body text and the bullet of every tactic take the colour of the chosen style, the footer gets its own darker band so the buttons do not float on the background, and the border of the window takes the accent colour.
- **Nothing changes without the library.** With an older PMingLib (or none), the window keeps the previous look and behaves exactly as before: the house pieces are used only when they are there.

## [1.0.28] - 2026-12-24
- Settings window: the alert-frame section's three sliders are indented 12 px so their LOW/HIGH captions stay inside the content. The client's slider template anchors LOW 4 px left of the bar, so with the bar at x=0 the caption fell outside the content width and the scroll frame clipped it on its left edge, cutting the L of LOW (in the floating window and in the Settings -> AddOns page alike). HIGH still fits with room to spare and the 32 px thumb no longer clips when the handle sits at the minimum.

## [1.0.27] - 2026-12-24
- **Read-only API for other addons.** `BossesAPI.API`, `BossesAPI.nombreDeEncuentro(encounterID)` and `BossesAPI.censoDeZona(mapID[, era])` let a sibling addon ask for a boss' name or for an instance's boss list. Pure reads: they store nothing, never touch SavedVariables and change nothing when nobody calls them. Kudos uses them for its per-instance "3/5" figure and for boss names.
- **Each pack declares its era.** A new `## X-Bosses-Era` line in every pack TOC, so the census resolves the right boss list when two packs share a map ID (Deadmines 36 is the Cata remake in one pack and the classic one in Forever). A client can now ask for a specific era or get its own; Forever only competes with itself.
- **Optional bosses are marked per zone.** Zone entries accept an `opcionales` list for bosses that are not needed to complete the instance — summons, events, rares, optional mini-bosses. First batch: Zul'Gurub (the five high priests and Hakkar are the only required kills), Karazhan's Servants' Quarters beasts, Stratholme's postmaster, Wailing Caverns' faerie dragon and Halls of Origination's Earthrager Ptah.
- **Fix: the census no longer mixes expansions.** The merged zone index kept whichever pack wrote last; the census now picks by era and returns "no data" when no pack covers the instance.

## [1.0.26] - 2026-12-23
- Timewalking Classic: el pack Vanilla resuelve Zul'Farrak, Stratholme y Deadmines en retail; ENC solo-retail (472-484, 593-600, 2967-2972/2986 y 343-368), Deadmines clásica portada de Forever, entradas compartidas 45412 (Lord Aurius) y 7797 (Ruuzlu), 247 alias de nombres retail en 8 locales y cabecera con el nombre del cliente; corregidas las cabeceras de zona del editor (Zul'Farrak, Maraudon, Uldaman, Templo y BWL en DE) y el lector Zona/Zone

## [1.0.25] - 2026-12-21

- **PMingLib is now a separate addon.** The shared library is published as its own CurseForge project (PMingLib 12.1.009) and no longer travels inside either Bosses zip; the core TOC declares `## RequiredDeps: PMingLib` and the CurseForge files declare the same dependency, so the client loads the library before Bosses and the app installs and keeps it automatically. If you install by hand, download PMingLib as well. Nothing changes once it is installed: the same 12.1.009 library provides the house windows, scrollbars and controls.

## [1.0.24] - 2026-12-19
- Bundled PMingLib updated to 12.1.008 (core and the twelve packs): the shared library brings the new scroll rail (central configuration, hover/pressed states, mouse wheel, click on the track to page), window sizes limited to the screen and resizable house windows. Nothing changes in Bosses' own behaviour; no data or interface changes.

## [1.0.23] - 2026-12-19
- Mejoras internas del core: funciones auxiliares locales (sin contaminar _G), rewrapAlertaResize (corrige la errata rewragAlertaResize), OnEditFocusGained protegido en Classic, errores de SendChatMessage/SendAddonMessage registrados en la depuracion y limpieza acotada de hablantes anotados; sin cambios de datos ni de interfaz.

## [1.0.22] - 2026-12-10
- Tacticas de Mueh'zala (De Other Side, Shadowlands) reescritas en los 8 idiomas del pack y nombres de hechizo corregidos: Cosmic Artifact (marca a un jugador, sacarlo del grupo), Fragment the Reality (atravesar el portal de Bwonsamdi para evitar el instakill), Master of Death (onda expansiva, dispersarse) y Soulflayer al tanque con defensivas

## [1.0.21] - 2026-11-30
- Compatibility with the upcoming 12.1.7 client: the core TOC and every retail pack TOC now declare interface 120107 alongside 120105 (12.1.5), so the exact-match loader keeps loading the core and every pack on both clients; the retail zip is tagged for both game versions on CurseForge until 12.1.7 is deployed everywhere (120105 can be dropped from later releases once the patch is out). No code changes were needed: the boss NPC id is read from the fixed position of the creature GUID (12.1.7 only obfuscates the server and spawn IDs inside creature, pet, vehicle, cast and game object GUIDs, not the NPC id), the session-scoped GUID used by the alert frame click-to-target keeps working (obfuscated values stay stable within a session), and nothing is persisted from the obfuscated fields. The bundled PMingLib is v12.1.006 with the same interfaces.

## [1.0.20] - 2026-11-28
- New floating options window follows the shared house UI pattern (PMingLib bridge, optional: everything works without it): the SAME settings panel opens as a draggable floating window from the minimap (right click / menu entry), closable with ESC, usable in AND out of combat. `Settings.OpenToCategory` remains only as the embedded path, so its combat lockdown warning no longer blocks the normal flow.
- The "Bosses" page in Settings → AddOns is now registered at startup (previously the category only appeared after the first open) and, with PMingLib installed, paints flat in the pane: no window chrome or gradient behind the options.
- The alert frame and the boss-name editor scroll frames now use the shared house scroll rail when PMingLib is installed (plain scroll frame — no Blizzard bar behind the rail — house rail outside the text edge, dual-path mouse wheel); the no-library path keeps the stock `UIPanelScrollFrameTemplate` exactly as before.

## [1.0.19] - 2026-10-31
- Iconos del frame arreglados en los clientes Classic (MoP Classic 5.5.x, TBC y Era): los atlas vectoriales no existen en esos clientes y el fallback de la 1.0.18 rendía a texto ASCII («<», «>», «^») y dejaba INVISIBILES el aspa de cierre y el candado — el SetTexCoord(0,1,0,1) de 4 argumentos del fallback es un rectángulo degenerado (ancho cero) que no pinta nada aunque la ruta exista
- botonIcono rehecho para clásicos: cada botón prueba su lista de texturas candidatas en orden y se queda con la primera que exista, verificada de verdad con GetFileIDFromPath (disponible en 50504 y devuelve nil si el archivo no está en el CASC — GetTexture no sirve como prueba porque devuelve la ruta asignada aunque el archivo no cargue); flechas del historial con la flecha de la barra de scroll girada vía SetTexCoord de 8 argumentos, colapsar con la flecha de scroll (o Plus/Minus como respaldo confirmado en el cliente), candado con LockButton-Unlocked/Locked-Up cuando el cliente los trae, y grip de redimensión con el texcoord degenerado corregido
- Aspa de cierre: UI-PanelCloseButton-Up no llega a existir en el CASC del MoP Classic 5.5.x (comprobado en juego — el resto de iconos sí salían); se añade la serie clásica que pinta la plantilla UIPanelCloseButton (UI-Panel-MinimizeButton-Up) como segunda candidata y una 'x' en fuente como último recurso; el candado también vuelve a cambiar de estado en clásicos (aplicarCandado pasa por el mismo motor de candidatos)
- Instalación: npm run update reparte ahora también al cliente _classic_ (línea solo-instalación con el mismo core y los mismos packs que retail — el zip de retail ya declara 50504, así que no se genera un zip classic duplicado)

## [1.0.18] - 2026-10-31
- Frame de alerta rehecho: redimensionable (grip abajo a la derecha, patrón de DBM), colapsable a una barra de cabecera, con posición bloqueable, botones de anterior/siguiente para volver a las explicaciones ya vistas y una sección nueva «Frame de alerta» en el panel con opacidad, alto máximo, escala de fuente, «mantener visible» y «alto automático»; los iconos del frame (cerrar, historial, colapsar, candado) pasan a atlas vectoriales del cliente en lugar de caracteres ASCII, que se veían cutres
- Fix del frame: reventaba con «attempt to call a nil value» por llamar a Frame:IsSizing(), que no existe en el cliente Midnight 12.1.5 (y por una errata en el nombre de una función interna); el grip de redimensión usaba una ruta de textura inexistente (UI-ChatIMSizeGrabber-Up sin guion) y salía invisible
- Botón «Al grupo» en el modo «Frame de alerta (solo tú)»: manda la entrada del jefe en pantalla al chat del grupo en el que esté el dueño (raid / grupo de instancia / grupo / say, la misma decisión que el canal AUTO), con el destino anunciado en el tooltip y la firma de cortesía; hasta ahora ese modo no tenía forma de mandar la explicación al chat
- El aviso de «NPC no descrito» sale ahora siempre en el frame del dueño (antes solo en combate o en el modo «solo frame») y queda editable: el botón «editar» aparece con la id del NPC para poder escribir la nota desde cero; en la vía por nombre no hay id y el botón no aparece
- Auditoría de la API del core contra los 10.211 métodos que usan los addons del cliente: los 104 métodos que usa el addon quedan confirmados (la revisión destapó el IsSizing fantasma)
- READMEs (8 idiomas) recalibrados para publicar: 13 packs y ~1.810 entradas (los 12 de retail más la línea WoW Forever con 222), los ocho idiomas (se añadían el ruso y el coreano, que no estaban), fila de WoW Forever en la tabla de cobertura y en los clientes soportados, y la viñeta del frame con las funciones nuevas
- Editor web: la clave de la API ya no puede filtrarse desde el código (sale solo de .env) y los mensajes de error se sanean antes de mostrarse; nivel de log configurable (LOG_LEVEL) y varios bucles O(n^2) arreglados

## [1.0.17] - 2026-10-24
- Limite del chat del cliente montado en las cuatro capas (el cliente moderno RECHAZA los mensajes de más de 255 caracteres — «Chat message limits exceeded», ya no trunca como antes — y la viñeta de las estatuas de mimbre del Jinete Decapitado, 392 bytes al cable, moría entera en INSTANCE_CHAT): presupuesto de la casa de 240 bytes AL CABLE, el texto saneado medido en bytes UTF-8 (el cirílico pesa x2 y el CJK x3) — reparto previo de 1064 viñetas largas en 50 ficheros de los 10 packs y los 8 idiomas (776 por encima de 255) con script propio limite-chat.mjs (dry/check/aplicar), cortes por prioridad fin-de-frase/raya/espacio/corte duro anti-UTF-8 conservando sangría, coma y EOL; el core trocea al vuelo lo que no cabe (salida() por enviarAlCable() con goteo a 0,25 s: notas viejas en WTF y renombres de enlaces del cliente); el editor in-game marca en rojo por encima de 240 y avisa al insertar spell; el editor web trocea al guardar (partirPorLimiteChat), con backstop en validateText y puerta en conectar

## [1.0.16] - 2026-10-22
- Pack Bosses_Forever completo: 222 jefes en 22 zonas a los 8 idiomas — los 24 jefes nuevos del cliente con tácticas EN desde las guías de beta (MmonsteR+1 / Wiki WoW Forever) y nombres oficiales de la localización DBM-Party-Forever; el catálogo clásico de Vanilla portado mecánicamente (180 entradas en 18 instancias) y las clásicas Deadmines (9) y Shadowfang Keep (8) escritas a mano — el coreano (ko) ya conectado en .toc y registrador (paridad 222 x 8)

## [1.0.15] - 2026-10-20
- README recalibrado en los 8 idiomas: la intro ya no vende el contenido precargado como «escrito a mano / curado a mano» — ahora dice que el addon aporta estructura y sugerencias listas para usar tal cual, y que el partido de verdad llega cuando cada jugador o guild pone encima sus propias correcciones y explicaciones; la viñeta de destacados pasa de «Tácticas escritas a mano» a «sugerencias listas y corregibles».
- Jefe festivo de Hallow's End en los dos eras: el Jinete Decapitado explicado en Vanilla (clásico: Cementerio del Monasterio, CIDs 23682/23775, bucle cuerpo→cabeza ×3) y MoP (retail rework 10.1.7: CID 207438 con ENC 2725, zona 1004); el modo duro del retail explicado con las 4 maldiciones del hombre de mimbre (círculos de fuego, alucinaciones, almas encadenadas que aterran y espinas del suelo) y la penalización por acumular Sombra del hombre de mimbre (-10% de salud máxima por marca; a la décima se pierden las maldiciones y el bono de botín). Entradas a mano en los 16 ficheros de datos (8 locales × 2 packs), índices _enc y _zonas actualizados, nombres del cliente vía BigWigs !Locales.

## [1.0.14] - 2026-10-16
- Frame de alerta en jefes de mundo compartidos: con un ENCOUNTER activo el auto-apagado de 15 s ya no se arma (otro jugador tira el pull y el frame se iba antes del combate del dueño, sin que el anti-spam permitiera repintarlo); el apagado post-pelea queda en PLAYER_REGEN_ENABLED y, si el dueño nunca entra en su propio combate, ENCOUNTER_END lo apaga a los 15 s. Diagnóstico: la petición del icono sin objetivo se anota en el registro.
- Panel de configuración compactado: canal de salida en 2 columnas, idiomas en 3 columnas (panel 380x680 -> 420x460, orden KO/ZH cruzado para que "Chino (simplificado)" no pise la tercera columna).
- Documentación: DESCRIPTION.md retirado — la descripción de CurseForge se monta desde README.md (que enlaza todas las traducciones por GitHub con URLs absolutas de github.com/Fil1965/bosses/blob/main/ para que también funcionen pegado en CurseForge); README.ru.md y README.ko.md nuevos y el hub de idiomas de los 8 README ampliados con Русский y 한국어.
- Interfaz del addon en ruso y coreano: localization.ru.lua (ruRU) y localization.ko.lua (koKR) nuevas con paridad exacta de claves (58 × 8 ficheros, chequeador de paridad actualizado a los 8 y de sintaxis a los 9); cortesías CortesiaRU/CortesiaKO en el core con sus ramas en textoCortesia(), /bosses DEBUG acepta también "очистить" y "비우기" (HELP9 ru/ko casados con el comando).
- Packs de los 12 contenidos con tácticas en ruso (ruRU) y coreano (koKR) de punta a punta, conectados en .toc y registrador (BossesAPI.register con KO/RU de cada pack) y los ficheros en el empaquetado e instalación.

## [1.0.13] - 2026-10-15
- Spells del frame en el idioma de la explicacion: con IDIOMA distinto al cliente, el texto conserva los nombres entre corchetes del pack (el tooltip del enlace sigue en el idioma de quien mira).
- Boton al chat del frame: los ENCOUNTER_START de jefes de mundo compartidos ya no dejan la zona de combate caliente; fuera del propio combate el boton vuelve.
- Editor web: techo de IA de 240 s por llamada con Ollama local (el bloque entero de un jefe cabe en una llamada), flujo cancelado si el navegador abandona o toca el techo de 10 min, telemetria de cada llamada y del avance linea a linea.
- Midnight: Nymrissa revisada a mano por el propietario en los 6 idiomas (linea de LFR con las dos colas delanteras).



#

## [1.0.12] - 2026-10-15
- Interfaz localizada a portugues (Brasil) y chino simplificado: localization.pt.lua / localization.zh.lua nuevos (58 claves de paridad con el es), cargados en el .toc y en el empaquetado.
- Firma de cortesia por idioma de explicacion ampliada: CortesiaPT / CortesiaZH en el core y branches PT/ZH en textoCortesia().
- El comando /bosses DEBUG acepta limpar y 清空 ademas de vaciar/clear (coherente con la ayuda pt/zh).
- Editor de explicaciones in-game: boton editar del frame de alerta y /bosses EDITAR [id] (crear, reordenar, eliminar lineas y enlaces; probar en el frame; notas personales o copiadas del pack).
- Correccion de los Cuatro Jinetes de WotLK en EN/PT: las cuatro marcas apuntaban al error Mark of Khan; ahora hay un bloque por jinete con nombres oficiales (API Blizzard, encuentro 1609) y Meteor/Void Zone/Holy Wrath/Unholy Shadow con ids verificados. Typo esES casto -> casteo.
- README.pt.md y README.zh.md nuevos; tablas de cobertura a 6 idiomas en EN/ES/FR/DE y DESCRIPTION actualizada (editor in-game, web-editor, comando IDIOMA con los 8 idiomas).

## [1.0.11] - 2026-10-15
- **Oleada de entrada 2026: Vanilla COMPLETA a los 4 idiomas (334 entradas ES/EN/FR/DE)** — cierre de bandas clásicas (Molten Core clásica + pares SoD del remake, BWL, AQ20, AQ40, Naxxramas, Onyxia, RDF/LBRS-UBRS/BRD) y los clásicos de mazmorra de las oleadas (Foso Kraul, Gnomeregan, Monasterio Escarlata, Maraudon, Uldaman, Zul'Farrak, Templo Sumergido clásica+SoD, Stratholme, Dire Maul, Scholomance, banda Zul'Gurub, Rincón de la Demencia y Mandokir/Ohgan), tácticas por conocimiento del combates + kit DBM Classic/BigWigs local + fichas Wowhead traídas por el propietario; `_zonas` curada (filas nuevas 189/309/289, limpiadas 409/531/329), paridad exacta y baterías verdes.
- **TBC completa a los 4 idiomas (130 entradas)**: EN completo (126 cids/115 peleas, 25 banners) + `_enc` con 154 claves (generador que caza SetEncounterID comentados «not usable», era-ids por módulo) + ES/FR/DE espejo con paridad de bloque EXACTA (checker propio) y nombres del corpus journal; `_zonas` gana Zul'Aman y las bestias de Karazhan; `comparar-dbm` a cero faltantes.
- **BfA: tácticas reales a mano en ES/EN (104 peleas, 133 entradas NPC-id, 393 links ×2, paridad exacta)** y **espejos FR/DE completos** (nombres del corpus + mandatos del propietario, links copiados verbatim) — el pack queda CONECTADO a los 4 idiomas (`.toc` + registrador ya listan `_fr`/`_de`).
- **Shadowlands: pack nuevo COMPLETO en EN** (90 cids en 77 bloques, 13 zonas): Castle Nathria/Sanctum/Sepulcher + 9 mazmorras + Tazavesh + 6 jefes de mundo con su EncounterID real cableado (2410/2408/2409/2411/2496/2550); 309 links de spells verificados contra los avisos de los módulos DBM v12; `_enc` 77/77 y batería verde.
- **WoTLK: pack COMPLETO en EN (173 cids, 122 bloques, 351 links)** — Naxx/ICC/Ulduar/ToC/VoA/RS + 11 mazmorras, con labels/ids extraídos de LittleWigs/BigWigs v12.1.21; `_enc` 135 claves (SetEncounterID del módulo + huecos del diario); batería verde.
- **Dragonflight: pack COMPLETO en EN (92 cids, 323 links)** — 9 mazmorras + 3 bandas + 6 jefes de mundo con EncounterID propio (contra la plaza compartida de BfA); la batalla de facción de Dawn of the Infinity sale partida Anduin Lothar (Alianza) vs Grommash Hellscream (Horda) con nombres de Wowhead.
- **WoD: pack COMPLETO en EN (91 cids, 73 bloques, 298 links)** — Highmaul/BRF/HFC + 8 mazmorras + mundo (Kazzak/Rukhmar/Tarlna con ENC real; los 7 élites de Tanaan resuelven por GUID).
- **Legion: pack COMPLETO en EN (147 entradas)** — tácticas reales de las 5 bandas (48 cids) + 12 mazmorras + 20 jefes de mundo; banners de zona auditados y corregidos; esqueleto a los 4 idiomas para el lote del editor (Millificent/Withered J'im sin inventar, como manda la casa).
- **Cobertura de idiomas conectada en los packs**: FR completo y conectado en Vanilla, TBC y BfA; DE completo y conectado en Vanilla, TBC, BfA y TWW. Regla de la casa: un idioma solo se lista cuando su pack está completo (a medio rellenar, el core cae en EN sin perder entradas). ES/EN ya viven en los 12 packs.
- **Editor web (herramienta de desarrollo)**: traducción IA por lote con NVIDIA NIM u **Ollama local** (elegible por `.env`, con `reasoning_effort` para modelos de razonamiento); incidente de basura IA en nombres resuelto con prompt dedicado + validadores duros al guardar (guías/roles/repeticiones rechazadas) y reparador de packs; botón «🧹 quitar tácticas» por idioma con backup previo; **traducción por BLOQUE** (un jefe entero por llamada IA, con renumeración global de marcados y verificación línea a línea; cae al clásico por línea si algo no verifica) y cortes de seguridad: timeout de 90 s por llamada IA, techo de 4 min en el navegador y telemetría por entrada en el log del servidor.
- **DESCRIPTION.md reescrito EN SOLO** para CurseForge con la cobertura completa (12 packs / ~1.590 entradas) y la referencia al proyecto complementario de GitHub: https://github.com/Fil1965/bosses

## [1.0.10] - 2026-10-12
- **Los 4 packs ganan FR completo (español, inglés y francés en todos)**: rellenadas las subtablas frFR de `Bosses_Cata`, `Bosses_MoP`, `Bosses_TWW` y `Bosses_Midnight` — 398 entradas (113/134/80/71) con nombres oficiales frFR del diario (Blizzard Game Data API contra el retail live) y Wowhead fr; elemento 1 = nombre base del cliente fr (apóstrofe U+2019 del API: "Yu’lon", "Xin le Maître d’armes") y corchetes = títulos exactos del diario fr. `/bosses IDIOMA fr` ya es útil en los cuatro packs.
- **Reparación de escapes en los FR**: 7 enlaces de Cata fr sin la apertura `|h[` (`|Hspell:ID|[Texto]|h|r`) corregidos en masa y Beth'tilac L626 parcheado con `|Hspell:-2782|h[Phase 2 : La frénésie !]|h|r`; verificación nueva que vigila aperturas y cierres por separado — equilibrio aperturas=cierres en los 4 packs (Cata 341, TWW 195, Midnight 188, MoP 46), 0 `|h*r`.
- **Paridad ES/EN total ([B] OK en los 4 packs)**: Mug'Zee (229953, Manaforge Omega) reestructurado EN para alinearse con ES — bullets y spells idénticos entrada a entrada en los cuatro packs.
- **Pasada esES extra (~21 nombres aplicados)**: Cata ~20 (API + Wowhead) y Midnight 1; los nombres idénticos ES/EN de Cata bajan de 51 a 30 (los 30 restantes son nombres propios legítimos) y los de Midnight de 22 a 21.
- **UNKNOWN fr de MoP resueltos vía diario live**: Lei Shen, Xin le Maître d’armes (encounter 698 live), Grande inquisitrice Blanchetête et Commandant Durand (674), Maître-chien Braun (660), Galion, Sha de la Colère, Nalak, Oondasta, Ordos, los celestiales (Chi Ji/Xuen/Niuzao/Yu’lon), Les jumelles empyréennes (829) y el grupo zandalar (Éclaireurs/Porteguerre). Los encounter ids de la era NO valen contra el live (vienen reutilizados: 1563=Malchezaar…): para nombres remaster la vía correcta es la caché de instancias live `_nombres/_instancias.json`.
- **ENC**: Predaxas 238015 (lair de Midnight) añadido en ES/EN/FR con su ENC 3431; MoP gana 866/1580/1581/1509/1510 y retira 1624; TWW gana 3054 (jefe de mundo de Khaz Algar).
- **DESCRIPTION.md actualizado**: idiomas disponibles (español, inglés y francés; alemán solo con datos de Cata) y los 4 packs de expansión — Mists of Pandaria no estaba documentado.
- **TOC de los packs sincronizados a mano con el core** (1.0.7 → 1.0.10, convención de la casa).

## [1.0.9] - 2026-10-10
- Símbolos ilegibles en chat y frame: las flechas/emoji Unicode del pack MoP (Gekkan, Protectores de la Eternidad, escudo de Malkorok) no existen en las fuentes del juego y salían como cajones [] — ahora ASCII '->' en ES y EN

## [1.0.8] - 2026-10-10
- Botón 'Al chat' del frame: se activa también con las explicaciones automáticas (antes solo lo armaba el desplegable y tras un pull de mazmorra nunca aparecía); los avisos 'no descrito' limpian el jefe del frame y con canal 'solo frame' se esconde
- **Pasada esES completa de los 4 packs (~135 nombres)** con la Blizzard Game Data API (nuevo `scripts/nombres-blizzard.mjs`: journal-instance/journal-encounter + índices de jefes de mundo "Midnight"/"Khaz Algar"/"Pandaria", contrastada con Wowhead /es/): todos los elementos 1 de las tablas ES son ya los nombres oficiales que muestra el cliente esES — clave para la búsqueda por nombre (gritos, clicks, ENCOUNTER_START) ahora que `EJ_GetCurrentInstance()` devuelve nil dentro de instancias en 12.1. Highlights: Nymrissa Clamaolas, Pinorrisco, Vanguardia Cegada por la Luz, El Altar en Espiral, Los colmillos gemelos, El goblino, Kordac el Protector Durmiente, Orta la Montaña Quebrada (TWW), Horridonte, Ji Kun (sin guion), Traquesangre, Saltadizo, Galeón y Amalgama de corrupción (MoP). Limpieza de residuos que rompían la búsqueda por nombre: sufijos " 10"/"(10)" y HP en el nombre (Consejo Ascendiente, Señores del Viento, Baradin), "(Cerveza)" de Coren y anotaciones "(jefe de mundo…)"/"(Lair)" en Midnight/TWW; los Celestiales, Ordos y Oondasta verificados idénticos ES==EN por las dos fuentes. `npm run pendientes` queda en 101, todos idénticos legítimos verificados (0 deuda real)

## [1.0.7] - 2026-10-01
- **Pack MoP: tácticas completas a mano (todas las zonas)** — reescritura total de las 86 entradas ES/EN del pack `Bosses_MoP` con el conocimiento real de los combates del propietario (la 1.0.6 salió con el esqueleto generado y consejos genéricos). Ahora cada jefe telegrafía su mecánica de verdad: kiting de feromonas de Garalon, CC de masas de Mel'jarak, fases día/noche de Tsulong (curar de día, +500% en su aliento de luz), el Muro de Luz del Sha del Miedo, el laberinto de rayos de Durumu, el botón MILLONES de la Voluntad del Emperador, los conductos equilibrados de Lei Shen, las 4 puertas con orbes de Horridon, el fútbol de caparazones de Tortos, la barra de odio + MEDITAR de Taran Zhu, los barriles guiados de Ook-Ook, el Haz Alfa de Oondasta (mínimo 10 m entre jugadores), el Sha de la Ira (stuns a los dominados) y Ordos (agruparse para dividir el meteorito). Restaurada la entrada perdida Thalnos 59789 (Scarlet Monastery).

## [1.0.6] - 2026-10-01
- **Pack NUEVO: Bosses_MoP (Mists of Pandaria)**: 86 jefes ES/EN — 43 de las 5 bandas (Mogushan Vaults, Heart of Fear, Terraza del Fin Eterno, Trono del Trueno, Asalto a Orgrimmar), 33 de las 9 mazmorras y 10 jefes de mundo de Pandaria (Celestiales incluidos). Generado con el script nuevo **`scripts/generar-pack-mop.mjs`** desde los módulos DBM de MoP en `_doc`: IDs reales (encounterID + CID + zonas MoP Classic). **Tácticas reescritas a mano con el conocimiento del dueño** (2026-10-01, todas las zonas): cada jefe lleva consejos telegráficos con conocimiento real del combate — kiting de feromonas, control de masas, fases de día/noche de Tsulong, el muro de luz del Sha del Miedo, el laberinto de rayos de Durumu, los conductos de Lei Shen, la barra de odio de Taran Zhu, barriles de Ook-Ook, runas de purificación de Norushen... Índice ENC (78 activos) e índice de zonas para el desplegable. `ADDON_FOLDERS` con el pack añadido y mapeo MoP en `comparar-dbm.mjs`.

## [1.0.5] - 2026-10-01
- **Botón X del frame de alerta: fix tras prueba in-game** — `UIPanelCloseButtonTemplate` tampoco existe en Midnight 12.1 (crash "Couldn't find inherited node" al crear el frame, igual que `EasyMenu`); ahora es un botón artesanal (sin plantilla) con una "×" dibujada que se enrojece al pasar el ratón. La tecla ESC sigue cerrando vía `UISpecialFrames`. Verificado in-game por el propietario antes del release.

## [1.0.4] - 2026-10-01
- **La posición del frame de alerta se recuerda por personaje**: si arrastras la ventana a otro sitio, al recargar (o en la próxima sesión de ese personaje) reaparece donde la dejaste — `BossesConfig.framePos`, igual que la posición del botón de minimapa. La primera vez se abre centrada arriba; el guardado ocurre al soltar el arrastre y la restauración valida los valores antes de usarlos.
- **Pack Midnight completado (cotejo con `_doc`)**: añadidas la **Lightblossom Trinity (Meittik) 243028 / ENC 3199** — el primer jefe del Valle Cegador, el que salió mudo en la prueba del dueño — y **Kith'ix 267861 / ENC 3513** (lair The Unbinding of Kith'ix), ES/EN con tácticas de los módulos DBM. Verificado que Lu'ashal, Thorm'belan, Nymrissa, Cragpine y Rotmire ya estaban (la revisión inicial los dio por ausentes por greps de patrón único — buscar siempre ambos estilos de entrada y los apóstrofes de los nombres). Sigue pendiente: Predaxas (módulo DBM vacío), los delves y los nombres esES.
- **Pack TWW: índice ENC de las bandas**: las 24 ENC de Nerub'ar Palace, Liberación de Undermine y Manaforge Omega, curadas de los módulos BigWigs (`SetEncounterID` + `RegisterEnableMob`) — antes las bandas dependían solo del diario; ahora la ruta rápida funciona también en banda. Las 24 entradas de banda y los 6 jefes de mundo de Khaz Algar ya estaban en el pack.
- **El frame del dueño se llena SIEMPRE con la explicación completa (decisión del propietario, 2026-10-01, tras Coren)**: la microcarrera del pull partía la explicación — mitad al chat (reparto frío empezado antes del pull) y mitad al frame (las líneas que el pull cazó). Ahora `enviarEntrada` vuelca la entrada ENTERA al frame en el lanzamiento, salga o no algo al chat; el chat reparte solo lo que la zona permita y las líneas que el pull caza se pierden para el grupo (no las habría recibido de todos modos: bloqueo). `lineaEnCombate` queda RETIRADA y el listener de `ADDON_ACTION_BLOCKED` ya no recupera líneas al frame — solo anota en el registro: no hay nada que recuperar. La salida solo-local en combate sigue escribiendo la copia del dueño por chat.
- **Radar de instancia + desplegable en el minimapa + botón "Al chat" (fase 1 de la hoja de ruta, decisión del propietario 2026-10-01)**: los packs ganan un índice de zonas opcional (`Bosses_<X>_zonas.lua`, clave `ZON` en `BossesAPI.register`; lo traen TWW y Midnight, Cata pendiente). Al entrar en una instancia reconocida, el click izquierdo del minimapa abre un desplegable con los jefes de la zona (solo los que tienen entrada) más "explicar objetivo" y "Configuración"; fuera de instancia, el click explica el objetivo como siempre. Al elegir un jefe, su explicación aparece en el frame y, fuera de combate, el frame gana un botón **"Al chat"** que la manda por la ruta fría normal (reparto espaciado + firma: la vía del grito de Coren) — se esconde en combate, donde el cliente bloquea esos envíos. Detección por `instanceID` de `GetInstanceInfo()` contra el índice de zonas (v1 sin fallback por nombre; el registro de depuración anota el id detectado). CORRECCIÓN tras prueba in-game: `EasyMenu` YA NO existe en Midnight 12.1 (crash "attempt to call a nil value") y el nuevo sistema Menu no existe en los flavors clásicos — el desplegable es artesanal (frame propio con aspecto de tooltip, botones reutilizables y fondo invisible que lo cierra al clickar fuera), compatible con los cuatro flavors.
- **Cierre del frame de alerta (fix tras prueba in-game, 2026-10-01)**: una vista fría (menú del minimapa, avisos, explicaciones en frío) dejaba el frame abierto para siempre — solo lo apagaba el fin del combate. Ahora cualquier vista fría arma el apagado automático de 15s (en caliente lo sigue armando el `PLAYER_REGEN_ENABLED`), y el frame gana botón **X** arriba a la derecha y cierre con la tecla **ESC** (`UISpecialFrames`). El separador del desplegable pinta una raya blanca horizontal entre los jefes y los atajos fijos.
- **Nombres de spells traducidos al vuelo**: el texto visible de los enlaces de spell (inglés en la tabla ES de los packs) se muestra en el idioma del CLIENTE — el id del enlace ya resolvía el tooltip así; ahora el nombre entre corchetes acompaña (`localizarEnlaces` con `C_Spell.GetSpellInfo` y fallback al `GetSpellInfo` clásico; el texto del pack queda de respaldo si el cliente no trae el spell). Aplica a frame, chat local y canal compartido; los packs NO necesitan re-traducirse.
- **Tooltip al pasar el ratón por los enlaces del frame**: como en las barras de acción — OnHyperlinkEnter/Leave muestran el tooltip del juego anclado al cursor, en el idioma de quien mira.
- **Click derecho → cuadro de chat: RETIRADO antes del release (decisión del propietario, 2026-10-01)**: la prueba in-game destapó que el texto insertado por un addon contamina la ruta de envío del cuadro de chat — el Enter del propio jugador en plena pelea acaba en `ADDON_ACTION_BLOCKED` (BugGrabber lo cazó) y, fuera de combate, el atajo no aportaba valor. La función no viaja en el zip; NO reintroducir: el Enter del jugador NO lava la contaminación del addon.

- Verificado in-game (2026-10-01): nombres de spells en el idioma del cliente y tooltip al pasar el ratón por los enlaces — probados por el propietario antes del release.

## [1.0.2] - 2026-10-01
- **Aviso de encuentros sin entrada en la vía automática (fin del silencio)**: el primer jefe del Valle Cegador (2026-10-01) no anunció nada por ninguna vía — en `explicarEncuentroAutomatico` un jefe sin entrada solo dejaba huella en el registro de depuración y el dueño se quedaba sin saber ni que el jefe estaba sin describir. Ahora, tras fallar también el reintento de los 2s, se avisa UNA vez por pull (frame en combate o con canal "solo frame", chat local en frío; huella "aviso sin entrada"; clave `e:<enc>` en `explicadosRecientes` para no repetir si la redundancia IEEU llega dos veces). Al grupo no va nada. Este fix llegó justo después de empaquetar la 1.0.1, así que no está en su zip publicado.
- **Canal "solo frame" (opción nueva del propietario, 2026-10-01)**: `/bosses CANAL frame` o cuarta casilla del panel — TODO lo que el addon anuncia va a la ventana de alerta del dueño: nada al chat de grupo (ni siquiera en la ventana pre-pull), nada al chat local, sin firma y sin anti-spam entre jugadores (con este canal no se reclama al grupo ni se atienden reclamaciones ajenas — la explicación es privada y no compite con la que otro jugador saque al chat del grupo). Los avisos de "sin entrada" (clicks y vía automática) también van al frame con este canal; la ayuda del addon y el resto de su interfaz siguen en el chat local.

## [1.0.1] - 2026-10-01
- **Veredicto in-game 2026-09-30**: durante un encuentro el cliente bloquea `SendChatMessage` de forma FIABLE en todos los contextos (manejador de evento, `C_Timer`) y no responde a `InCombatLockdown()` — que devuelve `false` a mitad de pelea (día de hoy: 0/4 explicaciones al grupo en una mazmorra de Midnight, BugGrabber las cazó a todas). El modelo "enviar al grupo durante la pelea" queda retirado: Blizzard lo cerró para todos los addons (DBM no anuncia por chat hace tiempo).
- **DECISIÓN del propietario (2026-10-01, tras probar con Coren)**: ni enviar al grupo en plena pelea (el cliente lo bloquea) NI guardar para soltarlo todo tras morir el jefe (llega tarde y no sirve ni al que tiene el addon ni al resto). En zona de combate la explicación vive SOLO en el frame de alerta del dueño (+ su chat local si la salida es solo para él); al grupo sale únicamente la parte que cupo en la ventana pre-pull (gritos de entrada), fuera de zona caliente. RETIRADA la cola de chat entera (encolarSalida/colaSalida, el volcado del regen con su guardia y el anti-bloqueo reencolador); el listener de bloqueos ahora lleva al frame la línea que el grupo no recibió.
- **Frame de alerta del propietario** (nuevo): durante el combate el dueño ve la explicación completa en un frame propio arrastrable bajo el título "Bosses", con marcado y links — las frames no se bloquean nunca; es el mismo medio que adoptó DBM al respecto. Se oculta 15s tras el combate.
- **Recuperación de líneas bloqueadas**: se escucha `ADDON_ACTION_BLOCKED` (evento legal, el mismo que usa BugGrabber); si el envío comido es nuestro, la línea "en vuelo" se reencola — nada se pierde por la microcarrera del pull.
- **Huella de zona de combate** (`enZonaCaliente`): `InCombatLockdown()` palpita, así que sirve la combinación de señales reales (`PLAYER_REGEN_DISABLED`, stamps en ENCOUNTER_START y `UNIT_AURA` con lockdown) + gracia de 5s antes y después.
- **Frame de alerta rediseñado (2026-10-01, tras la prueba con Coren, que salió redonda: frame durante la pelea + entrega completa al grupo con firma tras matar)**: aspecto de tooltip nativo del juego (fondo y borde), etiqueta "BOSSES" dorada, el nombre del jefe como cabecera grande con divisoria dorada, cada consejo en su propio párrafo con viñeta dorada y links clicables; el marcado decorativo se inyecta SOLO en el texto del frame (al chat sigue saliendo saneado). Además, si el combate muerde en pleno reparto frío, el frame se abre con la cabecera del jefe aunque el nombre no se hubiera mostrado aún.
- Los gritos de escena de jefes ya cubiertos por las tablas ENC del pack no adelantan la explicación (Punto de Nexo: Xenas 2026, Lothraxion narrando de lejos); la entrega la hace el `ENCOUNTER_START` del pull real (ventana pre-pull pendiente de datos: grito de Kystia 16s antes del pull).
- NOTA Midnight 12.1: registrar `COMBAT_LOG_EVENT_UNFILTERED` está SIEMPRE vetado — `ADDON_ACTION_FORBIDDEN` incluso fuera de combate (BugGrabber 2026-09-29); la prohibición se anuncia por evento y ni el `pcall` la silencia, así que ya no se intenta.
- Los hablantes de monster-chat sin entrada en la base anotan en el registro su NPC id (derivado del GUID); con eso se pueden mapear con datos reales los NPCs de escena de los festivos (Ilsa/Ursula de Coren).
- **Prueba in-game 2026-10-01 (Madriguera Ancestral, grupo de 5)**: la detección y la cola funcionaron (Rav'i 3456/259445 y La Espiral Retorcida 3457/259446 resueltas vía tabla ENC, 5 líneas encoladas en cada pull), pero el volcado de la Espiral saltó con un regeneración FALSA a mitad de encuentro (19:19:31, con ENCOUNTER_END a las 19:20:30) y el cliente se comió los envíos (BugGrabber x2). Fixes del día: (1) retirada la cola de chat y su volcado (ver DECISIÓN de arriba; el guardia anti-regen-falso que se redactó ese día usaba además una variable INEXISTENTE — `encActivoID` en vez de `encuentroActivoID` — y nunca habría protegido nada); (2) el frame de alerta gana ancho real (360px), estrato TOOLTIP y letra grande — la primera versión sin `SetWidth` tenía fondo de 0px; (3) el aviso "not described" también enciende el frame del dueño en combate, y la línea en combate se muestra en el frame también en salida solo-local (estés solo o acompañado).

- **Blindaje del frame de alerta (2026-10-01)**: BugGrabber reportó `attempt to index field 'nombre'` con el frame creado a medias (solo "marca", sin nombre/cuerpo) — la sesión seguía ejecutando la iteración anterior en memoria (sin `/reload` tras la copia a AddOns, que ya estaba al día). Fixes: (1) si el frame existe con alguna pieza a nil (marca/nombre/cuerpo) se descarta y se rehace completo — un frame cojo ya no puede arrastrarse ni cascar; (2) los links se activan solo si el cliente trae `SetHyperlinksEnabled` (sin el método el texto sale igual, solo sin link); (3) los tres puntos que miran la cabecera fuera de `salidaEnPantalla` (reparto frío, firma y listener de bloqueos) chequean también el campo a nil.

- **La firma de cortesía ya no aparece en el frame del dueño (decisión 2026-10-01)**: es solo para el grupo. En zona caliente no se emite (el grupo no puede recibirla en combate) y, si el pull caza su envío en el reparto frío, se pierde sin más — `salida(txt, esFirma)` no la marca `enVueloCanal`, así que el listener de bloqueos jamás la lleva al frame (en el registro caerá como "bloqueo sin línea en vuelo").

## [1.0.0] - 2026-09-29
- Primera subida a CurseForge del proyecto nuevo (https://www.curseforge.com/wow/addons/bosses; el proyecto con el nombre anterior quedó abandonado sin poderse cambiar).
- **Renombrado del proyecto: Boses → Bosses.** Cambian la carpeta del addon (`Bosses/`), los packs (`Bosses_*`), el TOC, la API (`BossesAPI`), el comando (`/bosses`), el prefijo de mensajes de addons (`Bosses`), las SavedVariables (`BossesConfig`/`BossesDebug`) y el zip (`Bosses_<v>.zip`). El directorio de desarrollo no se renombra.
- Migración de datos del addon antiguo: el TOC declara también `BosesConfig`/`BosesDebug`; copiando los ficheros `Boses.lua` de WTF (el de la cuenta y el del personaje) como `Bosses.lua`, el primer arranque adopta configuración, notas y registro por referencia.
- Incluye el trabajo acumulado de la etapa 0.11.x: modo depuración (registro en WTF, casilla y botón "Vaciar", `/bosses DEBUG|log`), cadena de detección estilo DBM (tabla ENC del pack → unidades boss → diario EJ → índice de nombres, con reintento a 2s), packs con `Bosses_<X>_enc.lua` generados con `npm run comparar-dbm`, y reparto de líneas siempre espaciado (0.25s) con **todo por local cuando hay chat lockdown** (también la primera línea: la ruta inmediata en combate pierde líneas de forma intermitente — Seranel y Kasreth, confirmado con BugGrabber `ADDON_ACTION_BLOCKED` + throttle).

## [0.10.3] - 2026-09-28
- Reorganización de packs (ficheros por idioma + registrador, estilo bos), paridad de localización FR/DE, npm run pendientes, Akil'zon fusionado en Boses_Cata, update con wipe+copiar

## [0.10.2] - 2026-09-26
- Bugfix en Mazmorras

## [0.10.1] - 2026-09-26
- Modo Automático (encuentros + jefes festivos) con anti-spam entre jugadores, firma de cortesía configurable, pack The War Within (65 jefes), Coren Cerveza Temible, y fixes de envío (throttle, secret strings, gritos de entrada/derrota)

## [0.9.1] - 2026-09-26
- Packs TWW, modo Automático, anti-spam entre jugadores, firma de cortesía

## [0.8.0] - 2026-09-26
- Packs: Midnight, Cata, TWW; identificación completa en Midnight; modo Automático

## [0.7.3] - 2026-09-22
- Secret strings de Midnight: fallbacks por nombre y encuentro, salida local en combate

## [0.7.2] - 2026-09-22
- Secret strings de Midnight: fallbacks por nombre y encuentro, salida local en combate

## [0.7.1] - 2026-09-19
- Bugfix

## [0.7.0] - 2026-09-19
- Packs de expansión via BosesAPI (Midnight 54, Cata 81); idioma configurable; botón de minimapa con LibDBIcon

## [0.6.1] - 2026-09-18
- Maintenance release

All notable changes to Bosses (formerly Boses) are documented here.

## [0.6.0] - 2026-09-18

- Modernización para Midnight (12.1.5): interfaz 120105.
- Settings API en lugar de InterfaceOptions (eliminada en 11.0).
- GUID moderno via strsplit; IsInRaid/IsInGroup en lugar de GetNumRaidMembers/GetNumPartyMembers.
- math.atan en lugar de math.atan2 (Lua 5.4); C_AddOns.GetAddOnMetadata.
- Interfaz reconstruida en Lua; eliminado Boses.xml.
- Soporte de INSTANCE_CHAT en grupos de mazmorra aleatoria.
- Corregido el reset de la posición del minimapa en cada login.
- Añadidas ayudas Node.js para empaquetado y release (scripts/).

[English](README.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [中文](README.zh.md) · [Русский](README.ru.md) · [한국어](README.ko.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *Dedicada a mi amigo **Katxikamo**. Esta va por ti.*

**Conoce el combate antes de atacar. Sobrevive en él.**

Bosses te explica cómo funciona un combate de jefe —en pocas líneas claras, en el momento justo y por el canal correcto. Marca al jefe (o deja que el addon detecte el arranque del encuentro) y recibe el resumen táctico: lo que vigila el tanque, quién esquiva qué, lo que se corta, lo que jamás hay que pisar. El addon te deja la base hecha: estructura y sugerencias para cada banda, mazmorra y jefe de mundo, listas para usar sin escribir nada. El partido de verdad llega encima: las correcciones y las explicaciones que aporta cada jugador —o cada guild— convierten esa base en la táctica de tu banda.

## Cobertura — todas las expansiones de World of Warcraft

**13 packs de datos · ~1.825 entradas de jefe · Español / Inglés / Francés / Alemán / Portugués (Brasil) / Chino (simplificado) / Ruso / Coreano.** Desde la Sima Ígnea hasta Midnight y todo lo demás, más la línea de WoW Forever (Classic+):

| Expansión             | Packs                                                                                                                                                                                                           | Jefes |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| Vanilla                | Sima Ígnea, BWL, AQ20/40, Naxxramas, Onyxia + las mazmorras clásicas (Gnomeregan, Monasterio Escarlata, Maraudon, Uldaman, Zul'Farrak, Templo Sumergido SoD, Stratholme, Dire Maul, Scholomance, Zul'Gurub…) | 347   |
| The Burning Crusade    | De Karazhan a Sunwell, mazmorras heroicas, Zul'Aman                                                                                                                                                             | 130   |
| Wrath of the Lich King | Naxxramas, Ulduar, ICC + 11 mazmorras, Onyxia, Trial of the Champion                                                                                                                                            | 173   |
| Cataclysm              | Tierras de Fuego, Alma de Dragón, BWD + mazmorras, remakes de ZA/ZG                                                                                                                                            | 113   |
| Mists of Pandaria      | Las 5 bandas, 9 mazmorras, jefes de mundo                                                                                                                                                                       | 135   |
| Warlords of Draenor    | Highmaul, Fundición Sangre Negra, Ciudadela del Fuego Infernal + 8 mazmorras, élites de Tanaan                                                                                                                | 91    |
| Legion                 | Las 5 bandas, 12 mazmorras, 20 jefes de mundo                                                                                                                                                                   | 147   |
| Battle for Azeroth     | Uldir → Ny'alotha, 12 mazmorras, jefes de frentes de guerra                                                                                                                                                    | 133   |
| Shadowlands            | Castillo Nathria, Santuario de la Dominación, Sepulcro de los Primeros + 9 mazmorras + Tazavesh + jefes de mundo                                                                                               | 90    |
| Dragonflight           | Aberrus, Amirdrassil, Bóveda de los Encarnados + 9 mazmorras + jefes de mundo                                                                                                                                  | 92    |
| The War Within         | Las bandas y mazmorras de Khaz Algar                                                                                                                                                                            | 80    |
| Midnight               | Bandas, mazmorras, lairs y jefes de mundo de la expansión vigente                                                                                                                                              | 71    |
| WoW Forever (Classic+) | La línea Camelot: Ciudad de Dalaran, Excavación: Los Humedales, Ruinas de Lordaeron, Salón de los Thanes + 18 mazmorras clásicas                                                                             | 223   |

Los trece packs de arriba embarcan con **los ocho idiomas completos**; un locale solo se lista in-game cuando cada entrada de ese pack está acabada, así que lo que ves es lo que funciona.

**¿Timewalking clásico en Retail? Las clásicas cubiertas también funcionan ahí**: Deadmines, Zul'Farrak, Dire Maul, las dos entradas de Stratholme y la banda Timewalking de Brazanegra — cada encuentro se resuelve por su propio encounter ID, así que las explicaciones salen con los nombres del remake.

## Qué hace

- **Explica al NPC marcado** en unas líneas telegráficas — un comando, o del todo automático al arrancar cada encuentro (sin timers, sin automatización de combate; el modo automático se puede desactivar)
- **Sugerencias listas y corregibles** con enlaces de hechizo verificados: cada viñeta nombra la habilidad real, con el enlace directo a tu chat
- **Tu propio frame de alerta**: durante el combate el juego bloquea el chat de addons, así que la explicación completa vive en tu pantalla — arrastrable, cerrable (X / ESC), **redimensionable**, colapsable a una sola barra de cabecera, con la posición bloqueable, botones de anterior/siguiente para volver a las explicaciones ya vistas, y opacidad, alto máximo y tamaño de fuente configurables (sección «Frame de alerta» del panel, con la opción de mantenerlo siempre visible en vez de auto-ocultarlo a los 15 s); fuera de combate un botón **"Al chat"** la comparte con el grupo, y en modo solo frame un botón **"Al grupo"** la manda a tu chat de raid / instancia / grupo / say — además muestra el retrato del jefe, una cabecera con el encuentro en curso y la zona en la que estás, y cinco estilos de acento para elegir (dorado, rojo, azul, verde, violeta)
- **Nombres de hechizo en el idioma del lector**, resueltos en vivo contra la base de datos del juego (el tooltip muestra la habilidad al pasar el ratón)
- **Elección inteligente de canal**: raid / grupo / chat de mazmorra LFG automáticamente — o fuerza gremio / local / solo frame
- **Cabe en el límite del chat**: el cliente rechaza los mensajes de chat de más de 255 caracteres, así que cada viñeta se reparte antes de salir — cortada por fin de frase con el presupuesto de 240 bytes al cable (cirílico y CJK incluidos) — una línea larga gotea en dos partes en lugar de morir en silencio, incluso cuando el texto es una de tus propias notas guardadas
- **Botón de minimapa**: dentro de una mazmorra abre un desplegable con cada jefe de esa zona; fuera, explica a tu objetivo
- **Tus notas pisan la base de datos**: `/bosses + texto` añade tu propia línea a cualquier NPC, en cualquier idioma, por personaje
- **Edita cualquier explicación en el juego**: el botón **editar** del frame de alerta (o `/bosses EDITAR [id]`) abre el editor de notas — añade enlaces y líneas, reordénalas o quítalas, y con Guardar refrescas la ventana en vivo; un NPC sin entrada también aparece en el frame, listo para escribirlo desde cero
- Panel de ajustes en **Configuración → AddOns → Bosses** — los cambios aplican al instante
- Opcional **modo depuración** que escribe un registro de detección en tu carpeta `WTF`, para que un jefe mudo sea fácil de reportar

## Inicio rápido

```text
/bosses               explica el NPC marcado
/bosses <id>          explica el NPC con esa id
/bosses + texto       añade tu propia línea al NPC marcado
/bosses !             retira la explicación del NPC marcado
/bosses CANAL auto    salida raid / grupo / LFG (por defecto)
/bosses CANAL guild   salida al gremio
/bosses CANAL local   solo tu marco de chat
/bosses CANAL frame   solo tu frame de alerta (avisos privados)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   idioma de la explicación (auto = sigue a tu juego)
/bosses DEBUG on|off  registro de detección en WTF; /bosses log lo muestra
/bosses EDITAR [id]   abre el editor de explicaciones (la UI para tus propias notas)
/bosses ?             ayuda completa
```

**Pruébalo ya:** `/bosses 23576` — Nalorakk, Zul'Aman.

## Instalación

- **CurseForge** — instala Bosses desde la página de su proyecto; el cliente de CurseForge instala PMingLib automáticamente como addon aparte.
- **Manual** — extrae el zip de forma que la carpeta `Bosses` y los packs de datos `Bosses_*` queden en `World of Warcraft\_retail_\Interface\AddOns\` (o en la de tu cliente), e instala [PMingLib](https://www.curseforge.com/wow/addons/pminglib) en la misma carpeta.

## Más recursos

El **proyecto de GitHub** complementario lleva el changelog completo, listas de cobertura y documentación extra: [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). ¿Echas en falta un jefe que quieras ver explicado? Todo se guarda por personaje — mándame tu `Bosses.lua` guardado y tu conocimiento irá en la próxima versión.

## Bueno saberlo

- El mismo momento en dos addons: al entrar a una instancia, este explica al jefe y **[Kudos](https://www.curseforge.com/wow/addons/kudos)** recuerda con quien jugaste la última vez.
- Funciona en **Retail 12.1.5 y 12.1.7 (Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9** y **WoW Forever (1.60.1, Classic+)**
- En plena línea con la política de addons de Blizzard: información bajo tu control, nunca automatización de combate
- **¿Actualizas desde el addon antiguo Boses?** Copia `WTF\Account\<cuenta>\SavedVariables\Boses.lua` → `Bosses.lua` (más la copia por personaje), recarga, y tus notas, ajustes y registro de depuración viajan solos

## Más addons de pMingo

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — saludos automáticos a tu hermandad al entrar al juego y a tu grupo, banda o campo de batalla al entrar en una instancia.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — automatización de mercaderes: vende grises, repara y mantiene un stock de reagentes.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — recuerda con quién jugaste en cada instancia y raid, con tu valoración y tus notas de cada jugador.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — inspección de la cola del ojo del Buscador de grupos: qué roles faltan, cuánto espera cada rol y quién ya se está metiendo en tu grupo.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — cuenta tus intentos de venta en la casa de subastas, objeto por objeto: vendido, caducado y cancelado; anuncia el número de intento al publicar y añade el historial al tooltip del objeto.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — el bloqueador de spam independiente: añade a la lista negra a quienes hacen spam en el chat y oculta todos sus mensajes, sin necesidad de BadBoy.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — el mismo motor de detección como complemento de BadBoy, para quien ya usa el bloqueador de spam de Funkeh.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — lee la casa de subastas y señala las gangas de verdad: objetos listados por debajo de lo que paga un mercader (margen exacto por unidad, compra directa opcional con confirmación de doble clic) y candidatos de reventa, con un libro de lo que gana cada operación.

Ninguno de ellos necesita a los demás; simplemente conviven en la misma caja de herramientas.

## Licencia

MIT.

# medias — imágenes de la galería de Bosses

Cada fila es un adjunto de la ficha: el fichero del repo y lo que se ve en CurseForge.
Se aplica con `media aplicar --proyecto Bosses --fichero medias/MEDIA.md` (ensayo por defecto;
con `--publicar` escribe título, descripción y destacada). El orden se fija con `media order`.

| fichero | id | título | descripción | orden | destacada |
|---|---|---|---|---|---|
| options_1.png | 2498879 | Options (1 of 2) | First half of the panel: output channel, language and the automatic explanation on encounter start. Turn the background transparency up: a see-through frame lets you keep reading the fight behind it. | 1 | no |
| options_2.png | 2498880 | Options (2 of 2) | Second half: alert frame behaviour, background opacity, body font and accent colour. Low opacity is the useful setting: the frame stays readable and what happens behind it stays in sight. | 2 | no |
| captura-de-pantalla-2026-10-14-191817.png | 2054381 | Pick a boss | The minimap icon opens the boss list. Choose one and its explanation is one click away. | 3 | no |
| captura-de-pantalla-2026-10-14-191845.png | 2054382 | Boss frame | The small frame with the boss name and the button that sends its explanation to chat. | 4 | no |
| captura-de-pantalla-2026-10-14-191659.png | 2054380 | Sent to chat | What lands in chat: the mechanics in a few lines, short enough to read before the pull. | 5 | no |
| captura-de-pantalla-2026-10-14-201137.jpg | 2054713 | Aldryr in chat | Brew Master Aldryr explained while the room fills up: the chat line and the encounter behind it. | 6 | sí |
| captura-de-pantalla-2026-10-15-180055.png | 2059264 | Write your own note | The editor: name, personal note and links to the pack, so a guild can fix a typo or add its own wording. | 7 | no |
| lost-explorers.png | 2443455 | The Lost Explorers | A full group out in the world, the addon author somewhere among them. The screenshot that shows the scale it is built for. | 8 | sí |

**Pendiente**

- `options_1.png` y `options_2.png` sustituyen a la antigua captura de Options (id 2054383, ya borrada):
  cuando estén recortadas se suben, se ponen aquí sus ids y se reordena con
  `media order --ids <options_1>,<options_2>,2054381,2054382,2054380,2054713,2059264,2443455`.
- La transparencia del fondo se recomienda en las dos descripciones de Options: es donde está el
  ajuste y donde el usuario lo va a leer.

# Prompt para el logo (CurseForge, proporciones cuadradas)

> Sistema común: [PROMPTS-LOGOS.md](../_WOW/_docs/PROMPTS-LOGOS.md)

## Prompt

```text
World of Warcraft-inspired fantasy addon icon, square 1:1, a single centered emblem inside a thick rounded-square frame. The frame is dark forged iron with a thin antique-gold inner bevel. The frame is plain, with no star, gem or ornament. The frame is the outer boundary and fills the canvas edge-to-edge: its outer straight edges touch the top, bottom, left and right edges of the square image with zero margin or padding. Only the rounded corners are transparent, with no square background and no drop shadow outside the frame. The interior is a deep teal vignette with subtle smoke and embers. Deep teal and warm gold palette with ember accents, dramatic warm rim light, hand-painted fantasy illustration in the style of World of Warcraft, bold readable silhouette at 64 px, one dominant symbol and at most two supporting elements. Subject: a menacing boss skull with glowing amber eyes, with a speech bubble beside it holding two crossed golden swords. No text, no letters, no numbers, no runes, no logos, no watermarks, no game UI.
```

## Negative prompt

```text
text, typography, letters, numbers, runes, watermark, logo, signature, square background, rectangular frame, drop shadow outside the frame, photorealistic, sci-fi, modern objects, extra characters, cropped emblem, blurry, low detail, multiple panels, borderless image, star on frame, gem on frame, ornament on frame, protruding ornament, broken silhouette, frame overflow, element outside frame, margin, padding, inset frame, floating badge, empty border around the badge, gap between frame and canvas edge, square border around badge, transparent padding, extra background around badge
```

## Notas

- Marco redondeado con alfa 0 fuera; no es un cuadrado con fondo rectangular.
- Master 1024×1024, 1:1. Final 512×512 (o 400×400) PNG RGBA.
- Sin texto, letras, números, runas, logos, marcas de agua ni UI del juego.
- La estrella de la casa va en la plantilla fija del marco; la IA no debe dibujar estrellas en el marco.
- Sin margen: el marco toca el borde del lienzo; solo las esquinas redondeadas son transparentes.
- Si la IA no entrega alfa limpio, usar el marco fijo del documento común.

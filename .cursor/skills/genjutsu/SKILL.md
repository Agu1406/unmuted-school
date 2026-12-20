---
name: genjutsu
description: >-
  Pase final de pulido visual y QA de diseño para UNMUTED. Usar al auditar UI,
  anti-IA, contraste, responsive, i18n y coherencia con DESIGN.md antes de
  publicar. Origen: Athevon/genjutsu (design-audit), adaptado.
---

# Genjutsu / design audit (UNMUTED)

## Antes de auditar

Leer: `DESIGN.md`, `CONTEXT.md`, `.cursor/rules/anti-ia-vibecoded.mdc`, `.cursor/rules/design/*`.

## Checklist

1. **Anti-IA:** sin glass, Inter, bento, orbes, reseñas falsas.
2. **Tokens:** burgundy / cream / navy / mustard; `--s1`…`--s7`.
3. **Tipografía:** Literata + Manrope, latin y cyrillic; un `h1`.
4. **CTAs:** Telegram en `uk`, WhatsApp en `es`/`en`; dock bajo `40rem`; Cal.com solo como pendiente.
5. **i18n:** las tres locales; cambio de idioma conserva la ruta.
6. **A11y:** foco mostaza, menú con teclado, `alt` reales.
7. **Hechos:** precios y canales = `site.ts`. Dominio marcador no se presenta como definitivo.

## Verificación

```bash
npm run build
npm run preview
```

Playwright no está instalado. Usar el navegador para smoke de `/uk/`, `/es/`, `/en/`, menú, idioma y dock.

Anotar P0/P1/P2. No inventar mejoras que violen YAGNI o la ley.

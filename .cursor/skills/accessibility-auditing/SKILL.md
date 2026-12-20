---
name: accessibility-auditing
description: >-
  Audita accesibilidad con el árbol aria del navegador: labels, tab order,
  menú, cambio de idioma, dock y contraste. Usar en QA de páginas UNMUTED.
user-invocable: true
---

# Accessibility auditing (UNMUTED)

Origen: [spencerpauly/awesome-cursor-skills](https://github.com/spencerpauly/awesome-cursor-skills) → `accessibility-auditing`. Precedencia: ley ES / WCAG AA → `DESIGN.md` → este skill.

## Workflow

1. Arrancar el sitio (`npm run dev` o `preview`) y abrir la URL.
2. Capturar árbol de accesibilidad.
3. Auditar:
   - Controles sin nombre
   - Headings saltados
   - `aria-hidden` en focables
   - Contraste cream / ink / burgundy / navy / mustard
4. Teclado: Tab, Escape en el menú, cambio de idioma, dock.
5. Informar Critical / Warnings / Passed. Corregir en código solo si el usuario pidió cambios de UI.

## Este sitio

- Skip link a `#contenido`.
- Foco: outline `--focus` sólido `--mustard`.
- Menú: `aria-expanded`, `aria-controls="mobile-nav"`, ciclo de Tab, Escape.
- Idioma: enlaces `hreflang`. Tras swap, foco al locale.
- Dock: texto visible junto al icono.
- FAQ: `details` nativos.
- `html lang` = locale.
- Probar `/uk/`, `/es/` y `/en/`. El 404 actual está en copy `uk`.
- No hay formulario en fase 1. Si aparece, labels, errores en texto y consentimiento.

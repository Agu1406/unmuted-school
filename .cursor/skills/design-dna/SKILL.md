---
name: design-dna
description: >-
  Extrae y aplica Design DNA (ritmo, tipo, espacio) desde referencias URL o
  imagen para esta web Astro de UNMUTED. Descartar siempre colores y efectos
  ajenos. Alinear con DESIGN.md. Usar al analizar referencias o cuando el
  usuario diga Design DNA / extraer estilo.
---

# Design DNA (UNMUTED)

Adaptado de [zanwei/design-dna](https://github.com/zanwei/design-dna). Precedencia: ley ES → `IGNORAR.md` → **`DESIGN.md`** → rules anti-IA / design/ → este skill.

## Este repo (obligatorio)

- Look canónico: `DESIGN.md` + `src/styles/tokens.css` + `src/styles/global.css` (burgundy, cream, navy, mustard; Literata + Manrope; `--s1`–`--s7`).
- **Descartar** de cualquier referencia: paleta, degradados, glass, sombras difusas, Lucide, Inter/Geist, 3D/WebGL/partículas, GSAP/Lenis/Three (prohibidos salvo cambio de `DESIGN.md`).
- Conservar si encaja: ritmos tipográficos, anchos, jerarquía, densidad, altura de dock/hero.
- No crear `design/tokens/*`. Un JSON DNA es auxiliar y **no** sustituye `DESIGN.md`.
- No copiar paleta de cerrajería, Ikaro, Los Ciruelos ni agustinmarquez.dev.
- Salida: diffs concretos a `DESIGN.md` / CSS / componentes, citando qué se tomó y qué se descartó.

## Workflow

### 1. Intake

- URL, captura o descripción.
- Confirmar que el objetivo es ritmo, no clonar marca.

### 2. Extraer (sin copiar look)

1. Sistema medible: tipo, interlineado, max-width, gaps, dock, hero.
2. Estilo cualitativo: densidad y jerarquía, si no choca con esta escuela.
3. Efectos: listar y marcar para descarte.

Si un script mide hexes ajenos, no sustituyas la paleta de este repo.

### 3. Aplicar

1. Leer `DESIGN.md` y anti-IA.
2. Diffs mínimos.
3. Contraste AA, dock, `prefers-reduced-motion`, tres idiomas (cirílico incluido).
4. Resumen: medidas imitadas vs color/efectos rechazados.

## Anti-patrones

- «Igual que la referencia» incluyendo otra paleta o Inter.
- Añadir Three/GSAP porque el DNA lo pedía.
- Volcar un JSON enorme sin cambios accionables.

## Relacionado

- `.cursor/rules/design/`
- `inspiracion-y-skills.mdc`
- Upstream: https://github.com/zanwei/design-dna (consultar; no clonar entero).

# DESIGN.md: UNMUTED Language School

Reglas visuales y de copy. Los datos del negocio viven en `src/data/site.ts` (origen: `CONTEXT.md`). El copy vive en `src/i18n/`. Los tokens viven en `src/styles/tokens.css`. El CSS de componentes vive en `src/styles/global.css`.

## Idea

Escuela de idiomas para hablantes de ucraniano. Español e inglés, conversación desde las primeras clases. Fondo crema, tinta cálida, burgundy de marca y navy de apoyo. Fotos reales de España. Nada que parezca plantilla de SaaS ni landing de otro cliente.

## Color

| Token | Valor | Uso |
|---|---|---|
| `--burgundy` | `#5c1324` | Marca, enlaces, CTA primario del dock |
| `--burgundy-deep` | `#3e0d18` | Hover / profundidad de marca |
| `--cream` | `#f7efe9` | Fondo de página |
| `--cream-2` | `#efe4db` | Bandas y superficies secundarias |
| `--navy` | `#1a2f45` | Skip link, CTA secundario del dock, contraste |
| `--mustard` | `#e8a820` | Foco visible, con anillo compañero `--navy` |
| `--gray` | `#6b5e5c` | Texto secundario |
| `--ink` | `#2a1c1a` | Texto principal |
| `--white` | `#fffdfb` | Superficie clara puntual |
| `--line` | `#d9c9be` | Separadores |
| `--on-navy` | `#e4d8cf` | Texto sobre navy |

Ritmo: página en `--cream`. CTA de contacto en burgundy. Navy para el secundario (reserva pendiente). Mostaza en el anillo de foco, no en texto ni filetes. Sin modo oscuro de página completa. Sin paleta de cerrajería, barbería ni portfolio.

## Tipografía

- Display y titulares: Literata (400/600/700), latin y cyrillic. Autoalojada con Fontsource.
- Cuerpo e UI: Manrope (400/600/700), latin y cyrillic. Autoalojada con Fontsource.
- No cargar Google Fonts.
- Escala: `--text-xs` a `--text-4xl` en `tokens.css`.
- Interlineado: `--leading-tight`, `--leading-snug`, `--leading-body`.

## Espacio y medida

Escala: `--s1` a `--s7`. No inventar otra escala.

| Token | Valor |
|---|---|
| `--wrap` | `70rem` |
| `--header-h` | `4.5rem` |
| `--measure` | `42rem` |
| `--dock-bar` | `5.5rem` |
| `--bp-nav` | `40rem` |
| `--bp-wide` | `53.75rem` |

Radios: `--radius-none`, `--radius-sm` (`0.25rem`), `--radius-md` (`0.5rem`). Foco: `--focus` (`0.1875rem`) sólido `--mustard` y anillo compañero `--navy` para 3:1 sobre cream.

Breakpoints reales en CSS: hasta `39.99rem` (nav móvil + dock), desde `40rem` (nav escritorio), desde `53.75rem` (hero a dos columnas). Las variables CSS no se usan dentro de `@media`.

## Composición

- Un `h1` por vista. Skip link a `#contenido`.
- Cabecera sticky: logo mark, nav, cambio de idioma, botón Menú en móvil.
- Hero: kicker, `h1`, oferta con precio, lead, CTAs y foto en `MediaFrame`.
- Cursos, precios y recursos en listas o tablas de datos, no en tres cajas de marketing vacías.
- FAQ en `details`.
- Fotos con `MediaFrame` y pie cuando aporta contexto.
- Iconos: SVG propios en `src/components/Icon.astro`. Pocos y con función (Telegram, WhatsApp, canales, curso).

## CTAs

Canal principal según idioma (`primaryCta` en `site.ts`):

- `uk`: Telegram
- `es` / `en`: WhatsApp

Secundario: enlace a `/{locale}/contacto/#calcom` con la etiqueta de reserva pendiente. No incrustar Cal.com mientras `calcomUrl` sea `null`.

Dock móvil (`.dock` en `StickyCta.astro`):

- Visible por debajo de `40rem`.
- Dos columnas: primario burgundy, secundario navy.
- Altura `--dock-bar`. El `body` reserva `--dock-h`.
- Sin FAB circular.
- Telegram / WhatsApp funcionan sin JavaScript.

En escritorio los mismos destinos van en `CtaGroup` y en el cierre de página (`CloseCta`).

## Movimiento

Permitido, y nada más:

- Reveal al entrar en viewport: `rise-in` 420 ms, opacidad y `0.75rem` (`[data-reveal]` + `site-chrome.ts`).
- View transition de 160 ms al cambiar de idioma.
- Scroll suave en `html`.
- Hover ya definido en botones y tarjetas.

Todo se anula con `prefers-reduced-motion: reduce`. Sin JavaScript el contenido se ve. No añadir GSAP, Lenis, Three.js ni Lottie salvo petición y cambio de este archivo.

## Accesibilidad

- Contraste AA como mínimo.
- Foco visible mostaza con anillo compañero navy.
- Menú móvil visible sin JavaScript. Con JS, el botón abre y cierra el panel.
- Menú móvil: `aria-expanded`, Escape cierra, Tab cicla botón y enlaces, el foco vuelve al botón.
- Cambio de idioma: enlaces con `hreflang`. El script puede sustituir el documento; si falla, navegación normal.
- `lang` del `html` según locale.
- Objetivos táctiles del dock a altura de barra.

## Marca

- Wordmark: UNMUTED + «Language School».
- Cabecera: `unmuted-logo-v2-mark.jpg`.
- Favicon raster en `public/`. No sustituir por el isotipo de otro repo.

## Fotos

Viven en `src/assets/photos/`. Alt y pies en i18n. La foto de Agustín solo en equipo. No publicar la foto de grupo con banderas. No presentar imágenes generadas como el equipo o las clases.

## Copy

Tres idiomas: ucraniano, español de España, inglés. Hechos desde `CONTEXT.md` / `site.ts`. Precios con `formatLessonPrice`. Sin superlativos sin respaldo. Sin reseñas inventadas.

Prosa:

- Párrafos con mayúscula y punto.
- Listas para hechos escaneables (precios, FAQ, formatos).
- El copy público nuevo evita el guion largo y las fórmulas de plantilla (rule `copy-anti-ia`).
- No reescribir el copy existente solo para SEO o para «parecer humano».

## Prohibido

Degradados decorativos, glass, sombras de plantilla, emojis en titulares, Inter/Geist, Lucide como sistema, bento, badges sobre el `h1`, orbes, reseñas falsas, Cal.com o dominio inventados, paleta o fotos de otros clientes.

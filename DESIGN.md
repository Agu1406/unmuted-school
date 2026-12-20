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

Ritmo: el hero de páginas interiores es claro en `--cream`. En la home de escritorio la columna de contenido es burgundy. Luego cream o burgundy según la página, y navy cuando hay una segunda banda de color. Burgundy y navy no se tocan: entre ellas va cream, y el color al otro lado de esa cream es el opuesto. CTA de contacto en burgundy. El dock secundario es cream con borde navy. Mostaza en el anillo de foco, no en texto ni filetes. Sin modo oscuro de página completa. Sin paleta de cerrajería, barbería ni portfolio.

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
| `--header-h` | `5rem` |
| `--measure` | `42rem` |
| `--dock-bar` | `7rem` |
| `--bp-nav` | `40rem` |
| `--bp-wide` | `53.75rem` |

Radios: `--radius-none`, `--radius-sm` (`0.25rem`), `--radius-md` (`0.5rem`). Foco: `--focus` (`0.1875rem`) sólido `--mustard` y anillo compañero `--navy` para 3:1 sobre cream.

CSS mobile-first: base móvil (nav + dock), desde `40rem` nav de escritorio y el dock sigue visible, desde `53.75rem` hero a dos columnas y el dock se oculta. Las variables CSS no se usan dentro de `@media`.

## Composición

Piezas Lego (páginas nuevas se montan con estas, no con markup suelto):

- `BaseLayout`: html, skip, `Header`, `main`, `Footer`, `StickyCta`.
- `HomeHero`: foto a sangre, velo cream en móvil y copy. El mini `TrialForm` va a la derecha desde `53.75rem`. Solo en la home. Pie de foto sobre el borde inferior de la imagen.
- `TrialForm`: clase de prueba. Visible aunque el envío no esté configurado.
- `CloseCta`: invitación a la prueba gratis, sección propia justo después del hero en las páginas de contenido. En la home es cream. En el resto de páginas de contenido es burgundy. Legales y 404 no la llevan.
- `TrialBand`: sección final con ventajas y formulario. En tablet y móvil es el único sitio del formulario, salvo la home de escritorio.
- `PageHero`: foto a sangre, velo cream, migas, kicker, `h1` y lead. El pie va sobre la imagen. Páginas interiores, legales y 404.
- `Section`: wrap, `h2` grande y centrado al inicio, lead centrado si existe, slot y `tone` (`cream`, `burgundy`, `navy`).
- `Split`: dos columnas desde `--bp-wide`.
- `MediaFrame`, `CtaGroup`, `Breadcrumbs`, `Button`, `Card`, `CourseList`, `PriceTable`, `LegalArticle`.

Reglas:

- Un `h1` por vista. Skip link a `#contenido`.
- Cabecera sticky: paloma recortada de `unmuted-logo-v2-mark.jpg`, wordmark HTML `UNMUTED` + `Language School`, nav, botón de idioma y hamburguesa. Idioma y hamburguesa comparten marco burgundy y fondo cream.
- En móvil el wordmark va apilado junto a la paloma. Desde `40rem`, `UNMUTED` y `Language School` van en la misma fila si caben; si no, `Language School` baja para no chocar con la nav ni con el idioma.
- Home, móvil y tablet: foto a sangre, velo cream translúcido, titular, texto y los dos CTA. El copy va en tinta y burgundy, centrado en vertical dentro del bloque de foto. El pie de foto va sobre el borde inferior de la imagen, tinta sobre cream. El formulario no va en el hero. El bloque mide al menos el viewport menos cabecera y el dock.
- Home, escritorio (`53.75rem`): copy 40 % a un lado, foto 60 % al otro, mini formulario posado sobre la foto. La columna de copy es burgundy, con texto cream y botones cream. El velo de la foto es cream translúcido. Sin el corte diagonal del portfolio.
- Páginas interiores, legales y 404: el mismo hero de foto a sangre con velo cream. En móvil y tablet el copy va centrado en vertical. Sin formulario en esos heroes.
- Invitación `CloseCta` justo después del hero en las páginas de contenido: cream en la home, burgundy en el resto. El formulario va al final en `TrialBand`.
- Formulario: en tablet y móvil solo en `TrialBand` al final de las páginas de contenido. En la home de escritorio el formulario del final se oculta para dejar uno solo, el del hero. Aviso legal, privacidad y cookies no llevan formulario.
- Cada sección de contenido abre con un `h2` grande, centrado en horizontal. Los títulos internos (persona, paso, tarifa) son `h3`.
- Ritmo de página interior: hero claro; luego `CloseCta` burgundy; después cream, y si hay otra banda de color, navy. Ritmo de la home: columna de hero burgundy en escritorio; `CloseCta` cream; cursos navy; método cream; equipo burgundy; `TrialBand` cream. Burgundy y navy no se tocan: entre ellas va siempre cream. `TrialBand` queda cream antes del pie burgundy. Cada tono pinta fondo, texto, enlaces, foco y tarjetas. Las páginas legales no llevan llamada comercial de prueba.
- Cursos, precios y recursos en listas o tablas de datos, no en tres cajas de marketing vacías.
- FAQ en `details`.
- Fotos con `MediaFrame` y pie cuando aporta contexto.
- Iconos: SVG propios en `src/components/Icon.astro`. Banderas de idioma en `Flag.astro`. Pocos y con función (Telegram, WhatsApp, canales, curso, menú).

## Idioma

- Control en móvil: un botón con la bandera del locale actual (Ucrania, España, Reino Unido). Al abrir, lista `Українська`, `Español`, `English` con su bandera.
- Desde `40rem`, sin hamburguesa, se ven las tres banderas como enlaces, arrimadas al borde derecho del header.
- Sin JavaScript se ven las tres banderas como enlaces `hreflang`.
- La elección se guarda en `localStorage` (`unmuted-locale`). No es cookie. Sin banner.
- `/` usa esa preferencia si existe; si no, `/uk/`. Una URL con prefijo no se reescribe.
- `x-default` y canonical de entrada siguen en `/uk/` para crawlers y visitas sin preferencia.

## CTAs

Canal principal según idioma (`primaryCta` en `site.ts`):

- `uk`: Telegram
- `es` / `en`: WhatsApp

Secundario: enlace a `/{locale}/contacto/#calcom`. En el dock y en el panel móvil la etiqueta es `Reservar`, `Book` o `Записатися`. `CtaGroup` puede usar la frase larga. No incrustar Cal.com mientras `calcomUrl` sea `null`.

Dock móvil (`.dock` en `StickyCta.astro`):

- Visible por debajo de `53.75rem`, también en tablet.
- Dos columnas con padding, hueco y `safe-area-inset-bottom`.
- Icono de `2rem` encima y una palabra debajo: `Telegram` o `WhatsApp`, y `Reservar`, `Book` o `Записатися`. El nombre accesible es la frase completa.
- Primario burgundy relleno. Secundario cream con borde navy.
- Hover y `:active` cambian fondo, borde y color. `prefers-reduced-motion` anula la transición.
- Altura mínima del botón `5.5rem`. `--dock-bar` cubre botón más padding. El `body` reserva `--dock-h`.
- Sin FAB circular.
- Telegram / WhatsApp funcionan sin JavaScript.

Desde `53.75rem` los mismos destinos van en `CtaGroup`, en `CloseCta` justo después del hero y en el cierre de página (`TrialBand`).

## Movimiento

Permitido, y nada más:

- Reveal al entrar en viewport: `rise-in` 420 ms, opacidad y `0.75rem` (`[data-reveal]` + `site-chrome.ts`).
- View transition de 160 ms al cambiar de idioma.
- Scroll suave en `html`.
- Hover y `:active` ya definidos en botones, tarjetas y dock.

Todo se anula con `prefers-reduced-motion: reduce`. Sin JavaScript el contenido se ve. No añadir GSAP, Lenis, Three.js ni Lottie salvo petición y cambio de este archivo.

## Accesibilidad

- Contraste AA como mínimo.
- Foco visible mostaza con anillo compañero navy.
- Menú móvil visible sin JavaScript. Con JS, la hamburguesa abre y cierra el panel.
- Menú móvil: `aria-expanded`, `aria-label` (el texto no se pinta), Escape cierra, Tab cicla botón y enlaces, el foco vuelve al botón.
- Cambio de idioma: botón de bandera con `aria-expanded`. Enlaces con `hreflang`. El script puede sustituir el documento; si falla, navegación normal.
- `lang` del `html` según locale.
- Objetivos táctiles del dock a altura de barra.

## Marca

- Wordmark: UNMUTED + «Language School», en HTML.
- Cabecera: paloma y destello recortados en `unmuted-dove.jpg`. El mark completo no se pinta junto al wordmark.
- Favicon raster en `public/`. No sustituir por el isotipo de otro repo.

## Fotos

Viven en `src/assets/photos/`. Alt y pies en i18n. La foto de Agustín, `team-agustin.jpg`, en home y en equipo. Las fotos de ambiente (terraza, balcón, escritorio, mesa) no se presentan como el aula ni como el equipo. No presentar imágenes generadas como el equipo o las clases.

## Copy

Tres idiomas: ucraniano, español de España, inglés. Hechos desde `CONTEXT.md` / `site.ts`. Precios con `formatLessonPrice`. La prueba de 30 minutos se muestra con `formatTrialPrice` (Gratis, Безкоштовно, Free). Sin superlativos sin respaldo. Sin reseñas inventadas.

Prosa:

- Párrafos con mayúscula y punto.
- Listas para hechos escaneables (precios, FAQ, formatos).
- El copy público nuevo evita el guion largo y las fórmulas de plantilla (rule `copy-anti-ia`).
- No reescribir el copy existente solo para SEO o para «parecer humano».

## Prohibido

Degradados decorativos, glass, sombras de plantilla, emojis en titulares, Inter/Geist, Lucide como sistema, bento, badges sobre el `h1`, orbes, reseñas falsas, Cal.com o dominio inventados, paleta o fotos de otros clientes.

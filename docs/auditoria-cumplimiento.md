# Auditoría de cumplimiento: UNMUTED Language School

Fecha de la línea base: 20 de diciembre de 2026.
Sitio en producción: `https://unmuted-school.vercel.app`.
URL principal / canónica de entrada: `https://unmuted-school.vercel.app/uk/`.
Proyecto Vercel: `unmuted-school` (`prj_cexIKcVs0nlJeeMDVe5On1VJ6Lir`).

Precedencia: ley española (LSSI-CE, RGPD, LOPDGDD) → `IGNORAR.md` / `DESIGN.md` → rules → skills → código.

Este informe no incluye NIF, NIE ni domicilio completo. Esos datos no viven en git.

Estados: cumple / parche / bloqueado humano.

Severidad: P0 (legal, indexación o acceso), P1 (incumple rule o WCAG), P2 (higiene o mejora).

## 0. Error local de terminal: `"astro" no se reconoce`

Evidencia (terminal del repo, 20 dic 2026):

```
> unmuted-school@0.1.0 dev
> astro dev
"astro" no se reconoce como un comando interno o externo,
programa o archivo por lotes ejecutable.
```

Causa: `package.json` define `"dev": "astro dev"`. npm busca el binario en `node_modules/.bin/astro.cmd`, no en el PATH global de Windows. Ese archivo solo existe después de `npm install` en la raíz del repo. El mensaje no es un fallo de Astro 7 ni del idioma del sitio. Lanzar `npm run dev` desde `src/` falla igual: npm sube al `package.json` raíz y sigue necesitando `node_modules/.bin`.

Solución: `npm install` en `c:\Users\Agust\Documents\Repositorios\unmuted-school`. Criterio: aparecen `node_modules/.bin/astro.cmd` y `node_modules/astro`; `npx astro --version` imprime 7.5.x. No instalar Astro global. Si sigue fallando, comprobar Node `>=22` y que la terminal esté en la raíz.

Tras `npm install` (195 paquetes) el binario local responde `astro v7.5.2`. Node de esta máquina: v24.18.0. Incidencia de entorno local, no de producción.

Scripts que dependen de ese binario: `dev`, `build`, `preview`, `astro`, y tras el parche `check` (`astro check`).

## 0b. URL principal y canonical (ucraniano)

Hechos:

- `src/data/site.ts`: `defaultLocale = 'uk'`.
- `astro.config.mjs`: `prefixDefaultLocale: true`, `redirectToDefaultLocale: true`. Prefijo obligatorio, también en ucraniano.
- `IGNORAR.md` y `README.md`: `/` redirige a `/uk/`.
- `BaseLayout.astro`: `hreflang="x-default"` apunta a la misma ruta en `uk`.
- Producción: `/` responde 200 con redirect a `/uk/`. Title `Redirecting to: /uk/`.

URL principal (entrada por defecto):

- Host real actual: `https://unmuted-school.vercel.app/uk/`
- Incorrecta hoy en HTML: `https://unmuted.invalid/uk/` (marcador; no es producción)
- Local: `http://localhost:4321/uk/` (dev) o el puerto de preview

Canonical cuando el host de build es `https://unmuted-school.vercel.app`:

- `/` no es página de contenido. Canonical de `/`: `https://unmuted-school.vercel.app/uk/`. Redirect inmediato a `/uk/`.
- Home ucraniana: `https://unmuted-school.vercel.app/uk/`
- Home española: `https://unmuted-school.vercel.app/es/`
- Home inglesa: `https://unmuted-school.vercel.app/en/`
- El resto: `https://unmuted-school.vercel.app/{locale}/{ruta}/` con barra final.
- `x-default` de cada ruta: la misma ruta en `uk`.
- 404: sin canonical de la home `uk`. `noindex`.

No se cambia el idioma por defecto a español.

## 1. Inventario

Guías: `CONTEXT.md`, `DESIGN.md`, `IGNORAR.md`, `README.md`.

Rules always-on: `contexto-negocio`, `anti-ia-vibecoded`, `copy-anti-ia`, `legal-no-demandas`, `seguridad-web`, `principios-generales`, `arquitectura-y-datos`, `inspiracion-y-skills`, `seo-ia-contenido`, `design/design-core`, `design/cursor-behavior-constraints`.

Rules con glob: `seo-geo` y el resto de `.cursor/rules/design/*`.

Skills de repo: `design-dna`, `genjutsu`, `seo-geo-aeo`, `accessibility-auditing`.

Skills de usuario usadas como criterio: `seguridad-webs-es`, Taste Skill, web-design-guidelines, image-to-code (sin rediseño).

Código: 44 archivos en `src/`, `astro.config.mjs`, `package.json`, `package-lock.json`, `public/`.

URLs públicas: 48 rutas con prefijo de locale (16 por idioma) más `/` y 404. El sitemap lista 46 URLs (incluye `/` y las 45 de locale; el 404 no entra). Matriz de unas 50 URLs contando raíz, 404, `security.txt`, robots, sitemaps y favicon.

## 2. Matriz de URLs (crawl de producción, 20 dic 2026)

Común a las 48 URLs de locale: HTTP 200, un h1, sin `<form>`, sin OG, sin JSON-LD, canonical con host `unmuted.invalid` y barra final. hreflang presente. Cabeceras: HSTS sí; CSP/XFO/nosniff/Referrer/Permissions no; `Access-Control-Allow-Origin: *`. Sin `Set-Cookie` en `/uk/`.

### Raíz, errores y ficheros

| URL | Status | lang | h1 / title | Canonical | Notas |
|---|---|---|---|---|---|
| `/` | 200 | (redirect) | Redirecting to: /uk/ | unmuted.invalid/uk/ | Refresh 2 s, noindex. Destino de negocio: `/uk/`. Host incorrecto. |
| `/es/no-existe/` | 404 | uk | Немає такої сторінки | unmuted.invalid/uk/ | 404 siempre uk. Dock Telegram. |
| `/.well-known/security.txt` | 404 | uk | 404 HTML | unmuted.invalid/uk/ | Falta security.txt. |
| `/robots.txt` | 200 | | | | Sitemap unmuted.invalid. |
| `/sitemap-index.xml` | 200 | | | | Apunta a sitemap-0.xml en unmuted.invalid. |
| `/sitemap-0.xml` | 200 | | | | 46 loc, todas unmuted.invalid. Incluye `/` y `/uk/`. |
| `/favicon.ico` | 200 | | | | Layout solo enlaza favicon.png. |
| `/uk` | 200 | uk | igual que /uk/ | unmuted.invalid/uk/ | Sin barra. Canonical de `/uk/` debe llevar barra. |

### Home

| URL | lang | h1 | Title | Notas |
|---|---|---|---|---|
| `/uk/` | uk | Мову треба використовувати | UNMUTED — іспанська та англійська для україномовних | URL principal. Meta con Kyiv. Hero 200 UAH. Lead 200 грн. Español con Христя y Agustín. CTA Telegram. |
| `/es/` | es | Un idioma se aprende usándolo | UNMUTED — español e inglés para hablantes de ucraniano | Meta Málaga, Madrid, online. Prueba 5 €. Grupo desde 8 €. CTA WhatsApp. |
| `/en/` | en | A language is learned by using it | UNMUTED — Spanish and English for Ukrainian speakers | Prueba 200 UAH. CTA WhatsApp. |

### Cursos

| URL | lang | h1 | Title |
|---|---|---|---|
| `/uk/cursos/` | uk | Курси | Курси UNMUTED |
| `/es/cursos/` | es | Cursos | Cursos UNMUTED |
| `/en/cursos/` | en | Courses | UNMUTED courses |
| `/uk/cursos/espanol/` | uk | Іспанська | Іспанська · UNMUTED |
| `/es/cursos/espanol/` | es | Español | Español · UNMUTED |
| `/en/cursos/espanol/` | en | Spanish | Spanish · UNMUTED |
| `/uk/cursos/english/` | uk | English | English · UNMUTED |
| `/es/cursos/english/` | es | Inglés | Inglés · UNMUTED |
| `/en/cursos/english/` | en | English | English · UNMUTED |
| `/uk/cursos/spanish-for-travel/` | uk | Spanish for Travel | Spanish for Travel · UNMUTED |
| `/es/cursos/spanish-for-travel/` | es | Spanish for Travel | Spanish for Travel · UNMUTED |
| `/en/cursos/spanish-for-travel/` | en | Spanish for Travel | Spanish for Travel · UNMUTED |
| `/uk/cursos/dele/` | uk | Підготовка до DELE | Підготовка до DELE · UNMUTED |
| `/es/cursos/dele/` | es | Preparación DELE | Preparación DELE · UNMUTED |
| `/en/cursos/dele/` | en | DELE preparation | DELE preparation · UNMUTED |

Fichas: niveles, formato y duración visibles. Foto DELE: `flags.jpg` (banderas y palmera, no foto de grupo).

### Método, equipo, precios

| URL | lang | h1 | Notas |
|---|---|---|---|
| `/uk/metodo/` | uk | Метод | Tres pasos. Copy publicado «не просто… а». |
| `/es/metodo/` | es | Método | Tres pasos. |
| `/en/metodo/` | en | Method | Tres pasos. |
| `/uk/equipo/` | uk | Команда | Cristina: Київ + онлайн · очно в Малазі. Bio C1 / cinco años. |
| `/es/equipo/` | es | Equipo | Cristina: Kyiv y online, presencial en Málaga. |
| `/en/equipo/` | en | Team | Ficha de Agustín visible (solo nombre). |
| `/uk/precios/` | uk | Ціни | Lead грн, cifras UAH. 700/450/350/200 y 600/400/350/200. Packs 10/15/20. |
| `/es/precios/` | es | Precios | 15/10/8/5 y 13/9/8/5. Nota NBU 20 dic 2026. |
| `/en/precios/` | en | Prices | UAH. Misma tabla que uk. |

### FAQ, contacto, recursos

| URL | lang | h1 | Notas |
|---|---|---|---|
| `/uk/faq/` | uk | Питання | Telegram @chrystynad a mano. |
| `/es/faq/` | es | Preguntas | WhatsApp +34 611 29 19 13 a mano. |
| `/en/faq/` | en | FAQ | WhatsApp a mano. |
| `/uk/contacto/` | uk | Контакт | Telegram principal. Sin form. Nota Cal.com. |
| `/es/contacto/` | es | Contacto | WhatsApp principal. Emails de ambos. |
| `/en/contacto/` | en | Contact | WhatsApp principal. Nota Cal.com. |
| `/uk/recursos/` | uk | Ресурси | Siete enlaces externos. |
| `/es/recursos/` | es | Recursos | Siete enlaces externos. |
| `/en/recursos/` | en | Resources | Siete enlaces externos. |

### Legales

| URL | Notas |
|---|---|
| `/uk/aviso-legal/` `/es/aviso-legal/` `/en/aviso-legal/` | Rótulo borrador. Nombres, Madrid, emails, actividad. Dice que NIF y domicilio no se publican. Menciona marcador de dominio. |
| `/uk/privacidad/` `/es/privacidad/` `/en/privacidad/` | Rótulo borrador. Afirma formulario visible en páginas uk. Derechos incompletos. Sin TikTok, base, plazos, AEPD, transferencias. |
| `/uk/cookies/` `/es/cookies/` `/en/cookies/` | Rótulo borrador. Sin banner. Sin cookies de ads/analytics. Cal.com no embebido. |

## 3. Cabeceras de producción

Observado en HTML, robots, sitemap, legales y 404:

- Presente: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- Presente: `Access-Control-Allow-Origin: *`.
- Ausente: `Content-Security-Policy`.
- Ausente: `X-Frame-Options` y `frame-ancestors`.
- Ausente: `X-Content-Type-Options`.
- Ausente: `Referrer-Policy`.
- Ausente: `Permissions-Policy`.
- Ausente: `Set-Cookie` en `/uk/`.

## 4. Contraste (WCAG, cálculo relativo)

- `ink` `#2a1c1a` sobre `cream` `#f7efe9`: 14.44. Cumple AA.
- `gray` `#6b5e5c` sobre `cream`: 5.47. Cumple AA.
- `gray` sobre `cream-2` `#efe4db`: 4.97. Cumple AA.
- `mustard` `#e8a820` sobre `navy` `#1a2f45`: 6.54. Cumple AA de texto. `DESIGN.md` reserva mostaza al foco.
- `cream` sobre `burgundy` `#5c1324`: 11.74. Cumple AA.
- `cream` sobre `navy`: 12.03. Cumple AA.
- `on-navy` `#e4d8cf` sobre `navy`: 9.78. Cumple AA.
- `ink` sobre `mustard`: 7.86. Cumple AA.
- Foco `mustard` sobre `cream`: 1.84. No llega a 3:1 de WCAG 1.4.11.
- `mustard` sobre `cream-2`: 1.67. Filete decorativo.
- `mustard` sobre `white` `#fffdfb`: 2.06.
- Anillo compañero `navy` sobre `cream`: 12.03. Cumple 1.4.11.

## 5. npm audit

`npm audit --omit=dev` (20 dic 2026): 4 vulnerabilidades moderate en `css-what` vía `css-select` → `svgo` → `astro`. El arreglo forzado propone bajar a Astro 5. No se ejecuta `npm audit fix --force`. El sitio es estático: el riesgo de runtime es bajo; el de build queda registrado.

Lockfile tras `npm install`: nombre raíz `unmuted-school`, alineado con `package.json`.

## 6. Hallazgos por ID

### P0

- P0-01. Canonical, hreflang, robots y sitemap usan `unmuted.invalid`. Norma: `seo-geo`, skill `seo-geo-aeo`. Evidencia: HTML de `/uk/`, `/robots.txt`, sitemap. Estado inicial: parche (`SITE_URL` de producción o host de Vercel en el build).
- P0-02. Aviso legal incompleto para LSSI art. 10: faltan NIF/NIE y domicilio de notificación. Evidencia: `src/data/legal.ts`, `/es/aviso-legal/`. Estado: parche de mecanismo + bloqueado humano para los valores.
- P0-03. Privacidad incompleta para RGPD arts. 13-14 y afirma un formulario que no existe. Evidencia: `legal.ts`, `/uk/privacidad/`. Estado: parche.
- P0-04. Páginas legales públicas con rótulo de borrador de repositorio. Evidencia: `legal.updated` en i18n. Estado: parche.
- P0-05. Faltan cabeceras de `seguridad-webs-es`. Evidencia: HEAD de producción. Estado: parche (`vercel.json`).
- P0-06. `security.txt` ausente. Evidencia: `/.well-known/security.txt` 404. Estado: parche.
- P0-07. Menú móvil inaccesible sin JavaScript. Evidencia: `Header.astro` panel `hidden`; CSS `.nav-panel { display: none }`. Estado: parche.
- P0-08. 404 siempre en ucraniano, también bajo `/es/`. Evidencia: `/es/no-existe/`. Estado: parche.

### P1

- P1-01. Foco mostaza sobre cream 1.84 (WCAG 1.4.11). Evidencia: `global.css` outline `--mustard`. Estado: parche (anillo compañero).
- P1-02. Logo y hero con `loading="lazy"`. Evidencia: HTML de `/uk/`. Estado: parche.
- P1-03. Sin OG/Twitter ni JSON-LD. Evidencia: `BaseLayout.astro`. Estado: parche.
- P1-04. Meta generator `Astro v7.5.2`. Estado: parche.
- P1-05. Nav móvil sin `aria-label` ni `aria-current`. Trap de Tab incompleto si el foco está fuera del botón y del panel. Estado: parche.
- P1-06. `#calcom` y `#contenido` sin `scroll-margin-top` bajo cabecera sticky. Estado: parche.
- P1-07. Icono `spark` (destello) en home, CloseCta y fallback de método. Norma: anti-IA 44. Estado: parche.
- P1-08. Franja izquierda mostaza en `.note`, `.close-cta`, `.channel-card.is-primary`. Norma: anti-IA 31. Estado: parche.
- P1-09. Mostaza usada fuera del foco (`stat-label`, filete, trial-card). Norma: `DESIGN.md`. Estado: parche.
- P1-10. Copy de formulario no usado y CSS `.form` huérfano. Norma: `ux-forms`, `legal-no-demandas` 6. Estado: parche.
- P1-11. Teléfonos, handles, packs y leads de precio duplicados fuera de `site.ts` / `formatLessonPrice`. Norma: DRY. Estado: parche.
- P1-12. Typo `Малазі`. Estado: parche.
- P1-13. Home afirma que Agustín imparte español. `CONTEXT.md` §8 no publica ese rol. Estado: parche de copy + bloqueo de confirmación.
- P1-14. `/` en producción: refresh 2 s. Estado: parche (redirect inmediato).
- P1-15. 404 con canonical de la home. Estado: parche (`noindex`, sin canonical de home).

### P2

- P2-01. Tablas de precio sin `caption`. Estado: parche.
- P2-02. Layout no enlaza `favicon.ico`. Estado: parche.
- P2-03. Lockfile con nombre `tremendous-telescope` en la línea base. Tras `npm install` el lock ya dice `unmuted-school`.
- P2-04. Sin `astro check` ni `.env.example`. Estado: parche.
- P2-05. `method.paragraphs` duplica `steps` y no se pinta. Estado: parche.
- P2-06. `unmuted-logo-v2.jpg` listado en CONTEXT y no usado en páginas. Estado: cumple (el mark sí se usa).
- P2-07. Titles con raya. Norma: `copy-anti-ia` no pide reescritura en bloque. Estado: cumple (se dejan).
- P2-08. Switch de idioma 40 px. WCAG 2.2 AA 2.5.8 pide 24 px. Estado: cumple.
- P2-09. Cuatro moderate de `css-what` en la cadena de Astro. Estado: registrado; sin force.
- P2-10. `Access-Control-Allow-Origin: *` en HTML estático. Estado: intentar anular; si es de plataforma, documentar.
- P2-11. `astro` ausente en PATH local hasta `npm install`. Estado: resuelto en esta máquina tras el install. Documentado en la sección 0.

### Bloqueado humano

- H-01. Valores reales de NIF, NIE y domicilio en `LEGAL_JSON` de Vercel Production.
- H-02. Dominio propio, DNS, SPF/DMARC.
- H-03. URL pública de Cal.com.
- H-04. Resend y formulario.
- H-05. Política de menores.
- H-06. Confirmar Kyiv en copy `uk` y ficha de equipo.
- H-07. Confirmar bio C1 / cinco años en España para CONTEXT §8.
- H-08. Confirmar si Agustín imparte español.
- H-09. `SITE_URL` en Vercel Production (`https://unmuted-school.vercel.app` hasta dominio propio).

## 7. Checklist legal-no-demandas (20)

1. Aviso legal en tres idiomas: existe; incompleto LSSI. Parche + H-01.
2. Condiciones: el aviso cubre titularidad. No hay contrato de academia. Cumple.
3. Reembolsos: no hay cobro en la web. Cumple (no se inventa política).
4. Cookies publicadas: sí, con rótulo borrador. Parche.
5. Banner: no hay cookies no esenciales en la respuesta de `/uk/`. Cumple si el QA de red se mantiene.
6. Formulario: no montado. Copy legal e i18n aún lo mencionan. Parche.
7. Minimización: contacto por canales. Parche al quitar el fantasma del form.
8. SDK de terceros: ninguno en HTML. Cumple.
9. Patrones oscuros: no vistos. Cumple.
10. Tarifas ocultas: precios en `/{locale}/precios/`. Cumple.
11. Reseñas falsas: no hay. Cumple.
12. Afirmaciones: C1/5 años, Agustín imparte, Kyiv. Parche parcial + H-06/H-07/H-08.
13. Accesibilidad de texto: alt e i18n presentes. Cumple en lo revisado.
14. Contraste de texto: AA en pares medidos. Foco 1.4.11: parche.
15. Teclado: menú con JS sí; sin JS no. Parche.
16. Responsables nombrados. NIF/domicilio fuera de git. Parche de mecanismo + H-01.
17. Menores: sin cuentas ni formulario. Política: H-05.
18. Newsletter: no hay. Cumple.
19. Fuentes Fontsource OFL. Fotos del proyecto. Cumple en código.
20. Derechos: emails sí; falta el resto del art. 13. Parche.

## 8. Checklist anti-IA (50)

1. Degradado morado-azul: no. Cumple.
2. Hero con degradado de texto: no. Cumple.
3. Emojis en titulares: no. Cumple.
4. Inter: no. Cumple.
5. Tarjetas con borde de color: borde `--line`. Cumple.
6. Glassmorphism: no. Cumple.
7. Modo oscuro de bajo contraste: no hay modo oscuro de página. Cumple.
8. Tres cajas con icono como único argumento: método y packs llevan datos reales. Cumple.
9. Badge encima del titular: hay kicker de texto; lo pide `DESIGN.md`. Cumple (gana DESIGN).
10. Lucide como sistema: no. SVG propios. Cumple.
11. shadcn: no. Cumple.
12. Fade-in extra: solo reveal de DESIGN. Cumple.
13. Botones que se desvanecen al hover: no. Cumple.
14. Espaciado: escala `--s1`…`--s7`. Cumple.
15. Em dash en copy nuevo: titles actuales con raya; no se reescriben en bloque. Cumple.
16. Copy de moda: no en lo revisado. Cumple.
17. Acentos serif cursiva: no. Cumple.
18. Haz de luz al cursor: no. Cumple.
19. Space Grotesk + Instrument Serif: no. Cumple.
20. Grano sobre degradado: no. Cumple.
21. Degradados duros: no. Cumple.
22. Lucide: no. Cumple.
23. Fondo blanco puro: fondo `--cream`. Cumple.
24. Arcoíris: no. Cumple.
25. Sombras de plantilla: no hay sombra proyectada genérica. Cumple.
26. Tres tarjetas vacías: no. Cumple.
27. Emojis: no. Cumple.
28. Liquid glass: no. Cumple.
29. Em dash: igual que 15. Cumple.
30. Inter/Geist/Space Grotesk: no. Cumple.
31. Franja de color a la izquierda: sí en note, close-cta, canal principal. Parche.
32. Testimonios falsos: no. Cumple.
33. Bento: no. Cumple.
34. Ventana de terminal: no. Cumple.
35. «No es X, es Y»: método `uk` usa «не просто… а». Copy publicado; no se reescribe salvo tocar la página. Cumple con nota.
36. Viñetas check: no. Cumple.
37. Tres tarifas inventadas: precios de `site.ts`. Cumple.
38. Fotos reales: sí. `flags.jpg` no es la foto de grupo prohibida. Cumple.
39. Radios fuera de tokens: radios 0 / sm / md. Cumple.
40. Morado y negro de plantilla: no. Cumple.
41. Estado de carga asíncrono: el swap de idioma no muestra spinner; si falla, navegación completa. P2 aceptable.
42. Orbes: no. Cumple.
43. Rejilla de puntos: no. Cumple.
44. Iconos de destello: `spark`. Parche.
45. Flechas animadas: icono `arrow` estático en tarjetas. Cumple.
46. Aviso legal: existe. Parche de contenido LSSI.
47. Privacidad: existe. Parche RGPD.
48. Hover fuera de lo definido: hover de DESIGN. Cumple.
49. Neón: no. Cumple.
50. Pastel ajeno: no. Cumple.

## 9. Rules always-on y de glob (síntesis)

- `contexto-negocio`: precios y canales salen de `site.ts`. Home y FAQ duplican cifras o teléfonos. Parche DRY. Kyiv y rol de Agustín: bloqueo.
- `copy-anti-ia`: no reescribir titles. Legales nuevos sin raya.
- `seguridad-web`: sin secretos en repo. Faltan cabeceras y `security.txt`. Parche.
- `principios-generales`: sin JS el menú falla. Canonical inventado de marcador en producción. Parche.
- `arquitectura-y-datos`: SSoT correcta; DRY incompleto. Parche.
- `inspiracion-y-skills`: no se añaden Lenis/GSAP/Three. Cumple.
- `seo-ia-contenido`: HTML en build, hreflang presente, host marcador. Parche SEO. Sin `llms.txt`.
- `design-core` / constraints: tokens y look de DESIGN. Mostaza fuera de foco. Parche.
- `seo-geo`: sitemap y robots al marcador. Sin schema. Parche.
- `accessibility-frontend`: skip, landmarks, foco mostaza. Fallos de menú, 404, 1.4.11. Parche.
- `ia-navigation`: `navPaths` estable. Recursos en pie. Cumple. 404 i18n: parche.
- `ui-layout`: wrap, breakpoints, dock. QA de 320 px en ejecución.
- `ux-writing`: 404 debe existir en el locale. Parche.
- `ux-flows`: Cal.com pendiente, sin URL inventada. Cumple.
- `ux-forms`: no hay form. Copy fantasma: parche.
- `design-quality-testing`: QA de tres locales en la fase final.

## 10. Skills

- `design-dna`: no se extrae look ajeno. Cumple.
- `genjutsu`: checklist anti-IA, tokens, CTA, i18n, a11y, hechos. Hallazgos P1 visuales arriba.
- `seo-geo-aeo` fases 1-10: indexabilidad rota por marcador; on-page titles/h1 presentes; schema ausente; FAQ visible; GEO con entidad y canales; NAP de calle omitido a propósito; medición sin Search Console. No se inventan CWV ni rankings.
- `accessibility-auditing`: skip, lang, dock, FAQ. Críticos: menú sin JS, 404, foco.
- `seguridad-webs-es`: cabeceras y `security.txt` pendientes. DNS bloqueado.
- web-design-guidelines: imágenes above-fold lazy; falta scroll-margin; skip y zoom OK.
- Taste / image-to-code: criterio; no rediseño.

## 11. Lo que ya cumple (no reabrir sin causa)

Tres idiomas con prefijo. Un `h1` en las vistas revisadas. Skip, `main#contenido`, footer. CTA Telegram en `uk` y WhatsApp en `es`/`en`. Cal.com solo como nota. Precios públicos. Sin reseñas. Sin URL de Cal.com inventada. Cookies sin banner, coherente con cero `Set-Cookie` en `/uk/`. HSTS de Vercel. `prefers-reduced-motion` anula reveal, hover y view transition. Telegram y WhatsApp funcionan sin JavaScript. Fuentes autoalojadas. Sin `set:html` salvo el JSON-LD que pide el parche, con `JSON.stringify`. Iconos `aria-hidden`. FAQ en `details`. Idioma por defecto `uk`. URL principal `/uk/`.

## 12. Cierre de parches

Fecha de cierre local: 20 de diciembre de 2026. Preview: `http://localhost:4323/` (4321 y 4322 ocupados). Este cierre no incluye NIF, NIE ni domicilio.

### Entorno

- `npm install` en la raíz: 195 paquetes. `npx astro --version`: 7.5.2. Node: v24.18.0.
- El error `"astro" no se reconoce` queda como incidencia local de la sección 0. Resuelto en esta máquina.
- `npm run check`: 0 errores. `check-legal` avisa de huecos LSSI y no falla (sin `STRICT_LEGAL=1`).
- `npm run build`: 45 HTML de locale (15 por idioma), más `/`, 404, robots y sitemap. El recuento 16 por idioma del plan incluía rutas que el sitio no publica; el inventario real es 15.
- `npm audit --omit=dev`: 4 moderate en `css-what`. Sin `npm audit fix --force`.

### IDs que pasan a cumple en local

P0-03, P0-04, P0-06 (fichero en `dist` y preview 200), P0-07, P0-08.
P1-01 a P1-12, P1-14, P1-15.
P2-01 a P2-05, P2-11.

Notas:

- P0-01: el HTML local sigue el marcador `https://unmuted.invalid` porque el preview no define `SITE_URL`. Canonical de `/` y de `/uk/` termina en `/uk/`. `x-default` apunta a `uk`. En Vercel Production, `astro.config.mjs` usa `https://unmuted-school.vercel.app` si falta `SITE_URL`. El host real de canonical en vivo queda pendiente de deploy.
- P0-02: el aviso ya tiene la estructura LSSI. Los valores siguen el hueco interno «pendiente de carga en el entorno de publicación». H-01 abierto.
- P0-05: `vercel.json` está en el repo. El preview de Astro no aplica esas cabeceras. CSP `script-src` incluye el hash `sha256-sJ0YlSdimOfVVevmI0X00bswT1Z6sDnAlP1E6nGh+xE=` del JSON-LD. Comprobación en vivo: tras deploy.
- P1-13: el lead dice que Agustín forma parte del equipo. H-08 sigue abierto.
- P2-10: `vercel.json` no añade ACAO. Si Vercel sigue enviando `*`, se documenta tras el crawl de producción.

### QA local (preview 4323)

1. `/` acaba en `/uk/` con refresh 0. Canonical de `/`: `https://unmuted.invalid/uk/`.
2. `/uk/` URL principal. Home `es` y `en` correctas. CTA Telegram en `uk`, WhatsApp en `es`/`en`.
3. Ficha `/es/cursos/espanol/`, precios `uk` (captions, 700/450/350/200 y 600/400/350/200 UAH, sin `грн`), FAQ `en` con teléfono interpolado, contacto `es` sin form, recursos `uk` con siete enlaces, legales `es`.
4. Aviso legal local: huecos internos, sin NIF real. Privacidad: «No hay formulario». Cookies: sin banner. `document.cookie` vacío en `/uk/`.
5. 404 `/es/no-existe/` y `/en/no-existe/`: `noindex`, sin canonical, h1 y chrome del locale. Dock WhatsApp en `es`/`en`.
6. Viewport 375: dock visible, menú, Escape restaura foco, trap de Tab en el panel.
7. Viewport 1280: nav de escritorio `flex`, botón de menú oculto, dock oculto.
8. Sin `html.js` a 375: panel visible; Telegram en `uk` y WhatsApp en `es`. El HTML estático ya incluye esos enlaces.
9. Skip visible sobre cream con anillo mostaza + navy. El visor de Cursor no da `document.hasFocus()`; el estado `:focus-visible` se forzó por CDP para medir el anillo.
10. `prefers-reduced-motion: reduce`: reveal con opacidad 1 y transform none.
11. Dist: OG, JSON-LD con URL `https://unmuted-school.vercel.app/uk/`, sin generator, hero y logo eager, `favicon.ico` y `png`, `security.txt` presente.

### Sigue bloqueado o pendiente de deploy

- H-01 a H-09.
- Crawl de producción (canonical de host real, CSP, ACAO, aviso con JSON, 404 en vivo): solo tras deploy con visto bueno. No hay push en esta ejecución.
- `STRICT_LEGAL=1` no se activa hasta que `LEGAL_JSON` esté en Vercel.

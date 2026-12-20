# Instrucciones para la IA

Lee este archivo entero antes de diseñar, programar o cambiar el sitio.

Es un encargo. Úsalo en diseño, código, copy y legal. Si un punto no aplica, dilo y no lo fuerces. Si choca con la ley española o europea (RGPD, LOPDGDD, LSSI-CE), gana la ley.

Lee también `CONTEXT.md` y `DESIGN.md`. No inventes datos, reseñas, precios, dominio, URL de Cal.com ni afirmaciones.

Precedencia: ley ES → este archivo / `DESIGN.md` → rules en `.cursor/rules/` → skills → código.

---

## Este proyecto

- **Stack:** Astro 7 + TypeScript. Sitio estático. Node `>=22`.
- **Negocio:** UNMUTED Language School. Español e inglés para hablantes de ucraniano. Madrid, Málaga y online.
- **Idiomas:** `uk` (defecto), `es`, `en`. Prefijo obligatorio. `/` redirige a `/uk/`.
- **Fuente de verdad:** `CONTEXT.md`, `src/data/site.ts`, `src/data/legal.ts`, `src/i18n/`.
- **Look:** solo este `DESIGN.md` y `src/styles/tokens.css`.
- **CTA:** Telegram en `uk`, WhatsApp en `es`/`en`. Cal.com pendiente.
- **Arranque:** `npm install` en la raíz y `npm run dev`. Si Windows dice que `astro` no se reconoce, falta ese install. No instalar Astro global.

---

## Legal (fase 1)

Checklist recortado a lo que aplica hoy. Detalle: `.cursor/rules/legal-no-demandas.mdc`.

1. Aviso legal publicado en los tres idiomas.
2. Política de privacidad publicada.
3. Política de cookies publicada. Sin banner mientras no haya cookies no esenciales.
4. Sin checkout ni política de reembolsos inventada: el cobro no ocurre en la web.
5. Minimización: el contacto es Telegram, WhatsApp, Instagram o email. No recoger datos de más.
6. Sin analítica ni SDK de terceros en esta fase.
7. Sin patrones oscuros, tarifas ocultas, reseñas falsas ni afirmaciones sin respaldo.
8. Accesibilidad: texto, contraste, teclado.
9. Datos de responsables: nombres y Madrid. NIF, NIE y domicilio de notificación solo en `LEGAL_JSON` o `legal.local.json`, nunca en este repo público.
10. Fotos y fuentes con uso acordado (Fontsource OFL; fotos del proyecto).
11. Derechos de acceso y supresión: emails de `CONTEXT.md`.
12. Formulario: no montado mientras Resend no esté conectado. Si se activa, actualizar privacidad y cookies **antes** del envío, con validación en servidor.
13. Cal.com: no incrustar hasta URL pública confirmada. Entonces actualizar cookies.

Menores: no hay cuentas ni formulario. Si más adelante se recogen datos de menores, pedir consentimiento de edad.

---

## Arquitectura y datos

SOLID, DRY, KISS, YAGNI. Rule: `arquitectura-y-datos.mdc`.

- Una fuente de verdad: contacto y precios en `site.ts`, copy en i18n, legal en `legal.ts`.
- Sin cuentas, pagos, CMS ni API «por si acaso».
- Sin JavaScript se lee el sitio y se abren Telegram / WhatsApp.
- URLs legales estables bajo `/{locale}/`.

Este sitio no tiene base de datos. Si más adelante hay bajas o supresión, inactivar primero y solo suprimir si no hay base legal para conservar.

---

## Seguridad

- Secretos solo en `.env.local` o en el hosting. Nunca en git, `public/` ni chat.
- Variables previstas: `SITE_URL` y `LEGAL_JSON` (esta última solo en el hosting o en local, nunca en git).
- No servir auditorías, `.env` ni dumps en `public/`.
- Hosting: Vercel. Cabeceras en `vercel.json` (CSP, `frame-ancestors`, nosniff, Referrer-Policy, Permissions-Policy). HSTS lo pone Vercel. `/.well-known/security.txt` publicado.
- Formulario futuro: validación en servidor, honeypot, rate limit, escape HTML.

---

## Diseño y anti-IA

La paleta, tipo y movimiento están en `DESIGN.md`. Evitar plantilla / slop: rule `anti-ia-vibecoded.mdc`.

No copiar look, fotos ni copy de cerrajería, Ikaro, Los Ciruelos ni agustinmarquez.dev. Design DNA solo para ritmo y medidas.

Lenis, GSAP, Three.js o Lottie: no, salvo petición y cambio de `DESIGN.md`.

---

## SEO

Intención: escuela de idiomas / español e inglés para hablantes de ucraniano, Madrid · Málaga · online. Una intención primaria por URL. hreflang ya está en `BaseLayout`. Sin stuffing ni landings puerta por ciudad. Prosa: `seo-ia-contenido`. Auditorías: skill `seo-geo-aeo`.

El dominio marcador `unmuted.invalid` no debe tratarse como dominio de producción. Host temporal: `https://unmuted-school.vercel.app`. URL principal: `/uk/`.

---

## Skills de este repo

- Design DNA: `.cursor/skills/design-dna/`
- Genjutsu: `.cursor/skills/genjutsu/`
- SEO/GEO/AEO: `.cursor/skills/seo-geo-aeo/`
- Accesibilidad: `.cursor/skills/accessibility-auditing/`

Taste Skill, web-design-guidelines e image-to-code pueden estar como skills de usuario. Playwright es herramienta de QA futura: no está instalada en este paso.

Catálogos awesome-*: consultar y destilar. No volcar packs enteros.

---

## Contexto

Lee `CONTEXT.md` antes de diseñar o de inventar un dato.

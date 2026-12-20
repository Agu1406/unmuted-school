# Contexto del negocio: UNMUTED Language School

Datos reales del sitio. Fuentes de código: `src/data/site.ts`, `src/data/legal.ts`, `src/i18n/{uk,es,en}.ts`, `src/lib/prices.ts`. No inventar fuera de esta ficha.

---

## 1. Identidad

| Campo | Valor |
|-------|--------|
| Nombre comercial | UNMUTED Language School |
| Nombre corto | UNMUTED |
| Tagline (copy) | Language School |
| Claim / frase hero (es) | Un idioma se aprende usándolo |
| Descripción (SEO, es) | Escuela UNMUTED: español e inglés de cero a B2+ y DELE. Clases en Málaga, Madrid y online. |
| Idiomas del sitio | `uk` (por defecto), `es`, `en` |
| Dominio propio | No comprado |
| Host temporal de producción | `https://unmuted-school.vercel.app` |
| URL principal | `https://unmuted-school.vercel.app/uk/` |
| Build local | `SITE_URL` o el marcador `https://unmuted.invalid` |

La home en ucraniano menciona también Kyiv en la meta description. El pie de página publica: Madrid · Málaga · online.

## 2. Contacto

| Campo | Valor |
|-------|--------|
| Canal principal `uk` | Telegram `@chrystynad` · https://t.me/chrystynad |
| Canal principal `es` / `en` | WhatsApp +34 611 29 19 13 · https://wa.me/34611291913 |
| Email Agustín | agustin6041@outlook.es |
| Email Cristina | storonskakhrystyna@gmail.com |
| Instagram | `@unmuted.school` · https://www.instagram.com/unmuted.school/ |
| TikTok | `@laprofecristy23` · https://www.tiktok.com/@laprofecristy23 |
| Reserva Cal.com | `contacts.calcomUrl` es `null`. El CTA secundario lleva a `/{locale}/contacto/#calcom`. No inventar URL ni embed. |

## 3. Dirección

| Campo | Valor |
|-------|--------|
| Lugar a efectos del sitio | Madrid, España |
| Clases | Online y presencial en Málaga y Madrid |
| Domicilio completo | No se publica en este repositorio |
| Lat / Lng / Maps | No publicados |

## 4. Horario

No publicado. El contacto es por Telegram o WhatsApp. Cal.com queda pendiente.

## 5. Legal (LSSI)

| Campo | Valor |
|-------|--------|
| Responsables | Agustin Antonio Marquez Piña y Storonska Khrystyna |
| NIF / NIE | No se publican en este repositorio |
| Emails | Los de la sección Contacto |
| Domicilio | Madrid, España (sin calle ni código postal) |
| Actividad | Enseñanza de idiomas, online y presencial en Málaga y Madrid |
| Páginas | `/{locale}/aviso-legal/`, `/{locale}/privacidad/`, `/{locale}/cookies/` |
| Cookies | Sin analítica ni publicidad. Sin banner: no hay cookies no esenciales en la visita normal. El idioma elegido se guarda en localStorage (`unmuted-locale`). |

Textos legales: `src/data/legal.ts`. El README y el aviso legal piden no publicar NIF, NIE ni domicilio completo.

## 6. Servicios / oferta

Precios canónicos en grivnas (`prices` en `site.ts`). En `es` la UI convierte a euros con el tipo oficial del Banco Nacional de Ucrania del 20 de diciembre de 2026 (1 € = 48,4295 ₴) y redondeo al euro superior (`src/lib/prices.ts`). En `uk` y `en` se muestran UAH.

| Curso | Niveles | Formatos | Duración |
|-------|---------|----------|----------|
| Español (`espanol`) | A0–B2+ | Individual, pareja, grupo | 60 min |
| Inglés (`english`) | Según nivel | Individual, pareja, grupo | 60 min |
| Spanish for Travel | Según nivel | Individual, grupo | Según programa |
| Preparación DELE | Nivel objetivo | Individual | Según programa |

Confirmado por el titular, todavía sin precio, edad ni duración publicados: niveles C1 y C2, DELE A2 para la nacionalidad, test de nivel, certificado de la escuela, clases para menores, español para empresas, clases grabadas y preparación SIELE. No crear fichas ni tarifas de estos puntos hasta tener esos datos. El formulario de la web lo envía un adulto.

| Formato | Español (UAH) | Inglés (UAH) |
|---------|---------------|--------------|
| Individual / hora | 700 | 600 |
| Pareja / hora, por persona | 450 | 400 |
| Grupo hasta 4 / hora, por persona | 350 | 350 |
| Prueba 30 min | Gratis | Gratis |

Packs de pago adelantado: 4 clases (2 semanas) 10 %, 8 clases (1 mes) 15 %, 24 clases (3 meses) 20 %. Grupo máximo: 4. Materiales: los da la escuela. Hay opción de clases con hablante nativo de español (FAQ).

## 7. Navegación

Prefijo de idioma obligatorio. Raíz `/` usa la preferencia de `localStorage` o `/uk/`. Una URL con prefijo no se reescribe.

| Ruta | Contenido |
|------|-----------|
| `/{locale}/` | Inicio |
| `/{locale}/cursos/` | Catálogo |
| `/{locale}/cursos/{slug}/` | Ficha de curso |
| `/{locale}/metodo/` | Método |
| `/{locale}/equipo/` | Equipo |
| `/{locale}/precios/` | Precios |
| `/{locale}/faq/` | Preguntas |
| `/{locale}/contacto/` | Contacto |
| `/{locale}/recursos/` | Recursos externos |
| `/{locale}/aviso-legal/` | Aviso legal |
| `/{locale}/privacidad/` | Privacidad |
| `/{locale}/cookies/` | Cookies |

Nav principal (`navPaths`): inicio, cursos, método, equipo, precios, FAQ, contacto. Recursos no está en esa lista.

## 8. Afirmaciones permitidas

Solo lo verificable en código o copy publicado.

| Afirmación | Fuente |
|------------|--------|
| Español e inglés de cero a B2+ y DELE | Copy home / cursos |
| Conversación desde las primeras clases | Método |
| Grupos de hasta 4 | `prices.groupMax` |
| Clase habitual 60 min; prueba 30 min | `prices` |
| Materiales incluidos | Método / FAQ |
| Cristina: fundadora y profesora de español; puente en ucraniano | `team.cristina` |
| Agustín forma parte del equipo; inglés C2 | Página equipo. Enlace a https://agustinmarquez.dev. No publicar que imparte el curso de inglés ni que es el hablante nativo. |
| Clases en Málaga, Madrid y online | Copy home `es`/`en` y aviso legal |
| Precios públicos | `site.ts` + página de precios |

No publicar reseñas, cifras de alumnos, rankings ni un dominio o enlace de Cal.com inventados.

## 9. Medios

| Qué | Dónde | Notas |
|-----|--------|--------|
| Fotos públicas | `src/assets/photos/` | Nombres en inglés |
| Foto de Agustín | `team-agustin.jpg` | Home y página de equipo |
| Foto de grupo con banderas | No se publica | README |
| Logo | `src/assets/unmuted-logo-v2-mark.jpg`, `unmuted-logo-v2.jpg`, `unmuted-dove.jpg` | Cabecera usa la paloma recortada y el wordmark en HTML |
| Favicon | `public/favicon.ico`, `favicon.png`, `favicon-32.png` | |

## 10. Marcadores de fase 1

- Dominio propio no comprado. Host temporal de producción: `https://unmuted-school.vercel.app`. URL principal: `https://unmuted-school.vercel.app/uk/`. El marcador `unmuted.invalid` queda para el build local sin `SITE_URL`.
- Cal.com: nota en contacto, sin iframe.
- Formulario: `TrialForm` al final de las páginas de contenido y, desde `53.75rem`, también en el hero de la home. Visible aunque el envío no esté configurado. Si faltan `RESEND_API_KEY` o `CONTACT_TO`, el `POST` a `/api/contacto/` responde 503 y pide escribir por WhatsApp o Telegram. La clave no entra en git ni en el chat.
- LSSI: NIF, NIE y domicilio de notificación se cargan con `LEGAL_JSON` en Vercel o `src/data/legal.local.json` en local. Nunca en git.
- Páginas prerenderizadas. El endpoint del formulario usa el adapter de Vercel y `prerender = false`.

## 11. Cómo corre

```bash
npm install
npm run dev
```

La terminal debe estar en la raíz del repo. `npm run dev` usa el binario local `node_modules/.bin/astro`. Si Windows dice que `astro` no se reconoce, falta `npm install`. No instalar Astro global.

Build: `npm run build`. Preview: `npm run preview`. Check: `npm run check`. Node `>=22`.

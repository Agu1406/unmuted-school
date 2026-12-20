---
name: seo-geo-aeo
description: Audita y mejora visibilidad en buscadores (SEO), respuestas de IA (GEO) y snippets/PAA (AEO) del sitio trilingüe UNMUTED. Usar en auditorías SEO/GEO, schema o copy on-page.
---

# SEO + GEO + AEO (UNMUTED)

Adaptado de [Mukiria/seo-geo-aeo](https://github.com/Mukiria/seo-geo-aeo) y de skills de repos hermanos. Precedencia: ley ES → `IGNORAR.md` / `DESIGN.md` → `seo-ia-contenido` / `seo-geo` → este skill.

## Este repo

- Stack: Astro 7 estático bajo `src/`.
- SSoT: `src/data/site.ts`, `CONTEXT.md`, `src/i18n/`.
- Canonical y hreflang: `src/layouts/BaseLayout.astro`.
- Sitemap: `@astrojs/sitemap`. Robots: `src/pages/robots.txt.ts`.
- URLs: `/{locale}/` y secciones de `CONTEXT.md`. Locales `uk`, `es`, `en`. URL principal: `/uk/`.
- Host temporal de producción: `https://unmuted-school.vercel.app`. Marcador local: `https://unmuted.invalid` hasta `SITE_URL`.
- Look: `DESIGN.md`. Sin landings de barrio.
- No instalar packs SEO masivos.
- `llms.txt`: opcional; Google no lo usa para ranking.

## Ground rules

1. Separar observado vs inferido. Citar archivos y URLs.
2. No fabricar rankings, tráfico, volúmenes ni CWV.
3. Sin garantías de posición o cita en IA.
4. Prioridad: indexabilidad → intención → schema / enlazado.
5. Prohibido: stuffing, doorways por ciudad, reseñas falsas.
6. No tratar `unmuted.invalid` como producción.

## Workflow

- Pedido corto / una URL: title, description, h1, hreflang, FAQ; resumen + top hallazgos.
- Auditoría completa: fases 1→10 solo si se pide.
- Solo copy: prosa de `seo-ia-contenido` en el idioma de la URL.

### Fases

1. Intake: marcador de dominio, audiencia ucraniana / hispana / inglesa, oferta de cursos.
2. Crawl: HTML del build, robots, sitemap, canonical, hreflang, x-default `uk`.
3. Rendimiento: medir; no estimar.
4. On-page: title, description, un h1, primer párrafo, alt, enlaces internos.
5. Intención: una primaria por URL. Home `es`: español e inglés para hablantes de ucraniano, Málaga, Madrid, online.
6. Schema: solo hechos visibles. Sin rating falso. Sin calle inventada.
7. AEO: FAQ visible; respuesta clara al inicio.
8. GEO: entidad UNMUTED, canales, ciudades publicadas.
9. Off-page: Instagram / TikTok reales. Sin redes de links.
10. Medición: cuando exista dominio y Search Console.

## Checklist Astro

1. Title/description desde i18n, coherentes con la página.
2. Un `h1`. HTML con contenido (SSG).
3. hreflang de los tres locales + x-default.
4. Sitemap incluye rutas indexables.
5. `robots.txt` y canonical usan el `site` de Astro.
6. FAQ visible antes que cualquier schema.
7. Precios y canales = `site.ts`.

## Prompt library

Ver [prompts.md](prompts.md).

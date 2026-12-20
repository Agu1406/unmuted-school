# Prompt library (SEO / GEO / AEO)

Companion de [SKILL.md](SKILL.md). Hechos desde `src/data/site.ts`, `src/i18n/` y `CONTEXT.md`.

### Auditoría rápida

```
Audita {URL} de UNMUTED Language School. Comprueba indexabilidad, title, meta description, H1, hreflang y FAQ visible.
Intención: español e inglés para hablantes de ucraniano; Madrid, Málaga y online.
No inventes métricas. El dominio puede ser el marcador unmuted.invalid.
Devuelve: resumen 3 frases, tabla top 5-8 (Issue | Evidence | Impact | Fix), checklist.
```

### Title y meta

```
Escribe 3 titles (máx. 60) y 3 meta descriptions (140-160) para {ruta} en locale {uk|es|en}.
Hechos desde CONTEXT.md e i18n. Sin stuffing. Marca el par recomendado.
```

### FAQ AEO

```
A partir de las FAQ de src/i18n/{locale}.ts, reescribe respuestas con la idea principal en la primera frase.
Sin inventar precios ni canales fuera de site.ts.
```

### Schema review

```
Revisa si hay JSON-LD en {URL} contra el HTML visible. Si no hay schema, dilo. No inventes Offer ni aggregateRating ni una calle.
```

### Prompts GEO (manuales, fijos)

1. Escuela de español para ucranianos en Madrid
2. Clases de español online para hablantes de ucraniano
3. Ukrainian speakers Spanish classes Malaga
4. Підготовка до DELE іспанська для українців
5. UNMUTED Language School precios clase de prueba

No medido por defecto: rankings, tráfico, CWV.

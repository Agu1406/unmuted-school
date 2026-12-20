# UNMUTED Language School

Sitio estático de la fase 1: Astro + TypeScript, idiomas `uk` (por defecto), `es` y `en`. Node `>=22`.

## Desarrollo

```bash
npm install
npm run dev
```

La raíz `/` redirige a `/uk/`. URL principal de producción: `https://unmuted-school.vercel.app/uk/`.

Si `npm run dev` responde que `astro` no se reconoce, ejecuta `npm install` en la raíz del repo. El script usa el binario local, no una instalación global.

Build: `npm run build`. Preview: `npm run preview`. Check: `npm run check`.

## Guías del repo

- [CONTEXT.md](CONTEXT.md): datos del negocio, contacto, precios y marcadores.
- [DESIGN.md](DESIGN.md): paleta, tipo, CTAs y movimiento.
- [IGNORAR.md](IGNORAR.md): encargo para la IA (legal, arquitectura, SEO).
- Rules y skills: `.cursor/rules/` y `.cursor/skills/`.

## Marcadores

- **Dominio propio:** no está comprado. Host temporal: `https://unmuted-school.vercel.app`. URL principal: `/uk/`. El build local usa `SITE_URL` o el marcador `https://unmuted.invalid`.
- **Cal.com:** la URL pública no está confirmada. El CTA secundario lleva a la nota de contacto, no a una reserva inventada.
- **Formulario:** no montado. El contacto usa Telegram en ucraniano y WhatsApp en español e inglés. Resend se conectará más adelante. No hay claves API en el repo.
- **LSSI:** NIF, NIE y domicilio de notificación van en `LEGAL_JSON` (Vercel) o `src/data/legal.local.json` (local). No se suben a git.

## Fotos

Las fotos públicas están en `src/assets/photos/`, con nombres en inglés. La foto de Agustín solo aparece en la página de equipo. No se publica la foto de grupo con banderas.

## Legal

Responsables: Agustin Antonio Marquez Piña y Storonska Khrystyna, Madrid. Sin NIF, NIE ni domicilio completo.

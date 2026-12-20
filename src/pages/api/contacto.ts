import type { APIRoute } from 'astro';
import { courses, isLocale, localePath, type Locale } from '../../data/site';
import { t } from '../../i18n';
import { consumeContactSlot } from '../../lib/contact-rate';
import { escapeHtml } from '../../lib/html';
import { mailConfig, sendContactMail } from '../../lib/mail';

export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 80;
const MAX_MESSAGE = 2000;

function wantsHtml(request: Request): boolean {
  const accept = request.headers.get('accept') ?? '';
  return accept.includes('text/html') && !accept.includes('application/json');
}

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function redirect(locale: Locale, query: string) {
  return new Response(null, {
    status: 303,
    headers: { Location: `${localePath(locale, 'contacto/')}?${query}` },
  });
}

function reply(
  request: Request,
  locale: Locale,
  body: Record<string, unknown>,
  status: number,
  query: string,
) {
  if (wantsHtml(request)) return redirect(locale, query);
  return json(body, status);
}

function clientIp(request: Request, fallback: string): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || fallback || 'unknown';
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, message: 'Datos inválidos.' }, 400);
  }

  const localeValue = String(form.get('locale') || 'uk');
  const locale: Locale = isLocale(localeValue) ? localeValue : 'uk';
  const copy = t(locale).form;

  const honeypot = String(form.get('website') || '').trim();
  if (honeypot) {
    return reply(request, locale, { ok: true }, 200, 'enviado=1');
  }

  if (!consumeContactSlot(clientIp(request, clientAddress))) {
    return reply(request, locale, { ok: false, message: copy.rate }, 429, 'error=rate');
  }

  const name = String(form.get('name') || '').trim();
  const email = String(form.get('email') || '').trim();
  const course = String(form.get('course') || '').trim();
  const message = String(form.get('message') || '').trim();
  const privacy = String(form.get('privacy') || '');
  const adult = String(form.get('adult') || '');

  if (privacy !== '1' || adult !== '1') {
    return reply(request, locale, { ok: false, message: copy.consent }, 400, 'error=consent');
  }
  if (!name || name.length > MAX_NAME) {
    return reply(request, locale, { ok: false, message: copy.nameError }, 400, 'error=name');
  }
  if (!EMAIL.test(email)) {
    return reply(request, locale, { ok: false, message: copy.emailError }, 400, 'error=email');
  }
  if (!courses.some((item) => item.slug === course)) {
    return reply(request, locale, { ok: false, message: copy.courseError }, 400, 'error=course');
  }
  if (!message || message.length > MAX_MESSAGE) {
    return reply(request, locale, { ok: false, message: copy.messageError }, 400, 'error=message');
  }

  if (!mailConfig().configured) {
    return reply(request, locale, { ok: false, message: copy.unconfigured }, 503, 'error=config');
  }

  const courseSlug = courses.find((item) => item.slug === course)?.slug;
  const courseName = courseSlug ? t(locale).courses.items[courseSlug].name : course;
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    course: escapeHtml(courseName),
    message: escapeHtml(message).replace(/\n/g, '<br>'),
  };

  try {
    await sendContactMail({
      subject: `UNMUTED · ${courseName}`,
      replyTo: email,
      text: `Nombre: ${name}\nCorreo: ${email}\nCurso: ${courseName}\n\n${message}`,
      html: `<p>Nombre: ${safe.name}</p><p>Correo: ${safe.email}</p><p>Curso: ${safe.course}</p><p>${safe.message}</p>`,
    });
  } catch {
    return reply(request, locale, { ok: false, message: copy.sendError }, 502, 'error=send');
  }

  return reply(request, locale, { ok: true, message: copy.sent }, 200, 'enviado=1');
};

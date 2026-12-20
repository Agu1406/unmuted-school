/**
 * Envío del formulario. Solo servidor.
 * Configurado si hay clave de Resend y buzón de destino.
 */
import { Resend } from 'resend';

function env(name: 'RESEND_API_KEY' | 'CONTACT_FROM' | 'CONTACT_TO'): string {
  const fromMeta = import.meta.env[name];
  if (typeof fromMeta === 'string' && fromMeta.trim()) return fromMeta.trim();
  const fromProcess = process.env[name];
  return typeof fromProcess === 'string' ? fromProcess.trim() : '';
}

export function mailConfig() {
  const to = env('CONTACT_TO');
  const from = env('CONTACT_FROM');
  const key = env('RESEND_API_KEY');
  const configured = Boolean(key && to);
  return { to, from, key, configured };
}

export async function sendContactMail(input: {
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}): Promise<void> {
  const { to, from, key, configured } = mailConfig();
  if (!configured) {
    const error = new Error('Correo no configurado') as Error & { code: string };
    error.code = 'MAIL_UNCONFIGURED';
    throw error;
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: from || `UNMUTED <${to}>`,
    to: [to],
    subject: input.subject,
    html: input.html,
    text: input.text,
    replyTo: input.replyTo,
  });

  if (error) {
    throw new Error(error.message || 'Resend rechazó el envío');
  }
}

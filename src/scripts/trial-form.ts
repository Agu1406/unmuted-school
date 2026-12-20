/**
 * Envío del formulario de clase de prueba.
 *
 * @author Agu1406
 * @since 20/12/2026
 * @version 1.0.0
 */

function formOf(target: EventTarget | null): HTMLFormElement | null {
  if (!(target instanceof HTMLFormElement)) return null;
  return target.matches('[data-trial-form]') ? target : null;
}

function feedbackOf(form: HTMLFormElement): HTMLElement | null {
  const node = form.querySelector('[data-trial-feedback]');
  return node instanceof HTMLElement ? node : null;
}

function setFeedback(form: HTMLFormElement, state: 'sending' | 'ok' | 'error', message: string): void {
  const feedback = feedbackOf(form);
  if (!feedback) return;
  feedback.dataset.state = state;
  feedback.textContent = message;
  feedback.focus();
}

async function onSubmit(event: SubmitEvent): Promise<void> {
  const form = formOf(event.target);
  if (!form) return;
  event.preventDefault();

  const sending = form.dataset.sending || '';
  const fallback = form.dataset.error || '';
  setFeedback(form, 'sending', sending);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    if (!response.ok || !data.ok) {
      setFeedback(form, 'error', data.message || fallback);
      return;
    }
    setFeedback(form, 'ok', data.message || form.dataset.sent || '');
    form.reset();
  } catch {
    setFeedback(form, 'error', fallback);
  }
}

export function paintQueryStatus(): void {
  const node = document.querySelector('[data-form-status]');
  if (!(node instanceof HTMLElement)) return;
  const params = new URLSearchParams(location.search);
  const error = params.get('error');
  const text =
    params.get('enviado') === '1'
      ? node.dataset.sent
      : error === 'config'
        ? node.dataset.config
        : error === 'rate'
          ? node.dataset.rate
          : error === 'consent'
            ? node.dataset.consent
            : error
              ? node.dataset.error
              : '';
  if (!text) {
    node.hidden = true;
    node.textContent = '';
    return;
  }
  node.hidden = false;
  node.setAttribute('role', params.get('enviado') === '1' ? 'status' : 'alert');
  node.textContent = text;
}

document.addEventListener('submit', (event) => {
  void onSubmit(event);
});

paintQueryStatus();

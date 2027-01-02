/**
 * Enquiry form on /start/.
 * Shows only the chosen path (the company path unless the link or the visitor
 * says otherwise), swaps the landing copy to match, checks the entry and sends
 * it with fetch.
 * Without this script the form still works: both groups show, the browser
 * posts the form and the server checks it.
 */
import {
  cleanSource,
  fieldError,
  fieldsByPath,
  isPath,
  messages,
  paths,
  submitLabels,
  thankYou,
  thankYouHeading,
  type EnquiryErrors,
  type EnquiryPath,
  type FieldDef,
} from '../config/enquiry';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Reply = { ok?: boolean; errors?: EnquiryErrors };
type Turnstile = {
  render: (target: HTMLElement, options: { sitekey: string }) => string;
  reset: (widgetId?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const TURNSTILE_FIELD = 'cf-turnstile-response';

const pathField: FieldDef = {
  key: 'path',
  label: '',
  type: 'radio',
  required: true,
  options: paths,
};

export function initEnquiryForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry-form]');
  if (!form) return;

  const groups = new Map<EnquiryPath, HTMLFieldSetElement>();
  for (const path of paths) {
    const group = form.querySelector<HTMLFieldSetElement>(
      `[data-path-group="${path}"]`,
    );
    if (group) groups.set(path, group);
  }
  const end = form.querySelector<HTMLElement>('[data-form-end]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const source = form.querySelector<HTMLInputElement>('input[name="source"]');
  if (groups.size !== paths.length || !end || !status || !button || !source)
    return;

  const wrapper = (key: string) =>
    form.querySelector<HTMLElement>(`[data-field="${key}"]`);
  const controls = (key: string) => [
    ...form.querySelectorAll<Control>(`[name="${key}"]`),
  ];
  const chosenPath = (): EnquiryPath | undefined => {
    const value = form.querySelector<HTMLInputElement>(
      'input[name="path"]:checked',
    )?.value;
    return isPath(value) ? value : undefined;
  };

  const readValue = (field: FieldDef): string | string[] => {
    const list = controls(field.key);
    if (field.type === 'checkboxes')
      return list
        .filter((item) => (item as HTMLInputElement).checked)
        .map((item) => item.value);
    if (field.type === 'radio' || field.type === 'consent')
      return (
        list.find((item) => (item as HTMLInputElement).checked)?.value ?? ''
      );
    return list[0]?.value.trim() ?? '';
  };

  /** Shows or clears the message under one field. */
  const setError = (field: FieldDef, message?: string) => {
    const box = wrapper(field.key);
    const line = box?.querySelector<HTMLElement>('.field-error');
    if (!box || !line) return;
    line.textContent = message ?? '';
    line.hidden = !message;
    const targets =
      field.type === 'radio' ? [box] : (controls(field.key) as HTMLElement[]);
    for (const target of targets) {
      if (message) target.setAttribute('aria-invalid', 'true');
      else target.removeAttribute('aria-invalid');
    }
  };

  const setRequired = (path: EnquiryPath, on: boolean) => {
    for (const field of fieldsByPath[path]) {
      if (!field.required) continue;
      if (field.type === 'checkboxes') continue; // "at least one" is checked here
      if (field.type === 'radio') {
        if (on) wrapper(field.key)?.setAttribute('aria-required', 'true');
        else wrapper(field.key)?.removeAttribute('aria-required');
      }
      for (const control of controls(field.key)) control.required = on;
    }
  };

  // Spam check (only when the page was built with a site key). The widget is
  // drawn the first time the end of the form is shown, never while hidden.
  const widget = form.querySelector<HTMLElement>('[data-turnstile]');
  let widgetId: string | undefined;
  let widgetWanted = false;
  const renderTurnstile = (triesLeft = 100) => {
    if (!widget || widgetId !== undefined) return;
    if (triesLeft === 100) {
      if (widgetWanted) return; // already waiting for the API
      widgetWanted = true;
    }
    try {
      if (window.turnstile) {
        widgetId = window.turnstile.render(widget, {
          sitekey: widget.dataset.sitekey ?? '',
        });
        return;
      }
    } catch {
      return; // blocked or broken: the submit handler says "didn't send"
    }
    if (triesLeft > 0)
      window.setTimeout(() => renderTurnstile(triesLeft - 1), 200);
    else widgetWanted = false; // gave up after 20 s; the next choice tries again
  };
  const resetTurnstile = () => {
    try {
      if (widgetId !== undefined) window.turnstile?.reset(widgetId);
    } catch {
      // A failed reset must not block a retry.
    }
  };

  const tabs = [
    ...document.querySelectorAll<HTMLButtonElement>('[data-path-tab]'),
  ];
  const applyPath = () => {
    const chosen = chosenPath();
    // The landing copy follows the path: see [data-landing] in landing.css.
    if (chosen) document.documentElement.dataset.path = chosen;
    for (const tab of tabs)
      tab.setAttribute('aria-pressed', String(tab.dataset.pathTab === chosen));
    button.textContent = chosen ? submitLabels[chosen] : submitLabels.fallback;
    for (const [path, group] of groups) {
      const active = path === chosen;
      group.hidden = !active;
      group.disabled = !active;
      setRequired(path, active);
    }
    end.hidden = !chosen;
    if (chosen) renderTurnstile();
  };

  // Link choices: /start/?src=ig&path=partner
  const params = new URLSearchParams(window.location.search);
  source.value = cleanSource(params.get('src'));
  const wanted = params.get('path');
  const choose = (path: EnquiryPath) => {
    const radio = form.querySelector<HTMLInputElement>(
      `input[name="path"][value="${path}"]`,
    );
    if (radio) radio.checked = true;
  };
  // A page restored from history may already have a choice: keep it.
  if (isPath(wanted)) choose(wanted);
  else if (!chosenPath()) choose('company');
  for (const tab of tabs)
    tab.addEventListener('click', () => {
      const path = tab.dataset.pathTab;
      if (!isPath(path)) return;
      choose(path);
      applyPath();
    });

  form.noValidate = true; // the messages below replace the browser's own
  form.classList.add('is-enhanced');
  for (const radio of controls('path')) radio.required = true;
  wrapper('path')?.setAttribute('aria-required', 'true');
  applyPath();

  const allFields = [pathField, ...paths.flatMap((path) => fieldsByPath[path])];
  form.addEventListener('change', (event) => {
    const name = (event.target as Control).name;
    if (name === 'path') applyPath();
    const field = allFields.find(({ key }) => key === name);
    if (!field) return;
    // A personal address on the company path is flagged on leaving the field.
    const early = field.companyEmailOnly
      ? fieldError(field, readValue(field))
      : undefined;
    setError(field, early === messages.companyEmail ? early : undefined);
  });
  form.addEventListener('input', (event) => {
    const name = (event.target as Control).name;
    const field = allFields.find(({ key }) => key === name);
    if (field && field.type !== 'radio' && field.type !== 'checkboxes')
      setError(field);
  });

  /** Shows the errors, moves focus to the first one. True when there are none. */
  const showErrors = (fields: readonly FieldDef[], errors: EnquiryErrors) => {
    let first: FieldDef | undefined;
    for (const field of fields) {
      const message = errors[field.key];
      setError(field, message);
      if (message && !first) first = field;
    }
    if (!first) return true;
    const label = first.key === 'path' ? '' : `${first.label}: `;
    status.textContent =
      first.type === 'consent'
        ? errors[first.key]
        : `${label}${errors[first.key]}`;
    controls(first.key)[0]?.focus();
    return false;
  };

  const showThanks = (path: EnquiryPath) => {
    const thanks = document.createElement('div');
    thanks.className = 'enquiry-thanks';
    thanks.tabIndex = -1;
    thanks.dataset.enquiryThanks = path;
    const heading = document.createElement('h2');
    heading.textContent = thankYouHeading;
    const text = document.createElement('p');
    text.textContent = thankYou[path];
    thanks.append(heading, text);
    form.replaceWith(thanks);
    thanks.focus();
  };

  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    status.textContent = '';

    const path = chosenPath();
    if (!path) {
      showErrors([pathField], { path: messages.choose });
      return;
    }
    const fields = fieldsByPath[path];
    const errors: EnquiryErrors = {};
    for (const field of fields) {
      const message = fieldError(field, readValue(field));
      if (message) errors[field.key] = message;
    }
    if (!showErrors(fields, errors)) return;

    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form))
      if (typeof value === 'string') body.append(key, value);

    // The spam check never loaded or has no answer yet: don't hang, say so.
    if (widget && !body.get(TURNSTILE_FIELD)) {
      status.textContent = messages.failed;
      return;
    }

    sending = true;
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      });
      const reply = (await response.json().catch(() => ({}))) as Reply;
      if (response.ok && reply.ok === true) {
        showThanks(path);
        return;
      }
      const known = fields.filter(({ key }) => reply.errors?.[key]);
      if (response.status === 400 && known.length > 0)
        showErrors(fields, reply.errors ?? {});
      else status.textContent = messages.failed;
    } catch {
      status.textContent = messages.failed;
    }
    sending = false;
    button.disabled = false;
    resetTurnstile();
  });
}

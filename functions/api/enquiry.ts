/**
 * Cloudflare Pages Function: POST /api/enquiry/
 * Checks an entry from the form on /start/ and passes it to the Google Apps
 * Script (ops/forms/apps-script.gs), which writes the Sheet row and the email.
 * Setup: ops/forms/SETUP.md. Nothing is stored here, and no entry content or
 * secret is ever logged.
 */
import {
  fieldsByPath,
  isPath,
  maxBodyBytes,
  messages,
  pathQuestion,
  thankYou,
  thankYouHeading,
  validateEnquiry,
  type EnquiryErrors,
} from '../../src/config/enquiry';

// Minimal types, so the project needs no Cloudflare types package.
type Env = {
  TURNSTILE_SECRET?: string;
  APPS_SCRIPT_URL?: string;
  FORM_SHARED_SECRET?: string;
};
type Context = { request: Request; env: Env };

const TURNSTILE_VERIFY =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TURNSTILE_FIELD = 'cf-turnstile-response';
const TRAP_FIELD = 'hp_field';
const FORM_URL = '/start/';
const BACK_HINT =
  "Use your browser's Back button to return to the form with your answers kept.";

const baseHeaders = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
};

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ] ?? char,
  );

/** A small self-contained page for people whose browser posted the form itself. */
function htmlPage(heading: string, lines: string[], ok: boolean): string {
  const footer = ok
    ? `<p><a href="${FORM_URL}">Back to the form</a></p>`
    : `<p>${escapeHtml(BACK_HINT)}</p>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(heading)} | Dataceam</title>
<style>
body{margin:0;padding:3rem 1.5rem;background:#f6f8fc;color:#44506a;font:17px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:36rem;margin:0 auto}
h1{margin:0 0 1rem;color:#0b1222;font-size:2rem;line-height:1.15}
p,li{margin:0 0 .75rem}
ul{padding-left:1.2rem}
a{color:#1d4ed8}
</style>
</head>
<body>
<main>
<h1>${escapeHtml(heading)}</h1>
${lines.join('\n')}
${footer}
</main>
</body>
</html>
`;
}

function wantsJson(request: Request): boolean {
  return (request.headers.get('Accept') ?? '').includes('application/json');
}

function reply(
  request: Request,
  status: number,
  json: Record<string, unknown>,
  heading: string,
  lines: string[],
): Response {
  if (wantsJson(request))
    return new Response(JSON.stringify(json), {
      status,
      headers: {
        ...baseHeaders,
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
  return new Response(htmlPage(heading, lines, status === 200), {
    status,
    headers: { ...baseHeaders, 'Content-Type': 'text/html; charset=utf-8' },
  });
}

const failed = (request: Request, status: number) =>
  reply(
    request,
    status,
    { ok: false, error: messages.failed },
    "That didn't send",
    [`<p>${escapeHtml(messages.failed)}</p>`],
  );

/** Field errors: labels and messages come from the config, never from the visitor. */
function invalid(
  request: Request,
  raw: Record<string, unknown>,
  errors: EnquiryErrors,
) {
  const path = typeof raw.path === 'string' ? raw.path : '';
  const fields = isPath(path) ? fieldsByPath[path] : [];
  const items = Object.entries(errors).map(([key, message]) => {
    const field = fields.find((item) => item.key === key);
    const name =
      key === 'path'
        ? pathQuestion
        : field && field.type !== 'consent'
          ? field.label
          : '';
    const label = !name
      ? ''
      : `${escapeHtml(name)}${name.endsWith('?') ? ' ' : ': '}`;
    return `<li>${label}${escapeHtml(message)}</li>`;
  });
  return reply(
    request,
    400,
    { ok: false, error: messages.failed, errors },
    'Please check your answers',
    [`<ul>${items.join('')}</ul>`],
  );
}

const isText = (value: unknown): value is string => typeof value === 'string';

/**
 * Reads a form-encoded or JSON body into an object with no prototype, so keys
 * such as __proto__ or constructor are ordinary, harmless keys. Repeated form
 * keys become lists. JSON values must be text or lists of text.
 */
export function parseBody(
  text: string,
  contentType: string,
): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = Object.create(null);
  if (contentType.includes('application/json')) {
    const data: unknown = JSON.parse(text);
    if (!data || typeof data !== 'object' || Array.isArray(data))
      throw new Error('bad body');
    for (const [key, value] of Object.entries(data)) {
      if (isText(value)) out[key] = value;
      else if (Array.isArray(value) && value.every(isText)) out[key] = value;
      else throw new Error('bad value');
    }
    return out;
  }
  for (const [key, value] of new URLSearchParams(text)) {
    const current = out[key];
    if (current === undefined) out[key] = value;
    else if (Array.isArray(current)) current.push(value);
    else out[key] = [current, value];
  }
  return out;
}

async function turnstilePasses(
  secret: string,
  token: string,
  request: Request,
): Promise<boolean> {
  try {
    const body = new URLSearchParams({ secret, response: token });
    const ip = request.headers.get('CF-Connecting-IP');
    if (ip) body.set('remoteip', ip);
    const response = await fetch(TURNSTILE_VERIFY, { method: 'POST', body });
    const result = (await response.json()) as { success?: unknown };
    return result.success === true;
  } catch {
    return false;
  }
}

export async function onRequestPost({
  request,
  env,
}: Context): Promise<Response> {
  const contentType = (request.headers.get('Content-Type') ?? '').toLowerCase();
  if (
    !contentType.includes('application/json') &&
    !contentType.includes('application/x-www-form-urlencoded')
  )
    return failed(request, 415);

  if (Number(request.headers.get('Content-Length') ?? 0) > maxBodyBytes)
    return failed(request, 413);

  let raw: Record<string, string | string[]>;
  try {
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > maxBodyBytes) return failed(request, 413);
    raw = parseBody(new TextDecoder().decode(bytes), contentType);
  } catch {
    return failed(request, 400);
  }

  // Trap field: people never see it, so anything in it is a bot.
  if (raw[TRAP_FIELD] !== undefined && raw[TRAP_FIELD] !== '')
    return failed(request, 400);

  const result = validateEnquiry(raw);
  if (!result.ok) return invalid(request, raw, result.errors);

  const endpoint = env.APPS_SCRIPT_URL?.trim();
  const sharedSecret = env.FORM_SHARED_SECRET?.trim();
  if (!endpoint || !sharedSecret) return failed(request, 503);

  const turnstileSecret = env.TURNSTILE_SECRET?.trim();
  if (turnstileSecret) {
    const token = raw[TURNSTILE_FIELD];
    if (typeof token !== 'string' || !token.trim() || token.length > 2048)
      return failed(request, 400);
    if (!(await turnstilePasses(turnstileSecret, token, request)))
      return failed(request, 400);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: sharedSecret,
        submittedAt: new Date().toISOString(),
        path: result.path,
        source: result.source,
        fields: result.fields,
      }),
    });
    const answer = (await response.json()) as { ok?: unknown };
    if (!response.ok || answer.ok !== true) return failed(request, 502);
  } catch {
    return failed(request, 502);
  }

  return reply(request, 200, { ok: true, path: result.path }, thankYouHeading, [
    `<p>${escapeHtml(thankYou[result.path])}</p>`,
  ]);
}

/** Every other method. */
export async function onRequest({ request }: Context): Promise<Response> {
  const response = failed(request, 405);
  response.headers.set('Allow', 'POST');
  return response;
}

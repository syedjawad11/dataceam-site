import { expect, test } from '@playwright/test';
import { onRequest, onRequestPost, parseBody } from '../functions/api/enquiry';
import {
  companyFields,
  messages,
  partnerFields,
  thankYou,
} from '../src/config/enquiry';

const URL_ = 'https://dataceam.com/api/enquiry/';
const UPSTREAM = 'https://script.example/exec';
const VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const env = { APPS_SCRIPT_URL: UPSTREAM, FORM_SHARED_SECRET: 'test-secret' };
const BACK_HINT =
  'Use your browser&#39;s Back button to return to the form with your answers kept.';

const company: Record<string, string | string[]> = {
  path: 'company',
  source: 'ig',
  hp_field: '',
  c_name: 'Ada Example',
  c_role: 'Owner or founder',
  c_email: 'ada@example.com',
  c_company: 'Example Ltd',
  c_website: 'example.com',
  c_country: 'Ireland',
  c_industry: 'Game studio',
  c_staff: '30 to 49',
  c_status: 'Running',
  c_years: 'Over 5',
  c_records: ['Documents', 'Support tickets'],
  c_ownership: 'The company',
  c_consent: 'yes',
  p_name: 'Wrong path',
  extra: 'junk',
};
const partner: Record<string, string | string[]> = {
  path: 'partner',
  source: 'evil<script>',
  p_name: 'Sam Example',
  p_email: 'sam@example.org',
  p_country: 'Germany',
  p_industries: 'Agency',
  p_reach: '6 to 20',
  p_in_mind: 'Not yet',
  p_consent: 'yes',
  c_company: 'Wrong path',
};

function formBody(data: Record<string, string | string[]>): string {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(data))
    for (const item of [value].flat()) body.append(key, item);
  return body.toString();
}

function post(
  data: Record<string, unknown> | string,
  { json = true, asJson = false, headers = {} } = {},
): Request {
  return new Request(URL_, {
    method: 'POST',
    headers: {
      'Content-Type': asJson
        ? 'application/json'
        : 'application/x-www-form-urlencoded',
      ...(json ? { Accept: 'application/json' } : {}),
      ...headers,
    },
    body:
      typeof data === 'string'
        ? data
        : asJson
          ? JSON.stringify(data)
          : formBody(data as Record<string, string | string[]>),
  });
}

type Call = { url: string; body: string };
const realFetch = globalThis.fetch;
let calls: Call[] = [];

/** Replaces fetch: records each call and answers by URL. */
function stubFetch(answers: Record<string, unknown> = {}) {
  calls = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, body: String(init?.body ?? '') });
    const answer =
      answers[url] ?? (url === VERIFY ? { success: true } : { ok: true });
    if (answer instanceof Error) throw answer;
    return new Response(JSON.stringify(answer), {
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;
}

test.beforeEach(() => stubFetch());
test.afterEach(() => {
  globalThis.fetch = realFetch;
});

const forwarded = () =>
  calls
    .filter(({ url }) => url === UPSTREAM)
    .map(({ body }) => JSON.parse(body));

test('forwards a valid company entry with only its own fields', async () => {
  const response = await onRequestPost({ request: post(company), env });
  expect(response.status).toBe(200);
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(await response.json()).toEqual({ ok: true, path: 'company' });

  expect(calls).toHaveLength(1);
  const [sent] = forwarded();
  expect(Object.keys(sent)).toEqual([
    'secret',
    'submittedAt',
    'path',
    'source',
    'fields',
  ]);
  expect(sent.secret).toBe('test-secret');
  expect(sent.path).toBe('company');
  expect(sent.source).toBe('ig');
  expect(new Date(sent.submittedAt).toISOString()).toBe(sent.submittedAt);
  expect(Object.keys(sent.fields)).toEqual(companyFields.map(({ key }) => key));
  expect(sent.fields.c_records).toEqual(['Documents', 'Support tickets']);
});

test('forwards a valid partner entry and forces the source', async () => {
  const response = await onRequestPost({ request: post(partner), env });
  expect(response.status).toBe(200);
  const [sent] = forwarded();
  expect(sent.path).toBe('partner');
  expect(sent.source).toBe('site');
  expect(Object.keys(sent.fields)).toEqual(partnerFields.map(({ key }) => key));
});

test('accepts a JSON body', async () => {
  const response = await onRequestPost({
    request: post(
      { ...partner, p_industries: ['Agency', 'Other'] },
      { asJson: true },
    ),
    env,
  });
  expect(response.status).toBe(200);
  expect(forwarded()[0].fields.p_industries).toEqual(['Agency', 'Other']);
});

test('refuses a filled trap field without calling anything', async () => {
  const response = await onRequestPost({
    request: post({ ...partner, hp_field: 'bot' }),
    env,
  });
  expect(response.status).toBe(400);
  expect(calls).toHaveLength(0);
});

test('refuses missing required fields with their messages', async () => {
  const response = await onRequestPost({
    request: post({ path: 'company' }),
    env,
  });
  expect(response.status).toBe(400);
  const body = await response.json();
  expect(body.ok).toBe(false);
  expect(body.errors.c_name).toBe(messages.required);
  expect(body.errors.c_consent).toBe(messages.consent);
  expect(calls).toHaveLength(0);
});

test('refuses consent that is not the tick box value', async () => {
  for (const consent of ['no', false]) {
    const response = await onRequestPost({
      request: post({ ...partner, p_consent: consent }, { asJson: true }),
      env,
    });
    expect(response.status).toBe(400);
  }
  expect(calls).toHaveLength(0);
});

test('refuses JSON values that are not text', async () => {
  for (const bad of [{ a: 1 }, 7, null, ['Agency', 2]]) {
    const response = await onRequestPost({
      request: post({ ...partner, p_notes: bad }, { asJson: true }),
      env,
    });
    expect(response.status).toBe(400);
  }
  for (const body of ['[]', '"text"', 'null', '{broken'])
    expect(
      (await onRequestPost({ request: post(body, { asJson: true }), env }))
        .status,
    ).toBe(400);
  expect(calls).toHaveLength(0);
});

test('treats __proto__ and constructor as harmless keys', async () => {
  const json = `{"__proto__":{"path":"partner","polluted":"yes"},"constructor":"x"}`;
  expect(() => parseBody(json, 'application/json')).toThrow();
  const parsed = parseBody(
    '{"__proto__":"x","constructor":"y","path":"partner"}',
    'application/json',
  );
  expect(Object.getPrototypeOf(parsed)).toBeNull();
  expect(Object.keys(parsed).sort()).toEqual([
    '__proto__',
    'constructor',
    'path',
  ]);
  const form = parseBody('__proto__=a&__proto__=b&toString=c', 'x');
  expect(Object.getPrototypeOf(form)).toBeNull();
  expect(form['__proto__']).toEqual(['a', 'b']);
  expect(({} as Record<string, unknown>).polluted).toBeUndefined();

  const response = await onRequestPost({
    request: post(
      `{"__proto__":"x","constructor":"y",${JSON.stringify(partner).slice(1)}`,
      { asJson: true },
    ),
    env,
  });
  expect(response.status).toBe(200);
  expect(Object.keys(forwarded()[0].fields)).toEqual(
    partnerFields.map(({ key }) => key),
  );
  expect(({} as Record<string, unknown>).polluted).toBeUndefined();
});

test('needs a spam-check token when a secret is set', async () => {
  const withSecret = { ...env, TURNSTILE_SECRET: 'ts-secret' };
  const none = await onRequestPost({ request: post(partner), env: withSecret });
  expect(none.status).toBe(400);
  expect(calls).toHaveLength(0);

  const ok = await onRequestPost({
    request: post({ ...partner, 'cf-turnstile-response': 'token-1' }),
    env: withSecret,
  });
  expect(ok.status).toBe(200);
  expect(calls.map(({ url }) => url)).toEqual([VERIFY, UPSTREAM]);
  const verify = new URLSearchParams(calls[0].body);
  expect(verify.get('secret')).toBe('ts-secret');
  expect(verify.get('response')).toBe('token-1');
  expect(calls[1].body).not.toContain('token-1');
  expect(calls[1].body).not.toContain('ts-secret');
});

test('refuses when the spam check says no', async () => {
  for (const answer of [{ success: false }, new Error('down')]) {
    stubFetch({ [VERIFY]: answer });
    const response = await onRequestPost({
      request: post({ ...partner, 'cf-turnstile-response': 'token-1' }),
      env: { ...env, TURNSTILE_SECRET: 'ts-secret' },
    });
    expect(response.status).toBe(400);
    expect(calls.map(({ url }) => url)).toEqual([VERIFY]);
  }
});

test('answers 502 when the script does not say ok', async () => {
  for (const answer of [{ ok: false }, { ok: 'true' }, {}, new Error('down')]) {
    stubFetch({ [UPSTREAM]: answer });
    const response = await onRequestPost({ request: post(partner), env });
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({
      ok: false,
      error: messages.failed,
    });
  }
});

test('answers 503 when the endpoint or the secret is not set', async () => {
  for (const partial of [
    { FORM_SHARED_SECRET: 'test-secret' },
    { APPS_SCRIPT_URL: UPSTREAM },
    {},
  ]) {
    const response = await onRequestPost({
      request: post(partner),
      env: partial,
    });
    expect(response.status).toBe(503);
  }
  expect(calls).toHaveLength(0);
});

test('answers 405 to every other method', async () => {
  for (const method of ['GET', 'PUT', 'DELETE']) {
    const response = await onRequest({
      request: new Request(URL_, { method }),
      env,
    });
    expect(response.status).toBe(405);
    expect(response.headers.get('Allow')).toBe('POST');
  }
  expect(calls).toHaveLength(0);
});

test('answers 413 to a body over 20 KB', async () => {
  const response = await onRequestPost({
    request: post({ ...partner, p_notes: 'a'.repeat(21000) }),
    env,
  });
  expect(response.status).toBe(413);
  expect(calls).toHaveLength(0);
});

test('a plain form post gets the thank-you page', async () => {
  const response = await onRequestPost({
    request: post(company, { json: false }),
    env,
  });
  expect(response.status).toBe(200);
  expect(response.headers.get('Content-Type')).toContain('text/html');
  const html = await response.text();
  expect(html).toContain('<h1>Thank you</h1>');
  expect(html).toContain(
    thankYou.company.replaceAll("'", '&#39;').replaceAll('"', '&quot;'),
  );
  expect(html).toContain('<a href="/start/">');
  expect(html).toContain('noindex');
  expect(html).not.toContain(BACK_HINT);
});

test('HTML error pages never echo what was typed', async () => {
  const attack = '<script>alert(1)</script>';
  const cases: [Record<string, string | string[]>, typeof env | object][] = [
    [{ ...partner, p_name: attack, p_email: attack, p_country: attack }, env],
    [{ path: attack, source: attack, [attack]: attack }, env],
    [{ ...partner, hp_field: attack }, env],
    [{ ...partner, p_notes: attack }, {}],
    [{ ...partner, p_notes: attack }, env], // succeeds: thank-you page
  ];
  for (const [data, usedEnv] of cases) {
    const response = await onRequestPost({
      request: post(data, { json: false }),
      env: usedEnv,
    });
    const html = await response.text();
    expect(response.headers.get('Content-Type')).toContain('text/html');
    expect(html).not.toContain('<script');
    expect(html).not.toContain('alert(1)');
    if (response.status !== 200) {
      expect(html).toContain(BACK_HINT);
      expect(html).not.toContain('href="/start/"');
    }
  }
});

test('the error page names the first question when no path was chosen', async () => {
  const response = await onRequestPost({
    request: post({ source: 'site' }, { json: false }),
    env,
  });
  expect(response.status).toBe(400);
  expect(await response.text()).toContain(
    '<li>Which describes you? Please choose one.</li>',
  );
});

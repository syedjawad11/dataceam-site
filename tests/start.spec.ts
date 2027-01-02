import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import {
  companyFields,
  limits,
  messages,
  partnerFields,
  thankYou,
  validateEnquiry,
} from '../src/config/enquiry';

const companyChoice = 'I have a company and want to license its data';
const partnerChoice = 'I want to refer companies';
const companyKeys = companyFields.map(({ key }) => key);
const partnerKeys = partnerFields.map(({ key }) => key);

const company = () => ({
  path: 'company',
  source: 'ig',
  c_name: '  Ada Example ',
  c_role: 'Owner or founder',
  c_email: 'ada@example.com',
  c_company: 'Example Ltd',
  c_website: 'example.com',
  c_country: 'Ireland',
  c_industry: 'Software or SaaS',
  c_staff: '30 to 49',
  c_status: 'Running',
  c_years: 'Over 5',
  c_records: ['Documents', 'Sales and CRM'],
  c_ownership: 'The company',
  c_consent: 'yes',
});

const partner = () => ({
  path: 'partner',
  source: 'x',
  p_name: 'Sam Example',
  p_email: 'sam@example.org',
  p_country: 'Germany',
  p_industries: 'Agency',
  p_reach: '6 to 20',
  p_in_mind: 'Not yet',
  p_consent: 'yes',
});

test.describe('validateEnquiry', () => {
  test('accepts a valid company entry and trims it', () => {
    const result = validateEnquiry(company());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.path).toBe('company');
    expect(result.source).toBe('ig');
    expect(result.fields.c_name).toBe('Ada Example');
    expect(result.fields.c_records).toEqual(['Documents', 'Sales and CRM']);
    expect(Object.keys(result.fields)).toEqual(companyKeys);
  });

  test('accepts a valid partner entry', () => {
    const result = validateEnquiry(partner());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.path).toBe('partner');
    expect(result.source).toBe('x');
    expect(result.fields.p_industries).toEqual(['Agency']);
    expect(Object.keys(result.fields)).toEqual(partnerKeys);
  });

  test('reports missing required fields with the right messages', () => {
    const result = validateEnquiry({ path: 'company' });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.c_name).toBe(messages.required);
    expect(result.errors.c_role).toBe(messages.choose);
    expect(result.errors.c_country).toBe(messages.choose);
    expect(result.errors.c_records).toBe(messages.tick);
    expect(result.errors.c_consent).toBe(messages.consent);
    expect(result.errors.c_instagram).toBeUndefined();
    expect(result.errors.c_notes).toBeUndefined();
  });

  test('refuses an unknown path', () => {
    for (const path of [undefined, '', 'expert', ['company', 'partner']]) {
      const result = validateEnquiry({ ...company(), path });
      if (Array.isArray(path)) continue; // first value wins: still valid
      expect(result).toEqual({ ok: false, errors: { path: messages.choose } });
    }
    expect(validateEnquiry(null).ok).toBe(false);
    expect(validateEnquiry('company').ok).toBe(false);
  });

  test('refuses values outside the option lists', () => {
    const result = validateEnquiry({
      ...company(),
      c_role: 'Chief',
      c_country: 'Atlantis',
      c_records: ['Documents', 'Everything'],
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual([
      'c_country',
      'c_records',
      'c_role',
    ]);
  });

  test('refuses a bad email', () => {
    for (const email of ['ada', 'ada@', 'ada@example', 'a b@example.com']) {
      const result = validateEnquiry({ ...company(), c_email: email });
      expect(result).toEqual({
        ok: false,
        errors: { c_email: messages.email },
      });
    }
  });

  test('refuses personal email providers on the company path only', () => {
    for (const email of [
      'ada@gmail.com',
      'ada@GoogleMail.com',
      'ada@outlook.com',
      'ada@hotmail.co.uk',
      'ada@live.fr',
      'ada@msn.com',
      'ada@yahoo.com',
      'ada@yahoo.co.uk',
      'ada@yahoo.com.au',
      'ada@icloud.com',
      'ada@me.com',
      'ada@aol.com',
      'ada@proton.me',
      'ada@protonmail.com',
      'ada@gmx.de',
      'ada@mail.com',
      'ada@zohomail.eu',
      'ada@mail.yahoo.com',
    ]) {
      expect(validateEnquiry({ ...company(), c_email: email }), email).toEqual({
        ok: false,
        errors: { c_email: messages.companyEmail },
      });
      expect(validateEnquiry({ ...partner(), p_email: email }).ok, email).toBe(
        true,
      );
    }
    for (const email of [
      'ada@example.com',
      'ada@livenation.com',
      'ada@mail.acme.io',
      'ada@gmailfactory.com',
      'ada@protonlabs.co.uk',
      'ada@live.acme.com',
      'ada@yahoo-partners.com',
    ])
      expect(validateEnquiry({ ...company(), c_email: email }).ok, email).toBe(
        true,
      );
  });

  test('refuses text over its limit', () => {
    const result = validateEnquiry({
      ...partner(),
      p_name: 'a'.repeat(limits.name + 1),
      p_notes: 'b'.repeat(limits.notes + 1),
    });
    expect(result).toEqual({
      ok: false,
      errors: { p_name: messages.tooLong, p_notes: messages.tooLong },
    });
    expect(
      validateEnquiry({ ...partner(), p_notes: 'b'.repeat(limits.notes) }).ok,
    ).toBe(true);
  });

  test('counts consent only when the box value itself was sent', () => {
    for (const consent of ['no', 'on', 'true', 'YES', '', false, true, 1]) {
      const result = validateEnquiry({ ...company(), c_consent: consent });
      expect(result, String(consent)).toEqual({
        ok: false,
        errors: { c_consent: messages.consent },
      });
    }
    expect(validateEnquiry({ ...company(), c_consent: ' yes ' }).ok).toBe(true);
  });

  test('turns an unknown source into site', () => {
    for (const source of ['evil<script>', 'IG', '', undefined, 7]) {
      const result = validateEnquiry({ ...partner(), source });
      expect(result.ok && result.source).toBe('site');
    }
  });

  test("drops the other path's fields and unknown fields", () => {
    const result = validateEnquiry({
      ...partner(),
      ...company(),
      path: 'partner',
      hp_field: '',
      extra: 'x',
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(Object.keys(result.fields)).toEqual(partnerKeys);
  });
});

const submit = (page: Page) =>
  page.locator('[data-enquiry-form] button[type="submit"]');
const tab = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true });
const group = (page: Page, path: string) =>
  page.locator(`[data-path-group="${path}"]`);

async function fillCompany(page: Page) {
  await page.getByLabel(companyChoice).check();
  const box = group(page, 'company');
  await box.getByLabel('Your name').fill('Ada Example');
  await box.getByLabel('Owner or founder').check();
  await box.getByLabel('Work email').fill('ada@example.com');
  await box.getByLabel('Company name').fill('Example Ltd');
  await box.getByLabel('Company website').fill('example.com');
  await box.getByLabel('Country').selectOption('Ireland');
  await box.getByLabel('Industry').selectOption('Game studio');
  await box
    .getByLabel("Staff at the company's largest")
    .selectOption('30 to 49');
  await box.getByLabel('Running').check();
  await box.getByLabel('Over 5').check();
  await box.getByLabel('Documents').check();
  await box.getByLabel('Support tickets').check();
  await box.getByLabel('The company', { exact: true }).check();
  await box.getByLabel(/agree that Syed Jawad can contact me/).check();
}

async function fillPartner(page: Page) {
  await page.getByLabel(partnerChoice).check();
  const box = group(page, 'partner');
  await box.getByLabel('Your name').fill('Sam Example');
  await box.getByLabel('Email', { exact: true }).fill('sam@example.org');
  await box.getByLabel('Country').selectOption('Germany');
  await box.getByLabel('Agency').check();
  await box.getByLabel('6 to 20').check();
  await box.getByLabel('Not yet').check();
  await box.getByLabel(/agree that Syed Jawad can contact me/).check();
}

/** Answers the form's POST and returns the bodies it received. */
async function mockEndpoint(page: Page, status = 200, body = { ok: true }) {
  const posts: URLSearchParams[] = [];
  await page.route('**/api/enquiry/', async (route) => {
    const request = route.request();
    expect(request.method()).toBe('POST');
    expect(request.headers().accept).toBe('application/json');
    posts.push(new URLSearchParams(request.postData() ?? ''));
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(body),
    });
  });
  return posts;
}

test.describe('/start/ form', () => {
  test('opens on the company path, then follows the choice', async ({
    page,
  }) => {
    await page.goto('/start/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1 > [data-landing="company"]')).toBeVisible();
    await expect(page.locator('h1 > [data-landing="partner"]')).toBeHidden();
    await expect(page.locator('.site-header')).toHaveCount(0);
    const form = page.locator('[data-enquiry-form]');
    await expect(form).toHaveAttribute('method', 'post');
    await expect(form).toHaveAttribute('action', '/api/enquiry/');
    await expect(form).toHaveClass(/is-enhanced/);
    await expect(page.getByLabel(companyChoice)).toBeChecked();
    await expect(
      page.getByRole('group', { name: 'About you', exact: true }),
    ).toBeHidden();
    await expect(group(page, 'company')).toBeVisible();
    await expect(group(page, 'partner')).toBeHidden();
    await expect(submit(page)).toHaveText('Check my company');
    await expect(tab(page, 'I own a company')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // The buttons at the top switch the copy and the form together.
    await tab(page, 'I know a company').click();
    await expect(page.locator('h1 > [data-landing="partner"]')).toBeVisible();
    await expect(page.locator('h1 > [data-landing="company"]')).toBeHidden();
    await expect(page.getByLabel(partnerChoice)).toBeChecked();
    await expect(group(page, 'partner')).toBeVisible();
    await expect(group(page, 'company')).toBeHidden();
    await expect(submit(page)).toHaveText('Send me the details');
    await expect(tab(page, 'I know a company')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(
      page.getByRole('heading', { name: 'The companies they look for' }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Three checks' }),
    ).toBeHidden();
    await tab(page, 'I own a company').click();
    await expect(page.locator('h1 > [data-landing="company"]')).toBeVisible();
    await expect(page.locator('h1 > [data-landing="partner"]')).toBeHidden();
    await expect(
      page.getByText(
        'Syed Jawad - Authorized Channel Partner | Independent Contractor',
      ),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Check if my company fits' }).click();
    await expect(page.locator('#form')).toBeInViewport();

    await page.getByLabel(companyChoice).check();
    await expect(group(page, 'company')).toBeVisible();
    await expect(group(page, 'partner')).toBeHidden();
    await expect(group(page, 'company')).toHaveJSProperty('disabled', false);
    await expect(group(page, 'partner')).toHaveJSProperty('disabled', true);
    await expect(page.locator('#c_name')).toBeEnabled();
    await expect(page.locator('#c_name')).toHaveAttribute('required', '');
    await expect(page.locator('#c_instagram')).not.toHaveAttribute(
      'required',
      '',
    );
    await expect(page.locator('#p_name')).toBeDisabled();
    await expect(submit(page)).toBeVisible();

    await page.getByLabel(partnerChoice).check();
    await expect(group(page, 'partner')).toBeVisible();
    await expect(group(page, 'company')).toBeHidden();
    await expect(page.locator('#p_name')).toBeEnabled();
    await expect(page.locator('#p_name')).toHaveAttribute('required', '');
    await expect(page.locator('#c_name')).toBeDisabled();
    await expect(page.locator('#c_name')).not.toHaveAttribute('required', '');
  });

  test('uses selects for long lists and helpful input attributes', async ({
    page,
  }) => {
    await page.goto('/start/?path=company');
    for (const id of ['c_country', 'c_industry', 'c_staff', 'p_country'])
      expect(
        await page.locator(`#${id}`).evaluate((node) => node.tagName),
      ).toBe('SELECT');
    await expect(page.locator('#c_name')).toHaveAttribute(
      'autocomplete',
      'name',
    );
    await expect(page.locator('#c_email')).toHaveAttribute('type', 'email');
    await expect(page.locator('#c_email')).toHaveAttribute(
      'autocomplete',
      'email',
    );
    await expect(page.locator('#c_company')).toHaveAttribute(
      'autocomplete',
      'organization',
    );
    await expect(page.locator('#c_country')).toHaveAttribute(
      'autocomplete',
      'country-name',
    );
    await expect(page.locator('#c_website')).toHaveAttribute('type', 'text');
    await expect(page.locator('#c_website')).toHaveAttribute(
      'autocapitalize',
      'none',
    );
    await expect(page.locator('#c_instagram')).toHaveAttribute(
      'autocapitalize',
      'none',
    );
    const trap = page.locator('#hp_field');
    await expect(trap).toHaveAttribute('tabindex', '-1');
    await expect(trap).toHaveAttribute('autocomplete', 'off');
    await expect(trap).not.toBeInViewport();
    await expect(page.locator('.trap')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.trap')).not.toHaveCSS('display', 'none');
    await expect(
      page.locator('main a[href="/disclosure/"]').first(),
    ).toBeVisible();
    await expect(page.locator('main a[href="/privacy/"]')).toBeVisible();
    await expect(page.locator('main a[href^="/jobs/"]')).toHaveCount(0);
  });

  test('an empty submit shows errors and sends nothing', async ({ page }) => {
    const posts = await mockEndpoint(page);
    await page.goto('/start/?path=company');
    await submit(page).click();

    const error = (key: string) => page.locator(`#${key}-error`);
    await expect(error('c_name')).toHaveText(messages.required);
    await expect(error('c_role')).toHaveText(messages.choose);
    await expect(error('c_email')).toHaveText(messages.required);
    await expect(error('c_country')).toHaveText(messages.choose);
    await expect(error('c_records')).toHaveText(messages.tick);
    await expect(error('c_consent')).toHaveText(messages.consent);
    await expect(error('c_instagram')).toBeHidden();
    await expect(page.locator('#c_name')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await expect(page.locator('#c_name')).toHaveAttribute(
      'aria-describedby',
      'c_name-error',
    );
    await expect(page.locator('#c_name')).toBeFocused();
    await expect(page.locator('[data-form-status]')).toHaveText(
      `Your name: ${messages.required}`,
    );
    await expect(page.locator('[data-form-status]')).toHaveAttribute(
      'aria-live',
      'polite',
    );

    await page.locator('#c_name').fill('Ada');
    await expect(error('c_name')).toBeHidden();
    await expect(page.locator('#c_name')).not.toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await page.locator('#c_email').fill('not-an-email');
    await submit(page).click();
    await expect(error('c_email')).toHaveText(messages.email);
    await page.locator('#c_email').fill('ada@gmail.com');
    await page.locator('#c_company').focus();
    await expect(error('c_email')).toHaveText(messages.companyEmail);
    await page.locator('#c_email').fill('ada@example.com');
    await page.locator('#c_company').focus();
    await expect(error('c_email')).toBeHidden();
    await page.locator('#c_email').fill('ada@gmail.com');
    await submit(page).click();
    await expect(error('c_email')).toHaveText(messages.companyEmail);
    await expect(page.locator('#c_name')).toHaveValue('Ada');
    await expect(page.locator('#c_email')).toHaveAttribute(
      'aria-describedby',
      'c_email-hint c_email-error',
    );
    expect(posts).toHaveLength(0);
  });

  test('reads ?src= and ?path= against the allow-lists', async ({ page }) => {
    const source = page.locator('input[name="source"]');
    await page.goto('/start/');
    await expect(source).toHaveValue('site');
    await page.goto('/start/?src=ig');
    await expect(source).toHaveValue('ig');
    await page.goto(`/start/?src=${encodeURIComponent('evil<script>')}`);
    await expect(source).toHaveValue('site');

    await page.goto('/start/?src=fb&path=partner');
    await expect(source).toHaveValue('fb');
    await expect(page.getByLabel(partnerChoice)).toBeChecked();
    await expect(group(page, 'partner')).toBeVisible();
    await expect(group(page, 'company')).toBeHidden();

    await page.goto('/start/?path=nobody');
    await expect(page.getByLabel(partnerChoice)).not.toBeChecked();
    await expect(page.getByLabel(companyChoice)).toBeChecked();
    await expect(group(page, 'partner')).toBeHidden();
    await expect(group(page, 'company')).toBeVisible();
  });

  test('sends only the company path and shows its thank-you', async ({
    page,
  }) => {
    const posts = await mockEndpoint(page);
    await page.goto('/start/?src=ig');
    await fillCompany(page);
    await submit(page).click();

    const thanks = page.locator('[data-enquiry-thanks]');
    await expect(
      thanks.getByRole('heading', { name: 'Thank you' }),
    ).toBeVisible();
    await expect(thanks).toContainText(thankYou.company);
    await expect(thanks).toBeFocused();
    await expect(page.locator('[data-enquiry-form]')).toHaveCount(0);

    expect(posts).toHaveLength(1);
    const [body] = posts;
    expect(body.get('path')).toBe('company');
    expect(body.get('source')).toBe('ig');
    expect(body.get('c_company')).toBe('Example Ltd');
    expect(body.get('c_industry')).toBe('Game studio');
    expect(body.getAll('c_records')).toEqual(['Documents', 'Support tickets']);
    expect(body.get('hp_field')).toBe('');
    const allowed = new Set(['path', 'source', 'hp_field', ...companyKeys]);
    for (const key of body.keys()) expect(allowed.has(key), key).toBe(true);
  });

  test('sends only the partner path and shows its thank-you', async ({
    page,
  }) => {
    const posts = await mockEndpoint(page);
    await page.goto('/start/?path=company');
    // Entries typed into the other path first must not be sent.
    await page.locator('#c_name').fill('Wrong path');
    await fillPartner(page);
    await submit(page).click();

    const thanks = page.locator('[data-enquiry-thanks]');
    await expect(thanks).toContainText(thankYou.partner);
    await expect(thanks).toBeFocused();

    expect(posts).toHaveLength(1);
    const [body] = posts;
    expect(body.get('path')).toBe('partner');
    expect(body.get('source')).toBe('site');
    expect(body.get('p_email')).toBe('sam@example.org');
    expect(body.getAll('p_industries')).toEqual(['Agency']);
    const allowed = new Set(['path', 'source', 'hp_field', ...partnerKeys]);
    for (const key of body.keys()) expect(allowed.has(key), key).toBe(true);
  });

  test('a failed send keeps the entries and says so', async ({ page }) => {
    const posts = await mockEndpoint(page, 502, { ok: false });
    await page.goto('/start/');
    await fillPartner(page);
    const send = submit(page);
    await send.click();
    await expect(page.locator('[data-form-status]')).toHaveText(
      messages.failed,
    );
    await expect(send).toBeEnabled();
    await expect(page.locator('#p_name')).toHaveValue('Sam Example');
    await expect(page.locator('[data-enquiry-thanks]')).toHaveCount(0);
    expect(posts).toHaveLength(1);
  });

  test('fits a 375px phone with 44px tap targets and 16px inputs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const path of ['company', 'partner']) {
      await page.goto(`/start/?path=${path}`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      const controls = group(page, path).locator(
        'input:not([type="radio"]):not([type="checkbox"]), select, textarea, label.choice',
      );
      for (const control of await controls.all()) {
        const box = (await control.boundingBox())!;
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
      for (const control of await group(page, path)
        .locator('input[type="text"], input[type="email"], select, textarea')
        .all())
        expect(
          parseFloat(
            await control.evaluate((node) => getComputedStyle(node).fontSize),
          ),
        ).toBeGreaterThanOrEqual(16);
      const send = (await submit(page).boundingBox())!;
      expect(send.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('has no accessibility violations in any state', async ({ page }) => {
    for (const url of [
      '/start/',
      '/start/?path=company',
      '/start/?path=partner',
    ]) {
      await page.goto(url);
      if (url.includes('path=')) await submit(page).click();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, url).toEqual([]);
    }
  });
});

test.describe('/start/ without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows both groups, with nothing required or disabled', async ({
    page,
  }) => {
    await page.goto('/start/');
    await expect(group(page, 'company')).toBeVisible();
    await expect(group(page, 'partner')).toBeVisible();
    await expect(submit(page)).toBeVisible();
    await expect(page.locator('form [required]')).toHaveCount(0);
    await expect(page.locator('form :disabled')).toHaveCount(0);
    await expect(page.locator('#c_name')).toBeEditable();
    await expect(page.locator('#p_name')).toBeEditable();
    await expect(page.locator('.lp-tabs')).toBeHidden();
    await expect(page.locator('h1')).toContainText('Is your data worth');
    await expect(submit(page)).toHaveText('Send');
    expect(await page.locator('form noscript').innerHTML()).toContain(
      'Fill in only the group that fits you',
    );
  });
});

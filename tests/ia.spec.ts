import { expect, test } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';

const notice = 'Referral links: we may earn a fee if you join through them.';
for (const url of ['/', '/jobs/']) {
  test(`${url} navigation fits at 375px`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(url);
    await expect(page.locator('h1')).toHaveCount(1);
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    const links = [
      ['Guides', '/guides/'],
      ['Career tracks', '/tracks/'],
      ['Repos', '/repos/'],
      ['AI jobs', '/jobs/'],
      ['For companies', '/companies/'],
    ];
    await expect(nav.getByRole('link')).toHaveCount(5);
    for (const [name, href] of links) {
      const link = nav.getByRole('link', { name, exact: true });
      await expect(link).toHaveAttribute('href', href);
      const box = (await link.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const footer = page.locator('.site-footer');
    await expect(footer).not.toContainText('Independent referrer disclosure');
    const footerLink = footer.getByRole('link', {
      name: 'Referral disclosure',
    });
    await expect(footerLink).toHaveAttribute('href', '/disclosure/');
    await expect(footerLink).toHaveCSS('text-decoration-line', 'none');
    await expect(footerLink).toHaveCSS('color', 'rgb(68, 80, 106)');
    await expect(
      footer.getByText('Facebook (coming soon)', { exact: true }),
    ).toBeVisible();
    await expect(footer.getByRole('link', { name: /Facebook/ })).toHaveCount(0);
  });
}

const slimPages = ['/companies/', '/partners/'];
if (existsSync(new URL('../dist/start/index.html', import.meta.url)))
  slimPages.push('/start/');
for (const url of slimPages) {
  for (const width of [360, 1280]) {
    test(`${url} has the slim header and footer at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.goto(url);
      await expect(page.locator('h1')).toHaveCount(1);
      const header = page.locator('.site-header');
      await expect(header.locator('.site-name')).toHaveAttribute(
        'href',
        '/companies/',
      );
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(nav.getByRole('link')).toHaveCount(3);
      const boxes = [];
      for (const [name, href] of [
        ['For companies', '/companies/'],
        ['Refer a company', '/partners/'],
        ['Start', '/start/?src=site'],
      ]) {
        const link = nav.getByRole('link', { name, exact: true });
        await expect(link).toHaveAttribute('href', href);
        const box = (await link.boundingBox())!;
        expect(box.height).toBeGreaterThanOrEqual(44);
        expect(box.width).toBeGreaterThanOrEqual(44);
        boxes.push(box);
      }
      // Wordmark and links stay inside the viewport and never overlap; the
      // header is one row on desktop and two on a phone.
      boxes.push((await header.locator('.site-name').boundingBox())!);
      for (const [index, a] of boxes.entries()) {
        expect(a.x).toBeGreaterThanOrEqual(0);
        expect(a.x + a.width).toBeLessThanOrEqual(width);
        for (const b of boxes.slice(index + 1))
          expect(
            a.x + a.width <= b.x ||
              b.x + b.width <= a.x ||
              a.y + a.height <= b.y ||
              b.y + b.height <= a.y,
          ).toBe(true);
      }
      // Focus order is DOM order: it must be the order the links are seen in.
      // Wordmark first, then the three links on one row, left to right.
      expect(
        (await header.getByRole('link').allTextContents()).map((text) =>
          text.replace(/\s+/g, ' ').trim(),
        ),
      ).toEqual(['dataceam.', 'For companies', 'Refer a company', 'Start']);
      const [first, second, third, wordmark] = boxes;
      expect(wordmark.y).toBeLessThanOrEqual(first.y);
      expect(Math.abs(second.y - first.y)).toBeLessThan(8);
      expect(Math.abs(third.y - first.y)).toBeLessThan(8);
      expect(second.x).toBeGreaterThan(first.x);
      expect(third.x).toBeGreaterThan(second.x);
      if (wordmark.y + wordmark.height > first.y)
        expect(wordmark.x).toBeLessThan(first.x);
      for (const link of await header.getByRole('link').all())
        expect(
          await link.evaluate((node) => {
            const style = getComputedStyle(node.closest('li') ?? node);
            return [style.position, style.order];
          }),
        ).toEqual(['static', '0']);
      expect((await header.boundingBox())!.height).toBeLessThanOrEqual(
        width < 640 ? 150 : 90,
      );
      await expect(
        nav
          .getByRole('link', { name: url === '/start/' ? 'Start' : /compan/ })
          .and(nav.locator('[aria-current="page"]')),
      ).toHaveCount(1);
      for (const name of ['Guides', 'Career tracks', 'Repos', 'AI jobs'])
        await expect(header.getByRole('link', { name })).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);

      const footer = page.locator('.site-footer');
      await expect(footer.getByRole('link')).toHaveCount(4);
      for (const [name, href] of [
        ['FAQ', '/faq/'],
        ['Privacy', '/privacy/'],
        ['Referral disclosure', '/disclosure/'],
        ['hello@dataceam.com', 'mailto:hello@dataceam.com'],
      ]) {
        const link = footer.getByRole('link', { name, exact: true });
        await expect(link).toHaveAttribute('href', href);
        expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
      await expect(footer).toContainText(/© \d{4} Dataceam/);
      await expect(footer).not.toContainText('Facebook');
      await expect(footer).not.toContainText(
        'Free AI learning, plainly explained.',
      );
      await expect(footer.locator('.site-name')).toHaveCount(0);
      await expect(page.locator('a[href^="/jobs/"]')).toHaveCount(0);
      expect(await page.content()).not.toContain('Syed Jawad');
      expect(await page.content()).not.toContain('[TO FILL');
    });
  }
}

test('main footer links to the partners page', async ({ page }) => {
  await page.goto('/');
  const link = page
    .locator('.site-footer')
    .getByRole('link', { name: 'Refer a company', exact: true });
  await expect(link).toHaveAttribute('href', '/partners/');
});

test('companies hero has one button, to the company form', async ({ page }) => {
  await page.goto('/companies/');
  const buttons = page.locator('.hero .button');
  await expect(buttons).toHaveCount(1);
  await expect(buttons).toHaveText('Check if your company fits');
  await expect(buttons).toHaveAttribute(
    'href',
    '/start/?src=site&path=company',
  );
  const who = page.locator('.hero .who-block');
  await expect(who).toContainText("Who you'll deal with");
  await expect(who.getByRole('link')).toHaveAttribute('href', '/disclosure/');
  const main = page.locator('main');
  await expect(main).toContainText(
    'Dataceam is a referrer only. If a company I introduce signs with a buyer, the buyer may pay me a referral fee. You pay nothing for the introduction.',
  );
  await expect(main).toContainText('game studios');
  await expect(
    main.getByRole('link', { name: 'Fill in the short form' }),
  ).toHaveAttribute('href', '/start/?src=site&path=company');
  const contact = page.locator('#contact');
  await expect(contact.locator('.button')).toHaveAttribute(
    'href',
    '/start/?src=site&path=company',
  );
  await expect(contact.locator('.contact-email')).toHaveAttribute(
    'href',
    'mailto:hello@dataceam.com',
  );
});

test('partners page has its disclosure, form links and no money figures', async ({
  page,
}) => {
  await page.goto('/partners/');
  const main = page.locator('main');
  await expect(main).toContainText(
    'If you join a programme through my link and a company you introduce signs, the programme may pay me a bonus. It is paid by the programme and is not taken from your reward.',
  );
  await expect(main.locator('a[href="/disclosure/"]')).toBeVisible();
  const buttons = main.locator('.button');
  await expect(buttons).toHaveCount(2);
  for (const button of await buttons.all()) {
    await expect(button).toHaveText('Tell me about yourself');
    await expect(button).toHaveAttribute(
      'href',
      '/start/?src=site&path=partner',
    );
  }
  await expect(main.locator('.checklist').first().locator('li')).toHaveCount(5);
  expect(await main.innerText()).not.toMatch(/\$\s?\d|\d\s?%/);
});

test('FAQ links the start answer to the form', async ({ page }) => {
  await page.goto('/faq/');
  const main = page.locator('main');
  await expect(main.locator('.home-disclosure')).toHaveText(
    'Dataceam is a referrer only. If a deal or a hire happens, the buyer or platform may pay me a referral fee. It costs you nothing.',
  );
  await page.getByText('How do I start?', { exact: true }).click();
  await expect(
    main.getByRole('link', { name: '/start/', exact: true }),
  ).toHaveAttribute('href', '/start/?src=site');
  expect(await page.content()).not.toContain('[TO FILL');
});

test('Home has a static newsletter, referral notice and no person identity', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('form, input[type="email"]')).toHaveCount(0);
  await expect(
    page.getByRole('heading', { name: 'Newsletter: coming soon' }),
  ).toBeVisible();
  await expect(page.locator('main')).toContainText(notice);
  await expect(page.locator('main a[href="/disclosure/"]')).toBeVisible();
  expect(await page.content()).not.toContain('Syed Jawad');
  await expect(page.locator('[data-track-card] a')).toHaveCount(0);
  await expect(
    page.locator(
      'main a[href^="https://refer."], main a[href^="https://t.mercor"]',
    ),
  ).toHaveCount(0);
});

test('disclosure contains the person identity and Person structured data', async ({
  page,
}) => {
  await page.goto('/disclosure/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('main')).toContainText('Syed Jawad');
  await expect(page.locator('main')).toContainText(
    'Last updated 25 December 2026',
  );
  const data = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent())!,
  );
  expect([data].flat()).toContainEqual(
    expect.objectContaining({ '@type': 'Person', name: 'Syed Jawad' }),
  );
});

test('jobs consent unlocks real links and locks them again without layout shift', async ({
  page,
}) => {
  await page.goto('/jobs/');
  const platforms = page.locator('.platforms');
  await expect(platforms.getByRole('link')).toHaveCount(0);
  await expect(platforms.getByRole('button')).toHaveCount(2);
  for (const button of await platforms.getByRole('button').all())
    await expect(button).toBeDisabled();
  await page.getByRole('checkbox').scrollIntoViewIfNeeded();
  const before = await platforms.boundingBox();
  await expect(page.locator('main')).toContainText(notice);
  await page.getByRole('checkbox').check();
  await expect(platforms.getByRole('link')).toHaveCount(2);
  for (const link of await platforms.getByRole('link').all()) {
    await expect(link).toHaveAttribute('href', /^https:\/\//);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
  expect(await platforms.boundingBox()).toEqual(before);
  await page.getByRole('checkbox').uncheck();
  await expect(platforms.getByRole('link')).toHaveCount(0);
  await expect(platforms.getByRole('button')).toHaveCount(2);
  expect(await platforms.boundingBox()).toEqual(before);
});

test('jobs links stay locked without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto('/jobs/');
    await expect(page.locator('.platforms a')).toHaveCount(0);
    for (const button of await page.locator('.platforms button').all())
      await expect(button).toBeDisabled();
  } finally {
    await context.close();
  }
});

test('redirect output includes legacy redirects and tagged short links', () => {
  const redirects = readFileSync(
    new URL('../dist/_redirects', import.meta.url),
    'utf8',
  );
  expect(redirects).toContain('/experts /jobs/ 301\n');
  expect(redirects).toContain('/experts/ /jobs/ 301\n');
  expect(redirects).toContain(
    '/free/jobs /jobs/?utm_source=social&utm_medium=shortlink&utm_campaign=jobs 302\n',
  );
  expect(
    existsSync(new URL('../dist/experts/index.html', import.meta.url)),
  ).toBe(false);
});

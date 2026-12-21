import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { pages } from '../../src/lib/content';
const syntheticReference = 'PS-0123456789ABCDEF01234567';
test('inline validation, preserved entries and pending submission', async ({
  page,
}) => {
  await page.goto('/contact?type=general');
  await page.getByLabel('Full name *', { exact: true }).fill('Synthetic Test');
  await page.getByLabel('Email address *', { exact: true }).fill('invalid');
  await page
    .getByLabel('Message *', { exact: true })
    .fill('Synthetic request for validation and pending state.');
  await page.locator('#privacyAcknowledged').check();
  let attempts = 0;
  let resume: (() => void) | undefined;
  await page.route('**/api/enquiries', async (route) => {
    if (attempts++ === 0) {
      await route.fulfill({
        status: 422,
        contentType: 'application/json',
        body: JSON.stringify({
          error: 'Please check the highlighted fields.',
          fields: { email: 'Enter a valid email address.' },
        }),
      });
      return;
    }
    await new Promise<void>((resolve) => {
      resume = resolve;
    });
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ reference: syntheticReference }),
    });
  });
  await page.getByRole('button', { name: 'Send enquiry', exact: true }).click();
  await expect(
    page.getByRole('alert', { name: 'Please check your enquiry' }),
  ).toBeFocused();
  await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
  await page
    .getByRole('link', { name: 'Enter a valid email address.' })
    .click();
  await expect(page.locator('#email')).toBeFocused();
  await expect(page.locator('#name')).toHaveValue('Synthetic Test');
  await page.locator('#email').fill('synthetic@example.invalid');
  await page.getByRole('button', { name: 'Retry enquiry' }).click();
  await expect(
    page.getByRole('button', { name: 'Sending your enquiry…' }),
  ).toBeDisabled();
  await expect.poll(() => !!resume).toBe(true);
  resume!();
  await expect(
    page.getByRole('status').filter({ hasText: 'Enquiry received' }),
  ).toBeFocused();
  expect(attempts).toBe(2);
});
for (const width of [360, 390, 768, 1024, 1440])
  test(`responsive homepage ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Powering fleets. Energising estates.',
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({ path: `.qa/home-${width}.png`, fullPage: true });
    await page.screenshot({ path: `.qa/home-${width}-fold.png` });
  });
for (const size of [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
])
  test(`both energy actions above fold ${size.width}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/');
    for (const name of ['Discuss fleet refuelling', 'Discuss estate energy']) {
      const box = await page
        .getByRole('link', { name, exact: true })
        .boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y + box!.height).toBeLessThan(size.height);
    }
  });
test('every page loads, has one h1, unique metadata and valid links', async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  const titles = new Set<string>();
  const links = new Set<string>();
  for (const route of pages) {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const href of await page
      .locator('.page-index a')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
    const heroImages = page.locator('.hero img, .page-photo img');
    for (const image of await heroImages.all()) {
      await expect(image).toBeVisible();
      await expect
        .poll(() =>
          image.evaluate(
            (node) =>
              (node as HTMLImageElement).complete &&
              (node as HTMLImageElement).naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    const title = await page.title();
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    expect(await page.locator('body').innerText()).not.toMatch(
      /coming soon|we hope to|we are exploring|we will offer|proposed service|service in development|waiting list/i,
    );
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')!));
    hrefs.filter((h) => h.startsWith('/')).forEach((h) => links.add(h));
    await page.screenshot({
      path: `.qa/page-${route.label.replaceAll(' ', '-')}.png`,
      fullPage: true,
    });
    for (const width of [360, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${route.path} at ${width}px`,
      ).toBe(true);
      if (width === 390)
        await page.screenshot({
          path: `.qa/mobile-${route.label.replaceAll(' ', '-')}.png`,
          fullPage: true,
        });
    }
  }
  for (const href of links)
    expect((await request.get(href)).status(), href).toBeLessThan(400);
  expect((await request.get('/not-a-page')).status()).toBe(404);
});
for (const type of ['fleet', 'estate'])
  test(`${type} primary journey and recovery`, async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', {
        name:
          type === 'fleet'
            ? 'Discuss fleet refuelling'
            : 'Discuss estate energy',
        exact: true,
      })
      .click();
    await expect(page.locator('#category')).toHaveValue(type);
    await page.reload();
    await expect(page.locator('#category')).toHaveValue(type);
    await page
      .getByLabel('Full name *', { exact: true })
      .fill('Synthetic Tester');
    await page
      .getByLabel('Email address *', { exact: true })
      .fill('synthetic@example.invalid');
    await page
      .getByLabel('Message *', { exact: true })
      .fill('Synthetic enquiry for automated browser verification.');
    await page.locator('#privacyAcknowledged').check();
    let calls = 0;
    let firstId = '';
    await page.route('**/api/enquiries', async (route) => {
      const body = route.request().postDataJSON();
      expect(body.category).toBe(type);
      expect(body.privacyAcknowledged).toBe(true);
      if (!calls++) {
        firstId = body.submissionId;
        await route.abort();
      } else {
        expect(body.submissionId).toBe(firstId);
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({ reference: syntheticReference }),
        });
      }
    });
    await page
      .getByRole('button', { name: 'Send enquiry', exact: true })
      .click();
    await expect(
      page.getByRole('alert', { name: 'Please check your enquiry' }),
    ).toContainText('connection was interrupted');
    await expect(page.locator('#name')).toHaveValue('Synthetic Tester');
    await expect(
      page.getByRole('alert', { name: 'Please check your enquiry' }),
    ).toBeFocused();
    await page.getByRole('button', { name: 'Retry enquiry' }).click();
    await expect(
      page.getByRole('status').filter({ hasText: 'Enquiry received' }),
    ).toContainText(syntheticReference);
  });
test('aviation default privacy and disclosure beside form', async ({
  page,
}) => {
  await page.goto('/aviation-concierge');
  await expect(
    page.getByRole('complementary', { name: 'Aviation enquiry information' }),
  ).toContainText('Authorised air operators');
  await expect(page.locator('[name="details.sharingOptIn"]')).not.toBeChecked();
  await page.getByLabel('Full name *', { exact: true }).fill('Synthetic Test');
  await page
    .getByLabel('Email address *', { exact: true })
    .fill('synthetic@example.invalid');
  await page
    .getByLabel('Message *', { exact: true })
    .fill('Synthetic aviation coordination enquiry only.');
  await page.locator('#privacyAcknowledged').check();
  await page.route('**/api/enquiries', (route) =>
    route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ reference: syntheticReference }),
    }),
  );
  await page.getByRole('button', { name: 'Send enquiry', exact: true }).click();
  await expect(
    page.getByRole('status').filter({ hasText: 'Enquiry received' }),
  ).toContainText('does not reserve a seat');
});
test('rice categories, sector selection and stale field removal', async ({
  page,
}) => {
  await page.goto('/rice-mill');
  for (const [label, type] of [
    ['Discuss paddy supply', 'paddy'],
    ['Enquire about bulk rice', 'rice-buyer'],
    ['Discuss institutional supply', 'institutional'],
  ]) {
    await page.getByRole('link', { name: label, exact: true }).click();
    await expect(page.locator('#category')).toHaveValue(type);
    await page.goto('/rice-mill');
  }
  await page.goto('/contact?type=partnership&sector=mining');
  await expect(page.locator('[name="details.sector"]')).toHaveValue('mining');
  await page.locator('#category').selectOption('estate');
  await page.locator('.optional-details summary').click();
  await expect(page.locator('[name="details.sector"]')).toHaveCount(0);
  await expect(page.locator('[name="details.estateName"]')).toBeVisible();
});
test('keyboard navigation and mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await page.locator('.mobile-nav summary').focus();
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeVisible();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Fleet CNG', exact: true })
    .click();
  await expect(page).toHaveURL('/energy/fleets');
  await expect(page.locator('.mobile-nav')).not.toHaveAttribute('open', '');
});
test('unconfigured API fails safely; staging and security headers', async ({
  request,
}) => {
  const response = await request.post('/api/enquiries', {
    data: {},
    headers: { Origin: 'http://127.0.0.1:3000' },
  });
  expect(response.status()).toBe(503);
  expect(response.headers()['cache-control']).toBe('no-store');
  const home = await request.get('/');
  expect(home.headers()['content-security-policy']).toContain('strict-dynamic');
  expect(home.headers()['x-robots-tag']).toContain('noindex');
  expect((await request.get('/robots.txt')).status()).toBe(200);
  const image = await request.get('/opengraph-image');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toContain('image/png');
  await writeFile('.qa/social-preview.png', await image.body());
});
for (const route of [
  '/',
  '/contact?type=fleet',
  '/contact?type=estate',
  '/aviation-concierge',
  '/rice-mill',
  '/privacy',
])
  test(`accessibility ${route}`, async ({ page }) => {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });

test('supplied logos, expanded continuations and partnership links', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.site-header img')).toHaveAttribute(
    'alt',
    'PurpleSpider Company Limited',
  );
  await page
    .locator('.site-header img')
    .evaluate((image) => (image as HTMLImageElement).decode());
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await page
    .locator('.site-footer img')
    .evaluate((image) => (image as HTMLImageElement).decode());
  await expect(page.locator('body')).not.toContainText(
    'Photography illustrates our areas of focus',
  );
  for (const [route, anchor] of [
    ['/energy/fleets', 'assessment'],
    ['/energy/estates', 'assessment'],
    ['/aviation-concierge', 'questions'],
    ['/rice-mill', 'trade'],
    ['/businesses', 'sectors'],
  ]) {
    await page.goto(`${route}#${anchor}`);
    await expect(page.locator(`#${anchor}`)).toHaveCount(1);
  }
  await page.goto('/partnerships');
  await page
    .getByRole('link', {
      name: 'Discuss an agribusiness partnership',
      exact: true,
    })
    .click();
  await expect(page.locator('[name="details.sector"]')).toHaveValue(
    'agriculture',
  );
  await expect(
    page.locator('[name="details.sector"] option:checked'),
  ).toHaveText('Agriculture and food distribution');
  await page.goto('/businesses');
  await page
    .getByRole('link', { name: 'Discuss a minerals project', exact: true })
    .click();
  await expect(page.locator('[name="details.sector"]')).toHaveValue('minerals');
  await page.goto('/contact');
  await page
    .getByText('Find the right enquiry category', { exact: true })
    .click();
  await page
    .locator('.contact-guide')
    .getByRole('link', { name: 'Estate electricity', exact: true })
    .click();
  await expect(page.locator('#category')).toHaveValue('estate');
  await page.locator('.optional-details summary').click();
  await expect(page.locator('[name="details.occupiedHomes"]')).toHaveAttribute(
    'min',
    '0',
  );
});

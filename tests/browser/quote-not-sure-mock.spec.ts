import { expect, test } from '@playwright/test';

test('Not Sure quote path reaches a mocked submit without console or CSP errors', async ({ page, baseURL }) => {
  if (!baseURL) throw new Error('Browser checks require an explicit base URL.');
  const allowedOrigin = new URL(baseURL).origin;
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const cspErrors: string[] = [];

  await page.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === allowedOrigin && request.method() === 'GET') {
      await route.continue();
      return;
    }
    if (url.origin === allowedOrigin && url.pathname === '/api/quote' && request.method() === 'POST') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
      return;
    }
    await route.abort();
  });

  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    const text = message.text();
    if (message.type() === 'error' && text !== 'Failed to load resource: net::ERR_FAILED') {
      consoleErrors.push(text);
    }
    if (/content security policy|csp/i.test(text)) cspErrors.push(text);
  });

  await page.goto('/contact/', { waitUntil: 'domcontentloaded' });
  const form = page.locator('form[name="quote-enquiry"]');
  await expect(form).toBeVisible({ timeout: 15_000 });
  await expect(form.getByRole('link', { name: 'Call Minas on 0414 922 276' })).toHaveAttribute('href', 'tel:0414922276');
  await form.getByRole('button', { name: 'Not Sure: we will work it out' }).click();
  await expect(form.getByRole('heading', { name: 'Where and when?' })).toBeVisible();
  await form.getByLabel('Suburb or postcode').fill('Paddington 2021');
  await form.getByRole('radio', { name: 'Just researching' }).click();
  await form.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(form.getByRole('heading', { name: 'How do we reach you?' })).toBeVisible();
  await form.getByLabel('Your name').fill('Test Person');
  await form.getByLabel('Phone').fill('0412 345 678');
  await form.getByLabel('Email').fill('test@example.com');
  await form.getByRole('button', { name: 'Send to Minas' }).click();
  await expect(form.getByRole('heading', { name: 'Enquiry submitted.' })).toBeVisible();

  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(cspErrors).toEqual([]);
});

import { expect, test, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;
/** Each submitting test gets its own simulated source so repeated runs never trip the real rate limiter (5 / 15 min). */
const freshSource = () => ({ 'x-forwarded-for': `203.0.113.${Math.floor(Math.random() * 254) + 1}-${Date.now()}` });

test.describe('T05 ecosystem explorer', () => {
  test('every node is selectable by mouse and keyboard; panel follows; pressed state exposed', async ({ page }) => {
    test.skip(isMobile(page), 'desktop diagram');
    await page.goto('/#ecosystem');
    const group = page.getByRole('group', { name: /Systems in a connected commerce ecosystem/ });
    await expect(group.getByRole('button')).toHaveCount(10);
    for (const name of ['Storefront', 'ERP', 'Fiscalization', 'CRM / Marketing']) {
      await group.getByRole('button', { name, exact: true }).click();
      await expect(group.getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#eco-details-title')).toHaveText(name);
    }
    await group.getByRole('button', { name: 'Loyalty', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#eco-details-title')).toHaveText('Loyalty');
    await group.getByRole('button', { name: 'Payments', exact: true }).hover(); // hover never changes selection
    await expect(page.locator('#eco-details-title')).toHaveText('Loyalty');
  });

  test('mobile list conveys the same nodes and links', async ({ page }) => {
    test.skip(!isMobile(page), 'mobile list');
    await page.goto('/#ecosystem');
    const items = page.locator('#ecosystem details');
    await expect(items).toHaveCount(10);
    await items.nth(3).locator('summary').click();
    await expect(items.nth(3).getByRole('link', { name: 'Explore this solution' })).toBeVisible();
  });
});

test.describe('T06/T07 simulator', () => {
  test('runs once, stock 24→23 exactly once, reset restores, no network calls', async ({ page }) => {
    await page.goto('/');
    const requests: string[] = [];
    const sim = page.locator('#commerce-simulator');
    await sim.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    // T07: nothing may leave the origin or reach an API; same-origin route prefetches/chunks are Next.js, not the simulator.
    page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== 'http://localhost:3100' || u.pathname.startsWith('/api/')) requests.push(r.url()); });
    await sim.getByRole('button', { name: 'Place demo order' }).dblclick();
    await expect(sim.getByRole('button', { name: 'Replay' })).toBeVisible({ timeout: 10_000 });
    const stock = sim.locator('dl div').filter({ hasText: 'Demo stock' }).locator('dd');
    await expect(stock).toHaveText('23');
    await expect(sim.getByText('DEMO-FISCAL-1001', { exact: false })).toBeVisible();
    await expect(sim.locator('a')).toHaveCount(0); // no tracking links
    await expect(sim.locator('input[type="text"], input[type="tel"], input[type="number"]')).toHaveCount(0);
    await sim.getByRole('button', { name: 'Reset' }).click();
    await expect(stock).toHaveText('24');
    await expect(sim.getByRole('button', { name: 'Place demo order' })).toBeFocused();
    await sim.getByRole('button', { name: 'Show all steps' }).click();
    await expect(stock).toHaveText('23');
    expect(requests).toEqual([]); // the simulator makes zero network calls
  });

  test('pause keeps progress and resume continues', async ({ page }) => {
    await page.goto('/');
    const sim = page.locator('#commerce-simulator');
    await sim.getByRole('button', { name: 'Place demo order' }).click();
    await sim.getByRole('button', { name: 'Pause' }).click();
    const done = await sim.locator('li[data-state="done"]').count();
    await page.waitForTimeout(1500);
    expect(await sim.locator('li[data-state="done"]').count()).toBe(done);
    await sim.getByRole('button', { name: 'Resume' }).click();
    await expect(sim.getByRole('button', { name: 'Replay' })).toBeVisible({ timeout: 10_000 });
  });
});

test.describe('T08 builder', () => {
  test('select, count, suggested never auto-selected, reset/undo, persistence, download, handoff', async ({ page }) => {
    await page.goto('/#solution-builder');
    const b = () => page.locator('#solution-builder');
    await b().getByLabel('Retail business').check();
    await expect(b().getByText('Suggested', { exact: true })).toHaveCount(4);
    await expect(b().getByText('0 capabilities selected')).toBeVisible();
    await expect(b().getByRole('button', { name: 'Copy project brief' })).toBeDisabled();
    for (const name of ['Shopify ecommerce', 'ERP & inventory', 'Fiscalization']) await b().getByRole('checkbox', { name }).check({ force: true });
    await expect(b().getByText('3 capabilities selected')).toBeVisible();
    await page.reload();
    await expect(b().getByText('3 capabilities selected')).toBeVisible();
    const download = page.waitForEvent('download');
    await b().getByRole('button', { name: 'Download brief (.txt)' }).click();
    expect((await download).suggestedFilename()).toBe('digital-commerce-project-brief.txt');
    await b().getByRole('button', { name: 'Reset' }).click();
    await expect(b().getByText('0 capabilities selected')).toBeVisible();
    await b().getByRole('button', { name: 'Undo reset' }).click();
    await expect(b().getByText('3 capabilities selected')).toBeVisible();
    await b().getByRole('link', { name: 'Discuss my project' }).click();
    await expect(page).toHaveURL(/\/contact\?business=retail&cap=ecommerce,erp,fiscalization/);
    await expect(page.getByRole('checkbox', { name: 'ERP & inventory' })).toBeChecked();
  });

  test('invalid query values are ignored; "Add to my project" updates the shared selection', async ({ page }) => {
    await page.goto('/contact?business=<script>&cap=evil,erp');
    await expect(page.getByRole('checkbox', { name: 'ERP & inventory' })).toBeChecked();
    await expect(page.locator('input[name="businessType"]:checked')).toHaveCount(0);
    await page.goto('/solutions/payments');
    await page.getByRole('button', { name: 'Add to my project' }).click();
    await expect(page.getByRole('button', { name: 'Added to your project' })).toHaveAttribute('aria-pressed', 'true');
    await page.goto('/contact');
    await expect(page.getByRole('checkbox', { name: 'Online payments' })).toBeChecked();
  });
});

test.describe('T09 contact form', () => {
  test('failed submit focuses the error summary and keeps values; valid submit reaches thank-you', async ({ page }) => {
    await page.setExtraHTTPHeaders(freshSource());
    await page.goto('/contact');
    await page.getByLabel(/^Name/).fill('Zoë Ñúñez-Øster');
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    await expect(page.getByText('Please check the following:')).toBeVisible();
    await expect(page.locator('[aria-labelledby="inquiry-error-title"]')).toBeFocused();
    await expect(page.getByLabel(/^Name/)).toHaveValue('Zoë Ñúñez-Øster');
    await expect(page.getByLabel(/^Email/)).toHaveAttribute('aria-invalid', 'true');
    await page.getByLabel(/^Email/).fill('zoe@example.org');
    await page.getByLabel(/^Project message/).fill('We want to connect three stores with our online shop and ERP.');
    await page.getByText('I have read the privacy notice', { exact: false }).click();
    await expect(page.locator('input[name="privacyAcknowledged"]')).toBeChecked();
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    await expect(page).toHaveURL(/\/contact\/thank-you$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Thank you. Your inquiry has been received.');
  });

  test('works without JavaScript (native POST → 303 → thank-you)', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://localhost:3100', extraHTTPHeaders: freshSource() });
    const page = await ctx.newPage();
    await page.goto('/contact');
    await page.getByLabel(/^Name/).fill('No Script');
    await page.getByLabel(/^Email/).fill('noscript@example.org');
    await page.getByLabel(/^Project message/).fill('Submitting without JavaScript should still work fine.');
    await page.getByText('I have read the privacy notice', { exact: false }).click();
    await expect(page.locator('input[name="privacyAcknowledged"]')).toBeChecked();
    await page.getByRole('button', { name: 'Send inquiry' }).click();
    await expect(page).toHaveURL(/\/contact\/thank-you$/);
    await ctx.close();
  });
});

test.describe('menus restore focus', () => {
  test('mobile menu opens as a dialog and returns focus on close', async ({ page }) => {
    test.skip(!isMobile(page), 'mobile menu');
    await page.goto('/');
    const open = page.getByRole('button', { name: 'Menu' });
    await open.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(open).toBeFocused();
  });

  test('solutions disclosure closes with Escape and returns focus', async ({ page }) => {
    test.skip(isMobile(page), 'desktop nav');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Solutions menu' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });
});

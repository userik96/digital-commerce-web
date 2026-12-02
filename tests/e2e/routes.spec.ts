import { expect, test } from '@playwright/test';
import { routes } from './routes';

test.describe('T01/T13 routes, content and metadata', () => {
  for (const path of routes) {
    test(`${path} renders one H1, a unique title and noindex while unverified`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main#main')).toBeVisible();
      expect(await page.title()).toMatch(/Digital Commerce/);
      // No verified SITE_URL in test => every page must be noindex (spec §16).
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    });
  }

  test('titles are unique across routes', async ({ page }) => {
    const titles = new Set<string>();
    for (const path of routes) {
      await page.goto(path);
      titles.add(await page.title());
    }
    expect(titles.size).toBe(routes.length);
  });

  test('unknown routes and unknown solution slugs return 404', async ({ page }) => {
    expect((await page.goto('/does-not-exist'))?.status()).toBe(404);
    expect((await page.goto('/solutions/not-a-solution'))?.status()).toBe(404);
  });

  test('all internal links and in-page anchors resolve', async ({ page, request }) => {
    const seen = new Set<string>();
    for (const path of routes) {
      await page.goto(path);
      const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
      for (const href of hrefs) {
        if (!href.startsWith('/') && !href.startsWith('#')) continue;
        const [p, hash] = (href.startsWith('#') ? path + href : href).split('#');
        const key = `${p}#${hash ?? ''}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (!p!.includes('/api/')) expect((await request.get(p!)).status(), href).toBe(200);
        if (hash) {
          await page.goto(p!);
          expect(await page.locator(`[id="${hash}"]`).count(), `${href} anchor`).toBeGreaterThan(0);
          await page.goto(path);
        }
      }
    }
  });

  test('robots disallows crawling and sitemap is empty without a verified origin', async ({ request }) => {
    expect(await (await request.get('/robots.txt')).text()).toMatch(/Disallow: \//);
    expect(await (await request.get('/sitemap.xml')).text()).not.toMatch(/<loc>/);
  });

  test('T02 no unverified facts: no contacts, partner claims, testimonials, third-party images; current year', async ({ page }) => {
    test.setTimeout(60_000);
    for (const path of routes) {
      await page.goto(path);
      await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
      await expect(page.getByText(/(shopify|certified|official|premier|plus) partner|partner (badge|status)/i)).toHaveCount(0);
      await expect(page.locator('blockquote, [itemtype*="Review"]')).toHaveCount(0); // no testimonials / reviews
      await expect(page.getByText(/testimonial|trusted by|our clients/i)).toHaveCount(0);
      const external = await page.locator('img, source').evaluateAll((els) =>
        els.map((e) => (e as HTMLImageElement).currentSrc || e.getAttribute('src') || e.getAttribute('srcset') || '').filter((s) => /^https?:\/\//.test(s) && !s.startsWith(location.origin)));
      expect(external, `${path} third-party images`).toEqual([]);
      await expect(page.locator('footer')).toContainText(String(new Date().getFullYear()));
    }
  });
});

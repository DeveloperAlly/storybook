import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const widths = [360, 1280] as const;

for (const width of widths) {
  test.describe(`Home at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('renders the intro, terms line and the sample book with no horizontal overflow', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto('./');
      await expect(page.getByRole('heading', { level: 1, name: /illustrated book/i })).toBeVisible();
      await expect(
        page.getByText('By signing in you agree to the terms of use: all images are yours or you have permission to use them.'),
      ).toBeVisible();
      const book = page.getByRole('region', { name: /Our Year/ });
      await expect(book).toBeVisible();
      await expect(page.getByText('Cover, 1 of 7').first()).toBeVisible();
      const cover = book.getByRole('img', { name: /klein_S1_flat_M1_v2photos/ });
      await expect.poll(() => cover.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
      expect(errors).toEqual([]);
    });

    test('has no serious or critical accessibility violations', async ({ page }) => {
      await page.goto('./');
      await expect(page.getByRole('region', { name: /Our Year/ })).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });
  });
}

test('turns pages and switches the book theme without reloading', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('./');
  const book = page.getByRole('region', { name: /Our Year/ });
  await expect(book).toBeVisible();
  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(page.getByText('Dedication, 2 of 7').first()).toBeVisible();
  await book.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('Page 1, 3 of 7').first()).toBeVisible();

  const scope = page.getByTestId('theme-scope-book');
  const before = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--book-color-paper'));
  await page.getByLabel('Book theme').selectOption({ label: 'Night sky' });
  const after = await scope.evaluate((el) => getComputedStyle(el).getPropertyValue('--book-color-paper'));
  expect(after).not.toBe(before);
  await page.waitForTimeout(400);
  await scope.screenshot({ path: 'test-results/book-night-sky.png' });
});

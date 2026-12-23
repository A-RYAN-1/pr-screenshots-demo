import { test, expect } from '@playwright/test';
import { cases } from './cases.js';

for (const c of cases) {
  test(c.name, async ({ page }, info) => {
    if (c.server) await page.route('**/api/coupon*', c.server);

    await page.goto('/');
    await page.getByLabel('Coupon code').fill(c.code);
    await page.getByRole('button', { name: 'Apply' }).click();

    await expect(page.getByRole('status')).toContainText(c.shows);
    await expect(page.getByText('Pay now'))
      .toBeInViewport({ ratio: 1 });

    if (process.env.SHOTS !== 'off') {
      const file = `shots/${c.name}-${info.project.name}.png`;
      await page.screenshot({ path: file });
    }
  });
}

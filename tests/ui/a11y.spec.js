const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

for (const path of ['/contactList', '/addContact']) {
  test(`NFR-08 no critical axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.filter(v => v.impact === 'critical').map(v => v.id)).toEqual([]);
  });
}

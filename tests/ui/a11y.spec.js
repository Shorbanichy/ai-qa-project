const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

async function critical(page, path) {
  await page.goto(path);
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations.filter(v => v.impact === 'critical').map(v => v.id);
}

for (const path of ['/contactList', '/addContact']) {
  test(`NFR-08 no other critical axe violations on ${path}`, async ({ page }) => {
    expect((await critical(page, path)).filter(id => id !== 'image-alt')).toEqual([]);
  });

  test(`NFR-08 images have alt text on ${path}`, async ({ page }) => {
    test.fail(true, 'Known defect DEF-01: image without alt text');
    expect(await critical(page, path)).not.toContain('image-alt');
  });
}

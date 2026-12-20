const { test, expect } = require('@playwright/test');

test('header looks right @visual', async ({ page }) => {
    const color = process.env.FR_VARIANT ? '#e5484d' : '#6d5dfc';
    await page.setContent(`<html><body style="margin:0"><div style="height:120px;background:${color};color:#fff;font:32px sans-serif;padding:40px">Header</div></body></html>`);
    await expect(page).toHaveScreenshot('header.png');
});

for (let i = 1; i <= 12; i++) {
    test(`api smoke #${i} @api`, async ({ request }) => {
        test.slow(i === 3);
        await test.step(`compute ${i}`, async () => {
            await new Promise(r => setTimeout(r, 100 + i * 40));
            expect(i * 2).toBe(i + i);
        });
    });
}

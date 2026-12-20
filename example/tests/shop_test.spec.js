const { test, expect } = require('@playwright/test');

const page = html => `<html><body style="font-family:sans-serif;padding:40px">${html}</body></html>`;

test.describe('Catalog', () => {
    test('opens the catalog page @high', {
        annotation: [{ type: 'test_id', description: 'C1001' }]
    }, async ({ page: p }) => {
        await test.step('open catalog', async () => {
            await p.setContent(page('<h1>Catalog</h1><ul><li>Phone</li><li>Laptop</li></ul>'));
        });
        await test.step('check products', async () => {
            await expect(p.getByRole('heading')).toHaveText('Catalog');
            await expect(p.getByRole('listitem')).toHaveCount(2);
        });
    });

    test('filters by price @medium', {
        annotation: [{ type: 'test_id', description: 'C1002' }, { type: 'issue', description: 'https://tracker.example.com/BUG-17' }]
    }, async ({ page: p }) => {
        await p.setContent(page('<h1>Filters</h1><button>Apply</button>'));
        await test.step('apply filter', async () => {
            await test.step('set min price', async () => {
                await p.getByRole('button', { name: 'Apply' }).click();
            });
            await test.step('verify result', async () => {
                await expect(p.getByText('12 products found')).toBeVisible({ timeout: 1500 });
            });
        });
    });

    test('product card has a price @high', async ({ page: p }) => {
        await p.setContent(page('<div class="card"><b>Phone</b><span class="price">999</span></div>'));
        await expect(p.locator('.price')).toHaveText('1 099', { timeout: 1000 });
    });

    test('sorting is stable @medium', async ({ page: p }, testInfo) => {
        // flaky: fails on the first attempt only
        await p.setContent(page('<h1>Sorting</h1>'));
        await testInfo.attach('request.json', { body: JSON.stringify({ sort: 'price', order: 'asc', page: 1 }), contentType: 'application/json' });
        expect(testInfo.retry, 'first attempt fails on purpose').toBeGreaterThan(0);
    });
});

test.describe('Cart', () => {
    test('adds a product to the cart @high', {
        annotation: [{ type: 'test_id', description: 'C1010' }]
    }, async ({ page: p }, testInfo) => {
        await p.setContent(page('<h1>Cart</h1><p>1 item</p>'));
        await testInfo.attach('cart-log.txt', { body: 'added item 42\ncart total 999\n', contentType: 'text/plain' });
        console.log('cart opened, items: 1');
        await expect(p.getByText('1 item')).toBeVisible();
    });

    test('removes a product @medium', async ({ page: p }) => {
        await p.setContent(page('<h1>Cart</h1>'));
        await p.goto('http://127.0.0.1:9/unreachable', { timeout: 3000 });
    });

    test('promo code is applied @low', async ({ page: p }) => {
        await p.setContent(page('<h1>Promo</h1>'));
        await p.goto('http://127.0.0.1:9/promo', { timeout: 3000 });
    });

    test.skip('checkout with a gift card', async () => {});

    test('cart survives reload', async ({ page: p }) => {
        test.info().annotations.push({ type: 'test_id_partial', description: 'C1012' });
        await p.setContent(page('<h1>Reload</h1>'));
        await expect(p.locator('h1')).toBeVisible();
    });
});

// Demo project: run from the repository root
//   npx playwright test --config feather-report/example/playwright.config.js
const path = require('path');
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    outputDir: path.join(__dirname, 'test-results'),
    retries: 1,
    workers: 3,
    fullyParallel: true,
    metadata: { stand: 'demo', branch: 'main' },
    use: {
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'retain-on-failure'
    },
    projects: [{ name: 'chromium', use: { viewport: { width: 1280, height: 720 } } }],
    reporter: [
        ['list'],
        [path.join(__dirname, '..', 'src', 'index.js'), {
            outputFile: path.join(__dirname, 'report', 'index.html'),
            title: 'Feather demo',
            name: 'demo-run',
            history: path.join(__dirname, 'report-history.json'),
            rawDir: path.join(__dirname, 'raw'),
            links: { test_id: 'https://testrail.example.com/index.php?/cases/view/{number}' },
            environment: { 'Base URL': 'https://example.com' }
        }]
    ]
});

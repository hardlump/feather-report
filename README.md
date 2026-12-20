# 🪶 feather-report

A lightweight, single-file HTML reporter for [Playwright](https://playwright.dev).
No Java, no runtime dependencies, no separate "generate" step — the report is written
by the reporter itself at the end of the run.

Built for teams that ship reports through messengers and chats: the report keeps
itself under a **size budget** (45 MB by default — Telegram bots can send up to 50 MB),
dropping the least important attachments first instead of breaking.

- **One HTML file** — data is gzip-compressed inside and unpacked by the browser
  (`DecompressionStream`), attachments are embedded as base64.
- **Screenshots stay in** — PNG/JPEG are re-encoded to WebP through the Chromium
  Playwright already has: a 500 KB screenshot becomes ~50–80 KB.
- **Size budget with priorities** — videos and traces go first, then screenshots of
  passed tests; failures keep their screenshots and visual diffs. The report says what
  was left out and where the file is on disk.
- **Everything Playwright knows** — nested steps with timings, every retry attempt with
  its own errors and attachments, code snippets, colored expect diffs, stdout/stderr,
  tags, annotations, projects, workers.
- **Visual comparison** — `toHaveScreenshot()` failures get diff / actual / expected
  views and a slider.
- **Error clusters** — failures grouped by a normalized error signature:
  *"38 tests failed with `page.goto: net::ERR_CONNECTION_CLOSED`"* tells you the stand
  was down before you open a single test.
- **History without extra infrastructure** — a small JSON file next to the report gives
  trends, *new failure* / *failing N runs in a row* / *fixed* badges and an
  instability ranking.
- **`summary.json`** for bots and CI: counts, new failures, clusters.
- **Merging** runs (desktop + mobile, several machines) with a CLI; Playwright shards
  work through `merge-reports` out of the box.
- Grouping by suites, files, tags, projects, status, error or annotation; search;
  filters; shareable URLs (`#/tests?status=failed&test=12`); keyboard navigation;
  timeline of workers; light/dark theme; English and Russian UI.

![Overview](docs/screenshots/overview.png)

**👉 [Live example report](https://hardlump.github.io/feather-report/demo/)** — 0.5 MB, one file:
22 tests, three runs of history, screenshots, a visual diff, a video
(source: [`docs/demo/index.html`](docs/demo/index.html)).

## Screenshots

| | |
|---|---|
| ![Test details](docs/screenshots/test-details.png) | ![Visual comparison](docs/screenshots/visual-diff.png) |
| **Test details** — attempts, error with code snippet, steps, attachments | **Visual comparison** — diff, actual, expected and a slider |
| ![Errors in dark theme](docs/screenshots/dark-errors.png) | ![History](docs/screenshots/history.png) |
| **Grouped by error** — dark theme, history badges | **History** — trend, unstable tests, runs |

![Timeline](docs/screenshots/timeline.png)

## Install

```bash
npm i -D playwright-feather-report
```

Requires Node.js 18+ and `@playwright/test` 1.40+.

## Use

```js
// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    // what gets attached is decided by Playwright as usual
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },
  reporter: [
    ['list'],
    ['playwright-feather-report', {
      outputFile: 'feather-report/index.html',
      title: 'E2E tests',
      name: 'desktop-staging',
      maxSizeMB: 45,
      links: { test_id: 'https://testrail.example.com/index.php?/cases/view/{number}' }
    }]
  ]
});
```

Open `feather-report/index.html` in any current browser — no server needed.

### What gets embedded

Attachments come from your Playwright configuration (`screenshot`, `video`, `trace`)
and from `testInfo.attach()`. The reporter then decides what fits:

| Priority (kept longest → dropped first) | Attachments |
|---|---|
| 0 | text: logs, JSON, error context (embedded compressed, cut at `maxTextKB`) |
| 1 | screenshots of failed tests, visual diffs |
| 2 | other files of failed tests |
| 4–5 | screenshots and files of passed tests |
| 6–7 | traces, then videos of failed tests |
| 8–9 | traces, then videos of passed tests |

Inside one priority smaller files go first. Once something does not fit, nothing less
important is added. Use `attachments: { videos: false }` to never embed a kind at all.

Traces are embedded as downloadable files (open them on
[trace.playwright.dev](https://trace.playwright.dev) or with `npx playwright show-trace`):
the Trace Viewer itself needs a service worker and cannot live inside a single file.

## Options

| Option | Default | Description |
|---|---|---|
| `outputFile` | `feather-report/index.html` | Report file |
| `title` | `Test report` | Report title |
| `name` | — | Run name next to the title |
| `lang` | `auto` | `auto`, `en`, `ru` |
| `theme` | `auto` | `auto`, `light`, `dark` (the viewer can switch) |
| `maxSizeMB` | `45` | Size budget; `false` — unlimited |
| `maxAttachmentMB` | `25` | A single attachment above this is never embedded |
| `maxTextKB` | `256` | Text attachments are cut to this size |
| `attachments` | all `true` | `{ images, videos, traces, text, other }` |
| `imageCompression` | `{ format: 'webp', quality: 0.8, maxWidth: 1920 }` | `false` keeps images as they are |
| `steps` | `all` | `all`, `no-fixtures`, `user` (only `test.step` and `expect`) |
| `stdout` / `maxStdoutKB` | `true` / `64` | Console output per attempt |
| `history` | `history.json` next to the report | `false`, a path, or `{ file, maxRuns: 30 }` |
| `summaryFile` | `summary.json` next to the report | `false` to disable |
| `rawDir` | `false` | Keep raw data for the CLI (`generate`, `merge`) |
| `links` | `{}` | Annotation type → URL; `{value}` — annotation text, `{number}` — its digits |
| `environment` | `{}` | Extra rows for the overview (added to `config.metadata`) |
| `quiet` | `false` | No console output |

### History

History is a JSON file with the status of every test in the last `maxRuns` runs
(a few KB per run). Keep it between runs — on CI cache or persist that one file —
and the report shows:

- a trend chart of the last runs;
- **New failure** — failed now, passed last time;
- **Failing N in a row**, **Fixed**, **New test**;
- **instability**: how often a test flipped between pass and fail, or was flaky.

Tests are matched by project + file + title path, so renaming a test starts its history over.

### summary.json

```json
{
  "status": "failed",
  "stats": { "total": 412, "passed": 398, "failed": 9, "flaky": 3, "skipped": 2, "passRate": 97.8 },
  "newFailures": 2,
  "fixed": 1,
  "failed": [{ "title": "Cart › adds a product", "file": "cart.spec.js:12", "error": "…", "isNew": true }],
  "clusters": [{ "signature": "page.goto: net::ERR_CONNECTION_CLOSED at <url>", "count": 6 }],
  "report": { "file": "/…/index.html", "bytes": 8123456 }
}
```

Handy for a chat message like *"9 failed (2 new)"* without parsing the JSON reporter.

## CLI

```bash
# rebuild a report from raw data with other options
npx feather-report generate ./raw -o report.html --max-size 20

# combine several runs into one report
npx feather-report merge ./raw-desktop ./raw-mobile -o report.html --name "desktop + mobile"
```

Raw data is written when the `rawDir` option is set. For Playwright shards use the
built-in blob flow:

```bash
npx playwright merge-reports --reporter=playwright-feather-report ./blob-report
```

## Demo

A ready report is [online](https://hardlump.github.io/feather-report/demo/). To build one yourself,
the `example/` folder has a small project with passing, failing, flaky, skipped and
visual tests:

```bash
npx playwright test --config example/playwright.config.js
```

Run it twice (the second time with `FR_VARIANT=1` to break the visual test) to see
history and visual diffs.

## License

MIT

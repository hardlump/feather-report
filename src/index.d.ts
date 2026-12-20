import type { Reporter } from '@playwright/test/reporter';

export interface FeatherReportOptions {
  /** Report file. Default: `feather-report/index.html` (relative to the working directory). */
  outputFile?: string;
  /** Report title. Default: `Test report`. */
  title?: string;
  /** Run name shown next to the title, e.g. `desktop-rc`. */
  name?: string;
  /** Interface language; `auto` follows the browser. Default: `auto`. */
  lang?: 'auto' | 'en' | 'ru';
  /** Default theme; the viewer can switch it. Default: `auto`. */
  theme?: 'auto' | 'light' | 'dark';
  /** Total size budget in MB; `false` or `0` — unlimited. Default: `45` (fits Telegram's 50 MB). */
  maxSizeMB?: number | false;
  /** A single attachment above this size is never embedded. Default: `25`. */
  maxAttachmentMB?: number;
  /** Text attachments are cut to this size. Default: `256`. */
  maxTextKB?: number;
  /** Which attachment kinds may be embedded at all. All `true` by default. */
  attachments?: { images?: boolean; videos?: boolean; traces?: boolean; text?: boolean; other?: boolean };
  /** Re-encode PNG/JPEG screenshots through Playwright's Chromium. `false` keeps them as they are. */
  imageCompression?: false | { format?: 'webp' | 'jpeg'; quality?: number; maxWidth?: number; concurrency?: number };
  /** Step detail: everything, everything but fixtures, or only test.step/expect. Default: `all`. */
  steps?: 'all' | 'no-fixtures' | 'user';
  /** Keep stdout/stderr of tests. Default: `true`. */
  stdout?: boolean;
  /** Per-attempt stdout/stderr limit. Default: `64`. */
  maxStdoutKB?: number;
  /** History file for trends and new/fixed/flaky detection; `false` disables. Default: `history.json` next to the report. */
  history?: false | string | { file: string; maxRuns?: number };
  /** Machine-readable run summary; `false` disables. Default: `summary.json` next to the report. */
  summaryFile?: false | string;
  /** Keep raw data (model + original attachments) to regenerate or merge later with the CLI. */
  rawDir?: false | string;
  /** Annotation type → URL template. `{value}` is the annotation text, `{number}` its digits. */
  links?: Record<string, string>;
  /** Extra key/value pairs for the overview (merged over `config.metadata`). */
  environment?: Record<string, string>;
  /** No console output. */
  quiet?: boolean;
}

declare class FeatherReporter implements Reporter {
  constructor(options?: FeatherReportOptions);
}

export default FeatherReporter;
export { FeatherReporter };

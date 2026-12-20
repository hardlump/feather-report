'use strict';

const path = require('path');

/**
 * Reporter options with defaults. Everything is optional.
 *
 * @typedef {object} FeatherOptions
 * @property {string}  [outputFile='feather-report/index.html']
 * @property {string}  [title]                  report title, default: "Test report"
 * @property {string}  [name]                   run name shown next to the title (e.g. "desktop-rc")
 * @property {'auto'|'en'|'ru'} [lang='auto']
 * @property {'auto'|'light'|'dark'} [theme='auto']
 * @property {number|false} [maxSizeMB=45]       total report size budget; false — no limit
 * @property {number}  [maxAttachmentMB=25]      a single attachment above this is not embedded
 * @property {number}  [maxTextKB=256]           text attachments are cut to this size
 * @property {{images?: boolean, videos?: boolean, traces?: boolean, text?: boolean, other?: boolean}} [attachments]
 * @property {false|{format?: 'webp'|'jpeg', quality?: number, maxWidth?: number}} [imageCompression]
 * @property {'all'|'no-fixtures'|'user'} [steps='all']
 * @property {boolean} [stdout=true]
 * @property {number}  [maxStdoutKB=64]
 * @property {false|string|{file: string, maxRuns?: number}} [history]
 * @property {false|string} [summaryFile]       default: summary.json next to the report
 * @property {false|string} [rawDir]            keep raw data to merge or regenerate later
 * @property {Record<string, string>} [links]    annotation type → URL template ({value}, {number})
 * @property {Record<string, string>} [environment] shown on the overview
 * @property {boolean} [quiet=false]
 */

function resolveOptions(user = {}, cwd = process.cwd()) {
    const outputFile = path.resolve(cwd, user.outputFile || 'feather-report/index.html');
    const outDir = path.dirname(outputFile);

    let history = false;
    if (user.history !== false) {
        const h = typeof user.history === 'string' ? { file: user.history } : (user.history || {});
        history = {
            file: path.resolve(cwd, h.file || path.join(outDir, 'history.json')),
            maxRuns: Math.max(2, h.maxRuns || 30)
        };
    }

    let imageCompression = false;
    if (user.imageCompression !== false) {
        const ic = user.imageCompression || {};
        imageCompression = {
            format: ic.format || 'webp',
            quality: ic.quality ?? 0.8,
            maxWidth: ic.maxWidth ?? 1920,
            concurrency: ic.concurrency || 4
        };
    }

    return {
        outputFile,
        title: user.title || 'Test report',
        name: user.name || '',
        lang: user.lang || 'auto',
        theme: user.theme || 'auto',
        maxSizeMB: user.maxSizeMB === false || user.maxSizeMB === 0 ? 0 : (user.maxSizeMB || 45),
        maxAttachmentMB: user.maxAttachmentMB || 25,
        maxTextKB: user.maxTextKB || 256,
        attachments: { images: true, videos: true, traces: true, text: true, other: true, ...(user.attachments || {}) },
        imageCompression,
        steps: user.steps || 'all',
        stdout: user.stdout !== false,
        maxStdoutKB: user.maxStdoutKB || 64,
        history,
        summaryFile: user.summaryFile === false ? false
            : path.resolve(cwd, user.summaryFile || path.join(outDir, 'summary.json')),
        rawDir: user.rawDir ? path.resolve(cwd, user.rawDir) : false,
        links: user.links || {},
        environment: user.environment || {},
        quiet: !!user.quiet
    };
}

module.exports = { resolveOptions };

'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { prepareAttachments } = require('./attachments');
const {
    computeStats, clusterErrors, readHistory, applyHistory, writeHistory, buildSummary
} = require('./analysis');

const UI_DIR = path.join(__dirname, 'ui');
const VERSION = require('../package.json').version;

function readUi() {
    return {
        css: fs.readFileSync(path.join(UI_DIR, 'styles.css'), 'utf8'),
        js: fs.readFileSync(path.join(UI_DIR, 'app.js'), 'utf8')
    };
}

const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const FAVICON = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#6d5dfc"/>' +
    '<path d="M22.5 6.5c-6 1-11 6-12.5 13l-2 6.5 2-1.5c1-3 2.5-5 4.5-6.5l-1 4c4-1 8-4.5 9-10l-3 .5 3-2.5c.3-1.2.3-2.3 0-3.5z" fill="#fff"/></svg>'
);

/** Attachment metadata the UI needs; binaries travel separately */
function attachmentView(att) {
    const v = {
        id: att.id, name: att.name, type: att.contentType, kind: att.kind,
        test: att.test, attempt: att.attempt, ext: att.ext
    };
    if (att.size) v.size = att.size;
    if (att.originalSize) v.originalSize = att.originalSize;
    if (att.data) v.bytes = att.data.length;
    if (att.text !== undefined) v.text = att.text;
    if (att.truncated) v.truncated = true;
    if (att.dropped) {
        v.dropped = att.dropped;
        if (att.path) v.path = att.path;
    }
    return v;
}

function gzipBase64(obj) {
    return zlib.gzipSync(Buffer.from(JSON.stringify(obj)), { level: 9 }).toString('base64');
}

/**
 * Builds the single-file report and the side files (summary, history).
 *
 * @param {{meta: object, tests: object[], attachments: object[], errors: object[]}} model
 * @param {object} options resolved options (see options.js)
 * @param {(msg: string) => void} log
 * @returns {Promise<{file: string, bytes: number, summary: object}>}
 */
async function generateReport(model, options, log = () => {}) {
    const tests = model.tests;
    model.stats = computeStats(tests);
    model.clusters = clusterErrors(tests);

    let history = null;
    let trend = null;
    const current = {
        time: model.meta.startTime,
        name: model.meta.name,
        duration: model.meta.duration,
        stats: model.stats
    };
    if (options.history) {
        history = readHistory(options.history.file);
        trend = applyHistory(tests, history, current, options.history.maxRuns);
    }

    const ui = readUi();
    const shellBytes = ui.css.length + ui.js.length + 4096;

    const viewData = () => ({
        version: 1,
        generator: `feather-report ${VERSION}`,
        meta: model.meta,
        stats: model.stats,
        tests,
        clusters: model.clusters,
        errors: model.errors || [],
        trend,
        attachments: model.attachments.map(attachmentView),
        ui: {
            lang: options.lang,
            theme: options.theme,
            links: options.links,
            maxSizeMB: options.maxSizeMB
        }
    });

    // Estimate the base size before choosing which binaries fit into the budget
    const baseBytes = shellBytes + gzipBase64(viewData()).length;
    await prepareAttachments(model.attachments, options, baseBytes, log);

    const data = gzipBase64(viewData());
    const title = escapeHtml(options.title || model.meta.title || 'Test report');

    const parts = [];
    parts.push(
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
        `<meta name="generator" content="feather-report ${VERSION}">\n` +
        `<title>${title}</title>\n<link rel="icon" href="${FAVICON}">\n` +
        `<style>${ui.css}</style>\n</head>\n<body>\n` +
        '<div id="app"><div class="boot">Loading report…</div></div>\n' +
        `<script type="application/octet-stream" id="fr-data">${data}</script>\n`
    );
    for (const att of model.attachments) {
        if (!att.data || att.dropped) continue;
        parts.push(`<script type="application/octet-stream" id="fr-a-${att.id}">${att.data.toString('base64')}</script>\n`);
    }
    // Inline script must not contain "</script" — app.js is our own code, but guard anyway
    parts.push(`<script>${ui.js.replace(/<\/script/gi, '<\\/script')}</script>\n</body>\n</html>\n`);

    const file = path.resolve(options.outputFile);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const fd = fs.openSync(file, 'w');
    let bytes = 0;
    try {
        for (const p of parts) {
            const buf = Buffer.from(p, 'utf8');
            fs.writeSync(fd, buf);
            bytes += buf.length;
        }
    } finally {
        fs.closeSync(fd);
    }

    const summary = buildSummary(model, file, bytes);
    if (options.summaryFile) {
        fs.mkdirSync(path.dirname(options.summaryFile), { recursive: true });
        fs.writeFileSync(options.summaryFile, JSON.stringify(summary, null, 2));
    }
    if (history) writeHistory(options.history.file, history, tests, current, options.history.maxRuns);

    const dropped = model.attachments.filter(a => a.dropped === 'budget').length;
    log(`report: ${file} (${(bytes / 1024 / 1024).toFixed(2)} MB${dropped ? `, ${dropped} attachments did not fit into ${options.maxSizeMB} MB` : ''})`);
    return { file, bytes, summary };
}

module.exports = { generateReport, VERSION };

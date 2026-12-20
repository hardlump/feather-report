'use strict';

const fs = require('fs');
const path = require('path');
const { compressImages } = require('./images');

const MB = 1024 * 1024;

/** What the report does with an attachment, by content type and name */
function kindOf(att) {
    const type = att.contentType.toLowerCase();
    const name = att.name.toLowerCase();
    if (type.startsWith('image/')) return 'image';
    if (type.startsWith('video/')) return 'video';
    if (name === 'trace' || type === 'application/vnd.allure.playwright-trace' ||
        (type === 'application/zip' && name.includes('trace'))) return 'trace';
    if (type.startsWith('text/') || type === 'application/json' || type.endsWith('+json') ||
        type === 'application/xml' || type.endsWith('+xml') || type === 'application/javascript') return 'text';
    return 'other';
}

/** Visual comparison images (toHaveScreenshot): name-expected.png / -actual / -diff */
function isVisualDiff(att) {
    return /-(expected|actual|diff|previous)\.(png|jpe?g|webp)$/i.test(att.name);
}

const FAILED = new Set(['failed', 'flaky', 'interrupted']);

/**
 * Which attachments survive when the report does not fit the budget.
 * Lower number = more important = dropped last.
 */
function priorityOf(att) {
    const failedTest = FAILED.has(att.testStatus);
    switch (att.kind) {
        case 'text': return 0;
        case 'image':
            if (isVisualDiff(att)) return 1;
            return failedTest ? 1 : 4;
        case 'other': return failedTest ? 2 : 5;
        case 'trace': return failedTest ? 6 : 8;
        case 'video': return failedTest ? 7 : 9;
        default: return 9;
    }
}

function readSource(att) {
    if (!att.source) return null;
    if (att.source.body) return att.source.body;
    try {
        return fs.readFileSync(att.source.path);
    } catch {
        return null;
    }
}

function extFor(contentType, name) {
    const fromName = path.extname(name);
    if (fromName) return fromName;
    const map = {
        'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif',
        'image/svg+xml': '.svg', 'video/webm': '.webm', 'video/mp4': '.mp4', 'application/zip': '.zip',
        'application/json': '.json', 'text/plain': '.txt', 'text/html': '.html', 'text/csv': '.csv'
    };
    return map[contentType] || '';
}

/**
 * Loads attachment bytes, compresses images, applies kind filters and the size budget.
 *
 * Mutates each attachment record into its final form:
 *   - text   → `text` (string), embedded into the compressed report data
 *   - binary → `data` (Buffer), embedded as its own base64 block
 *   - not embedded → `dropped` = reason, `path` kept so the file can be found on disk
 *
 * @param {object[]} attachments records from the collector
 * @param {object} options resolved reporter options
 * @param {number} baseBytes size of the report without binary attachments
 * @param {(msg: string) => void} log
 */
async function prepareAttachments(attachments, options, baseBytes, log) {
    const live = [];
    for (const att of attachments) {
        att.kind = kindOf(att);
        if (att.source && att.source.path) att.path = att.source.path;
        if (att.dropped) continue;

        if (options.attachments[kindKey(att.kind)] === false) {
            att.dropped = 'excluded';
            continue;
        }
        const bytes = readSource(att);
        if (!bytes) {
            att.dropped = 'missing';
            continue;
        }
        att.size = bytes.length;

        if (att.kind === 'text') {
            const max = options.maxTextKB * 1024;
            let text = bytes.toString('utf8');
            if (bytes.length > max) {
                text = text.slice(0, max);
                att.truncated = true;
            }
            att.text = text;
            continue;
        }
        if (bytes.length > options.maxAttachmentMB * MB) {
            att.dropped = 'tooLarge';
            continue;
        }
        att.data = bytes;
        live.push(att);
    }

    // Images get re-encoded before the budget is applied: a 500 KB PNG becomes ~60 KB WebP
    if (options.imageCompression) {
        const images = live.filter(a => a.kind === 'image' && /png|jpe?g|bmp/i.test(a.contentType));
        if (images.length) {
            const before = images.reduce((s, a) => s + a.data.length, 0);
            const ok = await compressImages(images, options.imageCompression, log);
            if (ok) {
                const after = images.reduce((s, a) => s + a.data.length, 0);
                log(`images: ${images.length} compressed, ${(before / MB).toFixed(1)} MB → ${(after / MB).toFixed(1)} MB`);
            }
        }
    }

    for (const att of attachments) {
        if (!att.dropped && att.kind !== 'text' && att.data) att.priority = priorityOf(att);
    }

    if (options.maxSizeMB) {
        const budget = options.maxSizeMB * MB;
        // Text goes into the gzip-compressed data block: roughly a third of its size, base64-encoded
        const textBytes = attachments.reduce((s, a) => s + (a.text ? Buffer.byteLength(a.text) : 0), 0);
        let used = baseBytes + Math.round(textBytes * 0.35 * 4 / 3);
        // Most important first; inside a priority smaller files first, so that one huge
        // trace does not push out a dozen screenshots
        const ordered = live.slice().sort((a, b) => a.priority - b.priority || a.data.length - b.data.length);
        // Strict priority: once something did not fit, nothing less important gets in,
        // even if it is small enough for the space left
        let cutoff = Infinity;
        for (const att of ordered) {
            const cost = Math.ceil(att.data.length / 3) * 4 + 120;
            if (att.priority <= cutoff && used + cost <= budget) {
                used += cost;
            } else {
                if (att.priority < cutoff) cutoff = att.priority;
                att.dropped = 'budget';
                att.data = null;
            }
        }
    }

    for (const att of attachments) {
        att.ext = extFor(att.contentType, att.name);
        delete att.source;
    }
}

function kindKey(kind) {
    return { image: 'images', video: 'videos', trace: 'traces', text: 'text', other: 'other' }[kind];
}

module.exports = { prepareAttachments, kindOf, isVisualDiff, readSource, extFor };

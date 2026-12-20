'use strict';

/**
 * Image re-encoding without native dependencies: Playwright already ships Chromium,
 * and Chromium can decode PNG and encode WebP/JPEG through a canvas. If no browser
 * is installed (API-only projects, merge on a CI box) images stay as they are.
 */

function loadChromium() {
    for (const mod of ['playwright-core', '@playwright/test', 'playwright']) {
        try {
            const lib = require(require.resolve(mod, { paths: [process.cwd(), __dirname] }));
            if (lib.chromium) return lib.chromium;
        } catch {
            // try the next one
        }
    }
    return null;
}

const MIME = { webp: 'image/webp', jpeg: 'image/jpeg', jpg: 'image/jpeg' };

/**
 * @param {object[]} images attachment records with `data` (Buffer) and `contentType`
 * @param {{format: string, quality: number, maxWidth: number, concurrency?: number}} settings
 * @param {(msg: string) => void} log
 * @returns {Promise<boolean>} false when compression was not possible at all
 */
async function compressImages(images, settings, log) {
    const chromium = loadChromium();
    if (!chromium) {
        log('images: Playwright Chromium not found, images are embedded as is');
        return false;
    }

    let browser;
    try {
        browser = await chromium.launch({ headless: true });
    } catch (e) {
        log(`images: could not launch Chromium (${String(e.message).split('\n')[0]}), images are embedded as is`);
        return false;
    }

    const mime = MIME[String(settings.format).toLowerCase()] || 'image/webp';
    const quality = settings.quality;
    const maxWidth = settings.maxWidth || 0;
    const concurrency = settings.concurrency || 4;

    try {
        const page = await browser.newPage();
        let next = 0;
        const worker = async () => {
            while (next < images.length) {
                const att = images[next++];
                try {
                    const b64 = await page.evaluate(async ({ src, type, mime, quality, maxWidth }) => {
                        const bin = atob(src);
                        const bytes = new Uint8Array(bin.length);
                        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                        const bitmap = await createImageBitmap(new Blob([bytes], { type }));
                        let { width, height } = bitmap;
                        if (maxWidth && width > maxWidth) {
                            height = Math.round(height * maxWidth / width);
                            width = maxWidth;
                        }
                        const canvas = new OffscreenCanvas(width, height);
                        const ctx = canvas.getContext('2d');
                        ctx.imageSmoothingQuality = 'high';
                        ctx.drawImage(bitmap, 0, 0, width, height);
                        const blob = await canvas.convertToBlob({ type: mime, quality });
                        const buf = new Uint8Array(await blob.arrayBuffer());
                        let out = '';
                        for (let i = 0; i < buf.length; i += 0x8000) {
                            out += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
                        }
                        return btoa(out);
                    }, { src: att.data.toString('base64'), type: att.contentType, mime, quality, maxWidth });
                    const out = Buffer.from(b64, 'base64');
                    if (out.length && out.length < att.data.length) {
                        att.originalType = att.contentType;
                        att.originalSize = att.data.length;
                        att.data = out;
                        att.contentType = mime;
                    }
                } catch {
                    // a broken or exotic image stays as is
                }
            }
        };
        // One page handles requests concurrently: evaluate calls do not block each other
        await Promise.all(Array.from({ length: Math.min(concurrency, images.length) }, worker));
        return true;
    } finally {
        await browser.close().catch(() => {});
    }
}

module.exports = { compressImages };

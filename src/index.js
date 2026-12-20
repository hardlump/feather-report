'use strict';

const os = require('os');
const { Collector } = require('./collect');
const { resolveOptions } = require('./options');
const { generateReport, VERSION } = require('./generate');
const { writeRaw } = require('./raw');

/**
 * Playwright reporter. Usage in playwright.config:
 *
 *   reporter: [['playwright-feather-report', { outputFile: 'report/index.html' }]]
 *
 * @implements {import('@playwright/test/reporter').Reporter}
 */
class FeatherReporter {
    /** @param {import('./options').FeatherOptions} options */
    constructor(options = {}) {
        this.userOptions = options;
        this.options = resolveOptions(options);
    }

    printsToStdio() {
        return false;
    }

    onBegin(config, suite) {
        this.config = config;
        this.startTime = Date.now();
        this.collector = new Collector({
            rootDir: config.rootDir,
            steps: this.options.steps,
            stdout: this.options.stdout,
            maxStdoutKB: this.options.maxStdoutKB
        });
        this.totalPlanned = suite.allTests().length;
    }

    onTestEnd(test) {
        this.collector.onTestEnd(test);
    }

    onError(error) {
        this.collector && this.collector.onError(error);
    }

    log(msg) {
        if (!this.options.quiet) console.log(`[feather-report] ${msg}`);
    }

    async onEnd(result) {
        if (!this.collector) return;
        const config = this.config;
        const tests = this.collector.build();
        const meta = {
            title: this.options.title,
            name: this.options.name,
            startTime: result.startTime ? result.startTime.getTime() : this.startTime,
            duration: result.duration ?? (Date.now() - this.startTime),
            status: result.status,
            planned: this.totalPlanned,
            playwright: config.version,
            workers: config.workers,
            projects: config.projects.map(p => p.name).filter(Boolean),
            shard: config.shard || undefined,
            os: `${os.type()} ${os.release()} (${os.arch()})`,
            node: process.version,
            reporter: VERSION,
            environment: { ...userMetadata(config.metadata), ...this.options.environment }
        };
        const model = { meta, tests, attachments: this.collector.attachments, errors: this.collector.errors };

        try {
            if (this.options.rawDir) {
                writeRaw(this.options.rawDir, model);
                this.log(`raw data: ${this.options.rawDir}`);
            }
            await generateReport(model, this.options, msg => this.log(msg));
        } catch (e) {
            console.error('[feather-report] failed to generate the report:', e);
        }
    }
}

/** config.metadata without what Playwright puts there itself */
function userMetadata(metadata) {
    if (!metadata || typeof metadata !== 'object') return {};
    const { actualWorkers, gitCommit, gitDiff, ci, ...rest } = metadata;
    const out = flatten(rest);
    if (gitCommit && typeof gitCommit === 'object') {
        if (gitCommit.hash) out.commit = String(gitCommit.hash).slice(0, 10);
        if (gitCommit.subject) out['commit message'] = gitCommit.subject;
        if (gitCommit.branch) out.branch = gitCommit.branch;
    }
    if (ci && typeof ci === 'object' && ci.commitHref) out.CI = ci.commitHref;
    return out;
}

/** config.metadata may hold nested objects — show them as "a.b: value" */
function flatten(obj, prefix = '', out = {}) {
    for (const [k, v] of Object.entries(obj)) {
        const key = prefix ? `${prefix}.${k}` : k;
        if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
        else if (v !== undefined && v !== null && v !== '') out[key] = Array.isArray(v) ? v.join(', ') : String(v);
    }
    return out;
}

module.exports = FeatherReporter;
module.exports.default = FeatherReporter;
module.exports.FeatherReporter = FeatherReporter;
module.exports.generateReport = generateReport;

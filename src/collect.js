'use strict';

const path = require('path');

/**
 * Turns Playwright reporter objects (TestCase / TestResult / TestStep) into a plain,
 * serialisable model. The model is what the HTML report, history, summary and raw
 * export all work with, so nothing here may hold references to Playwright objects.
 */

const MAX_STEPS_PER_ATTEMPT = 3000;

/** Final status of a test as the report shows it */
function testStatus(test) {
    const outcome = test.outcome();
    if (outcome === 'flaky') return 'flaky';
    if (outcome === 'skipped') return 'skipped';
    const last = test.results[test.results.length - 1];
    if (outcome === 'expected') return 'passed';
    if (!last) return 'failed';
    if (last.status === 'interrupted') return 'interrupted';
    if (last.status === 'skipped') return 'skipped';
    return 'failed';
}

function toPosix(p) {
    return p.split(path.sep).join('/');
}

function relFile(rootDir, file) {
    if (!file) return '';
    const rel = rootDir ? path.relative(rootDir, file) : file;
    return toPosix(rel.startsWith('..') ? file : rel);
}

function serializeError(err, rootDir) {
    if (!err) return null;
    const out = {
        message: err.message || err.value || 'Unknown error'
    };
    if (err.snippet) out.snippet = err.snippet;
    if (err.stack && err.stack !== err.message) {
        // The message is repeated at the top of the stack — keep only the frames
        const stack = err.message && err.stack.startsWith(err.message)
            ? err.stack.slice(err.message.length).replace(/^\s*\n/, '')
            : err.stack;
        if (stack.trim()) out.stack = stack;
    }
    if (err.location) out.location = `${relFile(rootDir, err.location.file)}:${err.location.line}`;
    if (err.cause) out.cause = serializeError(err.cause, rootDir);
    return out;
}

function stdioToText(chunks, maxBytes) {
    if (!chunks || !chunks.length) return '';
    let text = chunks.map(c => (typeof c === 'string' ? c : c.toString('utf8'))).join('');
    if (Buffer.byteLength(text) > maxBytes) {
        text = text.slice(0, maxBytes) + `\n… [truncated, ${Buffer.byteLength(text)} bytes total]`;
    }
    return text;
}

class Collector {
    /**
     * @param {object} options
     * @param {string} options.rootDir
     * @param {'all'|'no-fixtures'|'user'} options.steps
     * @param {boolean} options.stdout
     * @param {number} options.maxStdoutKB
     */
    constructor(options) {
        this.options = options;
        this.tests = [];
        /** Attachment records. `source` holds { path } or { body } until generation */
        this.attachments = [];
        this.errors = [];
    }

    addAttachment(att, testIndex, attempt, testStatus) {
        const id = this.attachments.length;
        const record = {
            id,
            name: att.name || 'attachment',
            contentType: att.contentType || 'application/octet-stream',
            test: testIndex,
            attempt,
            testStatus,
            source: att.body ? { body: Buffer.from(att.body) } : (att.path ? { path: att.path } : null)
        };
        this.attachments.push(record);
        return id;
    }

    /** Keeps a step if the configured detail level wants it */
    keepStep(step) {
        const mode = this.options.steps;
        if (mode === 'all') return true;
        if (mode === 'no-fixtures') return step.category !== 'fixture';
        // 'user': only what the test author wrote explicitly plus failures
        return step.category === 'test.step' || step.category === 'expect' || !!step.error;
    }

    convertSteps(steps, attachmentIds, testStart, counter) {
        const out = [];
        for (const step of steps) {
            if (counter.n >= MAX_STEPS_PER_ATTEMPT) {
                counter.truncated = true;
                break;
            }
            const stepAtt = (step.attachments || [])
                .map(a => attachmentIds.get(a))
                .filter(id => id !== undefined);

            // testInfo.attach() shows up as a step of its own — fold it into the parent
            if (step.category === 'test.attach') {
                out.attachHere = (out.attachHere || []).concat(stepAtt);
                continue;
            }

            const children = this.convertSteps(step.steps || [], attachmentIds, testStart, counter);
            if (!this.keepStep(step)) {
                // Lift visible children and attachments of a hidden step one level up
                out.push(...children);
                const lifted = [...stepAtt, ...(children.attachHere || [])];
                if (lifted.length) out.attachHere = (out.attachHere || []).concat(lifted);
                continue;
            }

            counter.n++;
            const s = {
                t: step.title,
                c: step.category,
                s: Math.max(0, step.startTime.getTime() - testStart),
                d: step.duration
            };
            if (step.error) s.e = serializeError(step.error, this.options.rootDir)?.message;
            if (step.location) s.l = `${relFile(this.options.rootDir, step.location.file)}:${step.location.line}`;
            const att = [...stepAtt, ...(children.attachHere || [])];
            if (att.length) s.a = [...new Set(att)];
            if (children.length) s.ch = children;
            out.push(s);
        }
        return out;
    }

    /** Remembers a finished test; conversion happens once, in build() */
    onTestEnd(test) {
        if (!this.cases) this.cases = new Map();
        // A retried test reports once per attempt — the last call carries every attempt
        this.cases.set(test.id, test);
    }

    /** Converts every remembered test into the model */
    build() {
        // Source order (project → file → line) keeps the report stable between runs;
        // completion order depends on worker timing
        const cases = [...(this.cases || new Map()).values()];
        const projectIndex = new Map();
        const pi = t => {
            const name = t.parent.project() ? t.parent.project().name : '';
            if (!projectIndex.has(name)) projectIndex.set(name, projectIndex.size);
            return projectIndex.get(name);
        };
        cases.forEach(pi);
        cases.sort((a, b) => pi(a) - pi(b) ||
            a.location.file.localeCompare(b.location.file) ||
            a.location.line - b.location.line ||
            a.location.column - b.location.column ||
            a.repeatEachIndex - b.repeatEachIndex);
        for (const test of cases) this.convertTest(test);
        return this.tests;
    }

    convertTest(test) {
        const project = test.parent.project();
        const rootDir = this.options.rootDir;
        const titlePath = test.titlePath();
        // titlePath: ['', project, file, ...describes, title]
        const describes = titlePath.slice(3, -1);
        const file = relFile(rootDir, test.location.file);
        const projectName = project ? project.name : '';
        const key = `${projectName}::${file}::${[...describes, test.title].join(' › ')}`;
        const index = this.tests.length;

        const status = testStatus(test);
        const attempts = test.results.map((result, attemptIdx) => {
            const attachmentIds = new Map();
            for (const att of result.attachments) {
                attachmentIds.set(att, this.addAttachment(att, index, attemptIdx, status));
            }
            const start = result.startTime.getTime();
            const counter = { n: 0, truncated: false };
            const steps = this.convertSteps(result.steps || [], attachmentIds, start, counter);
            const usedInSteps = new Set();
            const markUsed = list => list.forEach(s => { (s.a || []).forEach(id => usedInSteps.add(id)); if (s.ch) markUsed(s.ch); });
            markUsed(steps);

            const attempt = {
                retry: result.retry,
                status: result.status,
                start,
                duration: result.duration,
                worker: result.workerIndex,
                lane: result.parallelIndex,
                errors: (result.errors || []).map(e => serializeError(e, rootDir)).filter(Boolean),
                steps,
                // Every attachment of the attempt, steps reference the same ids
                attachments: [...attachmentIds.values()],
                loose: [...attachmentIds.values()].filter(id => !usedInSteps.has(id))
            };
            if (steps.attachHere) attempt.loose = [...new Set([...attempt.loose, ...steps.attachHere])];
            if (counter.truncated) attempt.stepsTruncated = true;
            if (this.options.stdout) {
                const max = this.options.maxStdoutKB * 1024;
                const out = stdioToText(result.stdout, max);
                const err = stdioToText(result.stderr, max);
                if (out) attempt.stdout = out;
                if (err) attempt.stderr = err;
            }
            if (result.annotations && result.annotations.length) attempt.annotations = result.annotations;
            return attempt;
        });

        const first = attempts[0];
        const last = attempts[attempts.length - 1];
        this.tests.push({
            id: index,
            key,
            title: test.title,
            describes,
            file,
            line: test.location.line,
            project: projectName,
            tags: [...new Set(test.tags || [])],
            annotations: (test.annotations || []).map(a => ({ type: a.type, description: a.description })),
            status,
            expectedStatus: test.expectedStatus,
            failKind: status === 'failed' && last && last.status === 'timedOut' ? 'timedOut' : undefined,
            start: first ? first.start : 0,
            duration: attempts.reduce((sum, a) => sum + a.duration, 0),
            retries: Math.max(0, attempts.length - 1),
            attempts
        });
    }

    onError(error) {
        this.errors.push(serializeError(error, this.options.rootDir));
    }

}

module.exports = { Collector, serializeError, relFile, toPosix };

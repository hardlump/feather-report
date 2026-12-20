'use strict';

const fs = require('fs');
const path = require('path');

const ANSI = /\u001b\[[0-9;]*[A-Za-z]/g;
const stripAnsi = s => String(s || '').replace(ANSI, '');

// ---------------------------------------------------------------- statistics

function computeStats(tests) {
    const stats = { total: tests.length, passed: 0, failed: 0, flaky: 0, skipped: 0, interrupted: 0, timedOut: 0 };
    for (const t of tests) {
        stats[t.status] = (stats[t.status] || 0) + 1;
        if (t.failKind === 'timedOut') stats.timedOut++;
    }
    const executed = stats.total - stats.skipped;
    stats.passRate = executed ? Math.round(((stats.passed + stats.flaky) / executed) * 1000) / 10 : 0;
    return stats;
}

// ---------------------------------------------------------------- error clusters

/**
 * Error signature: the same failure in different tests should get the same key.
 * Takes the headline of the message plus the reason line Playwright adds to expect
 * failures, and blanks out what varies between tests: URLs, numbers, ids, quoted text.
 */
function errorSignature(message) {
    const lines = stripAnsi(message).split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return 'Unknown error';
    // "Error: " in front of nearly every message only adds noise
    const parts = [lines[0].replace(/^Error:\s*/, '')];
    // expect() failures: "Error: element(s) not found" tells more than the headline alone
    const reason = lines.slice(1).find(l => /^Error:/.test(l));
    if (reason) parts.push(reason.replace(/^Error:\s*/, ''));
    return parts.join(' — ')
        .replace(/https?:\/\/[^\s'")]+/g, '<url>')
        .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, '<uuid>')
        .replace(/\b[0-9a-f]{16,}\b/gi, '<hash>')
        .replace(/\d+(\.\d+)?/g, 'N')
        .replace(/\s+/g, ' ')
        .slice(0, 300);
}

/** Groups final failures by error signature, most frequent first */
function clusterErrors(tests) {
    const map = new Map();
    for (const t of tests) {
        if (t.status !== 'failed' && t.status !== 'interrupted') continue;
        const last = t.attempts[t.attempts.length - 1];
        const err = last && last.errors[0];
        const message = err ? err.message : (t.failKind === 'timedOut' ? 'Test timeout' : 'Failed without an error message');
        const sig = errorSignature(message);
        let c = map.get(sig);
        if (!c) {
            c = { signature: sig, sample: message, tests: [] };
            map.set(sig, c);
        }
        c.tests.push(t.id);
    }
    return [...map.values()]
        .sort((a, b) => b.tests.length - a.tests.length)
        .map((c, i) => ({ id: i, ...c, count: c.tests.length }));
}

// ---------------------------------------------------------------- history

const CODE = { passed: 'p', failed: 'f', flaky: 'k', skipped: 's', interrupted: 'i' };
const isFail = c => c === 'f' || c === 'i';

function readHistory(file) {
    try {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (data && Array.isArray(data.runs)) return data;
    } catch {
        // no history yet or a damaged file — start over
    }
    return { version: 1, runs: [] };
}

/**
 * Adds history-derived facts to each test and returns the trend for the report.
 * The file itself is written by writeHistory() so that a failed generation does not
 * leave a half-updated history behind.
 *
 * Per test:
 *   hist     last N statuses, oldest first (codes p/f/k/s/i, '' — test did not exist)
 *   flags    new (first run), newFailure, fixed, streak (consecutive failing runs incl. this)
 *   instability 0..1: how often the status flipped between pass and fail across runs
 */
function applyHistory(tests, history, current, maxRuns) {
    const prevRuns = history.runs.slice(-(maxRuns - 1));
    for (const t of tests) {
        const past = prevRuns.map(r => (r.tests && r.tests[t.key]) || '');
        const now = CODE[t.status] || 's';
        const seq = [...past, now];
        t.hist = seq;

        const lastKnown = [...past].reverse().find(c => c && c !== 's');
        const h = {};
        if (!past.some(Boolean)) h.isNew = true;
        if (isFail(now) && lastKnown && !isFail(lastKnown)) h.newFailure = true;
        if (isFail(now) && !lastKnown && prevRuns.length) h.newFailure = true;
        if ((now === 'p' || now === 'k') && lastKnown && isFail(lastKnown)) h.fixed = true;
        if (isFail(now)) {
            let streak = 0;
            for (let i = seq.length - 1; i >= 0 && isFail(seq[i]); i--) streak++;
            h.streak = streak;
        }
        const known = seq.filter(c => c && c !== 's');
        let flips = 0;
        for (let i = 1; i < known.length; i++) if (isFail(known[i]) !== isFail(known[i - 1])) flips++;
        const flakyRuns = known.filter(c => c === 'k').length;
        if (known.length >= 2) h.instability = Math.min(1, Math.round(((flips + flakyRuns) / known.length) * 100) / 100);
        t.h = h;
    }

    const trend = prevRuns.map(r => ({ time: r.time, name: r.name, stats: r.stats, duration: r.duration }));
    trend.push({ time: current.time, name: current.name, stats: current.stats, duration: current.duration, current: true });
    return trend;
}

function writeHistory(file, history, tests, current, maxRuns) {
    const run = {
        time: current.time,
        name: current.name,
        duration: current.duration,
        stats: current.stats,
        tests: Object.fromEntries(tests.map(t => [t.key, CODE[t.status] || 's']))
    };
    const runs = [...history.runs, run].slice(-maxRuns);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ version: 1, runs }));
}

// ---------------------------------------------------------------- summary

function buildSummary(model, reportFile, reportBytes) {
    const failed = model.tests.filter(t => t.status === 'failed' || t.status === 'interrupted');
    const firstLine = t => {
        const last = t.attempts[t.attempts.length - 1];
        const err = last && last.errors[0];
        return err ? stripAnsi(err.message).split('\n').find(l => l.trim()) || '' : '';
    };
    return {
        title: model.meta.title,
        name: model.meta.name,
        startTime: new Date(model.meta.startTime).toISOString(),
        duration: model.meta.duration,
        status: model.meta.status,
        stats: model.stats,
        newFailures: failed.filter(t => t.h && t.h.newFailure).length,
        fixed: model.tests.filter(t => t.h && t.h.fixed).length,
        failed: failed.map(t => ({
            title: [...t.describes, t.title].join(' › '),
            file: `${t.file}:${t.line}`,
            project: t.project,
            status: t.status,
            error: firstLine(t),
            isNew: !!(t.h && t.h.newFailure),
            streak: t.h && t.h.streak
        })),
        flaky: model.tests.filter(t => t.status === 'flaky').map(t => [...t.describes, t.title].join(' › ')),
        clusters: model.clusters.map(c => ({ signature: c.signature, count: c.count })),
        attachments: {
            embedded: model.attachments.filter(a => !a.dropped).length,
            dropped: model.attachments.filter(a => a.dropped && a.dropped !== 'excluded').length
        },
        report: reportFile ? { file: reportFile, bytes: reportBytes } : undefined
    };
}

module.exports = {
    stripAnsi, computeStats, errorSignature, clusterErrors,
    readHistory, applyHistory, writeHistory, buildSummary
};

'use strict';

const fs = require('fs');
const path = require('path');
const { readSource, extFor } = require('./attachments');

/**
 * Raw data: the model plus original attachment files. Lets you regenerate the report
 * with other options or merge several runs (desktop + mobile, shards) into one report.
 *
 *   <rawDir>/data.json
 *   <rawDir>/files/<id><ext>
 */
function writeRaw(dir, model) {
    fs.rmSync(dir, { recursive: true, force: true });
    const filesDir = path.join(dir, 'files');
    fs.mkdirSync(filesDir, { recursive: true });
    const attachments = model.attachments.map(att => {
        const out = { ...att };
        delete out.source;
        const bytes = readSource(att);
        if (bytes) {
            const name = `${att.id}${extFor(att.contentType, att.name)}`;
            fs.writeFileSync(path.join(filesDir, name), bytes);
            out.file = `files/${name}`;
        }
        return out;
    });
    fs.writeFileSync(path.join(dir, 'data.json'), JSON.stringify({ ...model, attachments }));
}

function readRaw(dir) {
    const model = JSON.parse(fs.readFileSync(path.join(dir, 'data.json'), 'utf8'));
    for (const att of model.attachments) {
        att.source = att.file ? { path: path.join(dir, att.file) } : null;
        delete att.file;
    }
    return model;
}

/** Joins several raw models into one: ids are renumbered, run info is combined */
function mergeModels(models, name) {
    if (models.length === 1) return models[0];
    const tests = [];
    const attachments = [];
    const errors = [];
    for (const m of models) {
        const testOffset = tests.length;
        const attOffset = attachments.length;
        const remapSteps = steps => steps.map(s => ({
            ...s,
            a: s.a ? s.a.map(id => id + attOffset) : undefined,
            ch: s.ch ? remapSteps(s.ch) : undefined
        }));
        for (const t of m.tests) {
            tests.push({
                ...t,
                id: t.id + testOffset,
                attempts: t.attempts.map(a => ({
                    ...a,
                    attachments: a.attachments.map(id => id + attOffset),
                    loose: a.loose.map(id => id + attOffset),
                    steps: remapSteps(a.steps)
                }))
            });
        }
        for (const a of m.attachments) attachments.push({ ...a, id: a.id + attOffset, test: a.test + testOffset });
        errors.push(...(m.errors || []));
    }
    const starts = models.map(m => m.meta.startTime);
    const ends = models.map(m => m.meta.startTime + m.meta.duration);
    const start = Math.min(...starts);
    const statuses = models.map(m => m.meta.status);
    const first = models[0].meta;
    return {
        meta: {
            ...first,
            name: name || models.map(m => m.meta.name).filter(Boolean).join(' + '),
            startTime: start,
            duration: Math.max(...ends) - start,
            status: statuses.find(s => s !== 'passed') || 'passed',
            projects: [...new Set(models.flatMap(m => m.meta.projects || []))],
            planned: models.reduce((sum, m) => sum + (m.meta.planned || m.tests.length), 0),
            merged: models.length
        },
        tests,
        attachments,
        errors
    };
}

module.exports = { writeRaw, readRaw, mergeModels };

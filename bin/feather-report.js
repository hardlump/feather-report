#!/usr/bin/env node
'use strict';

const path = require('path');
const { readRaw, mergeModels } = require('../src/raw');
const { resolveOptions } = require('../src/options');
const { generateReport, VERSION } = require('../src/generate');

const HELP = `feather-report ${VERSION}

Usage:
  feather-report generate <rawDir> [options]        rebuild a report from raw data
  feather-report merge <rawDir> <rawDir>... [opts]  combine several runs into one report

Raw data is written by the reporter when the "rawDir" option is set.
For Playwright shards prefer: npx playwright merge-reports --reporter=playwright-feather-report ./blob-report

Options:
  -o, --output <file>     report file (default: feather-report/index.html)
  --title <text>          report title
  --name <text>           run name
  --max-size <MB>         size budget, 0 — unlimited (default: 45)
  --lang <auto|en|ru>
  --history <file>        history file to read and update (default: off for the CLI)
  --no-images-compression keep screenshots as they are
  --no-summary            do not write summary.json
`;

function parseArgs(argv) {
    const args = { dirs: [], opts: {} };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        const next = () => argv[++i];
        switch (a) {
            case '-o': case '--output': args.opts.outputFile = next(); break;
            case '--title': args.opts.title = next(); break;
            case '--name': args.opts.name = next(); break;
            case '--max-size': args.opts.maxSizeMB = Number(next()) || false; break;
            case '--lang': args.opts.lang = next(); break;
            case '--history': args.opts.history = next(); break;
            case '--no-images-compression': args.opts.imageCompression = false; break;
            case '--no-summary': args.opts.summaryFile = false; break;
            case '-h': case '--help': args.help = true; break;
            default:
                if (!args.command) args.command = a;
                else args.dirs.push(a);
        }
    }
    return args;
}

async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (args.help || !args.command || !args.dirs.length || !['generate', 'merge'].includes(args.command)) {
        console.log(HELP);
        process.exit(args.help ? 0 : 1);
    }
    if (args.command === 'generate' && args.dirs.length !== 1) {
        console.error('generate takes exactly one raw directory, use merge for several');
        process.exit(1);
    }
    if (args.opts.history === undefined) args.opts.history = false;

    const models = args.dirs.map(d => readRaw(path.resolve(d)));
    const model = mergeModels(models, args.opts.name);
    const options = resolveOptions(args.opts);
    if (args.opts.title) model.meta.title = args.opts.title;
    else options.title = model.meta.title || options.title;
    await generateReport(model, options, msg => console.log(`[feather-report] ${msg}`));
}

main().catch(e => {
    console.error(e);
    process.exit(1);
});

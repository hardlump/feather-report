(() => {
'use strict';

// ======================================================================= i18n

const I18N = {
  en: {
    overview: 'Overview', tests: 'Tests', errors: 'Errors', timeline: 'Timeline', history: 'History',
    passed: 'Passed', failed: 'Failed', flaky: 'Flaky', skipped: 'Skipped', interrupted: 'Interrupted', timedOut: 'Timed out',
    total: 'Total', duration: 'Duration', passRate: 'pass rate', tests_n: 'tests', of: 'of',
    runPassed: 'Run passed', runFailed: 'Run failed', runTimedout: 'Run timed out', runInterrupted: 'Run interrupted',
    started: 'Started', workers: 'Workers', projects: 'Projects', environment: 'Environment',
    playwright: 'Playwright', os: 'OS', node: 'Node.js', generator: 'Generator', planned: 'Planned',
    topErrors: 'Top errors', allErrors: 'All errors', slowest: 'Slowest tests', byProject: 'By project', byTag: 'By tag', byFile: 'By file',
    trend: 'Trend', newFailures: 'New failures', fixedTests: 'Fixed', unstable: 'Most unstable', instability: 'Instability',
    search: 'Search tests, files, tags, errors…', groupBy: 'Group', group_suite: 'Suites', group_file: 'Files', group_tag: 'Tags',
    group_project: 'Projects', group_status: 'Status', group_cluster: 'Error', group_annotation: 'Annotation', group_none: 'No grouping',
    sort_order: 'Source order', sort_duration: 'Slowest', sort_name: 'Name', sort_status: 'Status', sort_start: 'Start time', sortBy: 'Sort',
    allProjects: 'All projects', allTags: 'All tags', onlyNew: 'New failures only', showing: 'Showing', clear: 'Reset filters',
    expandAll: 'Expand all', collapseAll: 'Collapse all', noTests: 'No tests match the filters', selectTest: 'Select a test to see details',
    attempt: 'Attempt', retries: 'retries', retry: 'retry', worker: 'worker', steps: 'Steps', attachments: 'Attachments',
    stdout: 'Console output', stderr: 'Error output', error: 'Error', stack: 'Stack trace', allSteps: 'All', userSteps: 'Own',
    noSteps: 'No steps recorded', stepsTruncated: 'The step list was too long and has been cut', copyLink: 'Copy link', copied: 'Copied',
    newFailure: 'New failure', fixedBadge: 'Fixed', failingRuns: 'Failing {n} in a row', newTest: 'New test', unstableBadge: 'Unstable {p}%',
    lastRuns: 'Last {n}', open: 'Open', download: 'Download', close: 'Close', actualSize: 'Actual size',
    dropped_budget: 'Not embedded: the report size limit ({mb} MB) was reached',
    dropped_tooLarge: 'Not embedded: the file is too large', dropped_missing: 'File not found when the report was built',
    dropped_excluded: 'Excluded by the reporter settings', localPath: 'File on disk:',
    traceHint: 'Download the trace and drop it onto trace.playwright.dev or run: npx playwright show-trace <file>',
    openTraceViewer: 'Open trace.playwright.dev', visual: 'Visual comparison', diff: 'Diff', actual: 'Actual', expected: 'Expected', slider: 'Slider',
    droppedNotice: '{n} attachments did not fit into the {mb} MB limit and were left out. Files remain on the machine where the tests ran.',
    globalErrors: 'Errors outside of tests', clusterTests: 'tests', clusterShare: 'of failures', showInTests: 'Show in tests',
    noErrors: 'No failures — nothing to cluster', noHistory: 'History appears after the second run with the history option enabled.',
    zoom: 'Zoom', lane: 'Lane', runs: 'runs', run: 'Run', current: 'current', theme: 'Theme', language: 'Language', truncated: 'truncated',
    keyboard: 'Keys: / search, j/k next/previous test, Esc close', annotations: 'Annotations', noneGroup: '(none)', untagged: '(no tags)',
    flakyTests: 'Flaky tests', passRateTitle: 'Pass rate', runsTitle: 'Runs', showAll: 'Show all {n}', showLess: 'Show fewer', copy: 'Copy', copyPath: 'Copy path', copyTitle: 'Copy test name',
    one_passed: 'Passed', one_failed: 'Failed', one_flaky: 'Flaky', one_skipped: 'Skipped', one_interrupted: 'Interrupted', one_timedOut: 'Timed out'
  },
  ru: {
    overview: 'Обзор', tests: 'Тесты', errors: 'Ошибки', timeline: 'Таймлайн', history: 'История',
    passed: 'Прошли', failed: 'Упали', flaky: 'Нестабильные', skipped: 'Пропущены', interrupted: 'Прерваны', timedOut: 'Таймаут',
    total: 'Всего', duration: 'Длительность', passRate: 'успешных', tests_n: 'тестов', of: 'из',
    runPassed: 'Прогон успешен', runFailed: 'Прогон с ошибками', runTimedout: 'Прогон превысил время', runInterrupted: 'Прогон прерван',
    started: 'Начало', workers: 'Воркеры', projects: 'Проекты', environment: 'Окружение',
    playwright: 'Playwright', os: 'ОС', node: 'Node.js', generator: 'Генератор', planned: 'Запланировано',
    topErrors: 'Частые ошибки', allErrors: 'Все ошибки', slowest: 'Самые долгие тесты', byProject: 'По проектам', byTag: 'По тегам', byFile: 'По файлам',
    trend: 'Динамика', newFailures: 'Новые падения', fixedTests: 'Починились', unstable: 'Самые нестабильные', instability: 'Нестабильность',
    search: 'Поиск по тестам, файлам, тегам, ошибкам…', groupBy: 'Группировка', group_suite: 'Наборы', group_file: 'Файлы', group_tag: 'Теги',
    group_project: 'Проекты', group_status: 'Статус', group_cluster: 'Ошибка', group_annotation: 'Аннотация', group_none: 'Без группировки',
    sort_order: 'Как в коде', sort_duration: 'Самые долгие', sort_name: 'По имени', sort_status: 'По статусу', sort_start: 'По времени запуска', sortBy: 'Сортировка',
    allProjects: 'Все проекты', allTags: 'Все теги', onlyNew: 'Только новые падения', showing: 'Показано', clear: 'Сбросить фильтры',
    expandAll: 'Раскрыть всё', collapseAll: 'Свернуть всё', noTests: 'Нет тестов под эти фильтры', selectTest: 'Выберите тест, чтобы увидеть подробности',
    attempt: 'Попытка', retries: 'перезапусков', retry: 'перезапуск', worker: 'воркер', steps: 'Шаги', attachments: 'Вложения',
    stdout: 'Вывод в консоль', stderr: 'Вывод ошибок', error: 'Ошибка', stack: 'Стек вызовов', allSteps: 'Все', userSteps: 'Свои',
    noSteps: 'Шаги не записаны', stepsTruncated: 'Шагов было слишком много, список обрезан', copyLink: 'Скопировать ссылку', copied: 'Скопировано',
    newFailure: 'Новое падение', fixedBadge: 'Починился', failingRuns: 'Падает {n} подряд', newTest: 'Новый тест', unstableBadge: 'Нестабилен {p}%',
    lastRuns: 'Последние {n}', open: 'Открыть', download: 'Скачать', close: 'Закрыть', actualSize: 'Реальный размер',
    dropped_budget: 'Не вошло в отчёт: достигнут лимит размера ({mb} МБ)',
    dropped_tooLarge: 'Не вошло в отчёт: файл слишком большой', dropped_missing: 'Файл не найден при сборке отчёта',
    dropped_excluded: 'Исключено настройками репортера', localPath: 'Файл на диске:',
    traceHint: 'Скачайте трейс и перетащите его на trace.playwright.dev или выполните: npx playwright show-trace <файл>',
    openTraceViewer: 'Открыть trace.playwright.dev', visual: 'Визуальное сравнение', diff: 'Разница', actual: 'Факт', expected: 'Эталон', slider: 'Шторка',
    droppedNotice: '{n} вложений не поместились в лимит {mb} МБ и не вошли в отчёт. Файлы остались на машине, где шли тесты.',
    globalErrors: 'Ошибки вне тестов', clusterTests: 'тестов', clusterShare: 'от всех падений', showInTests: 'Показать в тестах',
    noErrors: 'Падений нет — группировать нечего', noHistory: 'История появится со второго прогона, если включена опция history.',
    zoom: 'Масштаб', lane: 'Поток', runs: 'прогонов', run: 'Прогон', current: 'текущий', theme: 'Тема', language: 'Язык', truncated: 'обрезано',
    keyboard: 'Клавиши: / поиск, j/k следующий/предыдущий тест, Esc закрыть', annotations: 'Аннотации', noneGroup: '(нет)', untagged: '(без тегов)',
    flakyTests: 'Нестабильные тесты', passRateTitle: 'Доля успешных', runsTitle: 'Прогоны', showAll: 'Показать все {n}', showLess: 'Свернуть', copy: 'Копировать', copyPath: 'Скопировать путь', copyTitle: 'Скопировать название теста',
    one_passed: 'Прошёл', one_failed: 'Упал', one_flaky: 'Нестабилен', one_skipped: 'Пропущен', one_interrupted: 'Прерван', one_timedOut: 'Таймаут'
  }
};

// ======================================================================= icons

const ICON = {
  feather: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 3.8c-5.4.6-10 4.6-11.6 10.4L7 20l1.6-1.2c.9-2.6 2.2-4.4 4-5.7l-.8 3.4c3.6-.8 7.1-3.9 8-8.8l-2.6.4 2.7-2.2c.3-.7.3-1.4.3-2.1z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
  flaky: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7"/></svg>',
  skip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 12h12"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5.5" width="3.6" height="13" rx="1"/><rect x="13.9" y="5.5" width="3.6" height="13" rx="1"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10l5-3v10l-5-3z"/></svg>',
  trace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  step: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="3.5"/></svg>',
  expect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>',
  api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l7 16 2-7 7-2z"/></svg>',
  hook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v11a4 4 0 1 1-8 0"/><circle cx="12" cy="3.5" r="1"/></svg>',
  fixture: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M14.5 5.5l4 4-9 9H5.5v-4z"/><path d="M12.5 7.5l4 4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  fullscreen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>'
};
const STATUS_ICON = { passed: ICON.check, failed: ICON.x, timedOut: ICON.clock, flaky: ICON.flaky, skipped: ICON.skip, interrupted: ICON.pause };
const STATUSES = ['passed', 'failed', 'flaky', 'skipped', 'interrupted'];
const STATUS_ORDER = { failed: 0, interrupted: 1, flaky: 2, passed: 3, skipped: 4 };
const KIND_ICON = { image: ICON.image, video: ICON.video, trace: ICON.trace, text: ICON.text, other: ICON.other };
const CAT_ICON = { 'test.step': ICON.step, expect: ICON.expect, 'pw:api': ICON.api, hook: ICON.hook, fixture: ICON.fixture };

// ======================================================================= helpers

const $ = (sel, root = document) => root.querySelector(sel);

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      // native title tooltips look different in every browser — ours are drawn by tipFor()
      else if (k === 'title') el.setAttribute('data-tip', v);
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k === null || k === undefined || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
  return el;
}
const icon = (name, cls) => h('span', { class: cls || 'ic', html: ICON[name] || '', style: { display: 'inline-flex' } });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let LANG = 'en';
let T = I18N.en;
const t = (key, vars) => {
  let s = T[key] ?? I18N.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
};

function fmtDur(ms) {
  if (ms === undefined || ms === null || isNaN(ms)) return '—';
  if (ms < 1000) return `${Math.round(ms)} ${LANG === 'ru' ? 'мс' : 'ms'}`;
  const s = ms / 1000;
  if (s < 60) return `${s.toFixed(s < 10 ? 1 : 0)} ${LANG === 'ru' ? 'с' : 's'}`;
  const m = Math.floor(s / 60), sec = Math.round(s % 60);
  if (m < 60) return LANG === 'ru' ? `${m} мин ${sec} с` : `${m}m ${String(sec).padStart(2, '0')}s`;
  const hh = Math.floor(m / 60), mm = m % 60;
  return LANG === 'ru' ? `${hh} ч ${mm} мин` : `${hh}h ${String(mm).padStart(2, '0')}m`;
}
function fmtSize(b) {
  if (!b && b !== 0) return '';
  const u = LANG === 'ru' ? ['Б', 'КБ', 'МБ', 'ГБ'] : ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  while (b >= 1024 && i < 3) { b /= 1024; i++; }
  return `${b.toFixed(i && b < 10 ? 1 : 0)} ${u[i]}`;
}
const fmtDate = ms => new Date(ms).toLocaleString(LANG === 'ru' ? 'ru-RU' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
const fmtTime = ms => new Date(ms).toLocaleTimeString(LANG === 'ru' ? 'ru-RU' : 'en-GB');
const pct = (n, total) => (total ? Math.round((n / total) * 1000) / 10 : 0);
const statusLabel = s => t(s);
const plural = (n, en, ru) => {
  if (LANG !== 'ru') return `${n} ${n === 1 ? en[0] : en[1]}`;
  const m10 = n % 10, m100 = n % 100;
  const f = m10 === 1 && m100 !== 11 ? ru[0] : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? ru[1] : ru[2];
  return `${n} ${f}`;
};
const nTests = n => plural(n, ['test', 'tests'], ['тест', 'теста', 'тестов']);
const nRuns = n => plural(n, ['run', 'runs'], ['прогон', 'прогона', 'прогонов']);
const nRetries = n => plural(n, ['retry', 'retries'], ['перезапуск', 'перезапуска', 'перезапусков']);
const nProjects = n => plural(n, ['project', 'projects'], ['проект', 'проекта', 'проектов']);

function statusIcon(status) {
  return h('span', { class: `si ${status}`, html: STATUS_ICON[status] || ICON.skip, title: statusLabel(status) });
}
function pill(status, text) {
  return h('span', { class: `pill ${status}`, html: STATUS_ICON[status] || '' }, text || t(`one_${status}`));
}

// ANSI escape sequences (colored expect diffs) → HTML
const ANSI_RE = /\u001b\[([0-9;]*)m/g;
const ANSI_FG = { 30: 'gray', 31: 'red', 32: 'green', 33: 'yellow', 34: 'blue', 35: 'magenta', 36: 'cyan', 37: '', 90: 'gray', 91: 'red', 92: 'green', 93: 'yellow', 94: 'blue', 95: 'magenta', 96: 'cyan' };
function ansiToHtml(text) {
  text = String(text ?? '');
  let out = '', last = 0, open = 0;
  let state = { fg: '', bg: '', bold: false, dim: false };
  const openSpan = () => {
    const cls = [state.fg && `a-${state.fg}`, state.bg && `a-bg-${state.bg}`, state.bold && 'a-bold', state.dim && 'a-dim'].filter(Boolean);
    if (cls.length) { out += `<span class="${cls.join(' ')}">`; open++; }
  };
  const closeAll = () => { out += '</span>'.repeat(open); open = 0; };
  text.replace(ANSI_RE, (m, codes, idx) => {
    out += esc(text.slice(last, idx));
    last = idx + m.length;
    closeAll();
    for (const c of (codes || '0').split(';').map(Number)) {
      if (c === 0) state = { fg: '', bg: '', bold: false, dim: false };
      else if (c === 1) state.bold = true;
      else if (c === 2) state.dim = true;
      else if (c === 22) { state.bold = false; state.dim = false; }
      else if (c === 39) state.fg = '';
      else if (c === 49) state.bg = '';
      else if (ANSI_FG[c] !== undefined) state.fg = ANSI_FG[c];
      else if (c === 41) state.bg = 'red';
      else if (c === 42) state.bg = 'green';
    }
    openSpan();
    return m;
  });
  out += esc(text.slice(last));
  closeAll();
  return out;
}
const stripAnsi = s => String(s ?? '').replace(/\u001b\[[0-9;]*[A-Za-z]/g, '');
const firstLine = s => stripAnsi(s).split('\n').find(l => l.trim()) || '';

function toast(msg) {
  const el = h('div', { class: 'toast' }, msg);
  document.body.append(el);
  setTimeout(() => el.remove(), 1600);
}
function copy(text) {
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
    .then(() => toast(t('copied')))
    .catch(() => {
      const ta = h('textarea', { style: { position: 'fixed', opacity: '0' } });
      ta.value = text; document.body.append(ta); ta.select();
      try { document.execCommand('copy'); toast(t('copied')); } catch (e) { /* ignore */ }
      ta.remove();
    });
}

// ======================================================================= tooltips

let tipEl = null;
function tipBox(html) {
  if (!tipEl) { tipEl = h('div', { class: 'tooltip', role: 'tooltip' }); document.body.append(tipEl); }
  tipEl.innerHTML = html;
  tipEl.style.display = 'block';
  return tipEl;
}
/** Tooltip that follows the pointer (timeline bars) */
function showTip(e, html) {
  const el = tipBox(html);
  const x = Math.min(e.clientX + 14, window.innerWidth - el.offsetWidth - 10);
  const y = e.clientY + 16 + el.offsetHeight > window.innerHeight ? e.clientY - el.offsetHeight - 10 : e.clientY + 16;
  el.style.left = `${x}px`; el.style.top = `${y}px`;
}
const hideTip = () => { if (tipEl) tipEl.style.display = 'none'; };

/** Tooltip anchored to an element with data-tip: below it, or above when there is no room */
function tipFor(target) {
  const text = target.getAttribute('data-tip');
  if (!text || !target.isConnected) return;
  const el = tipBox(esc(text));
  const r = target.getBoundingClientRect();
  const gap = 8;
  let top = r.bottom + gap;
  if (top + el.offsetHeight > window.innerHeight - 6) top = r.top - el.offsetHeight - gap;
  const left = Math.max(8, Math.min(r.left + r.width / 2 - el.offsetWidth / 2, window.innerWidth - el.offsetWidth - 8));
  el.style.left = `${left}px`; el.style.top = `${Math.max(6, top)}px`;
}
let tipTarget = null, tipTimer = 0;
document.addEventListener('mouseover', e => {
  const el = e.target.closest ? e.target.closest('[data-tip]') : null;
  if (el === tipTarget) return;
  clearTimeout(tipTimer);
  if (tipTarget) hideTip();
  tipTarget = el;
  if (el) tipTimer = setTimeout(() => tipFor(el), 380);
});
document.addEventListener('mousedown', () => { clearTimeout(tipTimer); if (tipTarget) { hideTip(); tipTarget = null; } }, true);
window.addEventListener('scroll', () => { if (tipTarget) { clearTimeout(tipTimer); hideTip(); tipTarget = null; } }, true);

// ======================================================================= controls
// Every control is our own: native select/details/range/video look different in each
// browser and cannot be styled to match the report

let dd = null;
function closeDropdown(focusButton) {
  if (!dd) return;
  const { btn, menu, cleanup } = dd;
  dd = null;
  cleanup();
  menu.classList.add('closing');
  setTimeout(() => menu.remove(), 110);
  btn.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  if (focusButton) btn.focus();
}
function openDropdown(btn, options, value, pick) {
  if (dd && dd.btn === btn) { closeDropdown(); return; }
  closeDropdown();
  hideTip();
  const menu = h('div', { class: 'dd-menu', role: 'listbox' });
  let active = Math.max(0, options.findIndex(o => o[0] === value));
  const items = options.map(([v, label], i) => h('div', {
    class: `dd-item${v === value ? ' sel' : ''}`, role: 'option', 'aria-selected': String(v === value),
    onclick: e => { e.stopPropagation(); closeDropdown(true); if (v !== value) pick(v); },
    onmousemove: () => { if (active !== i) setActive(i, false); }
  }, h('span', { class: 'dd-text' }, label), h('span', { class: 'dd-check', html: ICON.check })));
  menu.append(...items);
  document.body.append(menu);

  function setActive(i, scroll = true) {
    active = (i + items.length) % items.length;
    items.forEach((el, j) => el.classList.toggle('active', j === active));
    const el = items[active];
    if (scroll && el) {
      if (el.offsetTop < menu.scrollTop) menu.scrollTop = el.offsetTop - 4;
      else if (el.offsetTop + el.offsetHeight > menu.scrollTop + menu.clientHeight) menu.scrollTop = el.offsetTop + el.offsetHeight - menu.clientHeight + 4;
    }
  }
  const place = () => {
    const r = btn.getBoundingClientRect();
    const gap = 6;
    menu.style.minWidth = `${r.width}px`;
    const below = window.innerHeight - r.bottom - gap - 8;
    const up = menu.offsetHeight > below && r.top > below;
    menu.classList.toggle('up', up);
    menu.style.top = `${up ? r.top - gap - menu.offsetHeight : r.bottom + gap}px`;
    menu.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - menu.offsetWidth - 8))}px`;
  };
  place();
  setActive(active);

  const onKey = e => {
    if (e.key === 'ArrowDown') setActive(active + 1);
    else if (e.key === 'ArrowUp') setActive(active - 1);
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(items.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') items[active].click();
    else if (e.key === 'Escape') closeDropdown(true);
    else if (e.key === 'Tab') { closeDropdown(); return; }
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const onDown = e => { if (!menu.contains(e.target) && !btn.contains(e.target)) closeDropdown(); };
  const onScroll = e => { if (!menu.contains(e.target)) closeDropdown(); };
  const onResize = () => closeDropdown();
  document.addEventListener('keydown', onKey, true);
  document.addEventListener('mousedown', onDown, true);
  window.addEventListener('scroll', onScroll, true);
  window.addEventListener('resize', onResize);
  btn.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  dd = {
    btn, menu, cleanup: () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    }
  };
}
/** Dropdown list: options are [value, label] pairs */
function dropdown({ value, options, onChange, prefix, tip }) {
  const label = h('span', { class: 'dd-label' });
  const draw = () => {
    const cur = options.find(o => o[0] === value) || options[0];
    label.innerHTML = '';
    if (prefix) label.append(h('span', { class: 'dd-prefix' }, prefix));
    label.append(cur ? cur[1] : '');
  };
  draw();
  const btn = h('button', { class: 'dd', type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'data-tip': tip || null },
    label, h('span', { class: 'dd-chev', html: ICON.chev }));
  const open = () => openDropdown(btn, options, value, v => { value = v; draw(); onChange(v); });
  btn.addEventListener('click', e => { e.stopPropagation(); open(); });
  btn.addEventListener('keydown', e => { if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !dd) { e.preventDefault(); e.stopPropagation(); open(); } });
  return btn;
}

/** Disclosure block with our own chevron instead of the <details> marker */
function collapsible(title, body, open = false) {
  const el = h('div', { class: `collapse${open ? ' open' : ''}` });
  const head = h('button', {
    class: 'collapse-head', type: 'button', 'aria-expanded': String(open),
    onclick: () => { const o = el.classList.toggle('open'); head.setAttribute('aria-expanded', String(o)); }
  }, h('span', { class: 'collapse-chev', html: ICON.chev }), title);
  el.append(head, h('div', { class: 'collapse-body' }, body));
  return el;
}

/** Slider without <input type=range> */
function slider({ min, max, step, value, onInput, format }) {
  const fill = h('i', { class: 'fill' });
  const thumb = h('i', { class: 'thumb' });
  const out = h('span', { class: 'slider-val' });
  const el = h('span', { class: 'slider', role: 'slider', tabindex: '0', 'aria-valuemin': min, 'aria-valuemax': max },
    h('i', { class: 'track' }), fill, thumb);
  const set = (v, notify) => {
    v = Math.min(max, Math.max(min, Math.round(v / step) * step));
    const p = ((v - min) / (max - min)) * 100;
    // the thumb travels inside the track, so at the ends it does not stick out
    const pos = `calc(8px + (100% - 16px) * ${p / 100})`;
    fill.style.width = pos;
    thumb.style.left = pos;
    el.setAttribute('aria-valuenow', v);
    out.textContent = format ? format(v) : v;
    if (notify && v !== value) { value = v; onInput(v); }
    value = v;
  };
  const fromPointer = e => { const r = el.getBoundingClientRect(); set(min + ((e.clientX - r.left - 8) / (r.width - 16)) * (max - min), true); };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); el.classList.add('drag'); fromPointer(e); });
  el.addEventListener('pointermove', e => { if (el.classList.contains('drag')) fromPointer(e); });
  el.addEventListener('pointerup', () => el.classList.remove('drag'));
  el.addEventListener('keydown', e => {
    const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
    if (d) { e.preventDefault(); e.stopPropagation(); set(value + d * (e.shiftKey ? 5 : 1), true); }
  });
  set(value, false);
  return h('span', { class: 'slider-wrap' }, el, out);
}

/** Video player with our own controls */
function videoPlayer(url) {
  const video = h('video', { src: url, autoplay: true, playsinline: true });
  const play = h('button', { class: 'vp-btn', type: 'button', html: ICON.pause });
  const fill = h('i', { class: 'fill' });
  const knob = h('i', { class: 'knob' });
  const bar = h('div', { class: 'vp-bar' }, fill, knob);
  const time = h('span', { class: 'vp-time' }, '0:00 / 0:00');
  const speeds = [1, 1.5, 2, 0.5];
  const speed = h('button', { class: 'vp-btn vp-speed', type: 'button' }, '1×');
  const full = h('button', { class: 'vp-btn', type: 'button', html: ICON.fullscreen });
  const wrap = h('div', { class: 'vp' }, video, h('div', { class: 'vp-controls' }, play, time, bar, speed, full));
  const clock = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const toggle = () => (video.paused ? video.play() : video.pause());
  const sync = () => {
    const p = video.duration ? (video.currentTime / video.duration) * 100 : 0;
    fill.style.width = `${p}%`; knob.style.left = `${p}%`;
    time.textContent = `${clock(video.currentTime)} / ${clock(video.duration)}`;
  };
  play.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  video.addEventListener('play', () => { play.innerHTML = ICON.pause; });
  video.addEventListener('pause', () => { play.innerHTML = ICON.play; });
  video.addEventListener('timeupdate', sync);
  video.addEventListener('loadedmetadata', sync);
  const seek = e => { const r = bar.getBoundingClientRect(); if (video.duration) { video.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * video.duration; sync(); } };
  bar.addEventListener('pointerdown', e => { bar.setPointerCapture(e.pointerId); bar.classList.add('drag'); seek(e); });
  bar.addEventListener('pointermove', e => { if (bar.classList.contains('drag')) seek(e); });
  bar.addEventListener('pointerup', () => bar.classList.remove('drag'));
  speed.addEventListener('click', () => { const i = (speeds.indexOf(video.playbackRate) + 1) % speeds.length; video.playbackRate = speeds[i]; speed.textContent = `${speeds[i]}×`; });
  full.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (wrap.requestFullscreen) wrap.requestFullscreen(); });
  return wrap;
}

// ======================================================================= data

let D;
const blobCache = new Map();

function b64ToBytes(b64) {
  const bin = atob(b64.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
async function loadData() {
  const bytes = b64ToBytes($('#fr-data').textContent);
  if (typeof DecompressionStream === 'undefined') throw new Error('This browser cannot unpack the report (no DecompressionStream). Use a current Chrome, Edge, Firefox or Safari.');
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
}
function attBlob(att) {
  if (blobCache.has(att.id)) return blobCache.get(att.id);
  let blob = null;
  if (att.text !== undefined) blob = new Blob([att.text], { type: att.type || 'text/plain' });
  else {
    const el = document.getElementById(`fr-a-${att.id}`);
    if (el) blob = new Blob([b64ToBytes(el.textContent)], { type: att.type });
  }
  const url = blob ? URL.createObjectURL(blob) : null;
  blobCache.set(att.id, url);
  return url;
}
const isEmbedded = att => !att.dropped && (att.text !== undefined || att.bytes);
function attFileName(att) {
  const base = att.name.replace(/[\\/:*?"<>|]+/g, '_');
  const ext = att.type === 'image/webp' ? '.webp' : att.type === 'image/jpeg' ? '.jpg' : (att.ext || '');
  return /\.[a-z0-9]{2,5}$/i.test(base) && !(att.originalSize) ? base : base.replace(/\.(png|jpe?g)$/i, '') + ext;
}
function download(att) {
  const url = attBlob(att);
  if (!url) return;
  const a = h('a', { href: url, download: attFileName(att) });
  document.body.append(a); a.click(); a.remove();
}

function prepare(data) {
  D = data;
  D.byId = D.tests;
  D.att = D.attachments;
  D.runStart = Math.min(...D.tests.map(x => x.start).filter(Boolean), D.meta.startTime);
  D.hasHistory = Array.isArray(D.trend) && D.trend.length > 1;
  D.clusterOf = new Map();
  for (const c of D.clusters) for (const id of c.tests) D.clusterOf.set(id, c);
  D.tags = [...new Set(D.tests.flatMap(x => x.tags))].sort();
  D.projects = [...new Set(D.tests.map(x => x.project))].filter(p => p !== undefined);
  D.annotationTypes = [...new Set(D.tests.flatMap(x => x.annotations.map(a => a.type)))].sort();
  for (const x of D.tests) {
    const last = x.attempts[x.attempts.length - 1];
    x.err = last && last.errors[0] ? firstLine(last.errors[0].message).replace(/^Error:\s*/, '') : '';
    // Inline tags ("adds to cart @smoke") are shown as chips, not repeated in the title
    const clean = x.tags.reduce((s, tg) => s.replace(new RegExp(`(^|\\s)${tg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=\\s|$)`, 'g'), ' '), x.title).replace(/\s+/g, ' ').trim();
    x.name = clean || x.title;
    x.full = [...x.describes, x.name].join(' › ');
    x.searchText = [x.full, x.file, x.project, x.tags.join(' '), x.annotations.map(a => `${a.type} ${a.description || ''}`).join(' '), x.err].join(' ').toLowerCase();
  }
  D.droppedBudget = D.att.filter(a => a.dropped === 'budget').length;
}

// ======================================================================= state & routing

const state = {
  tab: 'overview', q: '', status: [], group: 'suite', sort: 'order', project: '', tag: '', onlyNew: false,
  test: null, attempt: null, annotation: '', steps: 'all', zoom: 1
};
const DEFAULTS = { ...state };
const ROUTE_KEYS = ['q', 'status', 'group', 'sort', 'project', 'tag', 'onlyNew', 'test', 'attempt', 'annotation', 'steps'];

function readHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [tab, query] = raw.split('?');
  const p = new URLSearchParams(query || '');
  Object.assign(state, DEFAULTS);
  state.tab = ['overview', 'tests', 'errors', 'timeline', 'history'].includes(tab) ? tab : 'overview';
  for (const k of ROUTE_KEYS) {
    if (!p.has(k)) continue;
    const v = p.get(k);
    if (k === 'status') state.status = v ? v.split(',') : [];
    else if (k === 'test' || k === 'attempt') state[k] = v === '' ? null : Number(v);
    else if (k === 'onlyNew') state.onlyNew = v === '1';
    else state[k] = v;
  }
}
function writeHash(replace) {
  const p = new URLSearchParams();
  for (const k of ROUTE_KEYS) {
    const v = state[k];
    const d = DEFAULTS[k];
    if (k === 'status') { if (v.length) p.set(k, v.join(',')); continue; }
    if (k === 'onlyNew') { if (v) p.set(k, '1'); continue; }
    if (v !== d && v !== null && v !== '') p.set(k, String(v));
  }
  const qs = p.toString();
  const hash = `#/${state.tab}${qs ? `?${qs}` : ''}`;
  if (hash === location.hash) return;
  if (replace) history.replaceState(null, '', hash);
  else history.pushState(null, '', hash);
}
function go(patch, opts = {}) {
  Object.assign(state, patch);
  writeHash(opts.replace);
  render(opts);
}
window.addEventListener('popstate', () => { readHash(); render({ full: true }); });

// ======================================================================= theme & language

function store(key, val) { try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; } return null; }
function applyTheme(theme) {
  const dark = theme === 'dark' || (theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
function currentTheme() { return document.documentElement.dataset.theme; }
function setLang(lang) {
  LANG = I18N[lang] ? lang : 'en';
  T = I18N[LANG];
  document.documentElement.lang = LANG;
}

// ======================================================================= shell

let root;
function render(opts = {}) {
  hideTip();
  closeDropdown();
  if (opts.full || !root || root.dataset.tab !== state.tab) {
    renderShell();
    return;
  }
  if (state.tab === 'tests') {
    if (!opts.detailOnly) renderTestList();
    if (!opts.listOnly) renderDetail();
  } else renderShell();
}

function runStatusInfo() {
  const s = D.meta.status;
  const map = { passed: ['runPassed', 'passed'], failed: ['runFailed', 'failed'], timedout: ['runTimedout', 'failed'], interrupted: ['runInterrupted', 'interrupted'] };
  const [key, cls] = map[s] || map.failed;
  return { text: t(key), cls };
}

function renderShell() {
  const app = $('#app');
  app.innerHTML = '';
  const st = D.stats;
  const rs = runStatusInfo();
  const title = D.meta.title || 'Test report';
  document.title = `${title}${D.meta.name ? ` · ${D.meta.name}` : ''} — ${st.passed}/${st.total}`;

  const tabs = [
    ['overview', t('overview')],
    ['tests', t('tests'), st.total],
    ['errors', t('errors'), D.clusters.reduce((s, c) => s + c.count, 0), true],
    ['timeline', t('timeline')]
  ];
  if (D.hasHistory) tabs.push(['history', t('history')]);

  const top = h('header', { class: 'topbar' },
    h('div', { class: 'topbar-inner' },
      h('div', { class: 'brand-row' },
        h('div', { class: 'logo', html: ICON.feather }),
        h('div', { class: 'titles' },
          h('h1', null, title, D.meta.name ? h('span', { class: 'muted', style: { fontWeight: 500 } }, ` · ${D.meta.name}`) : null),
          h('div', { class: 'sub' },
            h('span', { class: `run-status`, style: { color: `var(--${rs.cls})` } }, rs.text),
            h('span', { html: ICON.calendar.replace('<svg', '<svg width="13" height="13"') }, fmtDate(D.meta.startTime)),
            h('span', { html: ICON.clock.replace('<svg', '<svg width="13" height="13"') }, fmtDur(D.meta.duration)),
            h('span', null, `${nTests(st.total)} · ${st.passRate}% ${t('passRate')}`)
          )
        ),
        h('div', { class: 'tools' },
          h('button', { class: 'icon-btn', title: t('language'), onclick: () => { setLang(LANG === 'ru' ? 'en' : 'ru'); store('fr-lang', LANG); render({ full: true }); } }, LANG.toUpperCase()),
          h('button', {
            class: 'icon-btn', title: t('theme'), html: currentTheme() === 'dark' ? ICON.sun : ICON.moon,
            onclick: () => { const next = currentTheme() === 'dark' ? 'light' : 'dark'; store('fr-theme', next); applyTheme(next); render({ full: true }); }
          })
        )
      ),
      h('nav', { class: 'tabs' }, tabs.map(([id, label, count, bad]) =>
        h('button', { class: `tab${state.tab === id ? ' active' : ''}`, onclick: () => go({ tab: id }) },
          label, count ? h('span', { class: `count${bad ? ' bad' : ''}` }, count) : null)))
    )
  );
  const main = h('main');
  root = main;
  main.dataset.tab = state.tab;
  app.append(top, main);

  if (state.tab === 'overview') renderOverview(main);
  else if (state.tab === 'tests') renderTests(main);
  else if (state.tab === 'errors') renderErrors(main);
  else if (state.tab === 'timeline') renderTimeline(main);
  else if (state.tab === 'history') renderHistory(main);

  if (state.tab !== 'tests') {
    main.append(h('footer', null, `${D.generator} · ${t('keyboard')}`));
  }
}

// ======================================================================= overview

const STATUS_COLOR = s => `var(--${s})`;

function donut(stats) {
  const size = 168, r = 70, c = 2 * Math.PI * r;
  const parts = STATUSES.map(s => [s, stats[s] || 0]).filter(([, n]) => n > 0);
  let offset = 0;
  const gap = parts.length > 1 ? 2 : 0;
  const circles = parts.map(([s, n]) => {
    const len = (n / stats.total) * c;
    const el = `<circle data-s="${s}" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${STATUS_COLOR(s)}" stroke-width="13"
      stroke-dasharray="${Math.max(0, len - gap)} ${c}" stroke-dashoffset="${-offset}" stroke-linecap="butt" data-tip="${esc(statusLabel(s))}: ${n}"></circle>`;
    offset += len;
    return el;
  }).join('');
  const wrap = h('div', { class: 'donut' });
  wrap.innerHTML = `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="13"/>${circles}</svg>`;
  wrap.append(h('div', { class: 'center' }, h('div', { class: 'pct' }, `${stats.passRate}%`), h('div', { class: 'lbl' }, t('passRateTitle'))));
  wrap.querySelectorAll('circle[data-s]').forEach(el => el.addEventListener('click', () => go({ tab: 'tests', status: [el.dataset.s], test: null })));
  return wrap;
}

function statusBar(counts, total) {
  return h('div', { class: 'stack' }, STATUSES.filter(s => counts[s]).map(s =>
    h('i', { style: { width: `${(counts[s] / total) * 100}%`, background: STATUS_COLOR(s) }, title: `${statusLabel(s)}: ${counts[s]}` })));
}

function countBy(tests, keyFn) {
  const map = new Map();
  for (const x of tests) {
    for (const k of [].concat(keyFn(x))) {
      if (!map.has(k)) map.set(k, { name: k, total: 0 });
      const g = map.get(k);
      g.total++;
      g[x.status] = (g[x.status] || 0) + 1;
    }
  }
  return [...map.values()];
}

function barsCard(title, rows, onClick, limit = 10) {
  rows.sort((a, b) => ((b.failed || 0) + (b.interrupted || 0)) - ((a.failed || 0) + (a.interrupted || 0)) || b.total - a.total);
  return h('div', { class: 'bars' }, rows.slice(0, limit).map(r =>
    h('div', { class: 'bar-row', onclick: () => onClick(r.name), title: r.name },
      h('div', { class: 'name' }, r.name || t('noneGroup')),
      statusBar(r, r.total),
      h('div', { class: 'num' }, `${r.passed || 0}/${r.total}`, (r.failed || 0) ? h('span', { style: { color: 'var(--failed)' } }, ` · ${r.failed}✗`) : null))));
}

function trendChart(trend, height = 190) {
  const wrap = h('div', { style: { width: '100%' } });
  const draw = () => { wrap.innerHTML = trendSvg(trend, Math.max(320, wrap.clientWidth || 760), height); };
  requestAnimationFrame(draw);
  if (window.ResizeObserver) { let last = 0; new ResizeObserver(() => { if (Math.abs(wrap.clientWidth - last) > 4) { last = wrap.clientWidth; draw(); } }).observe(wrap); }
  return wrap;
}
function trendSvg(trend, W, height) {
  const H = height, padL = 32, padB = 22, padT = 10;
  const sameDay = new Set(trend.map(r => new Date(r.time).toDateString())).size === 1;
  const n = trend.length;
  const max = Math.max(...trend.map(r => r.stats.total), 1);
  const bw = Math.min(38, (W - padL - 10) / n * 0.68);
  const step = (W - padL - 10) / n;
  let bars = '';
  trend.forEach((r, i) => {
    const x = padL + i * step + (step - bw) / 2;
    let y = H - padB;
    for (const s of ['passed', 'flaky', 'failed', 'interrupted', 'skipped']) {
      const v = r.stats[s] || 0;
      if (!v) continue;
      const hgt = (v / max) * (H - padB - padT);
      y -= hgt;
      bars += `<rect class="bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${hgt.toFixed(1)}" fill="${STATUS_COLOR(s)}" rx="2" data-tip="${esc(fmtDate(r.time))}&#10;${esc(statusLabel(s))}: ${v}"></rect>`;
    }
    const loc = LANG === 'ru' ? 'ru-RU' : 'en-GB';
    const label = sameDay ? new Date(r.time).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })
      : new Date(r.time).toLocaleDateString(loc, { day: '2-digit', month: '2-digit' });
    // as many labels as fit; the current run is always labeled and nothing crowds it
    const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((W - padL) / 58))));
    if (r.current || (i % every === 0 && (n - 1 - i) * step >= 52)) {
      bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle"${r.current ? ' style="font-weight:700;fill:var(--text)"' : ''}>${esc(label)}</text>`;
    }
  });
  // pass-rate line on top
  const pts = trend.map((r, i) => {
    const executed = r.stats.total - (r.stats.skipped || 0);
    const rate = executed ? (r.stats.passed + (r.stats.flaky || 0)) / executed : 0;
    return [padL + i * step + step / 2, padT + (1 - rate) * (H - padB - padT)];
  });
  const line = pts.length > 1 ? `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>` +
    pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>`).join('') : '';
  let grid = '';
  for (const f of [0, 0.5, 1]) {
    const y = padT + f * (H - padB - padT);
    grid += `<line class="grid-line" x1="${padL}" x2="${W - 6}" y1="${y}" y2="${y}"/><text x="${padL - 6}" y="${y + 3}" text-anchor="end">${Math.round(max * (1 - f))}</text>`;
  }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="height:${H}px">${grid}${bars}${line}</svg>`;
}

function testRowMini(x, right) {
  return h('div', { class: 'mini-row', onclick: () => openTest(x.id), title: x.full },
    statusIcon(x.status), h('span', { class: 't' }, x.full), right ? h('span', { class: 'r' }, right) : null);
}

function renderOverview(main) {
  const st = D.stats;
  const stat = (k, v, d, color, status) => h('div', {
    class: `stat${status ? ' click' : ''}`, style: { '--c': color },
    onclick: status ? () => go({ tab: 'tests', status: status === 'all' ? [] : [status], test: null }) : null
  }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), d ? h('div', { class: 'd' }, d) : null);

  const grid = h('div', { class: 'grid' });
  main.append(grid);

  if (D.droppedBudget) {
    grid.append(h('div', { class: 'span-12 notice', html: ICON.alert },
      h('div', null, t('droppedNotice', { n: D.droppedBudget, mb: D.ui.maxSizeMB }))));
  }
  if (D.errors && D.errors.length) {
    grid.append(h('div', { class: 'span-12 notice bad', html: ICON.alert },
      h('div', null, h('b', null, `${t('globalErrors')}: `), D.errors.map(e => firstLine(e.message)).join(' · '))));
  }

  // hero card
  const legend = h('div', { class: 'legend' }, STATUSES.filter(s => st[s]).map(s =>
    h('div', { class: 'legend-row', onclick: () => go({ tab: 'tests', status: [s], test: null }) },
      h('span', { class: 'dot', style: { background: STATUS_COLOR(s) } }),
      h('span', { class: 'name' }, statusLabel(s)),
      h('span', { class: 'num' }, st[s]),
      h('span', { class: 'pc' }, `${pct(st[s], st.total)}%`))));
  grid.append(h('div', { class: 'card span-5' }, h('h3', null, t('overview')), h('div', { class: 'hero' }, donut(st), legend)));

  // stat tiles
  const newFail = D.tests.filter(x => x.h && x.h.newFailure).length;
  const fixed = D.tests.filter(x => x.h && x.h.fixed).length;
  const tiles = h('div', { class: 'stats' },
    stat(t('total'), st.total, D.meta.planned && D.meta.planned !== st.total ? `${t('planned')}: ${D.meta.planned}` : nProjects(D.projects.filter(Boolean).length || 1), 'var(--accent)', 'all'),
    stat(t('passed'), st.passed, `${pct(st.passed, st.total)}%`, 'var(--passed)', 'passed'),
    stat(t('failed'), st.failed, st.timedOut ? `${t('timedOut')}: ${st.timedOut}` : (D.hasHistory ? `${t('newFailures')}: ${newFail}` : `${pct(st.failed, st.total)}%`), 'var(--failed)', 'failed'),
    stat(t('flaky'), st.flaky, `${pct(st.flaky, st.total)}%`, 'var(--flaky)', 'flaky'),
    stat(t('skipped'), st.skipped, `${pct(st.skipped, st.total)}%`, 'var(--skipped)', 'skipped'),
    stat(t('duration'), fmtDur(D.meta.duration), `${t('workers')}: ${D.meta.workers ?? '—'}`, 'var(--accent-2)')
  );
  if (st.interrupted) tiles.insertBefore(stat(t('interrupted'), st.interrupted, '', 'var(--interrupted)', 'interrupted'), tiles.children[5]);
  if (D.hasHistory) tiles.append(stat(t('fixedTests'), fixed, t('lastRuns', { n: nRuns(D.trend.length) }), 'var(--passed)'));
  tiles.style.gridTemplateColumns = `repeat(${Math.min(4, Math.ceil(tiles.children.length / 2))}, minmax(0, 1fr))`;
  grid.append(h('div', { class: 'span-7', style: { display: 'grid', alignContent: 'start' } }, tiles));

  // trend
  if (D.hasHistory) {
    grid.append(h('div', { class: 'card span-8' },
      h('h3', null, t('trend'), h('span', { class: 'link', onclick: () => go({ tab: 'history' }) }, `${t('history')} →`)),
      trendChart(D.trend)));
    const nf = D.tests.filter(x => x.h && x.h.newFailure);
    grid.append(h('div', { class: 'card span-4' },
      h('h3', null, `${t('newFailures')} · ${nf.length}`),
      nf.length ? h('div', { class: 'mini-list' }, nf.slice(0, 8).map(x => testRowMini(x, fmtDur(x.duration))))
        : h('div', { class: 'muted' }, '—')));
  }

  // errors
  if (D.clusters.length) {
    const totalFails = D.clusters.reduce((s, c) => s + c.count, 0);
    grid.append(h('div', { class: 'card span-7' },
      h('h3', null, t('topErrors'), h('span', { class: 'link', onclick: () => go({ tab: 'errors' }) }, `${t('allErrors')} →`)),
      h('div', { class: 'mini-list' }, D.clusters.slice(0, 6).map(c =>
        h('div', { class: 'mini-row', onclick: () => go({ tab: 'errors', q: '' }, {}) || setTimeout(() => openCluster(c.id), 0), title: c.sample },
          h('span', { class: 'badge new' }, c.count),
          h('span', { class: 't mono', style: { fontSize: '12px' } }, c.signature),
          h('span', { class: 'r' }, `${pct(c.count, totalFails)}%`))))));
  }

  // slowest
  const slow = D.tests.filter(x => x.status !== 'skipped').sort((a, b) => b.duration - a.duration).slice(0, 7);
  grid.append(h('div', { class: `card ${D.clusters.length ? 'span-5' : 'span-6'}` }, h('h3', null, t('slowest')),
    h('div', { class: 'mini-list' }, slow.map(x => testRowMini(x, fmtDur(x.duration))))));

  // breakdowns
  if (D.projects.filter(Boolean).length > 1) {
    grid.append(h('div', { class: 'card span-6' }, h('h3', null, t('byProject')),
      barsCard(t('byProject'), countBy(D.tests, x => x.project), name => go({ tab: 'tests', project: name, test: null }))));
  }
  if (D.tags.length) {
    grid.append(h('div', { class: 'card span-6' }, h('h3', null, t('byTag')),
      barsCard(t('byTag'), countBy(D.tests.filter(x => x.tags.length), x => x.tags), name => go({ tab: 'tests', tag: name, test: null }))));
  }
  grid.append(h('div', { class: 'card span-6' }, h('h3', null, t('byFile')),
    barsCard(t('byFile'), countBy(D.tests, x => x.file), name => go({ tab: 'tests', q: name, group: 'suite', test: null }), 8)));

  // environment
  const env = Object.entries(D.meta.environment || {});
  const kv = h('div', { class: 'kv' });
  const row = (k, v) => v !== undefined && v !== null && v !== '' && kv.append(h('div', { class: 'k' }, k), h('div', { class: 'v' }, v));
  for (const [k, v] of env) row(k, v);
  row(t('started'), fmtDate(D.meta.startTime));
  row(t('projects'), (D.meta.projects || []).join(', '));
  row(t('workers'), D.meta.workers);
  if (D.meta.shard) row('Shard', `${D.meta.shard.current}/${D.meta.shard.total}`);
  row(t('playwright'), D.meta.playwright);
  row(t('os'), D.meta.os);
  row(t('node'), D.meta.node);
  row(t('generator'), D.generator);
  grid.append(h('div', { class: 'card span-6' }, h('h3', null, t('environment')), kv));
}

// ======================================================================= tests: filtering & grouping

function filteredTests() {
  const q = state.q.trim().toLowerCase();
  const terms = q ? q.split(/\s+/) : [];
  return D.tests.filter(x => {
    if (state.status.length && !state.status.includes(x.status)) return false;
    if (state.project && x.project !== state.project) return false;
    if (state.tag && !x.tags.includes(state.tag)) return false;
    if (state.onlyNew && !(x.h && x.h.newFailure)) return false;
    if (terms.length && !terms.every(term => x.searchText.includes(term))) return false;
    return true;
  });
}
function sortTests(list) {
  const arr = list.slice();
  if (state.sort === 'duration') arr.sort((a, b) => b.duration - a.duration);
  else if (state.sort === 'start') arr.sort((a, b) => a.start - b.start);
  else if (state.sort === 'name') arr.sort((a, b) => a.full.localeCompare(b.full));
  else if (state.sort === 'status') arr.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.id - b.id);
  return arr;
}

function newGroup(key, name, kind) { return { key, name, kind, groups: new Map(), tests: [], counts: {} }; }
function countGroup(g) {
  const counts = {};
  for (const x of g.tests) counts[x.status] = (counts[x.status] || 0) + 1;
  for (const sub of g.groups.values()) {
    const c = countGroup(sub);
    for (const [k, v] of Object.entries(c)) counts[k] = (counts[k] || 0) + v;
  }
  g.counts = counts;
  return counts;
}
function buildGroups(list) {
  const rootG = newGroup('root', '', 'root');
  const into = (parent, key, name, kind) => {
    if (!parent.groups.has(key)) parent.groups.set(key, newGroup(`${parent.key}/${key}`, name, kind));
    return parent.groups.get(key);
  };
  const multiProject = D.projects.length > 1;
  for (const x of list) {
    switch (state.group) {
      case 'suite': {
        let g = rootG;
        if (multiProject) g = into(g, `p:${x.project}`, x.project || '—', 'project');
        g = into(g, `f:${x.file}`, x.file, 'file');
        for (const d of x.describes) g = into(g, `d:${d}`, d, 'describe');
        g.tests.push(x);
        break;
      }
      case 'file': into(rootG, x.file, x.file, 'file').tests.push(x); break;
      case 'project': into(rootG, x.project, x.project || '—', 'project').tests.push(x); break;
      case 'status': into(rootG, x.status, statusLabel(x.status), 'status:' + x.status).tests.push(x); break;
      case 'tag':
        if (!x.tags.length) into(rootG, '~', t('untagged'), 'tag').tests.push(x);
        for (const tg of x.tags) into(rootG, tg, tg, 'tag').tests.push(x);
        break;
      case 'cluster': {
        const c = D.clusterOf.get(x.id);
        if (c) into(rootG, `c${c.id}`, c.signature, 'cluster').tests.push(x);
        else into(rootG, '~', statusLabel(x.status), 'status:' + x.status).tests.push(x);
        break;
      }
      case 'annotation': {
        const types = x.annotations.map(a => a.type);
        if (!types.length) into(rootG, '~', t('noneGroup'), 'annotation').tests.push(x);
        for (const ty of new Set(types)) into(rootG, ty, ty, 'annotation').tests.push(x);
        break;
      }
      default: rootG.tests.push(x);
    }
  }
  countGroup(rootG);
  // groups with failures first for flat groupings; suites keep file order
  if (state.group === 'status') rootG.groups = new Map([...rootG.groups].sort((a, b) => STATUS_ORDER[a[1].kind.slice(7)] - STATUS_ORDER[b[1].kind.slice(7)]));
  else if (state.group === 'cluster') rootG.groups = new Map([...rootG.groups].sort((a, b) => (a[0] === '~') - (b[0] === '~') || b[1].tests.length - a[1].tests.length));
  else if (state.group !== 'suite') rootG.groups = new Map([...rootG.groups].sort((a, b) => (a[0] === '~') - (b[0] === '~') || a[1].name.localeCompare(b[1].name)));
  return rootG;
}

const collapsed = new Set();
let collapseDefaultsApplied = '';
function applyCollapseDefaults(rootG, total) {
  const sig = `${state.group}|${total}`;
  if (collapseDefaultsApplied === sig) return;
  collapseDefaultsApplied = sig;
  collapsed.clear();
  // Big reports: collapse green groups so failures are visible straight away
  if (total <= 150) return;
  const walk = g => {
    for (const sub of g.groups.values()) {
      const bad = (sub.counts.failed || 0) + (sub.counts.interrupted || 0) + (sub.counts.flaky || 0);
      if (!bad) collapsed.add(sub.key);
      else walk(sub);
    }
  };
  walk(rootG);
}

// ======================================================================= tests: view

let listEl, detailEl, listMetaEl, flatOrder = [];

function renderTests(main) {
  const split = h('div', { class: 'split' });
  const left = h('section', { class: 'pane' });
  const right = h('section', { class: 'pane' });
  split.append(left, right);
  main.append(split);

  const counts = {};
  for (const x of D.tests) counts[x.status] = (counts[x.status] || 0) + 1;

  const clearBtn = h('button', {
    class: 'search-clear', type: 'button', title: t('clear'), html: ICON.close,
    onclick: () => { searchInput.value = ''; clearBtn.hidden = true; go({ q: '' }, { replace: true, listOnly: true }); searchInput.focus(); }
  });
  clearBtn.hidden = !state.q;
  const searchInput = h('input', {
    id: 'q', type: 'text', placeholder: t('search'), value: state.q, autocomplete: 'off', spellcheck: 'false',
    oninput: e => { clearBtn.hidden = !e.target.value; go({ q: e.target.value }, { replace: true, listOnly: true }); },
    onkeydown: e => { if (e.key === 'Escape' && searchInput.value) { e.stopPropagation(); clearBtn.click(); } }
  });
  const chips = h('div', { class: 'chips' }, STATUSES.filter(s => counts[s]).map(s =>
    h('button', {
      class: `chip${state.status.includes(s) ? ' on' : ''}`, 'data-s': s,
      onclick: e => {
        const set = new Set(state.status);
        if (e.ctrlKey || e.metaKey || e.shiftKey) { set.has(s) ? set.delete(s) : set.add(s); }
        else if (set.size === 1 && set.has(s)) set.clear();
        else { set.clear(); set.add(s); }
        go({ status: [...set] });
        chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', state.status.includes(c.dataset.s)));
      }
    }, h('span', { class: 'dot', style: { background: STATUS_COLOR(s) } }), statusLabel(s), h('span', { class: 'n' }, counts[s]))));

  const groups = ['suite', 'file', 'tag', 'project', 'status', 'cluster', 'annotation', 'none']
    .filter(g => (g !== 'tag' || D.tags.length) && (g !== 'project' || D.projects.length > 1) && (g !== 'cluster' || D.clusters.length) && (g !== 'annotation' || D.annotationTypes.length));
  const filtersRow = h('div', { class: 'row' },
    dropdown({ value: state.group, prefix: t('groupBy'), options: groups.map(g => [g, t(`group_${g}`)]), onChange: v => go({ group: v }) }),
    dropdown({ value: state.sort, prefix: t('sortBy'), options: ['order', 'start', 'status', 'duration', 'name'].map(s => [s, t(`sort_${s}`)]), onChange: v => go({ sort: v }) }),
    D.projects.length > 1 ? dropdown({ value: state.project, options: [['', t('allProjects')], ...D.projects.map(p => [p, p || '—'])], onChange: v => go({ project: v }) }) : null,
    D.tags.length ? dropdown({ value: state.tag, options: [['', t('allTags')], ...D.tags.map(x => [x, x])], onChange: v => go({ tag: v }) }) : null,
    D.hasHistory ? h('button', { class: `chip${state.onlyNew ? ' on' : ''}`, onclick: () => go({ onlyNew: !state.onlyNew }, { full: true }) }, t('onlyNew')) : null
  );

  listMetaEl = h('div', { class: 'list-meta' });
  left.append(
    h('div', { class: 'toolbar' },
      h('label', { class: 'search', html: ICON.search }, searchInput, clearBtn, h('kbd', null, '/')),
      chips, filtersRow, listMetaEl),
    listEl = h('div', { class: 'tree' })
  );
  detailEl = h('div', { class: 'detail' });
  right.append(detailEl);
  renderTestList();
  renderDetail();
}

function renderTestList() {
  const list = sortTests(filteredTests());
  const rootG = buildGroups(list);
  applyCollapseDefaults(rootG, D.tests.length);
  listEl.innerHTML = '';
  flatOrder = [];

  const filtersOn = state.q || state.status.length || state.project || state.tag || state.onlyNew;
  listMetaEl.innerHTML = '';
  add(listMetaEl, [
    h('span', null, `${t('showing')} ${list.length} ${t('of')} ${D.tests.length}`),
    h('span', { class: 'row', style: { gap: '12px' } },
      rootG.groups.size ? h('button', { onclick: () => { const all = []; const walk = g => g.groups.forEach(s => { all.push(s.key); walk(s); }); walk(rootG); const anyOpen = all.some(k => !collapsed.has(k)); all.forEach(k => anyOpen ? collapsed.add(k) : collapsed.delete(k)); renderTestList(); } }, t('expandAll') + ' / ' + t('collapseAll').toLowerCase()) : null,
      filtersOn ? h('button', { onclick: () => go({ q: '', status: [], project: '', tag: '', onlyNew: false }, { full: true }) }, t('clear')) : null)
  ]);

  if (!list.length) {
    listEl.append(h('div', { class: 'empty', html: ICON.search }, h('div', null, t('noTests'))));
    return;
  }
  const frag = document.createDocumentFragment();
  renderGroup(rootG, frag);
  listEl.append(frag);
  const sel = listEl.querySelector('.ti.sel');
  if (sel && !isVisible(sel, listEl)) scrollInto(sel, listEl, true);
}
/** Scrolls only the given container — scrollIntoView would also move the page */
function scrollInto(el, container, center) {
  const a = el.getBoundingClientRect(), b = container.getBoundingClientRect();
  const delta = center ? (a.top - b.top) - (container.clientHeight - el.offsetHeight) / 2
    : a.top < b.top ? a.top - b.top - 8 : a.bottom - b.bottom + 8;
  container.scrollTop += delta;
}
function isVisible(el, container) {
  const a = el.getBoundingClientRect(), b = container.getBoundingClientRect();
  return a.top >= b.top && a.bottom <= b.bottom;
}

function groupIcon(kind) {
  if (kind === 'file') return ICON.file;
  if (kind === 'describe') return ICON.folder;
  if (kind === 'project') return ICON.box;
  if (kind === 'tag') return ICON.tag;
  if (kind === 'cluster') return ICON.alert;
  if (kind === 'annotation') return ICON.pin;
  return ICON.folder;
}
function countsEl(counts) {
  return h('span', { class: 'counts' }, ['failed', 'interrupted', 'flaky', 'passed', 'skipped'].filter(s => counts[s]).map(s => h('b', { class: s, title: statusLabel(s) }, counts[s])));
}
function renderGroup(g, container) {
  for (const sub of g.groups.values()) {
    const isClosed = collapsed.has(sub.key);
    const el = h('div', { class: `group${isClosed ? ' closed' : ''}` });
    const kindIcon = sub.kind.startsWith('status:') ? statusIcon(sub.kind.slice(7)) : h('span', { class: 'gicon', html: groupIcon(sub.kind) });
    const head = h('div', { class: 'gh', title: sub.name, onclick: () => {
      if (collapsed.has(sub.key)) collapsed.delete(sub.key); else collapsed.add(sub.key);
      el.classList.toggle('closed');
      if (!el.classList.contains('closed') && !body.childElementCount) renderGroupBody(sub, body);
    } }, h('span', { class: 'chev', html: ICON.chev }), kindIcon, h('span', { class: 'gname' }, sub.name), countsEl(sub.counts));
    const body = h('div', { class: 'gb' });
    el.append(head, body);
    // closed groups render their content lazily, on first expand
    if (!isClosed) renderGroupBody(sub, body);
    else collectOrder(sub);
    container.append(el);
  }
  for (const x of g.tests) container.append(testItem(x));
}
function renderGroupBody(g, body) { renderGroup(g, body); }
function collectOrder(g) { /* closed groups are skipped by keyboard navigation */ }

function testItem(x) {
  flatOrder.push(x.id);
  const meta = [];
  if (state.group !== 'suite' && state.group !== 'file') meta.push(h('span', { class: 'muted' }, x.file + (x.describes.length ? ` › ${x.describes.join(' › ')}` : '')));
  if (x.retries) meta.push(h('span', { class: 'badge' }, `↻ ${x.retries}`));
  if (x.failKind === 'timedOut') meta.push(h('span', { class: 'badge new' }, t('timedOut')));
  if (x.h && x.h.newFailure) meta.push(h('span', { class: 'badge new' }, t('newFailure')));
  if (x.h && x.h.fixed) meta.push(h('span', { class: 'badge fixed' }, t('fixedBadge')));
  if (x.h && x.h.streak > 1) meta.push(h('span', { class: 'badge warn' }, `×${x.h.streak}`));
  for (const tg of x.tags) meta.push(h('span', { class: 'tag' }, tg));
  if (x.err && (x.status === 'failed' || x.status === 'interrupted')) meta.push(h('span', { class: 'mono', style: { color: 'var(--failed)', fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }, title: x.err }, x.err.slice(0, 140)));
  return h('div', { class: `ti${state.test === x.id ? ' sel' : ''}`, 'data-id': x.id, onclick: () => openTest(x.id, { keepTab: true }) },
    statusIcon(x.status),
    h('div', { class: 'body' }, h('div', { class: 'tt' }, x.name), meta.length ? h('div', { class: 'tm' }, meta) : null),
    h('span', { class: 'dur' }, fmtDur(x.duration)));
}

function openTest(id, opts = {}) {
  if (state.tab !== 'tests') { go({ tab: 'tests', test: id, attempt: null }); return; }
  state.test = id; state.attempt = null;
  writeHash(false);
  listEl && listEl.querySelectorAll('.ti.sel').forEach(el => el.classList.remove('sel'));
  const el = listEl && listEl.querySelector(`.ti[data-id="${id}"]`);
  if (el) { el.classList.add('sel'); if (!isVisible(el, listEl)) scrollInto(el, listEl, false); }
  renderDetail();
}

// ======================================================================= test detail

function linkFor(type, value) {
  const tpl = D.ui.links && D.ui.links[type];
  if (!tpl || !value) return null;
  return tpl.replace('{value}', encodeURIComponent(value)).replace('{number}', String(value).replace(/\D+/g, ''));
}

function renderDetail() {
  detailEl.innerHTML = '';
  detailEl.scrollTop = 0;
  const x = state.test !== null ? D.tests[state.test] : null;
  if (!x) {
    detailEl.append(h('div', { class: 'empty', style: { paddingTop: '120px' }, html: ICON.feather }, h('div', null, t('selectTest')), h('div', { class: 'muted', style: { fontSize: '12px', marginTop: '6px' } }, t('keyboard'))));
    return;
  }
  const attemptIdx = state.attempt !== null && x.attempts[state.attempt] ? state.attempt : x.attempts.length - 1;
  const at = x.attempts[attemptIdx];

  // header
  const crumbs = h('div', { class: 'crumbs' });
  const parts = [x.project, x.file, ...x.describes].filter(Boolean);
  parts.forEach((p, i) => { if (i) crumbs.append(h('span', { class: 'sep' }, '›')); crumbs.append(h('span', null, p)); });

  const meta = h('div', { class: 'meta' },
    pill(x.failKind || x.status, x.failKind ? `${t('one_failed')} · ${t('timedOut')}` : null),
    h('span', { html: ICON.clock }, fmtDur(x.duration)),
    h('span', { html: ICON.file, title: `${x.file}:${x.line}` }, h('span', { class: 'mono', style: { fontSize: '12px' } }, `${x.file}:${x.line}`)),
    x.retries ? h('span', { html: ICON.flaky }, nRetries(x.retries)) : null,
    at && at.worker !== undefined ? h('span', { html: ICON.cpu }, `${t('worker')} #${at.worker}`) : null,
    at && at.start ? h('span', { html: ICON.calendar }, fmtTime(at.start)) : null,
    h('span', { class: 'actions' },
      h('button', { class: 'icon-btn', title: t('copyLink'), html: ICON.link, onclick: () => copy(location.href) }),
      h('button', { class: 'icon-btn', title: t('copyTitle'), html: ICON.copy, onclick: () => copy(x.full) }))
  );

  const head = h('div', { class: 'dh' }, crumbs, h('h2', { title: x.title }, x.name), meta);

  const chips = [];
  for (const tg of x.tags) chips.push(h('span', { class: 'tag', onclick: () => go({ tag: tg }, { full: true }) }, tg));
  const annots = [...x.annotations, ...((at && at.annotations) || []).filter(a => !x.annotations.some(b => b.type === a.type && b.description === a.description))];
  for (const a of annots) {
    const url = linkFor(a.type, a.description);
    chips.push(h('span', { class: 'annot' }, h('span', { class: 'at' }, a.type),
      a.description ? (url ? h('a', { class: 'av', href: url, target: '_blank', rel: 'noopener' }, a.description) : h('span', { class: 'av' }, linkify(a.description))) : null));
  }
  if (chips.length) head.append(h('div', { class: 'annots' }, chips));

  // history
  if (x.h && (x.hist || []).length > 1) {
    const badges = [];
    if (x.h.newFailure) badges.push(h('span', { class: 'badge new' }, t('newFailure')));
    if (x.h.fixed) badges.push(h('span', { class: 'badge fixed' }, t('fixedBadge')));
    if (x.h.streak > 1) badges.push(h('span', { class: 'badge warn' }, t('failingRuns', { n: nRuns(x.h.streak) })));
    if (x.h.isNew) badges.push(h('span', { class: 'badge accent' }, t('newTest')));
    if (x.h.instability >= 0.2) badges.push(h('span', { class: 'badge warn' }, t('unstableBadge', { p: Math.round(x.h.instability * 100) })));
    head.append(h('div', { class: 'hist-line' }, histStrip(x.hist, true), h('span', null, t('lastRuns', { n: nRuns(x.hist.length) })), badges));
  }
  detailEl.append(head);

  if (!at) return;

  // attempts
  if (x.attempts.length > 1) {
    detailEl.append(h('div', { class: 'attempts' }, x.attempts.map((a, i) =>
      h('button', { class: `attempt-tab${i === attemptIdx ? ' on' : ''}`, onclick: () => { state.attempt = i; writeHash(true); renderDetail(); } },
        statusIcon(a.status), `${t('attempt')} ${i + 1}`, h('span', { class: 'd' }, fmtDur(a.duration))))));
  }

  // errors
  if (at.errors.length) {
    const sec = section(t('error'), at.errors.length > 1 ? at.errors.length : null);
    for (const err of at.errors) sec.append(errorCard(err));
    detailEl.append(sec);
  }

  // visual comparisons
  const atts = at.attachments.map(id => D.att[id]).filter(Boolean);
  const visual = visualGroups(atts);
  if (visual.length) {
    const sec = section(t('visual'), visual.length);
    for (const v of visual) sec.append(visualCard(v));
    detailEl.append(sec);
  }

  // attachments
  if (atts.length) {
    const sec = section(t('attachments'), atts.length);
    sec.append(h('div', { class: 'gallery' }, atts.map(thumb)));
    detailEl.append(sec);
  }

  // steps
  const stepsSec = section(t('steps'), countSteps(at.steps) || null,
    h('span', { class: 'seg' },
      h('button', { class: state.steps === 'all' ? 'on' : '', onclick: () => { state.steps = 'all'; writeHash(true); renderDetail(); } }, t('allSteps')),
      h('button', { class: state.steps === 'user' ? 'on' : '', onclick: () => { state.steps = 'user'; writeHash(true); renderDetail(); } }, t('userSteps'))));
  const steps = state.steps === 'user' ? userSteps(at.steps) : at.steps;
  if (steps.length) {
    const maxD = Math.max(...steps.map(s => s.d || 0), 1);
    stepsSec.append(h('div', { class: 'steps' }, steps.map(s => stepEl(s, maxD, 0))));
  } else stepsSec.append(h('div', { class: 'muted' }, t('noSteps')));
  if (at.stepsTruncated) stepsSec.append(h('div', { class: 'muted', style: { marginTop: '8px', fontSize: '12px' } }, t('stepsTruncated')));
  detailEl.append(stepsSec);

  // stdout / stderr
  for (const [key, text] of [['stdout', at.stdout], ['stderr', at.stderr]]) {
    if (!text) continue;
    const sec = section(t(key));
    sec.append(h('div', { class: 'steps' }, h('pre', { class: 'code', html: ansiToHtml(text) })));
    detailEl.append(sec);
  }
  detailEl.append(h('div', { style: { height: '30px' } }));
}

function linkify(text) {
  const s = String(text);
  if (/^https?:\/\/\S+$/.test(s)) return h('a', { href: s, target: '_blank', rel: 'noopener' }, s);
  return s;
}
function section(title, count, extra) {
  return h('div', { class: 'section' }, h('h4', null, title, count ? h('span', { class: 'n' }, count) : null, extra ? h('span', { class: 'spacer' }) : null, extra || null));
}
function histStrip(hist, big) {
  return h('span', { class: `hist${big ? ' big' : ''}${hist.length > 40 ? ' dense' : ''}` }, hist.map((c, i) =>
    h('i', { class: `${c}${i === hist.length - 1 ? ' cur' : ''}`, title: `${i === hist.length - 1 ? t('current') : `#${i + 1}`}: ${statusLabel({ p: 'passed', f: 'failed', k: 'flaky', s: 'skipped', i: 'interrupted' }[c] || 'skipped')}` })));
}
function errorCard(err) {
  const card = h('div', { class: 'error-card' },
    h('div', { class: 'eh', html: ICON.alert.replace('<svg', '<svg width="15" height="15"') },
      h('span', null, t('error')), h('span', { class: 'sp' }), err.location ? h('span', { class: 'loc' }, err.location) : null,
      h('button', { class: 'icon-btn', style: { height: '24px', fontSize: '11px' }, onclick: () => copy(stripAnsi(err.message + (err.stack ? '\n' + err.stack : ''))) }, t('copy'))),
    h('pre', { class: 'code', html: ansiToHtml(err.message) }));
  if (err.snippet) card.append(h('pre', { class: 'code snippet', html: ansiToHtml(err.snippet) }));
  if (err.stack) card.append(collapsible(t('stack'), h('pre', { class: 'code', html: ansiToHtml(err.stack) })));
  if (err.cause) card.append(h('div', { style: { padding: '0 10px 10px' } }, errorCard(err.cause)));
  return card;
}

function countSteps(steps) { let n = 0; for (const s of steps) n += 1 + (s.ch ? countSteps(s.ch) : 0); return n; }
function userSteps(steps) {
  const out = [];
  for (const s of steps) {
    const kids = s.ch ? userSteps(s.ch) : [];
    if (s.c === 'test.step' || s.c === 'expect' || s.e) out.push({ ...s, ch: kids.length ? kids : undefined });
    else out.push(...kids);
  }
  return out;
}
function hasError(s) { return !!s.e || (s.ch || []).some(hasError); }

function stepEl(s, maxD, depth) {
  const kids = s.ch || [];
  const err = hasError(s);
  // expand the path to failures, and the first level of short trees
  const open = err || (depth === 0 && kids.length && kids.length <= 6 && s.c === 'test.step');
  const el = h('div', { class: `step${kids.length && !open ? ' closed' : ''}` });
  const atts = (s.a || []).map(id => D.att[id]).filter(Boolean);
  const row = h('div', {
    class: `step-row${kids.length ? ' has-kids' : ''}`, title: s.l || '',
    onclick: kids.length ? () => el.classList.toggle('closed') : null
  },
    h('span', { class: `chev${kids.length ? '' : ' none'}`, html: ICON.chev }),
    h('span', { class: 'cat', html: CAT_ICON[s.c] || ICON.step, title: s.c }),
    h('span', { class: `st${s.e ? ' err' : ''}` }, s.t),
    atts.length ? h('span', { class: 'sa' }, atts.map(a => h('button', { title: a.name, html: KIND_ICON[a.kind] || ICON.other, onclick: e => { e.stopPropagation(); openAttachment(a); } }, a.name.length > 18 ? a.name.slice(0, 16) + '…' : a.name))) : null,
    s.c === 'hook' || s.c === 'fixture' ? h('span', { class: 'cat-badge' }, s.c) : null,
    h('span', { class: 'dur-bar' }, h('i', { style: { width: `${Math.max(2, Math.min(100, ((s.d || 0) / maxD) * 100))}%` } })),
    h('span', { class: 'sd' }, fmtDur(s.d)));
  el.append(row);
  if (s.e) el.append(h('div', { class: 'step-err' }, h('pre', { html: ansiToHtml(s.e) })));
  if (kids.length) {
    const box = h('div', { class: 'step-kids' });
    const lazy = () => { if (!box.childElementCount) { const m = Math.max(...kids.map(k => k.d || 0), 1); kids.forEach(k => box.append(stepEl(k, m, depth + 1))); } };
    if (open) lazy();
    else row.addEventListener('click', lazy, { once: true });
    el.append(box);
  }
  return el;
}

// ======================================================================= attachments

function visualGroups(atts) {
  const map = new Map();
  for (const a of atts) {
    const m = /^(.*)-(expected|actual|diff|previous)\.(png|jpe?g|webp)$/i.exec(a.name);
    if (!m || a.kind !== 'image') continue;
    if (!map.has(m[1])) map.set(m[1], { name: m[1] });
    map.get(m[1])[m[2].toLowerCase()] = a;
  }
  return [...map.values()].filter(v => v.actual || v.diff);
}
function visualCard(v) {
  const modes = ['diff', 'actual', 'expected'].filter(k => v[k] && isEmbedded(v[k]));
  if (v.actual && v.expected && isEmbedded(v.actual) && isEmbedded(v.expected)) modes.push('slider');
  if (!modes.length) return h('div');
  let mode = modes[0];
  const body = h('div', { class: 'vb' });
  const seg = h('span', { class: 'seg' });
  const draw = () => {
    body.innerHTML = '';
    seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
    if (mode === 'slider') body.append(compareSlider(attBlob(v.expected), attBlob(v.actual)));
    else body.append(h('img', { src: attBlob(v[mode]), alt: v[mode].name, style: { cursor: 'zoom-in' }, onclick: () => openAttachment(v[mode]) }));
  };
  modes.forEach(m => seg.append(h('button', { 'data-m': m, onclick: () => { mode = m; draw(); } }, t(m))));
  draw();
  return h('div', { class: 'visual' }, h('div', { class: 'vh' }, h('span', null, v.name), h('span', { class: 'sp' }), seg), body);
}
function compareSlider(leftUrl, rightUrl) {
  const wrap = h('div', { class: 'compare' });
  const base = h('img', { src: rightUrl, draggable: 'false' });
  const topImg = h('img', { src: leftUrl, draggable: 'false' });
  const top = h('div', { class: 'top' }, topImg);
  const handle = h('div', { class: 'handle' });
  wrap.append(base, top, handle);
  const set = p => { top.style.width = `${p * 100}%`; handle.style.left = `${p * 100}%`; topImg.style.width = `${base.clientWidth}px`; topImg.style.height = `${base.clientHeight}px`; };
  base.addEventListener('load', () => set(0.5));
  let drag = false;
  const move = e => { if (!drag) return; const r = wrap.getBoundingClientRect(); set(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); };
  wrap.addEventListener('pointerdown', e => { drag = true; wrap.setPointerCapture(e.pointerId); move(e); });
  wrap.addEventListener('pointermove', move);
  wrap.addEventListener('pointerup', () => { drag = false; });
  return wrap;
}

function droppedText(att) {
  return t(`dropped_${att.dropped}`, { mb: D.ui.maxSizeMB });
}
function thumb(att) {
  const embedded = isEmbedded(att);
  const size = att.bytes || att.size;
  let img;
  if (!embedded) {
    img = h('div', { class: 'img' }, h('span', null, droppedText(att)));
  } else if (att.kind === 'image') {
    img = h('div', { class: 'img', style: { backgroundImage: `url("${attBlob(att)}")` } });
  } else {
    img = h('div', { class: 'img', html: KIND_ICON[att.kind] || ICON.other });
  }
  return h('div', { class: `thumb${embedded ? '' : ' dropped'}`, title: embedded ? att.name : `${droppedText(att)}${att.path ? `\n${att.path}` : ''}`, onclick: () => openAttachment(att) },
    img,
    h('div', { class: 'cap', html: KIND_ICON[att.kind] ? KIND_ICON[att.kind].replace('<svg', '<svg width="14" height="14" style="flex:none;color:var(--muted)"') : '' },
      h('span', { class: 'nm' }, att.name),
      h('span', { class: 'sz' }, att.truncated ? `${fmtSize(size)} · ${t('truncated')}` : fmtSize(size))));
}

let modalEl = null;
function closeModal() {
  if (!modalEl) return;
  modalEl.querySelectorAll('video').forEach(v => v.pause());
  modalEl.remove();
  modalEl = null;
  document.body.classList.remove('locked');
}
function modal(name, body, actions = []) {
  closeModal();
  modalEl = h('div', { class: 'modal', onclick: e => { if (e.target === modalEl || e.target.classList.contains('mb')) closeModal(); } },
    h('div', { class: 'mh' }, h('span', { class: 'nm' }, name), actions,
      h('button', { class: 'icon-btn', title: t('close'), html: ICON.close, onclick: closeModal })),
    h('div', { class: 'mb' }, body));
  document.body.append(modalEl);
  // the page under a modal must not scroll
  document.body.classList.add('locked');
}
function openAttachment(att) {
  const dl = h('button', { class: 'icon-btn', html: ICON.download, onclick: () => download(att) }, t('download'));
  if (!isEmbedded(att)) {
    modal(att.name, h('div', { class: 'info', html: KIND_ICON[att.kind] || ICON.other },
      h('b', null, droppedText(att)),
      att.path ? h('div', null, h('div', { class: 'muted', style: { marginBottom: '6px' } }, t('localPath')), h('code', null, att.path)) : null,
      att.path ? h('button', { class: 'btn ghost', onclick: () => copy(att.path) }, t('copyPath')) : null));
    return;
  }
  const url = attBlob(att);
  if (att.kind === 'image') {
    const img = h('img', { src: url, alt: att.name, onclick: () => img.classList.toggle('actual') });
    modal(att.name, img, [h('button', { class: 'icon-btn', html: ICON.expand, onclick: () => img.classList.toggle('actual') }, t('actualSize')), dl]);
  } else if (att.kind === 'video') {
    modal(att.name, videoPlayer(url), [dl]);
  } else if (att.kind === 'trace') {
    modal(att.name, h('div', { class: 'info', html: ICON.trace },
      h('b', null, `${att.name} · ${fmtSize(att.bytes)}`),
      h('div', { class: 'muted' }, t('traceHint')),
      h('div', { class: 'row', style: { justifyContent: 'center' } },
        h('button', { class: 'btn', html: ICON.download, onclick: () => download(att) }, t('download')),
        h('a', { class: 'btn ghost', href: 'https://trace.playwright.dev/', target: '_blank', rel: 'noopener' }, t('openTraceViewer')))), []);
  } else if (att.text !== undefined && /html/.test(att.type)) {
    modal(att.name, h('iframe', { class: 'doc', sandbox: '', srcdoc: att.text }), [dl]);
  } else if (att.text !== undefined) {
    let text = att.text;
    if (/json/.test(att.type)) { try { text = JSON.stringify(JSON.parse(text), null, 2); } catch (e) { /* keep as is */ } }
    modal(att.name, h('div', { class: 'doc' }, h('pre', { class: 'code', html: ansiToHtml(text) + (att.truncated ? `\n\n… [${esc(t('truncated'))}]` : '') })),
      [h('button', { class: 'icon-btn', onclick: () => copy(text) }, t('copy')), dl]);
  } else {
    download(att);
  }
}

// ======================================================================= errors tab

function openCluster(id) {
  const el = document.querySelector(`.cluster[data-id="${id}"]`);
  if (el) { el.classList.add('open'); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
}
function renderErrors(main) {
  if (D.errors && D.errors.length) {
    const box = h('div', { class: 'card', style: { marginBottom: '16px' } }, h('h3', null, t('globalErrors')));
    D.errors.forEach(e => box.append(errorCard(e)));
    main.append(box);
  }
  if (!D.clusters.length) {
    main.append(h('div', { class: 'card empty', html: ICON.check }, h('div', null, t('noErrors'))));
    return;
  }
  const totalFails = D.clusters.reduce((s, c) => s + c.count, 0);
  for (const c of D.clusters) {
    const tests = c.tests.map(id => D.tests[id]);
    const files = new Set(tests.map(x => x.file));
    const newCount = tests.filter(x => x.h && x.h.newFailure).length;
    const el = h('div', { class: `cluster${D.clusters.length === 1 ? ' open' : ''}`, 'data-id': c.id });
    el.append(
      h('div', { class: 'ch', onclick: () => el.classList.toggle('open') },
        h('div', { class: 'cnt' }, c.count),
        h('div', { class: 'cm' },
          h('div', { class: 'sig' }, c.signature),
          h('div', { class: 'cs' },
            h('span', null, `${nTests(c.count)} · ${pct(c.count, totalFails)}% ${t('clusterShare')}`),
            h('span', null, plural(files.size, ['file', 'files'], ['файл', 'файла', 'файлов'])),
            newCount ? h('span', { class: 'badge new' }, `${t('newFailures')}: ${newCount}`) : null),
          h('div', { class: 'share' }, h('i', { style: { width: `${pct(c.count, totalFails)}%` } }))),
        h('button', { class: 'icon-btn', onclick: e => { e.stopPropagation(); go({ tab: 'tests', group: 'cluster', status: [], q: '', test: c.tests[0] }); } }, t('showInTests'))),
      h('div', { class: 'cb' },
        h('pre', { class: 'code', html: ansiToHtml(c.sample) }),
        h('div', { class: 'mini-list' }, tests.map(x => testRowMini(x, fmtDur(x.duration))))));
    main.append(el);
  }
}

// ======================================================================= timeline

function renderTimeline(main) {
  const items = [];
  for (const x of D.tests) x.attempts.forEach((a, i) => { if (a.start && a.duration >= 0 && a.status !== 'skipped' && a.lane >= 0) items.push({ x, a, i }); });
  if (!items.length) { main.append(h('div', { class: 'card empty' }, '—')); return; }
  const start = Math.min(...items.map(it => it.a.start));
  const end = Math.max(...items.map(it => it.a.start + it.a.duration));
  const span = Math.max(1, end - start);
  const lanes = [...new Set(items.map(it => it.a.lane ?? 0))].sort((a, b) => a - b);

  const card = h('div', { class: 'card' });
  const zoomInput = slider({ min: 1, max: 30, step: 0.5, value: state.zoom, format: v => `×${v}`, onInput: v => { state.zoom = v; draw(); } });
  card.append(h('h3', null, `${t('timeline')} · ${fmtDur(span)}`,
    h('span', { class: 'row', style: { textTransform: 'none', letterSpacing: 0, fontWeight: 500 } }, h('span', { class: 'muted' }, t('zoom')), zoomInput)));
  const wrapEl = h('div', { class: 'tl-wrap' });
  card.append(wrapEl);
  main.append(card);

  const draw = () => {
    const G = 74; // lane label gutter
    const width = Math.max(wrapEl.clientWidth - 2 - G, 520) * state.zoom;
    const scale = width / span;
    wrapEl.innerHTML = '';
    const tl = h('div', { class: 'tl', style: { width: `${width + G + 8}px` } });
    const axis = h('div', { class: 'tl-axis' });
    const ticks = Math.max(4, Math.floor(width / 120));
    for (let i = 0; i <= ticks; i++) {
      const ms = (span / ticks) * i;
      const left = ms * scale;
      axis.append(h('i', { style: { left: `${G + left}px` } }), h('span', { style: { left: `${G + Math.min(width - 24, Math.max(16, left))}px` } }, fmtDur(ms)));
    }
    tl.append(axis);
    for (const lane of lanes) {
      const laneEl = h('div', { class: 'tl-lane' }, h('span', { class: 'ln' }, `${t('lane')} ${lane + 1}`));
      for (const it of items.filter(i => (i.a.lane ?? 0) === lane)) {
        const st = it.a.status === 'timedOut' ? 'timedOut' : it.a.status;
        const w = Math.max(3, it.a.duration * scale);
        const bar = h('div', {
          class: `tl-bar ${st}${it.i > 0 ? ' retry' : ''}`, style: { left: `${G + (it.a.start - start) * scale}px`, width: `${w}px` },
          onclick: () => go({ tab: 'tests', test: it.x.id, attempt: it.i }),
          onmousemove: e => showTip(e, `<b>${esc(it.x.full)}</b><div class="tm">${esc(it.x.file)} · ${esc(statusLabel(st))} · ${esc(fmtDur(it.a.duration))}${it.i ? ` · ${esc(t('retry'))} ${it.i}` : ''}</div><div class="tm">${esc(fmtTime(it.a.start))}</div>`),
          onmouseleave: hideTip
        }, w >= 56 ? it.x.name : '');
        laneEl.append(bar);
      }
      tl.append(laneEl);
    }
    wrapEl.append(tl);
  };
  requestAnimationFrame(draw);
}

// ======================================================================= history tab

function renderHistory(main) {
  const grid = h('div', { class: 'grid' });
  main.append(grid);
  if (!D.hasHistory) { grid.append(h('div', { class: 'card span-12 empty' }, t('noHistory'))); return; }
  grid.append(h('div', { class: 'card span-12' }, h('h3', null, `${t('trend')} · ${t('lastRuns', { n: nRuns(D.trend.length) })}`), trendChart(D.trend, 240)));

  const unstable = D.tests.filter(x => x.h && x.h.instability > 0).sort((a, b) => b.h.instability - a.h.instability).slice(0, 25);
  const tbl = h('table', { class: 'tbl' },
    h('thead', null, h('tr', null, h('th', null, ''), h('th', null, t('tests')), h('th', null, t('history')), h('th', { class: 'num' }, t('instability')))),
    h('tbody', null, unstable.map(x => h('tr', { class: 'click', onclick: () => openTest(x.id) },
      h('td', { style: { width: '28px' } }, statusIcon(x.status)),
      h('td', null, h('div', null, x.name), h('div', { class: 'muted', style: { fontSize: '12px' } }, x.file)),
      h('td', { style: { width: '45%' } }, histStrip(x.hist)),
      h('td', { class: 'num' }, `${Math.round(x.h.instability * 100)}%`)))));
  grid.append(h('div', { class: 'card span-8' }, h('h3', null, t('unstable')), unstable.length ? h('div', { class: 'tbl-wrap' }, tbl) : h('div', { class: 'muted' }, '—')));

  const nf = D.tests.filter(x => x.h && x.h.newFailure);
  const fx = D.tests.filter(x => x.h && x.h.fixed);
  grid.append(h('div', { class: 'span-4', style: { display: 'grid', gap: '16px', alignContent: 'start' } },
    h('div', { class: 'card' }, h('h3', null, `${t('newFailures')} · ${nf.length}`), nf.length ? h('div', { class: 'mini-list' }, nf.map(x => testRowMini(x))) : h('div', { class: 'muted' }, '—')),
    h('div', { class: 'card' }, h('h3', null, `${t('fixedTests')} · ${fx.length}`), fx.length ? h('div', { class: 'mini-list' }, fx.map(x => testRowMini(x))) : h('div', { class: 'muted' }, '—'))));

  const runs = D.trend.slice().reverse();
  const RUNS_SHOWN = 20;
  const runsCard = h('div', { class: 'card span-12' });
  const drawRuns = all => {
    runsCard.innerHTML = '';
    const list = all ? runs : runs.slice(0, RUNS_SHOWN);
    runsCard.append(h('h3', null, `${t('runsTitle')} · ${runs.length}`), h('div', { class: 'tbl-wrap' }, runsTable(list)));
    if (runs.length > RUNS_SHOWN) {
      runsCard.append(h('div', { class: 'show-more' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => drawRuns(!all) },
        all ? t('showLess') : t('showAll', { n: runs.length }))));
    }
  };
  drawRuns(false);
  grid.append(runsCard);
}
function runsTable(runs) {
  return (
    h('table', { class: 'tbl' },
      h('thead', null, h('tr', null, h('th', null, t('run')), h('th', { class: 'bar-col' }, ''), h('th', { class: 'num' }, t('total')), h('th', { class: 'num' }, t('passed')), h('th', { class: 'num' }, t('failed')), h('th', { class: 'num' }, t('flaky')), h('th', { class: 'num' }, t('duration')))),
      h('tbody', null, runs.map(r => h('tr', null,
        h('td', { class: 'nowrap' }, fmtDate(r.time), r.current ? h('span', { class: 'badge accent', style: { marginLeft: '8px' } }, t('current')) : null),
        h('td', { class: 'bar-col', style: { width: '40%' } }, statusBar(r.stats, r.stats.total)),
        h('td', { class: 'num' }, r.stats.total), h('td', { class: 'num' }, r.stats.passed),
        h('td', { class: 'num', style: { color: r.stats.failed ? 'var(--failed)' : '' } }, r.stats.failed),
        h('td', { class: 'num' }, r.stats.flaky || 0), h('td', { class: 'num' }, fmtDur(r.duration)))))));
}

// ======================================================================= keyboard

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (modalEl) { closeModal(); return; } }
  const typing = /input|textarea|select/i.test(document.activeElement && document.activeElement.tagName);
  if (typing) { if (e.key === 'Escape') document.activeElement.blur(); return; }
  if (e.key === '/') {
    e.preventDefault();
    if (state.tab !== 'tests') go({ tab: 'tests' });
    const q = $('#q'); if (q) q.focus();
  } else if ((e.key === 'j' || e.key === 'k' || e.key === 'ArrowDown' || e.key === 'ArrowUp') && state.tab === 'tests' && !modalEl && flatOrder.length) {
    if (e.key.startsWith('Arrow') && document.activeElement !== document.body) return;
    e.preventDefault();
    const i = flatOrder.indexOf(state.test);
    const next = e.key === 'j' || e.key === 'ArrowDown' ? Math.min(flatOrder.length - 1, i + 1) : Math.max(0, i - 1);
    openTest(flatOrder[i === -1 ? 0 : next], { keepTab: true });
  }
});

// ======================================================================= boot

loadData().then(data => {
  prepare(data);
  const savedLang = store('fr-lang');
  const pref = D.ui.lang && D.ui.lang !== 'auto' ? D.ui.lang : null;
  setLang(savedLang || pref || ((navigator.language || 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en'));
  applyTheme(store('fr-theme') || D.ui.theme || 'auto');
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!store('fr-theme') && (D.ui.theme || 'auto') === 'auto') { applyTheme('auto'); render({ full: true }); } });
  readHash();
  render({ full: true });
}).catch(err => {
  console.error(err);
  $('#app').innerHTML = `<div class="fatal">${esc(err && err.message || err)}</div>`;
});

})();

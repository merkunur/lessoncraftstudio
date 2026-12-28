#!/usr/bin/env node
/**
 * Gate (Daily Teaching System, PLAN §0 rule 9b; operator 2026-12-13: "As soon as a language is 100 procent complete
 * everything should be reflected on the homepage and related hubs and pages … You cannot build something and keep it
 * hidden"). For every language and every product that has LIVE content, it checks, from the files the pages render
 * from, that nothing hides it:
 *
 *   product      live when                                   must have (else the homepage door / menu / hub drops it)
 *   units        content/units/units.<l>.json live units     units ui hubLead, hubCrumb, planAllUnits; teacher-gate ui
 *                                                            link_units + pricingTitle; looks.<l>.json a unit look
 *   sub plans    content/sub-plans/packs.<l>.json live packs sub-plans ui hubLead; teacher-gate link_subPlans; a pack look
 *   checks       content/assessments/checks.<l>.json live    assessments ui hubLead; teacher-gate link_checks; a check look
 *   year checks  content/assessments/year.<l>.json           <l> in YEAR_LOCALES (lib/assessments.ts)
 *   placement    content/assessments/placement.<l>.json      <l> in PLACEMENT_LOCALES (lib/assessments.ts)
 *   standards    content/curriculum-pages/pages.<l>.json live curriculum-pages ui hubLead + hubCrumb; my-teaching ui
 *                                                            (my-teaching ui) alsoStandards (the menu entry)
 *   readers      content/readers/hubs.<l>.json               <l> in READER_HUB_LOCALES (lib/readers.ts); readers ui
 *                                                            crumb + navAll (the menu); its homepage room
 *                                                            (READERS_ROOM_TEXT, scripts/readers/gate-homepage-room.js)
 *   lessons      a language with live units               the homepage's big heading and its title for Google name the
 *                                                            lessons (operator 2026-12-27: the Finnish board still said
 *                                                            "Tehtävät ja generaattorit" with 236 units live)
 *   class links  always (all 11)                             <l> in CLASS_LINK_LOCALES; class-links ui doorTitle +
 *                                                            doorText
 * and that app/sitemap.ts lists each product's route family.
 *
 *   node scripts/daily/gate-visible.js            exit 0 clean, 1 something live is hidden (each listed)
 *   node scripts/daily/gate-visible.js --poison   proves each rule fails on a planted fault
 */
'use strict';
const fs = require('fs');
const path = require('path');
const FE = path.resolve(__dirname, '..', '..', 'frontend');
const LOCALES = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];

/* how a teacher of the language calls lessons, units or plans: one of these words stands in heading and title */
const LESSON_WORD = { en: /lesson|unit/i, de: /einheit|unterricht|stunden/i, fr: /séquence|leçon|cours/i, es: /clase|secuencia|planeaci|leccion/i, pt: /aula|sequência|plano/i, it: /lezion|unità/i, nl: /les/i, sv: /lektion/i, da: /lektion|forløb|undervisning/i, no: /opplegg|time/i, fi: /tunti|tunni/i };

function loadAll() {
  const files = new Map();
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (!/^(defs|lines|lists|points)$/.test(e.name)) walk(p); } else if (/\.(json|ts|tsx)$/.test(e.name)) files.set(path.relative(FE, p).replace(/\\/g, '/'), fs.readFileSync(p, 'utf8')); } };
  for (const d of ['content/units', 'content/sub-plans', 'content/assessments', 'content/curriculum-pages', 'content/readers', 'content/teacher-gate', 'content/class-links', 'content/my-teaching']) walk(path.join(FE, d));
  for (const l of LOCALES) files.set(`messages/${l}.json`, fs.readFileSync(path.join(FE, 'messages', l + '.json'), 'utf8'));
  for (const f of ['lib/assessments.ts', 'lib/readers.ts', 'lib/class-links.ts', 'app/sitemap.ts', 'app/[locale]/page.tsx']) files.set(f, fs.readFileSync(path.join(FE, f), 'utf8'));
  return files;
}

function check(files) {
  const out = [];
  const json = (f) => { const t = files.get(f); if (t == null) return null; try { return JSON.parse(t); } catch (e) { out.push(`${f}: not JSON`); return null; } };
  const liveCount = (o, key) => { const a = o && o[key]; return Array.isArray(a) ? a.filter((x) => !x.status || x.status === 'live').length : 0; };
  const has = (o, keys) => keys.filter((k) => !(o && typeof o[k] === 'string' && o[k].trim()));
  const list = (src, name) => { const m = new RegExp('export const ' + name + '\\s*=\\s*\\[([^\\]]*)\\]').exec(src || ''); return m ? [...m[1].matchAll(/'([a-z]{2})'/g)].map((x) => x[1]) : null; };
  const lookHas = (looks, kind) => { const l = looks && looks.looks; return !!l && Object.values(l).some((g) => g && g[kind]); };
  const YEAR = list(files.get('lib/assessments.ts'), 'YEAR_LOCALES'), PLACE = list(files.get('lib/assessments.ts'), 'PLACEMENT_LOCALES');
  const READ = list(files.get('lib/readers.ts'), 'READER_HUB_LOCALES'), CLASS = list(files.get('lib/class-links.ts'), 'CLASS_LINK_LOCALES');
  for (const [n, v] of [['YEAR_LOCALES', YEAR], ['PLACEMENT_LOCALES', PLACE], ['READER_HUB_LOCALES', READ], ['CLASS_LINK_LOCALES', CLASS]]) if (!v) out.push(`${n} not found`);
  const room = (/const READERS_ROOM_TEXT[^=]*=\s*\{([\s\S]*?)\n\};/.exec(files.get('app/[locale]/page.tsx') || '') || [])[1] || '';
  const sitemap = files.get('app/sitemap.ts') || '';
  const need = (l, what, miss) => { if (miss.length) out.push(`${l} ${what}: missing ${miss.join(', ')}`); };

  for (const l of LOCALES) {
    const units = json(`content/units/units.${l}.json`), uui = json(`content/units/ui.${l}.json`), mui = json(`content/my-teaching/ui.${l}.json`), looks = json(`content/units/looks.${l}.json`), tg = json(`content/teacher-gate/ui.${l}.json`);
    const nUnits = liveCount(units, 'units');
    if (nUnits) {
      need(l, `units (${nUnits} live)`, has(uui, ['hubLead', 'hubCrumb', 'planAllUnits']).concat(has(tg, ['link_units', 'pricingTitle']).map((k) => 'teacher-gate ' + k), lookHas(looks, 'unit') ? [] : ['a unit look']));
    }
    if (nUnits) {
      const m = json(`messages/${l}.json`) || {}, h1 = ((m.homepageV6 || {}).hero || {}).h1 || '', title = ((m.homepage || {}).meta || {}).title || '';
      need(l, 'lessons', [[h1, 'a word for lessons in the homepage heading (homepageV6.hero.h1)'], [title, 'a word for lessons in the homepage title (homepage.meta.title)']].filter(([t]) => !LESSON_WORD[l].test(t)).map(([, w]) => w));
    }
    const nPacks = liveCount(json(`content/sub-plans/packs.${l}.json`), 'packs');
    if (nPacks) need(l, `sub plans (${nPacks} live)`, has(json(`content/sub-plans/ui.${l}.json`), ['hubLead']).concat(has(tg, ['link_subPlans']).map((k) => 'teacher-gate ' + k), lookHas(looks, 'pack') ? [] : ['a pack look'], nUnits ? [] : ['live units (the door needs them)']));
    const nChecks = liveCount(json(`content/assessments/checks.${l}.json`), 'checks');
    if (nChecks) need(l, `checks (${nChecks} live)`, has(json(`content/assessments/ui.${l}.json`), ['hubLead']).concat(has(tg, ['link_checks']).map((k) => 'teacher-gate ' + k), lookHas(looks, 'check') ? [] : ['a check look']));
    if (files.has(`content/assessments/year.${l}.json`) && YEAR && !YEAR.includes(l)) out.push(`${l} year checks: not in YEAR_LOCALES`);
    if (files.has(`content/assessments/placement.${l}.json`) && PLACE && !PLACE.includes(l)) out.push(`${l} placement: not in PLACEMENT_LOCALES`);
    const nStd = liveCount(json(`content/curriculum-pages/pages.${l}.json`), 'pages');
    if (nStd) need(l, `standards (${nStd} live)`, has(json(`content/curriculum-pages/ui.${l}.json`), ['hubLead', 'hubCrumb']).concat(has(mui, ['alsoStandards']).map((k) => 'my-teaching ui ' + k)));
    if (files.has(`content/readers/hubs.${l}.json`)) {
      const miss = has(json(`content/readers/ui.${l}.json`), ['crumb', 'navAll']);
      if (READ && !READ.includes(l)) miss.push('READER_HUB_LOCALES');
      if (!new RegExp('^\\s*' + l + ':\\s*\\{\\s*title:', 'm').test(room)) miss.push('its homepage room (READERS_ROOM_TEXT)');
      need(l, 'readers', miss);
    }
    if (CLASS && !CLASS.includes(l)) out.push(`${l} class links: not in CLASS_LINK_LOCALES`);
    need(l, 'class links', has(json(`content/class-links/ui.${l}.json`), ['doorTitle', 'doorText']));
  }
  for (const [what, re] of [['units', /\/units/], ['sub plans', /\/sub-plans/], ['checks', /\/assessments/], ['standards', /\/curriculum/], ['readers', /readerHubPaths|\/readers/], ['class links', /class-links|classLinksPath|CLASS_LINK_LOCALES/]]) if (!re.test(sitemap)) out.push(`sitemap.ts lists no ${what} route`);
  return out;
}

const files = loadAll();
if (process.argv.includes('--poison')) {
  const cases = [
    ['a unit ui without hubLead', (f) => { const o = JSON.parse(f.get('content/units/ui.en.json')); delete o.hubLead; f.set('content/units/ui.en.json', JSON.stringify(o)); }, /en units .*hubLead/],
    ['sub plans without their door word', (f) => { const o = JSON.parse(f.get('content/teacher-gate/ui.en.json')); delete o.link_subPlans; f.set('content/teacher-gate/ui.en.json', JSON.stringify(o)); }, /en sub plans .*link_subPlans/],
    ['no pack look', (f) => { const o = JSON.parse(f.get('content/units/looks.en.json')); for (const g of Object.values(o.looks)) delete g.pack; f.set('content/units/looks.en.json', JSON.stringify(o)); }, /en sub plans .*a pack look/],
    ['checks without a hub lead', (f) => { const o = JSON.parse(f.get('content/assessments/ui.de.json')); delete o.hubLead; f.set('content/assessments/ui.de.json', JSON.stringify(o)); }, /de checks .*hubLead/],
    ['a language dropped from YEAR_LOCALES', (f) => f.set('lib/assessments.ts', f.get('lib/assessments.ts').replace(/(YEAR_LOCALES\s*=\s*\[)'en', /, '$1')), /en year checks: not in YEAR_LOCALES/],
    ['a language dropped from PLACEMENT_LOCALES', (f) => f.set('lib/assessments.ts', f.get('lib/assessments.ts').replace(/(PLACEMENT_LOCALES\s*=\s*\[[^\]]*)'sv'/, '$1')), /sv placement: not in PLACEMENT_LOCALES/],
    ['standards without the menu word', (f) => { const o = JSON.parse(f.get('content/my-teaching/ui.en.json')); delete o.alsoStandards; f.set('content/my-teaching/ui.en.json', JSON.stringify(o)); }, /en standards .*alsoStandards/],
    ['reader hubs of a language not in READER_HUB_LOCALES', (f) => { f.set('content/readers/hubs.da.json', f.get('content/readers/hubs.en.json')); f.set('lib/readers.ts', f.get('lib/readers.ts').replace(/(READER_HUB_LOCALES[^\]]*?), 'da'/, '$1')); }, /da readers: .*READER_HUB_LOCALES/],
    ['a reader language without its homepage room', (f) => f.set('app/[locale]/page.tsx', f.get('app/[locale]/page.tsx').replace(/^(\s*)sv:(\s*\{\s*title:)/m, '$1xx:$2')), /sv readers: .*homepage room/],
    ['a homepage heading without the lessons', (f) => { const o = JSON.parse(f.get('messages/fi.json')); o.homepageV6.hero.h1 = 'Tehtävät ja generaattorit'; f.set('messages/fi.json', JSON.stringify(o)); }, /fi lessons: missing .*heading/],
    ['a homepage title without the lessons', (f) => { const o = JSON.parse(f.get('messages/sv.json')); o.homepage.meta.title = 'Gratis arbetsblad'; f.set('messages/sv.json', JSON.stringify(o)); }, /sv lessons: missing .*title/],
    ['class links without the door words', (f) => { const o = JSON.parse(f.get('content/class-links/ui.it.json')); delete o.doorTitle; f.set('content/class-links/ui.it.json', JSON.stringify(o)); }, /it class links: missing doorTitle/],
    ['the sitemap without the readers', (f) => f.set('app/sitemap.ts', f.get('app/sitemap.ts').replace(/readerHubPaths|\/readers/g, 'xx')), /sitemap\.ts lists no readers route/],
  ];
  let caught = 0;
  for (const [name, plant, expect] of cases) {
    const f = new Map(files); plant(f);
    const got = check(f).some((x) => expect.test(x));
    console.log(`${got ? 'caught' : 'MISSED'}  ${name}`);
    if (got) caught++;
  }
  const clean = check(files);
  console.log(`[gate-visible --poison] ${caught}/${cases.length} caught; the real files: ${clean.length ? clean.length + ' finding(s)' : 'clean'}`);
  process.exit(caught === cases.length ? 0 : 1);
}
const found = check(files);
for (const x of found) console.log('HIDDEN  ' + x);
const live = LOCALES.filter((l) => files.has(`content/units/units.${l}.json`));
console.log(`[gate-visible] ${found.length ? found.length + ' thing(s) live but hidden' : 'every live product is visible'} (languages with units: ${live.join(', ')})`);
process.exit(found.length ? 1 : 0);

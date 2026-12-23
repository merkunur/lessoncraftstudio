/**
 * Three French programmes beside those build-fr.js reads itself (French C1, 2026-12-21); used by build-fr.js.
 *
 *   programme-2026-maternelle (+ -arts, + -pe)   Programme d'enseignement de l'école maternelle (cycle 1), arrêté du
 *        16-4-2026 (JO du 6-5-2026), BO n° 19 du 7 mai 2026, in application from the rentrée 2026-2027. It repeals the
 *        programme of 18 February 2015 ("Explorer le monde") and has six domains. Two of them, the language and the
 *        first mathematical tools, it leaves to the programmes of BO n° 41 of 31 October 2024, which build-fr.js reads.
 *        The other four are read here:
 *          C1.2  Agir, s'exprimer, comprendre à travers les activités physiques       subject pe    (listed, not owed)
 *          C1.3  Agir, s'exprimer, comprendre à travers les activités artistiques     subject arts  (listed, not owed)
 *          C1.5  Se repérer dans le temps et l'espace                                 preschool
 *          C1.6  Découvrir le monde du vivant, de la matière et des objets            preschool
 *        and from the Préambule its section on learning and living together:
 *          C1.0  Une école où les enfants apprennent et vivent ensemble               preschool
 *   programme-2024-emc-cycle2                    Programme d'enseignement moral et civique du CP à la terminale, arrêté du
 *        29-5-2024 (JO du 12-6-2024), BO n° 24 du 13 juin 2024: the years CP, CE1 and CE2.
 *
 * WHICH LINES ARE OBJECTIVES (what the document sets for the CHILD):
 *  - the four domains print, for every competence and for three ages, a table of two columns. The left one, "Objectifs
 *    d'apprentissage", is read whole, one node per dash; the right one, "Exemples de réussite", is not (the programme
 *    says itself that the examples are illustrations). The "Principes" and the "Conditions favorables aux
 *    apprentissages" speak to the teacher: not read.
 *  - the Préambule is prose. Living together is no domain of its own any more, but the programme calls it the central
 *    aim of the école maternelle ("Apprendre ensemble et vivre ensemble"). Read are the sentences of that section that
 *    say what the child learns or becomes able to do (listed in VIVRE by their first words, each read whole from the
 *    PDF); what teachers organise, how they evaluate and what they tell parents is not.
 *  - EMC: the middle column "Contenus d'enseignement" (one node per bullet). The "Notions abordées" are key words, the
 *    "Démarches et situations d'apprentissage possibles" are suggestions to the teacher: not read.
 *
 * GRADES. The programme gives ages, not classes: "À aborder avant 4 ans" (petite section) and "À partir de 4 ans"
 * (moyenne section) are band P, "À partir de 5 ans" (grande section, the year before CP) is K. The age stays in the id
 * (M3, M4, M5). The sentences of the Préambule hold for the whole cycle and stand in P. Nothing in the document is for
 * children under three only, so nothing was left out for age.
 *
 *   programme-2025-evar                          Programme d'éducation à la vie affective et relationnelle (EVAR), école
 *        maternelle and CP, CE1, CE2 (it runs on to the lycée as "et à la sexualité": not read), arrêté du 3-2-2025 (JO
 *        du 5-2-2025), BO n° 6 du 6 février 2025, in application from the rentrée 2025-2026. For each year it prints three
 *        axes, each with one "Objectif d'apprentissage" and a table. Read is the left column "Notions et compétences",
 *        one node per bullet, under the objective; the axis is the `domain`. The right column "Propositions de démarches
 *        et d'activités" is open suggestions ("non prescriptives"), the opening chapters speak to the staff: not read.
 *        The same ages and classes as above: M3 and M4 are P, M5 is K, CP to CE2 are 1 to 3.
 *
 * The objectives "avant 4 ans" of the two programmes of 2024 are read by build-fr.js; their rows are authored in
 * crosswalk-ps-authored.json and added here.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, ROOT, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const REG = 'fr';
const ACCESSED = '2026-12-21';
const DIR = path.join(REPO, 'out', 'curricula', REG);
const MINISTRY = 'Ministère de l’Éducation nationale (Bulletin officiel de l’éducation nationale)';
const join = (lines) => lines.map((s) => s.trim()).join('\n').replace(/-\n/g, '-').replace(/\n/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim();
const CAPITAL = /^[A-ZÉÈÀÂÊÎÔÛÇ]/;

// ───────────────────────────── école maternelle ─────────────────────────────
const MAT = {
  key: 'programme-2026-maternelle', file: 'c1-2026.pdf',
  url: 'https://www.education.gouv.fr/sites/default/files/document/annexe-programme-d-enseignement-de-l-ecole-maternelle-cycle-1-516107.pdf',
  page: 'https://www.education.gouv.fr/bo/2026/Hebdo19/MENE2608627A',
  title: 'Programme d’enseignement de l’école maternelle (cycle 1)',
  bo: 'arrêté du 16-4-2026 (JO du 6-5-2026), BO n° 19 du 7 mai 2026, annexe',
};
const BO_MAT = { file: 'bo-2026-19.pdf', url: 'https://www.education.gouv.fr/sites/default/files/document/boenjs19okpdf-516110.pdf' };
// the domains read here (their number is their place among the programme's six) and the parts each is printed in
const DOMAINS = [
  { no: 2, part: 'pe', title: 'Agir, s’exprimer, comprendre à travers les activités physiques', themes: ['Se déplacer', 'Construire des équilibres', 'S’exprimer avec son corps', 'Coopérer et s’opposer'] },
  { no: 3, part: 'arts', title: 'Agir, s’exprimer, comprendre à travers les activités artistiques', themes: ['Arts visuels', 'Les univers sonores', 'Le spectacle vivant'] },
  { no: 5, part: '', title: 'Se repérer dans le temps et l’espace', themes: ['Se repérer dans le temps', 'Se repérer dans l’espace'] },
  { no: 6, part: '', title: 'Découvrir le monde du vivant, de la matière et des objets', themes: ['Découvrir le monde du vivant', 'Découvrir le monde de la matière et des objets'] },
];
const STAGES = [[/^À aborder avant 4 ans$/, 'M3', 'P'], [/^À partir de 4 ans ou dès que/, 'M4', 'P'], [/^À partir de 5 ans ou dès que/, 'M5', 'K']];
const VIVRE = {
  title: 'Une école où les enfants apprennent et vivent ensemble', end: 'Les six domaines d’apprentissage',
  sentences: ['Ils apprennent à repérer les rôles', 'Ils sont associés à certaines décisions', 'Se construire comme personne singulière, c', 'C\'est progressivement partager', 'Par sa participation, l', 'Il apprend les règles de la communication', 'Ainsi, l’élève peut trouver sa place', 'Progressivement, les élèves sont conduits', 'Une première sensibilité aux expériences sociales', 'Les professeurs développent la capacité des élèves à verbaliser'],
};
const keyOf = (p) => (p ? MAT.key + '-' + p : MAT.key);

async function maternelle({ sources, rowsOf }, problems) {
  const P = (m) => problems.push(MAT.key + ': ' + m);
  const buf = await fetchRaw(REG, MAT.file, MAT.url);
  const { pages, plain } = sources(MAT.file);
  if (!plain.trim().startsWith(MAT.title)) P('the PDF does not open with its title');
  // the Bulletin officiel itself: the arrêté that puts this annex in force, and a second printing of the annex
  await fetchRaw(REG, BO_MAT.file, BO_MAT.url);
  const boFlat = flat(pdfText(REG, BO_MAT.file));
  for (const s of ['NOR : MENE2608627A Arrêté du 16-4-2026 - JO du 6-5-2026', 'L’arrêté du 18 février 2015 modifié fixant le programme d’enseignement de l’école maternelle est abrogé', 'Les dispositions du présent arrêté entrent en application à la rentrée de l\'année scolaire 2026-2027']) if (!boFlat.includes(flat(s))) P('the Bulletin officiel does not say: "' + s + '"');

  // the tables. Bold lines at the margin: size 11 = a part of a domain, size 10 = a competence or an age. A dash of
  // the left column opens an objective, a line further right carries it on.
  const read = [], tables = [], odd = [];
  let theme = null, comp = null, stage = null, table = null, cur = null, border = 0;
  pages.forEach((p, pi) => {
    for (const r of rowsOf(p)) {
      if (r.y > p.height - 30) continue;   // the page number
      const first = r.words[0];
      if (first[0] < 38 && r.words.every((w) => w[5])) {
        table = null; cur = null;
        const st = STAGES.find(([re]) => re.test(r.text));
        if (st) { stage = st; continue; }
        stage = null;
        if (first[6] >= 10.5) { theme = r.text; comp = null; } else comp = r.text;
        continue;
      }
      if (/^Objectifs d’apprentissage Exemples de réussite$/.test(r.text)) {
        // the right column begins at its first dash (the border differs by a few points from table to table)
        const dashes = p.words.filter((w) => w[4] === '-' && w[0] > 200 && w[1] > r.y).sort((a, b) => a[1] - b[1]);
        border = (dashes.length ? dashes[0][0] : r.words.find((w) => w[4] === 'Exemples')[0]) - 2;
        table = { theme, comp, stage: stage && stage[1], page: pi + 1, n: 0 }; tables.push(table); cur = null;
        continue;
      }
      if (!table || !stage) continue;
      const left = r.words.filter((w) => w[0] < border);
      if (!left.length) continue;
      if (left[0][4] === '-') { cur = { theme, comp, stage, lines: [left.slice(1).map((w) => w[4]).join(' ')] }; read.push(cur); table.n++; }
      else if (left[0][0] < 38) { table = null; cur = null; }   // a paragraph at the margin: the table is over
      else if (cur) cur.lines.push(left.map((w) => w[4]).join(' '));
      else odd.push('page ' + (pi + 1) + ': "' + r.text.slice(0, 50) + '"');
    }
  });
  if (odd.length) P('text of a left column that belongs to no objective: ' + odd.join(' · '));
  for (const t of tables) if (!t.theme || !t.stage || !t.n) P('the table on page ' + t.page + ' ("' + [t.theme, t.comp].filter(Boolean).join(' › ') + '", ' + t.stage + ') gave no objective');
  const allDashes = pages.reduce((n, p) => n + p.words.filter((w) => w[4] === '-' && w[0] < 60).length, 0);
  if (allDashes !== read.length) P('the PDF prints ' + allDashes + ' dashes in left columns, ' + read.length + ' objectives were read');

  // the sentences of the Préambule on living together
  const flow = plain.replace(/\r\n/g, '\n').replace(/\n\s*\d{1,2}\s*\n/g, '\n').replace(/-\n/g, '-').replace(/\s+/g, ' ');
  const a = flow.lastIndexOf(VIVRE.title), b = flow.indexOf(VIVRE.end, a);
  const section = a < 0 || b < 0 ? '' : flow.slice(a + VIVRE.title.length, b);
  if (section.length < 2000) P('the section "' + VIVRE.title + '" was not found');
  const norm = (s) => s.replace(/’/g, '\'');
  const nodes = [];
  nodes.push({ id: 'C1.0', f: MAT.key, kind: 'area', grade: 'P', text: VIVRE.title });
  let last = -1;
  VIVRE.sentences.forEach((s, i) => {
    const at = norm(section).indexOf(norm(s));
    if (at < 0) { P('the Préambule has no sentence "' + s + ' …"'); return; }
    if (at < last) P('the sentences of the Préambule are not in the order of the text ("' + s + '")');
    last = at;
    const m = /^.*?[.](?=\s+[A-ZÀÉÈÊÎÔÛÇ]|\s*$)/.exec(section.slice(at));
    if (!m) { P('the sentence "' + s + ' …" does not end'); return; }
    nodes.push({ id: 'C1.0.' + (i + 1), f: MAT.key, kind: 'standard', grade: 'P', parent: 'C1.0', text: m[0].trim() });
  });

  // the domains: area → its parts (subarea) → the objectives, with the competence as `domain`
  for (const d of DOMAINS) {
    if (plain.split(d.title).length < 3) P('the domain "' + d.title + '" is not named in the table of contents and in the text');
    const f = keyOf(d.part);
    nodes.push({ id: 'C1.' + d.no, f, kind: 'area', grade: 'P', text: d.title });
    d.themes.forEach((t, ti) => {
      const id = 'C1.' + d.no + '.' + (ti + 1);
      nodes.push({ id, f, kind: 'subarea', grade: 'P', parent: 'C1.' + d.no, text: t });
      for (const [, code, grade] of STAGES) {
        const mine = read.filter((x) => x.theme === t && x.stage[1] === code);
        if (!mine.length) P(id + ' "' + t + '": no objective for ' + code);
        mine.forEach((x, i) => nodes.push(Object.assign({ id: id + '.' + code + '.' + (i + 1), f, kind: 'standard', grade, parent: id }, x.comp ? { domain: x.comp } : {}, { text: join(x.lines), _l: x.lines })));
      }
    });
  }
  const known = new Set(DOMAINS.flatMap((d) => d.themes));
  for (const t of new Set(read.map((x) => x.theme))) if (!known.has(t)) P('objectives stand under "' + t + '", which is no part of a domain read here');
  const stds = nodes.filter((n) => n.kind === 'standard');
  // two more readings: the running text of the same PDF (where a line of the other column may stand between two lines of an objective) and the annex as
  // the Bulletin officiel prints it. The wording must stand in the first, whole or line by line,
  // and begin in the second.
  const plainFlat = flat(plain);
  for (const n of stds) {
    if (n.text.length < 12 || !CAPITAL.test(n.text) || !/\.$/.test(n.text)) P(n.id + ': not a full statement: "' + n.text.slice(0, 60) + '"');
    const t = flat(n.text);
    if (!plainFlat.includes(t) && !(n._l && n._l.every((l) => plainFlat.includes(flat(l))))) P(n.id + ': its wording is not in a second reading of the PDF: "' + n.text.slice(0, 60) + '"');
    if (!inPdf(boFlat, n.text)) P(n.id + ': its wording is not in the Bulletin officiel: "' + n.text.slice(0, 60) + '"');
    delete n._l;
  }
  const PARTS = { '': 'the domains "Se repérer dans le temps et l’espace" and "Découvrir le monde du vivant, de la matière et des objets", and the Préambule\'s section on living together', arts: 'the domain of the artistic activities (visual arts, sound and song, live performance): listed, not owed', pe: 'the domain of the physical activities: listed, not owed' };
  const frameworks = ['', 'arts', 'pe'].map((p) => {
    const mine = stds.filter((n) => n.f === keyOf(p)).length;
    return { key: keyOf(p), short: 'Programmes', subject: p || 'preschool', title: MAT.title, part: PARTS[p], publisher: MINISTRY, year: '2026', officialDocument: MAT.page, readFrom: MAT.url, accessed: ACCESSED, sha256: sha256(buf),
      version: MAT.bo + '; in application from the rentrée 2026-2027 (it repeals the arrêté of 18 February 2015; the language and the mathematics of the cycle stay in the programmes of BO n° 41 of 31 October 2024)',
      band: 'the programme speaks of ages: before 4 (M3) and from 4 (M4) are grade P, from 5 (M5, the year before CP) is grade K; the sentences of the Préambule hold for the whole cycle and stand in P',
      ids: 'this registry\'s own (the programme numbers nothing): C1, the domain\'s place among the six (0 = Préambule), its part, the age, the place in that age; `domain` is the competence the objective stands under',
      objectives: 'the left column "Objectifs d’apprentissage" of the tables (the "Exemples de réussite" are not read)' + (p ? '' : '; of the Préambule, the sentences that say what the child learns by living and learning together'),
      citation: MAT.title + '. ' + MAT.bo + '.',
      checkedAgainstPdf: mine + ' objectives; the ' + tables.length + ' tables of the four domains print ' + allDashes + ' objectives (one dash each), all read, each table at least one; each wording stands in a second reading of the PDF (whole or line by line) and is found in the Bulletin officiel n° 19 itself, which also prints the arrêté' };
  });
  return { frameworks, nodes };
}

// ───────────────────────────── enseignement moral et civique, cycle 2 ─────────────────────────────
const EMC = {
  key: 'programme-2024-emc-cycle2', file: 'c2-emc.pdf', url: 'https://www.education.gouv.fr/sites/default/files/ensel934_annexe_ok.pdf', page: 'https://www.education.gouv.fr/bo/2024/Hebdo24/MENE2413934A',
  title: 'Programme d’enseignement moral et civique du cours préparatoire à la classe terminale, cycle 2 (CP, CE1, CE2)', bo: 'arrêté du 29-5-2024 (JO du 12-6-2024), BO n° 24 du 13 juin 2024, annexe',
};
const BO_EMC = { file: 'bo-2024-24.pdf', url: 'https://education.gouv.fr/sites/default/files/Bulletin_officiel_MENJS_2024_06_13_BO24-1718196134.pdf' };
const YEARS = { CP: '1', CE1: '2', CE2: '3' };

async function emcCycle2({ sources, rowsOf }, problems) {
  const P = (m) => problems.push(EMC.key + ': ' + m);
  const buf = await fetchRaw(REG, EMC.file, EMC.url);
  const { pages, plain } = sources(EMC.file);
  await fetchRaw(REG, BO_EMC.file, BO_EMC.url);
  const boFlat = flat(sources(BO_EMC.file).plain);   // (its columns are told apart only in this reading)
  if (!boFlat.includes(flat('à la rentrée de l’année scolaire 2026-2027 en ce qu’elles concernent les classes de cours élémentaire deuxième année'))) P('the Bulletin officiel does not say when the programme applies to CE2');
  if (!boFlat.includes(flat('NOR : MENE2413934A Arrêté du 29-5-2024 - JO du 12-6-2024'))) P('the Bulletin officiel does not print the arrêté');
  const nodes = [];
  // Every section prints a table of three columns. Its header gives the edges; a bullet sign (a symbol font, so no
  // letter) stands at the edge of the middle column and opens a content, the lines indented below carry it on.
  let year = null, sec = null, nSec = 0, L = 0, R = 0, cur = null, done = false;
  const odd = [];
  for (const p of pages) {
    if (done) break;
    for (const r of rowsOf(p, 0)) {
      const first = r.words[0], allBold = r.words.every((w) => w[5]);
      const y = allBold && first[0] < 45 && first[6] >= 10.5 ? /^(CP|CE1|CE2|CM1) : /.exec(r.text) : null;
      if (y) {
        if (!YEARS[y[1]]) { done = true; break; }
        year = { id: 'EMC.' + y[1], f: EMC.key, kind: 'area', grade: YEARS[y[1]], text: r.text }; nodes.push(year); nSec = 0; sec = null; cur = null; L = 0;
        continue;
      }
      if (!year) continue;
      if (/^Notions abordées Contenus d’enseignement/.test(r.text)) {
        L = r.words.find((w) => w[4] === 'Contenus')[0] - 4; R = r.words.find((w) => w[4] === 'Démarches')[0] - 2; cur = null;
        continue;
      }
      if (allBold && first[0] < 45 && first[6] < 10.5) {
        L = 0; cur = null;
        if (r.text === 'Attendus et objectifs') { sec = null; continue; }
        sec = { id: year.id + '.' + (++nSec), f: EMC.key, kind: 'subarea', grade: year.grade, parent: year.id, text: r.text }; nodes.push(sec); sec.n = 0;
        continue;
      }
      if (!L || !sec) continue;
      const mid = r.words.filter((w) => w[0] >= L && w[0] < R);
      if (!mid.length) continue;
      const bullet = !/[0-9A-Za-zÀ-ÿ«(]/.test(mid[0][4]) && mid[0][0] < L + 6;
      if (bullet) { cur = { id: sec.id + '.' + (++sec.n), f: EMC.key, kind: 'standard', grade: year.grade, parent: sec.id, text: '', _l: [mid.slice(1).map((w) => w[4]).join(' ')] }; nodes.push(cur); }
      else if (cur) cur._l.push(mid.map((w) => w[4]).join(' '));
      else odd.push(sec.id + ' "' + mid.map((w) => w[4]).join(' ') + '"');
    }
  }
  if (odd.length) P('text of a middle column that belongs to no bullet: ' + odd.join(' · '));
  const plainFlat = flat(plain);
  for (const n of nodes) {
    if (n.kind === 'subarea') { if (!n.n) P(n.id + ' "' + n.text + '": no content read'); delete n.n; }
    if (!n._l) continue;
    // the contents of a table are one enumeration: the semicolon that parts them is not part of the wording
    n.text = join(n._l).replace(/\s*;$/, ''); delete n._l;
    if (n.text.length < 12) P(n.id + ': wording too short: "' + n.text + '"');
    if (!plainFlat.includes(flat(n.text))) P(n.id + ': its wording is not in a second reading of the PDF: "' + n.text.slice(0, 60) + '"');
    if (!inPdf(boFlat, n.text)) P(n.id + ': its wording is not in the Bulletin officiel: "' + n.text.slice(0, 60) + '"');
  }
  for (const g of Object.keys(YEARS)) if (!nodes.some((n) => n.id === 'EMC.' + g)) P('the year ' + g + ' was not found');
  const stds = nodes.filter((n) => n.kind === 'standard');
  const frameworks = [{ key: EMC.key, short: 'Programmes', subject: 'social', title: EMC.title, publisher: MINISTRY, year: '2024', officialDocument: EMC.page, readFrom: EMC.url, accessed: ACCESSED, sha256: sha256(buf),
    version: EMC.bo + '; in application for CP from the rentrée 2024, for CE1 from 2025, for CE2 from 2026-2027', band: 'single years: CP (1), CE1 (2), CE2 (3)', ids: 'this registry\'s own (the programme numbers nothing): year, section, place of the content in its section',
    objectives: 'the middle column "Contenus d’enseignement" (the "Notions abordées" are key words, the "Démarches et situations d’apprentissage possibles" are suggestions to the teacher)',
    citation: 'Programme d’enseignement moral et civique du cours préparatoire à la classe terminale des voies générale, technologique et professionnelle et des classes préparant au CAP. ' + EMC.bo + '.',
    checkedAgainstPdf: stds.length + ' contents read, one per bullet of the middle column, in ' + nodes.filter((n) => n.kind === 'subarea').length + ' sections; each wording stands whole in a second reading of the PDF and is found in the Bulletin officiel n° 24 itself' }];
  return { frameworks, nodes };
}

// ───────────────────────────── éducation à la vie affective et relationnelle, maternelle and cycle 2 ─────────────────────────────
const EVAR = {
  key: 'programme-2025-evar', file: 'bo-2025-06.pdf', url: 'https://www.education.gouv.fr/sites/default/files/Bulletin_officiel_MENJS_2025_02_06_BO6-1738835410.pdf', page: 'https://www.education.gouv.fr/bo/2025/Hebdo6/MENE2503064A',
  title: 'Programme d’éducation à la vie affective et relationnelle, école maternelle et cycle 2 (CP, CE1, CE2)', bo: 'arrêté du 3-2-2025 (JO du 5-2-2025), BO n° 6 du 6 février 2025, annexe',
};
// the maternelle part, as the Ministry also publishes it alone
const EVAR_MAT = { file: 'evar-maternelle.pdf', url: 'https://www.education.gouv.fr/sites/default/files/document/Programme%20d%E2%80%99%C3%A9ducation%20%C3%A0%20la%20vie%20affective%20et%20relationnelle%20%C3%A0%20l%E2%80%99%C3%A9cole%20maternelle-405258.pdf' };
const EVAR_YEARS = [[/^À aborder avant 4 ans/, 'M3', 'P'], [/^À partir de 4 ans ou dès que/, 'M4', 'P'], [/^À partir de 5 ans ou dès que/, 'M5', 'K'], [/^Cours préparatoire/, 'CP', '1'], [/^Cours élémentaire première année/, 'CE1', '2'], [/^Cours élémentaire deuxième année/, 'CE2', '3']];
const AXES = ['Se connaître, vivre et grandir avec son corps', 'Rencontrer les autres et construire des relations, s’y épanouir', 'Trouver sa place dans la société, y être libre et responsable'];

async function evar({ sources, rowsOf }, problems) {
  const P = (m) => problems.push(EVAR.key + ': ' + m);
  const buf = await fetchRaw(REG, EVAR.file, EVAR.url);
  const { pages, plain } = sources(EVAR.file);
  await fetchRaw(REG, EVAR_MAT.file, EVAR_MAT.url);
  const plainFlat = flat(plain), matFlat = flat(sources(EVAR_MAT.file).plain);
  for (const t of ['NOR : MENE2503064A', 'Les dispositions du présent arrêté entrent en application à la rentrée de l\'année scolaire 2025-2026']) if (!plainFlat.includes(flat(t))) P('the Bulletin officiel does not say: "' + t + '"');

  // The year is a large bold title (13), the axis a bold line at the margin; "Objectif d'apprentissage : …" may run on
  // to a second line. In the table every bullet of the left column stands at the same place (75), those of the right
  // column at another (272); a table may run on over a page.
  const nodes = [], odd = [];
  let year = null, axis = 0, obj = null, table = false, cur = null, open = false, done = false, bullets = 0;
  const RIGHT = 268;
  for (const p of pages) {
    if (done) break;
    for (const r of rowsOf(p, 0)) {
      if (r.y > p.height - 32) continue;   // the page number
      const text = r.words.filter((w) => w[4] !== '➜').map((w) => w[4]).join(' '), first = r.words.find((w) => w[4] !== '➜') || r.words[0];
      if (first[5] && first[6] >= 12.5) {
        const y = EVAR_YEARS.find(([re]) => re.test(text));
        table = false; cur = null; obj = null; open = false;
        if (y) { if (nodes.some((n) => n.id === 'EV.' + y[1])) P('the year ' + y[1] + ' stands twice'); year = { id: 'EV.' + y[1], f: EVAR.key, kind: 'area', grade: y[2], text }; nodes.push(year); axis = 0; continue; }
        if (/^Cours moyen/.test(text)) { done = true; break; }
        if (year && /^ont pu être observés$/.test(text) && nodes[nodes.length - 1] === year) { year.text += ' ' + text; continue; }
        year = null;
        continue;
      }
      if (!year) continue;
      const ax = first[5] && first[0] < 73 ? AXES.indexOf(text) : -1;
      if (ax >= 0) { if (ax !== axis) P(year.id + ': the axis "' + text + '" stands out of order'); axis = ax + 1; table = false; cur = null; obj = null; open = false; continue; }
      const o = /^Objectif d['’]apprentissage : (.+)$/.exec(text);
      if (o) { if (!axis) P(year.id + ': an objective stands under no axis'); obj = { id: year.id + '.' + axis, f: EVAR.key, kind: 'subarea', grade: year.grade, parent: year.id, domain: AXES[axis - 1], text: o[1], n: 0 }; nodes.push(obj); open = true; table = false; cur = null; continue; }
      if (/Notions et compétences/.test(text)) { table = true; cur = null; open = false; continue; }
      if (open && first[0] < 73) { obj.text += ' ' + text; continue; }
      open = false;
      if (!table || !obj) continue;
      const left = r.words.filter((w) => w[0] < RIGHT);
      if (!left.length) continue;
      if (left[0][4] === '•') { bullets++; cur = { id: obj.id + '.' + (++obj.n), f: EVAR.key, kind: 'standard', grade: obj.grade, parent: obj.id, domain: obj.domain, text: '', _l: [left.slice(1).map((w) => w[4]).join(' ')] }; nodes.push(cur); }
      else if (cur) cur._l.push(left.map((w) => w[4]).join(' '));
      else if (left[0][0] < 100) odd.push(obj.id + ' "' + text.slice(0, 50) + '"');
    }
  }
  if (!done) P('the years after CE2 were not found');
  if (odd.length) P('text of a left column that belongs to no bullet: ' + odd.join(' · '));
  for (const [, code] of EVAR_YEARS) {
    const mine = nodes.filter((n) => n.kind === 'subarea' && n.parent === 'EV.' + code);
    if (mine.length !== 3) P(code + ': ' + mine.length + ' of the three axes were read');
    for (const n of mine) if (!n.n) P(n.id + ': its table gave no notion');
  }
  // the pages of these years print one bullet per notion at the left edge: every one must have been read
  const from = pages.findIndex((p) => rowsOf(p, 0).some((r) => /Les trois séances spécifiques doivent aborder/.test(r.text))), to = pages.findIndex((p) => rowsOf(p, 0).some((r) => /Cours moyen première année$/.test(r.text) && r.words.some((w) => w[6] >= 12.5)));
  const printed = pages.slice(from, to).reduce((n, p) => n + p.words.filter((w) => w[4] === '•' && w[0] > 74 && w[0] < 76.5).length, 0);
  if (from < 0 || to < 0 || printed !== bullets) P('the pages print ' + printed + ' bullets in left columns, ' + bullets + ' notions were read');
  for (const n of nodes) {
    delete n.n;
    if (n._l) {
      n.text = join(n._l);
      if (n.text.length < 12 || !CAPITAL.test(n.text)) P(n.id + ': not a full statement: "' + n.text + '"');
      if (!plainFlat.includes(flat(n.text)) && !n._l.every((l) => plainFlat.includes(flat(l)))) P(n.id + ': its wording is not in a second reading of the PDF: "' + n.text.slice(0, 60) + '"');
      if (/^EV\.M/.test(n.id) && !matFlat.includes(flat(n.text)) && !n._l.every((l) => matFlat.includes(flat(l)))) P(n.id + ': its wording is not in the programme of the école maternelle as published alone: "' + n.text.slice(0, 60) + '"');
      delete n._l;
    } else if (n.kind === 'subarea' && !plainFlat.includes(flat(n.text))) P(n.id + ': the objective is not in a second reading of the PDF: "' + n.text.slice(0, 60) + '"');
  }
  const stds = nodes.filter((n) => n.kind === 'standard');
  const frameworks = [{ key: EVAR.key, short: 'Programmes', subject: 'social', title: EVAR.title, publisher: MINISTRY, year: '2025', officialDocument: EVAR.page, readFrom: EVAR.url, accessed: ACCESSED, sha256: sha256(buf),
    version: EVAR.bo + '; in application from the rentrée 2025-2026', band: 'the ages and classes of the programme: before 4 (M3) and from 4 (M4) are grade P, from 5 (M5, the year before CP) is grade K, CP (1), CE1 (2), CE2 (3)',
    ids: 'this registry\'s own (the programme numbers nothing): EV, age or class, the axis (1 to 3), place of the notion in its table; `domain` is the axis, the parent the "Objectif d’apprentissage"',
    objectives: 'the left column "Notions et compétences" (the right column "Propositions de démarches et d’activités" is open suggestions to the teacher)',
    citation: 'Un programme ambitieux : éduquer à la vie affective et relationnelle, et à la sexualité. ' + EVAR.bo + '.',
    checkedAgainstPdf: stds.length + ' notions and competences read, one per bullet of the left column (the pages print ' + printed + '), under ' + nodes.filter((n) => n.kind === 'subarea').length + ' objectives (three axes for each of the six ages and classes); each wording stands in a second reading of the Bulletin officiel (whole or line by line), those of the école maternelle also in the programme as the Ministry publishes it alone' }];
  return { frameworks, nodes };
}

// ───────────────────────────── the authored rows ─────────────────────────────
/**
 * crosswalk-preschool-authored.json (the maternelle programme), crosswalk-emc-authored.json, crosswalk-ps-authored.json
 * ("avant 4 ans" of the two programmes of 2024) and crosswalk-evar-authored.json → rows added after the
 * point's own rows, as kita-de.js does: a point that had no counterpart keeps that reason as `noneSchool`.
 */
function addRows(file, isNode, rows, nodes, problems) {
  const f = path.join(ROOT, REG, file);
  const out = { points: 0, teaches: 0, prepares: 0 };
  if (!rows || !fs.existsSync(f)) return out;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = REG + ': ' + file + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !isNode(n) || n.kind !== 'standard') { problems.push(W + ' names ' + r.id + ', which is not an objective of this programme'); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) { problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"'); continue; }
      if (add.some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      out[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    out.points++;
  }
  return out;
}
const addPreschoolRows = (rows, nodes, problems) => addRows('crosswalk-preschool-authored.json', (n) => n.f.startsWith(MAT.key), rows, nodes, problems);
const addEmcRows = (rows, nodes, problems) => addRows('crosswalk-emc-authored.json', (n) => n.f === EMC.key, rows, nodes, problems);
const addPsRows = (rows, nodes, problems) => addRows('crosswalk-ps-authored.json', (n) => /^M[LM]\.M3\./.test(n.id), rows, nodes, problems);
const addEvarRows = (rows, nodes, problems) => addRows('crosswalk-evar-authored.json', (n) => n.f === EVAR.key, rows, nodes, problems);
// the theme year of petite and moyenne section (batch fr-units-p): objectives before 4 and from 4 years its activities teach
// (marked `theme`: taught in the theme year, so a lesson of the grande section on the same point does not show them)
const addThemeYearRows = (rows, nodes, problems) => { const had = new Map(Object.entries(rows || {}).map(([p, e]) => [p, (e.rows || []).length])); const o = addRows('crosswalk-theme-year-authored.json', (n) => /^(M[LM]|EV)\.M[34]\./.test(n.id) || n.f.startsWith(MAT.key), rows, nodes, problems); for (const [p, e] of Object.entries(rows || {})) (e.rows || []).slice(had.get(p) || 0).forEach((r) => { r.theme = true; }); return o; };
/** the rows of the French CP, sciences and histoire-géographie-EMC (batch fr-units-world-1): the programmes of CP only */
const addWorldCpRows = (rows, nodes, problems) => addRows('crosswalk-world-cp-authored.json', (n) => /^(HG|ST|EMC|EV)\.CP\./.test(n.id), rows, nodes, problems);
/** the rows of the French CE1, sciences and histoire-géographie-EMC (batch fr-units-world-2): the programmes of CE1, and the cycle 2 programme of 2020, still in force for sciences in CE1 */
const addWorldCe1Rows = (rows, nodes, problems) => addRows('crosswalk-world-ce1-authored.json', (n) => /^(HG|ST|EMC|EV)\.CE1\.|^QM/.test(n.id), rows, nodes, problems);
/** the rows of the French CE2, sciences and histoire-géographie-EMC (batch fr-units-world-3): the programmes of CE2, and the cycle 2 programme of 2020, still in force for sciences in CE2 */
const addWorldCe2Rows = (rows, nodes, problems) => addRows('crosswalk-world-ce2-authored.json', (n) => /^(HG|ST|EMC|EV)\.CE2\.|^QM/.test(n.id), rows, nodes, problems);

/** the last open lines, all years (batch fr-last, 2026-12-23): `teaches` where another file only said `prepares` on the same point */
const addLastRows = (rows, nodes, problems) => {
  const o = addRows('crosswalk-last-authored.json', (n) => !/^HG|^ST|^EMC/.test(n.id), rows, nodes, problems);
  for (const e of Object.values(rows || {})) if (e.rows) e.rows = e.rows.filter((r, i) => r.rel !== 'prepares' || !e.rows.some((x, k) => k !== i && x.id === r.id && x.rel === 'teaches'));
  return o;
};

module.exports = { maternelle, emcCycle2, evar, addPreschoolRows, addEmcRows, addPsRows, addEvarRows, addThemeYearRows, addWorldCpRows, addWorldCe1Rows, addWorldCe2Rows, addLastRows };

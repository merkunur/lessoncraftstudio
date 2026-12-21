/**
 * The Norwegian PRESCHOOL band (no-c1, 2026-12-21): the Rammeplan for barnehagen, read from Utdanningsdirektoratet's own
 * pages into the Norwegian registry beside the LK20 subjects. Used by build-no.js.
 *
 *   rammeplan-barnehagen        Forskrift om rammeplan for barnehagens innhold og oppgaver (Kunnskapsdepartementet,
 *                               24 April 2017, amended 8 May 2017, in force since 1 August 2017; udir.no names no later
 *                               change on 2026-12-21)
 *   rammeplan-barnehagen-arts   its fagområde "Kunst, kultur og kreativitet": listed, not owed
 *   rammeplan-barnehagen-pe     the movement goals of "Kropp, bevegelse, mat og helse": listed, not owed
 *
 * SOURCES. The wording is read from the plan's pages on udir.no (one page per section; the lists and sentences stand
 * there as structured text), and every line is found again in the PDF edition Udir publishes on the same page. Lovdata's
 * copy of the regulation is not read: lovdata.no allows no automated reader.
 *
 * GRADES. The plan sets one set of goals for all barnehage children (ages 1-5) and no goals per age group. Every goal
 * has grade "P". Norwegian children start 1. trinn in the year they turn six, so the last barnehage year is band K: the
 * goals the plan sets for "de eldste barna" (chapter 6, "Overgangen mellom barnehage og skole") have grade "K". Goals for
 * under-threes alone: the plan has none.
 *
 * WHICH LINES ARE OBJECTIVES (what the plan states for the CHILD):
 *  1. Chapter 9: every item of the seven lists "Gjennom arbeid med … skal barnehagen bidra til at barna", all of them, in
 *     the plan's order (numbers 1, 2, 3 … of the area).
 *  2. Chapters 1, 3, 6, 8 and the openings of the fagområder are prose: the sentences that state what children are to
 *     learn, understand, develop, become acquainted with or practise (listed below by their first words, each read whole;
 *     in chapter 9 they are numbered after the list).
 * Left out: the lists "Personalet skal …" (goals of the staff), and the sentences about care, rights, rooms, staff,
 * parents or the reasons for a field ("Barna skal møtes som individer …"); section "lek" (the conditions of play) and
 * chapters 2, 4, 5 and 7 (roles, the right to a say, parents, planning) hold no other kind; the sections on Sami
 * barnehager are the task of those barnehager (Sami culture for every child stands in chapters 1 and 9 and is read). A sentence that says no more than a
 * list item of its own fagområde (9.7: Sami culture and the national minorities) is not read a second time.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const REG = 'no';
const ACCESSED = '2026-12-21';
const KEY = 'rammeplan-barnehagen';
const SITE = 'https://www.udir.no/laring-og-trivsel/rammeplan-for-barnehagen/';
const PDF = { file: 'rammeplan-bokmal.pdf', url: 'https://www.udir.no/contentassets/7c4387bb50314f33b828789ed767329e/rammeplan-for-barnehagen---bokmal-pdf.pdf' };
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const keyOf = (part) => (part ? KEY + '-' + part : KEY);

// [chapter.section, page on udir.no, title, part, grade, items of the list (0 = the section has none), the numbers of the
// list items that belong to the part `pe`, the first words of the prose sentences]
const SECTIONS = [
  ['1.1', 'verdigrunnlag/barn-og-barndom', 'Barn og barndom', '', 'P', 0, [], ['Barnehagen skal gi rom for barnas ulike', 'Barna skal møtes med empati']],
  ['1.2', 'verdigrunnlag/demokrati', 'Demokrati', '', 'P', 0, [], ['Gjennom å delta i barnehagens fellesskap', 'Barnehagen skal bidra til at barna får forståelse']],
  ['1.3', 'verdigrunnlag/mangfold-og-gjensidig-respekt', 'Mangfold og gjensidig respekt', '', 'P', 0, [], ['Barna skal få oppleve at det finnes mange måter', 'Barnehagen skal synliggjøre samisk kultur']],
  ['1.4', 'verdigrunnlag/likestilling-og-likeverd', 'Likestilling og likeverd', '', 'P', 0, [], ['Barnehagen skal bygge sin virksomhet på']],
  ['1.5', 'verdigrunnlag/barekraftig-utvikling', 'Bærekraftig utvikling', '', 'P', 0, [], ['Barna skal lære å ta vare på', 'Barnehagen skal bidra til at barna kan forstå', 'Barna skal gjøre erfaringer med', 'Barna skal få naturopplevelser']],
  ['1.6', 'verdigrunnlag/livsmestring-og-helse', 'Livsmestring og helse', '', 'P', 0, [], ['Barna skal få støtte i å mestre motgang', 'Måltider og matlaging i barnehagen']],
  ['3.1', 'barnehagens-formal-og-innhold/omsorg', 'Barnehagen skal ivareta barnas behov for omsorg', '', 'P', 0, [], ['Barnehagen skal gi barna mulighet til å utvikle tillit']],
  ['3.3', 'barnehagens-formal-og-innhold/danning', 'Barnehagen skal fremme danning', '', 'P', 0, [], ['Barnehagen skal bidra til at barna kan forstå felles', 'Barna skal støttes i å uttrykke synspunkter', 'Gjennom samspill, dialog, lek og utforsking']],
  ['3.4', 'barnehagens-formal-og-innhold/laring', 'Barnehagen skal fremme læring', '', 'P', 0, [], ['Barna skal få undersøke, oppdage']],
  ['3.5', 'barnehagens-formal-og-innhold/vennskap-fellesskap', 'Barnehagen skal fremme vennskap og fellesskap', '', 'P', 0, [], ['Barnas selvfølelse skal støttes']],
  ['3.6', 'barnehagens-formal-og-innhold/kommunikasjon-og-sprak', 'Barnehagen skal fremme kommunikasjon og språk', '', 'P', 0, [], ['Gjennom dialog og samspill skal barna']],
  ['6.3', 'overganger/overgang-skole', 'Overgangen mellom barnehage og skole', '', 'K', 0, [], ['De eldste barna skal få mulighet', 'Barnehagen skal legge til rette for at de eldste barna', 'Barnehagen skal bidra til at barna kan avslutte', 'Barna skal få bli kjent med hva som skjer']],
  ['8.2', 'arbeidsmater/digital-praksis', 'Barnehagens digitale praksis', '', 'P', 0, [], ['Barnehagen skal utøve digital dømmekraft']],
  ['9.1', 'fagomrader/kommunikasjon-sprak-tekst', 'Kommunikasjon, språk og tekst', '', 'P', 7, [], ['Gjennom arbeid med fagområdet skal barnehagen', 'I barnehagen skal barna møte ulike språk', 'Barnehagen skal bidra til at barn leker', 'I barnehagen skal barna få mulighet til å erfare']],
  ['9.2', 'fagomrader/kropp-bevegelse-mat-helse', 'Kropp, bevegelse, mat og helse', '', 'P', 7, [1, 3, 4], ['Barnehagen skal bidra til at barna blir kjent med kroppen', 'Gjennom medvirkning i mat- og måltidsaktiviteter']],
  ['9.3', 'fagomrader/kunst-kultur-kreativitet', 'Kunst, kultur og kreativitet', 'arts', 'P', 6, [], ['Barnehagen skal la barna møte ulike kunstneriske']],
  ['9.4', 'fagomrader/natur-miljo-teknologi', 'Natur, miljø og teknologi', '', 'P', 7, [], ['Barnehagen skal bidra til at barna blir glade', 'Barnehagen skal legge til rette for at barna kan forbli']],
  ['9.5', 'fagomrader/antall-rom-form', 'Antall, rom og form', '', 'P', 7, [], ['Fagområdet omfatter lekende og undersøkende', 'Det handler også om å stille spørsmål']],
  ['9.6', 'fagomrader/etikk-religion-filosofi', 'Etikk, religion og filosofi', '', 'P', 5, [], ['Barnehagen skal la barna få kjennskap til', 'Barnehagen skal skape interesse for', 'Gjennom å samtale om og undre seg']],
  ['9.7', 'fagomrader/narmiljo-samfunn', 'Nærmiljø og samfunn', '', 'P', 7, [], ['Gjennom utforsking, opplevelser og erfaringer', 'Barnehagen skal bidra til kunnskap om', 'Gjennom lek og varierte aktiviteter']],
];

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', shy: '', aring: 'å', oslash: 'ø', aelig: 'æ', Aring: 'Å', Oslash: 'Ø', AElig: 'Æ', laquo: '«', raquo: '»', ndash: '–', mdash: '—', eacute: 'é' };
const plainOf = (h) => h.replace(/<[^>]+>/g, '').replace(/&(\w+);/g, (m, e) => (e in ENT ? ENT[e] : m)).replace(/&#(\d+);/g, (m, c) => String.fromCharCode(Number(c))).replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
/** the section's own text: the page carries it once, as the data of its RichText component (a JSON string) */
function richText(page) {
  const out = [];
  for (const m of page.matchAll(/"data":\{"html":("(?:[^"\\]|\\.)*")/g)) out.push(JSON.parse(m[1]));
  return [...new Set(out)];
}
/** the end of the sentence that begins at `from` (the plan's sentences hold no abbreviation with a full stop) */
function sentenceEnd(t, from) { const m = /[.!?](?=\s+[A-ZÆØÅ]|$)/.exec(t.slice(from)); return m ? from + m.index + 1 : t.length; }

async function rammeplan(problems) {
  const P = (m) => problems.push(KEY + ': ' + m);
  const pdf = await fetchRaw(REG, PDF.file, PDF.url);
  const plain = pdfText(REG, PDF.file).replace(/\u00ad/g, '');
  // without the running heads and page numbers, which stand inside a sentence at a page break
  const pf = flat(plain.replace(/\f/g, '\n').split('\n').filter((l) => !/^\s*(\d{1,2}|RAMMEPLAN FOR BARNEHAGEN \| 01\.08\.2017|01\.08\.2017 \| RAMMEPLAN FOR BARNEHAGEN)\s*$/.test(l)).join('\n'));
  if (!pf.includes(flat('Rammeplanen trer i kraft 1. august 2017')) || !pf.includes(flat('Endret ved forskrift 8. mai 2017 nr. 588'))) P('the PDF does not name the edition of 1 August 2017, amended 8 May 2017');
  const front = (await fetchRaw(REG, 'rammeplan-forside.html', SITE)).toString('utf8');
  const changed = /Sist endret:\s*([\d.]+)/.exec(front.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
  if (!changed || changed[1] !== '01.08.2017') P('udir.no names another date of the last change than 01.08.2017 (' + (changed ? changed[1] : 'none') + '): read the new edition');
  const nodes = [];
  let bullets = 0, prose = 0, partly = 0;
  for (const [no, page, title, part, grade, items, pe, starts] of SECTIONS) {
    const html = (await fetchRaw(REG, 'rammeplan-' + page.split('/').pop() + '.html', SITE + page + '/')).toString('utf8');
    const own = richText(html).filter((h) => plainOf(h).length > 200);
    if (own.length !== 1) { P(no + ': the page holds ' + own.length + ' texts instead of one'); continue; }
    if (!new RegExp('<h\\d[^>]*>\\s*' + title + '\\s*</h\\d>').test(html) && !html.includes('"text":"' + title + '"')) P(no + ': the page is not headed "' + title + '"');
    if (!pf.includes(flat(title))) P(no + ': the PDF does not hold the heading "' + title + '"');
    const area = { id: 'RP.' + no, f: keyOf(part), kind: 'area', grade, text: title };
    nodes.push(area);
    let n = 0;
    const add = (text, sub) => {
      const hit = inPdf(pf, text);
      if (!hit) P(no + ': "' + text.slice(0, 60) + '…" is not in the PDF');
      if (hit === 1) partly++;
      nodes.push({ id: area.id + '.' + (++n), f: keyOf(sub), kind: 'standard', grade, parent: area.id, text });
    };
    // 1. the list "… skal barnehagen bidra til at barna"
    const list = /skal barnehagen bidra til at barna:?\s*<\/p>\s*<ul>([\s\S]*?)<\/ul>/.exec(own[0]);
    const lis = list ? [...list[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => plainOf(m[1]).replace(/\.$/, '')) : [];
    if (lis.length !== items) P(no + ': the list holds ' + lis.length + ' items, not ' + items);
    lis.forEach((t, i) => { add(t, pe.includes(i + 1) ? 'pe' : part); bullets++; });
    // 2. the sentences of the prose
    const paras = [...own[0].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => plainOf(m[1]));
    for (const words of starts) {
      const at = paras.filter((p) => p.split(words).length === 2);
      if (at.length !== 1 || paras.some((p) => p.split(words).length > 2)) { P(no + ': the sentence "' + words + '…" stands in ' + at.length + ' paragraphs'); continue; }
      const from = at[0].indexOf(words);
      const s = at[0].slice(from, sentenceEnd(at[0], from)).trim();
      if (!/[.!?]$/.test(s) || s.length < 40) P(no + ': the sentence "' + words + '…" does not end as a sentence');
      add(s, part); prose++;
    }
  }
  const common = { short: 'Rammeplan for barnehagen', title: 'Rammeplan for barnehagen. Forskrift om rammeplan for barnehagens innhold og oppgaver', publisher: 'Utdanningsdirektoratet (fastsatt som forskrift av Kunnskapsdepartementet)', year: '2017',
    officialDocument: PDF.url, readFrom: SITE, accessed: ACCESSED, sha256: sha256(pdf),
    version: 'fastsatt 24 April 2017, amended 8 May 2017, in force since 1 August 2017 (udir.no, read ' + ACCESSED + ': last changed 01.08.2017)',
    band: 'one set of goals for all barnehage children (no goals per age): grade P; the goals for the oldest children before school start (chapter 6): grade K',
    ids: 'the chapter is the plan\'s own number; the number of a section inside its chapter (its place) and of a goal inside its section are this registry\'s',
    objectives: 'every item of the seven lists "skal barnehagen bidra til at barna" of chapter 9, and the prose sentences of chapters 1, 3, 6, 8 and 9 that state what children learn, understand, develop or become acquainted with; the lists "Personalet skal" and the sentences on care, rights, staff and parents are not objectives',
    citation: 'Kunnskapsdepartementet (2017). Rammeplan for barnehagen: Forskrift om rammeplan for barnehagens innhold og oppgaver. Utdanningsdirektoratet.',
    checkedAgainstPdf: bullets + ' list items (all items of the seven lists) and ' + prose + ' sentences read from udir.no; each found again in the PDF edition' + (partly ? ' (' + partly + ' by the beginning only)' : '') };
  const frameworks = ['', 'arts', 'pe'].map((s) => Object.assign({ key: keyOf(s) }, common, { subject: SUBJECT[s],
    part: s === 'arts' ? 'Kunst, kultur og kreativitet: listed, not owed' : s === 'pe' ? 'the movement goals of Kropp, bevegelse, mat og helse: listed, not owed' : 'every other section' }));
  return { frameworks, nodes };
}

/**
 * An authored crosswalk of its own (frontend/content/curricula/no/<file>, written point by point from the plan's text)
 * → rows added after the point's earlier rows. A row names an objective of the frameworks in `keys`, `teaches` or
 * `prepares`; each point says why in one line. A point that had no counterpart before keeps that reason as `noneSchool`.
 */
function addRows(file, keys, rows, nodes, problems) {
  const count = { points: 0, rows: 0, teaches: 0, prepares: 0 };
  const f = path.join(ROOT, REG, file);
  if (!rows || !fs.existsSync(f)) return count;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const [pid, a] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).points || {})) {
    const W = file + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 30) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !keys.includes(n.f) || n.kind !== 'standard') { problems.push(W + ' names ' + r.id + ', which is not an objective of ' + keys.join(', ')); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      count[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, noneSchool: e.none };
    else e.rows = e.rows.concat(add);
    count.points++; count.rows += add.length;
  }
  return count;
}

module.exports = { rammeplan, addRows, KEYS: [KEY, KEY + '-arts', KEY + '-pe'], ACCESSED };

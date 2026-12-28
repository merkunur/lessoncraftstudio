/**
 * The Danish PRESCHOOL band (da-c1, 2026-12-28): den styrkede pædagogiske læreplan, read from the order that states its
 * goals and its content into the Danish registry beside Fælles Mål. Used by build-da.js.
 *
 *   laereplan2018        Bekendtgørelse om pædagogiske mål og indhold i seks læreplanstemaer (BEK nr 968 af 28/06/2018,
 *                        issued under dagtilbudsloven § 8, stk. 9; in force since 1 July 2018): grade P
 *   laereplan2018-arts   the artistic part of theme 6 (kunstarter, skabende praksis): listed, not owed
 *   laereplan2018-pe     the movement part of theme 4: listed, not owed
 *
 * WHICH EDITION IS IN FORCE (checked 2026-12-28). Retsinformation marks BEK 968 "Valid" (its service: isHistorical false)
 * and the law it belongs to, LBK nr 1038 af 11/08/2025, names the same six themes in § 8, stk. 4. The dates of a record
 * there are those of its last change, not an end of validity. An expert group on quality in dagtilbud works since January
 * 2026 (also on the themes); nothing of it is law. The text is read from the XML edition and every line is found again in
 * the PDF edition of the same order.
 *
 * GRADE. The order sets one set of goals for "børn i aldersgruppen 0-5 år" and none per age: grade "P", the site's band of
 * 3-5 years. The year before 1. klasse is the børnehaveklasse with an order of its own (Fælles Mål, band 0).
 *
 * WHICH LINES ARE REGISTERED, AND WHY AT THIS LEVEL. The order states two pædagogiske mål for each of its six themes and
 * describes the content of each theme in an annex; it says that the work must start from BOTH (§§ 3, 5, 7, 9, 11, 13).
 *   1. All 12 pædagogiske mål, whole (kind `standard`, M1 and M2 of each theme). They are written as duties of the
 *      læringsmiljø, but each says what all children do, learn or experience. They are so broad that almost any good page
 *      touches one: alone they would measure nothing.
 *   2. So the sentences of the six annexes that say what children learn, practise, experience, investigate or become
 *      acquainted with, or what a goal's word covers (empati, den fysiske dimension af kroppen, science), each whole, in the
 *      order of the text (kind `content`). This is the level at which one can say honestly: a lesson teaches it, or not.
 * Left out: sentences about the staff, the parents, the rooms, children in exposed positions or the reasons for a theme
 * ("Det pædagogiske personale skal …", "Samarbejdet med forældrene spiller en central rolle …"), unless they name what the
 * child does; sentences that repeat a goal or another line of the same theme. The two sentences on technology and IT are
 * read although they only say "kan": since 2024 § 8 a of the law lets digital tools into the læringsmiljø for 3-year-olds
 * and older only "hvis det fagligt kan begrundes", so the planners must teach them without a screen or rule them out.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ROOT, sha256, fetchRaw, pdfText, flat, inPdf } = require('./lib.js');
const REG = 'da';
const ACCESSED = '2026-12-28';
const ELI = 'https://www.retsinformation.dk/eli/lta/2018/968';
const LAW = 'https://www.retsinformation.dk/eli/lta/2025/1038';
const KEY = 'laereplan2018';
const SUBJECT = { '': 'preschool', arts: 'arts', pe: 'pe' };
const keyOf = (part) => (part ? KEY + '-' + part : KEY);

// theme → its name, the paragraph that states its two goals, the parts of the two goals, the lines of its annex by their
// first words (or [first words, part])
const THEMES = [
  { no: 1, name: 'Alsidig personlig udvikling', par: 3, goals: ['', ''], lines: [
    'Læringsmiljøet skal fremme børns engagement og deltagelse, så',
    'Læringsmiljøet skal gennem leg og andre meningsfulde aktiviteter bidrage',
    'Herigennem får børn medbestemmelse',
    'Samtidig får børnene erfaringer med vigtigheden',
    'Gennem deltagelse i fællesskaber får børnene grundlæggende erfaringer',
    'Læringsmiljøet skal understøtte børn i at udtrykke deres følelser',
    'Læringsmiljøet skal i forlængelse heraf introducere børn',
    'Det pædagogiske personale skal støtte børnene i at turde gå',
    'Børn øver sig i deltagelseskompetence',
    'Læringsmiljøet skal give børn mulighed for at forfølge',
    'Læringsmiljøet skal motivere børn til at undres'] },
  { no: 2, name: 'Social udvikling', par: 5, goals: ['', ''], lines: [
    'Børn i dagtilbuddet skal deltage i sociale fællesskaber',
    'Empati handler om at mærke egne følelser',
    'Det er særlig vigtigt for sammenhængen til skolen',
    'Det pædagogiske læringsmiljø skal understøtte, at legen er grundlæggende',
    'Børns sociale læring og udvikling finder også sted',
    'Børnene kan med andre ord lære forskellige sociale omgangsformer'] },
  { no: 3, name: 'Kommunikation og sprog', par: 7, goals: ['', ''], lines: [
    'Børns sprog udvikles i dialoger med sproglige rollemodeller',
    'Når børn eksperimenterer kommunikativt og sprogligt',
    'Det betyder bl.a., at det pædagogiske personale må hjælpe alle børn',
    'Læringsmiljøet må tilbyde børn en bred vifte af sproglige læringsmuligheder',
    'Sproglige læringsmuligheder skal indtænkes i alle rutiner',
    'Læringsmiljøet i dagtilbud må give børn adgang til bøger'] },
  { no: 4, name: 'Krop, sanser og bevægelse', par: 9, goals: ['pe', ''], lines: [
    'Børn er i verden gennem kroppen',
    ['Børnene skal inviteres til at få mange forskellige kropslige erfaringer', 'pe'],
    'Den fysiske dimension omfatter forståelsen af kroppen',
    ['Det pædagogiske læringsmiljø skal understøtte, at børn har mulighed for at erfare verden', 'pe'],
    ['Gennem kropslige erfaringer undersøges fx', 'pe'],
    'Kroppen er sæde for såvel det psykiske helbred',
    'Det pædagogiske læringsmiljø skal understøtte stimulering af de tre motoriske',
    'Miljøerne skal skabe rum for børnenes erfaringer med kropslige fornemmelser',
    'I bevægelsesfællesskaber udvikler barnet mestring',
    ['Bevægelse handler om børns aktive udforskning', 'pe']] },
  { no: 5, name: 'Natur, udeliv og science', par: 11, goals: ['', ''], lines: [
    'Børnene opmuntres til at foretage egne undersøgelser',
    'Børn skal opleve naturtyper',
    'Samtidig oplever børnene årets gang',
    'I naturen har børn mulighed for at gøre sig erfaringer',
    'Læringsmiljøet må derfor give børn mulighed for at overveje',
    'Bæredygtighed handler også om at konstruere',
    'Udeliv handler blandt andet om at give børn legemuligheder',
    'Sciencetilgangen vægter en undersøgende tilgang',
    'I science-tilgangen er der fokus på børns begyndende forståelse',
    'Herudover kan børn stifte bekendtskab',
    'En sciencetilgang betyder, at læringsmiljøet giver børnene mulighed',
    'Det pædagogiske personale tilrettelægger desuden læringsmiljøet'] },
  { no: 6, name: 'Kultur, æstetik og fællesskab', par: 13, goals: ['', 'arts'], lines: [
    ['Gennem læringsmiljøer med fokus på kultur kan børn', 'arts'],
    ['Læringsmiljøet skal understøtte børn i at eksperimentere med, øve sig i', 'arts'],
    'Læringsmiljøet skal sikre, at alle børn får erfaringer, der kan forankre værdier',
    ['Indtryksdimensionen består af børnenes egne æstetiske oplevelser', 'arts'],
    ['Æstetiske oplevelser giver børn mulighed for at dele', 'arts'],
    ['Udtryksdimensionen indeholder børnenes egen skabende', 'arts'],
    ['Det fysiske læringsmiljø i eller uden for dagtilbuddet', 'arts'],
    'Samtidigt må læringsmiljøet være et demokratisk fællesskab',
    'Et element heri kan være, at børn får mulighed for at bruge IT',
    'Børn skal understøttes i at udvikle evner',
    'Deltagelse i fællesskaber handler om at have forståelse',
    'Læringsmiljøet skal bidrage til at udvikle børns forståelse'] },
];
const KEYS = ['', 'arts', 'pe'].map(keyOf);

const ent = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d))).replace(/&amp;/g, '&');
const plain = (h) => ent(h.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
/** the edition stores one sentence per <Linea>; one line of Bilag 5 holds two ("… osv. Det pædagogiske personale …") */
const sentences = (xml) => [...xml.matchAll(/<Linea\b[^>]*>([\s\S]*?)<\/Linea>/g)].flatMap((m) => plain(m[1]).split(/(?<=osv\.)\s+(?=[A-ZÆØÅ])/)).filter(Boolean)
  .reduce((all, l) => (/^”/.test(l) && all.length ? all.slice(0, -1).concat(all[all.length - 1] + ' ' + l) : all.concat(l)), []);   // and one sentence of Bilag 4 is cut after a quoted question
const meta = (xml, tag) => (new RegExp('<' + tag + '[^>]*>([^<]*)').exec(xml) || [])[1] || null;

async function preschool(problems) {
  const P = (m) => problems.push(KEY + ': ' + m);
  const nodes = [];
  const buf = await fetchRaw(REG, 'bek-2018-968.xml', ELI + '/xml');
  const xml = buf.toString('utf8');
  if (meta(xml, 'Status') !== 'Valid') P('BEK nr 968 is marked "' + meta(xml, 'Status') + '" by Retsinformation, not Valid');
  const title = meta(xml, 'DocumentTitle');
  if (title !== 'Bekendtgørelse om pædagogiske mål og indhold i seks læreplanstemaer') P('the document is titled "' + title + '"');
  await fetchRaw(REG, 'bek-2018-968.pdf', ELI + '/pdf');
  const pf = flat(pdfText(REG, 'bek-2018-968.pdf').replace(/\u00ad/g, '-'));
  const law = (await fetchRaw(REG, 'lbk-2025-1038.xml', LAW + '/xml')).toString('utf8');
  if (meta(law, 'Status') !== 'Valid') P('the law (LBK nr 1038 of 2025) is no longer in force: read the new one');
  const lawText = plain(law.replace(/<\/Linea>/g, ' '));
  let goals = 0, lines = 0, partly = 0;
  const found = (s, where) => { const hit = inPdf(pf, s); if (!hit) P(where + ': "' + s.slice(0, 60) + '…" is not in the PDF'); if (hit === 1) partly++; };
  for (const t of THEMES) {
    if (!lawText.includes(t.no + ') ' + t.name)) P('theme ' + t.no + ' "' + t.name + '" is not named in § 8 of the law');
    const area = { id: 'DPL.' + t.no, f: KEY, kind: 'area', grade: 'P', text: t.name };
    nodes.push(area);
    const par = (new RegExp('<Explicatus>§ ' + t.par + '\\.</Explicatus>([\\s\\S]*?)</Paragraf>').exec(xml) || [])[1] || '';
    if (!par.includes('to pædagogiske mål målrettet børn i aldersgruppen 0-5 år')) P('§ ' + t.par + ' does not state two goals');
    const items = [...par.matchAll(/<Indentatio\b[^>]*>([\s\S]*?)<\/Indentatio>/g)].map((m) => sentences(m[1]).join(' '));
    if (items.length !== 2) P('§ ' + t.par + ' holds ' + items.length + ' goals (two expected)');
    items.forEach((s, i) => { found(s, '§ ' + t.par); nodes.push({ id: area.id + '.M' + (i + 1), f: keyOf(t.goals[i]), kind: 'standard', grade: 'P', parent: area.id, text: s }); goals++; });
    const annex = [...xml.matchAll(/<Bilag\b[^>]*>[\s\S]*?<\/Bilag>/g)].map((m) => m[0]).find((b) => b.slice(0, 400).includes('<Explicatus>Bilag ' + t.no + '</Explicatus>')) || '';
    const own = sentences(annex);
    if (own[0] !== 'Beskrivelse af læreplanstema nr. ' + t.no + ': ' + t.name) P('Bilag ' + t.no + ' is headed "' + own[0] + '"');
    let last = 0;
    t.lines.forEach((l, i) => {
      const [words, part] = Array.isArray(l) ? l : [l, ''];
      const hits = own.map((s, k) => (s.startsWith(words) ? k : -1)).filter((k) => k > 0);
      if (hits.length !== 1) { P('Bilag ' + t.no + ': ' + hits.length + ' sentences begin with "' + words + '…"'); return; }
      const s = own[hits[0]];
      if (hits[0] <= last) P('Bilag ' + t.no + ': "' + words + '…" stands before the line listed ahead of it');
      last = hits[0];
      if (!/[.!?]$/.test(s) || s.length < 35) P('Bilag ' + t.no + ': "' + s + '" is not a whole sentence');
      found(s, 'Bilag ' + t.no);
      nodes.push({ id: area.id + '.' + (i + 1), f: keyOf(part), kind: 'content', grade: 'P', parent: area.id, text: s });
      lines++;
    });
  }
  const frameworks = ['', 'arts', 'pe'].map((part) => ({ key: keyOf(part), short: 'Den pædagogiske læreplan', subject: SUBJECT[part], title: 'Den styrkede pædagogiske læreplan: ' + title, publisher: 'Børne- og Undervisningsministeriet (issued by the Børne- og Socialministeriet)', year: '2018', officialDocument: ELI, readFrom: ELI + '/xml', accessed: ACCESSED, sha256: sha256(buf),
    version: 'BEK nr 968 af 28/06/2018, in force since 1 July 2018; Retsinformation marks it "Valid" on ' + ACCESSED + '; issued under § 8, stk. 9, of dagtilbudsloven (now LBK nr 1038 af 11/08/2025)',
    band: 'one set of goals for all children of the dagtilbud ("0-5 år", none per age): grade P, here 3-5 years',
    ids: 'the numbers of the themes are the order\'s own; M1 and M2 are its goals 1) and 2) of the theme; the number of a line of the annex is this registry\'s',
    objectives: 'the two pædagogiske mål of each theme, and the sentences of its annex that state what children learn, practise, experience or investigate; sentences on staff, parents, rooms and reasons are not objectives',
    citation: title + '. BEK nr 968 af 28/06/2018. Børne- og Socialministeriet.',
    checkedAgainstPdf: goals + ' goals and ' + lines + ' lines of the annexes read; each found again in the PDF edition of the same order' + (partly ? ' (' + partly + ' with a page break or a hyphen inside)' : ''),
    part: part === 'arts' ? 'the artistic part of Kultur, æstetik og fællesskab: listed, not owed' : part === 'pe' ? 'the movement part of Krop, sanser og bevægelse: listed, not owed' : 'every other part' }));
  return { frameworks, nodes };
}

/**
 * An authored crosswalk of its own (frontend/content/curricula/da/<file>) → rows added after the point's earlier rows.
 * A row names an objective of the frameworks in `keys`, `teaches` or `prepares`; each point says why in one line. A point
 * that had no counterpart before keeps that reason as `noneSchool`. (The same rule as in vasu-fi.js.)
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
      if (!n || !keys.includes(n.f) || n.kind === 'area') { problems.push(W + ' names ' + r.id + ', which is not an objective of ' + keys.join(', ')); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id) || (rows[pid].rows || []).some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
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

module.exports = { preschool, addRows, KEYS, ACCESSED };

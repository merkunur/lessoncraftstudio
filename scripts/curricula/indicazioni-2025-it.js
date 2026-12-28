/**
 * The Italian registry, THE TEXT NOW COMING INTO FORCE (it-c1, 2026-12-28): Indicazioni nazionali per il curricolo della
 * scuola dell'infanzia e del primo ciclo d'istruzione, D.M. 9 dicembre 2025, n. 221 (Gazzetta Ufficiale n. 21 of 27 January
 * 2026; in force since 11 February 2026). Used by build-it.js, beside the 2012 text, which stays as it is.
 *
 * WHERE EACH TEXT HOLDS (art. 1, 3 and 5 of the decree; the ministry's note 1312 of 12 March 2026 says the same):
 *   scuola dell'infanzia   every section from 2026/27
 *   scuola primaria        class 1 from 2026/27, class 2 from 2027/28, class 3 from 2028/29; STORIA in class 3 already from
 *                          2027/28. The 2012 text holds for the other classes and ends for the primary school in 2030/31.
 *   Every framework carries this in `inForce` (class → the first school year). Normattiva shows one version of the decree
 *   (from 11-2-2026) and no correction (read 2026-12-28).
 *
 * LEVEL OF THE GOALS. The text sets no goals for class 1 or class 2. It sets "obiettivi specifici di apprendimento al termine
 * della classe terza" and "al termine della classe quinta", and "competenze attese al termine della classe quinta": the
 * objectives for class 3 are registered with the years 1-3. One bullet often strings several goals together ("Eseguire
 * semplici addizioni e sottrazioni con i numeri decimali … Conoscere le tabelline …"): such a bullet is a node with one child
 * per goal (kind `content`), each a piece of the printed bullet, so that a lesson can be judged against ONE thing.
 * Of the competenze for class 5 only the sentences are read whose matter the objectives for class 3 do not state although
 * classes 1-3 work on it (problems, data, fractions, words and parts of speech, listening, asking questions of nature): years
 * 1-5, node ids with C. The "Conoscenze" are lists for all five classes, not goals, and are left out, except in storia, where
 * they say what the first two years are for (the ideas of time: years 1-2) and give a path by years ("I e II anno", "III
 * anno"), which the text calls "semplicemente … la traccia di un possibile percorso didattico": a school may choose otherwise.
 *
 * SCUOLA DELL'INFANZIA. One set of competenze attese and obiettivi specifici for the three years (3 to 6): grade P. What a
 * child is to have reached "al termine del percorso triennale" stands in "Dalla scuola dell'infanzia alla scuola primaria":
 * grade K, one node per competence. The parts on art, music and movement are listed, not owed (-arts, -pe).
 *
 * NOT READ: lingua inglese (the site teaches no foreign language), latino, seconda lingua, strumento musicale, religione
 * cattolica (its own teacher, its own text: D.P.R. 11 February 2010; the decree, art. 2, only refers to it).
 *
 * The wording is read from the ministry's edition (mim.gov.it) and every line is found again in the Gazzetta Ufficiale itself;
 * a hyphen at the end of a line is kept or dropped as the Gazzetta has the word.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { REPO, ROOT, sha256, fetchRaw, flat, inPdf } = require('./lib.js');
const REG = 'it';
const ACCESSED = '2026-12-28';
const DIR = path.join(REPO, 'out', 'curricula', REG);
const URL = 'https://www.mim.gov.it/documents/20182/10554370/curricolo_web.pdf/f91c31a0-5ed4-65f3-bfea-fb49adaba55f?version=1.0&t=1773224873548';
const GU = 'https://www.gazzettaufficiale.it/eli/gu/2026/01/27/21/sg/pdf';
const SHORT = 'Indicazioni nazionali 2025';
const TITLE = 'Indicazioni nazionali per il curricolo della scuola dell’infanzia e del primo ciclo d’istruzione (2025)';
const YEARS = { 1: '2026/27', 2: '2027/28', 3: '2028/29' };

/** per bullet (its number) the first words of the 2nd, 3rd … goal in it; `titled`: the bullet opens with a title of its own */
const SUBJECTS = [
  { letter: 'ITA', key: 'italiano', subject: 'ela', name: 'Italiano', page: 72, titled: true, bullets: 9, cut: { 2: ['Saper leggere i caratteri'], 3: ['utilizzare la divisione'], 4: ['conoscere la funzione dell’apostrofo'], 6: ['saper interagire', 'essere in grado di raccontare'], 7: ['comprendere il significato'], 8: ['saper produrre'], 9: ['apprendere semplici'] },
    comp: { page: 71, lines: [
      ['Lessico', 'La capacità di leggere e scrivere', 'significati propri e figurati;'], ['Lessico', 'illustrare la ricchezza polisemica', 'mediante esempi concreti.'],
      ['Riflettere sulla lingua', 'Iniziare la riflessione sulla lingua', 'sociolinguistiche e pragmatiche.'],
      ['Comprendere, parlare, ascoltare', 'Essere in grado di condividere le proprie impressioni', 'con gli altri;'], ['Comprendere, parlare, ascoltare', 'maturare una buona capacità di ascolto', 'opinioni degli altri.'],
      ['Leggere, interpretare, esporre', 'Saper riferire in merito', 'supporti informatici.'],
      ['Scrivere', 'Essere in grado di applicare le conoscenze fondamentali', 'principali connettivi;'], ['Scrivere', 'essere in grado di riassumere', 'chiara e ordinata;'], ['Scrivere', 'abituarsi ad essere precisi', 'primi anni dell’istruzione.']] } },
  { letter: 'STO', key: 'storia', subject: 'social', name: 'Storia', page: 101, titled: true, bullets: 3, inForce: Object.assign({}, YEARS, { 3: '2027/28' }), cut: { 1: ['comprendere il significato della linea'], 2: ['essere informati'], 3: ['conoscere per grandi linee'] },
    tools: { from: 'i concetti di successione', to: 'la biografia personale e familiare.', cut: ['la comprensione della durata', 'la rappresentazione del tempo ciclico', 'la periodizzazione e la linea', 'la comprensione della relazione', 'l’uso delle sequenze', 'la biografia personale'] },
    path: [['I e II anno', 'A', '1-2', 10], ['III anno', 'B', '3', 5]] },
  { letter: 'GEO', key: 'geografia', subject: 'social', name: 'Geografia', page: 108, bullets: 17, cut: { 2: ['riconoscere punti cardinali'] } },
  { letter: 'MAT', key: 'matematica', subject: 'math', name: 'Matematica', page: 123, bullets: 11, cut: { 1: ['leggere e scrivere i numeri naturali', 'Leggere e scrivere numeri razionali'], 3: ['verbalizzare le procedure'], 4: ['Conoscere le tabelline'], 5: ['e fornire istruzioni'], 7: ['Misurare lunghezze'], 10: ['Descrivere a parole'] },
    comp: { page: 122, lines: [['Problemi', 'Individuare e formulare problemi', 'strategie per risolverli.'], ['Problemi', 'Affrontare e risolvere problemi', 'con i compagni.'],
      ['Relazioni, dati e previsioni', 'Formulare giudizi e prendere decisioni', 'dei dati rappresentati.'], ['Relazioni, dati e previsioni', 'Stimare e quantificare', 'situazioni di incertezza'],
      ['Problemi', 'Leggere, comprendere e produrre testi', 'rappresentazione all’altra.'], ['Numeri', 'Operare in casi semplici con le frazioni', 'con le frazioni.']] } },
  { letter: 'SCI', key: 'scienze', subject: 'science', name: 'Scienze', page: 132, bullets: 15, cut: { 6: ['e confrontare mediante un dinamometro'], 7: ['e misure indirette'], 13: ['con particolare attenzione'] },
    comp: { page: 132, lines: [['Osservare i fenomeni', 'Osservare e interpretare i fenomeni naturali', 'linguaggio appropriato.'], ['Ecosistemi', 'Comprendere la struttura e il funzionamento degli ecosistemi', 'cura verso l’ambiente.']] } },
  { letter: 'TEC', key: 'tecnologia', subject: 'science', name: 'Tecnologia', page: 143, bullets: 8, cut: {},
    comp: { page: 142, lines: [['Vedere e osservare', 'Comprendere e spiegare il funzionamento di dispositivi', 'relativo impatto ambientale'], ['Vedere e osservare', 'Saper ricavare informazioni utili', 'tecnica e commerciale.'], ['Vedere e osservare', 'Orientarsi tra i diversi mezzi di comunicazione', 'diverse situazioni.']] } },
  { letter: 'MUS', key: 'musica', subject: 'arts', name: 'Musica', page: 149, bullets: 7, cut: {} },
  { letter: 'ART', key: 'arte-e-immagine', subject: 'arts', name: 'Arte e immagine', page: 163, bullets: 12, cut: {} },
  { letter: 'MOT', key: 'educazione-motoria', subject: 'pe', name: 'Educazione motoria', page: 171, bullets: 11, cut: {} },
];
// campo → its name, how many competenze and obiettivi it has, and the part (arts, pe) of single lines
const CAMPI = [
  { no: 1, name: 'Il sé e l’altro', n: [4, 6], part: {} },
  { no: 2, name: 'Il corpo e il movimento', n: [5, 5], part: { C1: 'pe', C2: 'pe', O1: 'pe', O2: 'pe', O3: 'pe' } },
  { no: 3, name: 'Immagini, suoni, colori', n: [4, 5], part: { C1: 'arts', C2: 'arts', C3: 'arts', C4: 'arts', O3: 'arts', O4: 'arts', O5: 'arts' } },
  { no: 4, name: 'I discorsi e le parole', n: [6, 6], part: {} },
  { no: 5, name: 'La conoscenza del mondo', n: [5, 5], part: {} },
];
// the competences of "Dalla scuola dell'infanzia alla scuola primaria", by the first words of each (the text strings them with ;)
const PROFILE = { from: 'identificare e dare un nome alle emozioni', to: 'osservazione e dall’esplorazione del proprio ambiente.', n: 19, part: { 8: 'pe', 9: 'pe', 13: 'arts' } };
const BEFORE_SCHOOL = ['Grande rilievo andrà riconosciuto anche allo sviluppo di competenze personali di attenzione', 'futuri apprendimenti scolastici.'];
const PRE = 'indicazioni-2025-infanzia';
const KEYS = SUBJECTS.map((s) => 'indicazioni-2025-' + s.key).concat([PRE, PRE + '-arts', PRE + '-pe']);

// a slip of the ministry's print that the Gazzetta does not have: the Gazzetta's word stands
const SLIPS = [['tilizzare in modo attivo i tempi', 'Utilizzare in modo attivo i tempi']];
const py = (pdf, txt) => { if (!fs.existsSync(txt)) require('child_process').execFileSync('python', ['-I', '-c', 'import pymupdf,sys\nd=pymupdf.open(sys.argv[1])\nopen(sys.argv[2],"w",encoding="utf-8").write("\\n".join("=== p.%d\\n%s"%(i+1,p.get_text()) for i,p in enumerate(d)))', pdf, txt], { stdio: 'ignore' }); return fs.readFileSync(txt, 'utf8').replace(/\r\n/g, '\n'); };
const RUNNING = 'Indicazioni nazionali per il curricolo della scuola dell’infanzia e del primo ciclo d’istruzione';

async function indicazioni2025(problems) {
  const P = (m) => problems.push('indicazioni-2025: ' + m);
  const buf = await fetchRaw(REG, 'indicazioni-2025.pdf', URL);
  const guBuf = await fetchRaw(REG, 'gu-2026-01-27-n21.pdf', GU);
  const text = py(path.join(DIR, 'indicazioni-2025.pdf'), path.join(DIR, 'indicazioni-2025.txt'));
  const gu = py(path.join(DIR, 'gu-2026-01-27-n21.pdf'), path.join(DIR, 'gu-2026-01-27-n21.txt'));
  if (!/Decreto 9 dicembre 2025, n\. 221/.test(text.slice(0, 400))) P('the first page does not name the decree');
  for (const t of ['A decorrere dall’anno scolastico 2026/2027, le scuole dell’infanzia e le scuole del primo ciclo', 'Nell’anno scolastico 2027/2028, le classi terze di scuola primaria anticipano l’adozione', 'dall’anno scolastico 2030/2031 per la scuola primaria']) if (!flat(gu).includes(flat(t))) P('the decree in the Gazzetta does not say "' + t + '"');
  const guWords = new Set(gu.split(/[^A-Za-zÀ-ÿ\-’]+/)), guFlat = flat(gu.replace(/=== p\.\d+\n/g, '').replace(/^— \d+ —$|^27-1-2026$|^GAZZETTA UFFICIALE DELLA REPUBBLICA ITALIANA$|^Serie generale - n\. 21$/gm, ''));
  // printed lines: { t, page } without page numbers and running heads (the PDF's page is the printed one + 1)
  const lines = [];
  let page = 0;
  for (const l of text.split('\n')) { const m = /^=== p\.(\d+)$/.exec(l); if (m) { page = Number(m[1]); continue; } const t = l.trim(); if (!t || /^\d{1,3}$/.test(t) || t === RUNNING) continue; lines.push({ t, page }); }
  const join = (ls) => ls.reduce((all, l) => {
    if (!all) return l;
    const a = /([A-Za-zÀ-ÿ’\-]+)-$/.exec(all), b = /^[A-Za-zÀ-ÿ]+/.exec(l);
    if (a && b) return guWords.has(a[1] + '-' + b[0]) && !guWords.has(a[1] + b[0]) ? all + l : all.slice(0, -1) + l;
    return all + ' ' + l;
  }, '').replace(/\s+/g, ' ').trim();
  /** the bullets between two printed lines: { text, page, nucleus } (a line that is no bullet and does not go on is the nucleus) */
  const bulletsFrom = (i, stop) => {
    const out = []; let cur = null, nucleus = null, k = i;
    for (; k < lines.length && !stop.test(lines[k].t); k++) {
      const { t, page: p } = lines[k];
      if (/^–/.test(t)) { cur = { ls: [t.replace(/^–\s*/, '')], page: p - 1, nucleus }; out.push(cur); continue; }
      // a bullet is over when its sentence is: what stands alone after it is the next nucleus
      if (cur && (!/[.;:]$/.test(cur.ls[cur.ls.length - 1]) || /^[a-zàèéìòù(]/.test(t)) && !NUCLEI.has(t)) { cur.ls.push(t); continue; }
      if (cur && !NUCLEI.has(t) && !/^[A-Z]/.test(t)) { cur.ls.push(t); continue; }
      if (cur && !NUCLEI.has(t)) { cur.ls.push(t); continue; }
      nucleus = t.replace(/[:.]$/, '').replace(/^Per Informatica$/, 'Informatica'); cur = null;
    }
    return out.map((b) => ({ text: join(b.ls), page: b.page, nucleus: b.nucleus }));
  };
  const at = (pg, re) => { const i = lines.findIndex((l) => l.page >= pg && re.test(l.t)); if (i < 0 || lines[i].page > pg) P('page ' + pg + ' does not hold ' + re); return i; };
  const nodes = [], frameworks = [];
  const found = (s, id) => { const hit = inPdf(guFlat, s); if (!hit) P(id + ': "' + s.slice(0, 60) + '…" is not in the Gazzetta'); return hit; };
  const count = {};
  const put = (n) => { for (const [a, b] of SLIPS) if (n.text.startsWith(a)) n.text = b + n.text.slice(a.length); const o = { id: n.id, f: n.f, kind: n.kind, grade: n.grade, parent: n.parent, ...(n.domain ? { domain: n.domain } : {}), text: n.text, page: n.page }; nodes.push(o); found(n.text, n.id); count[n.f] = (count[n.f] || 0) + 1; return o; };
  /** a printed bullet → one node, or a node with one child per goal */
  const cutUp = (base, body, cuts, childGrade) => {
    if (!cuts || !cuts.length) { put(Object.assign({}, base, { text: body })); return; }
    put(Object.assign({}, base, { text: body }));
    const pos = [0];
    for (const c of cuts) { const i = body.indexOf(c, pos[pos.length - 1]); if (i <= 0) { P(base.id + ': no goal begins with "' + c + '"'); return; } pos.push(i); }
    pos.forEach((p, i) => put(Object.assign({}, base, { id: base.id + '.' + (i + 1), kind: 'content', parent: base.id, grade: childGrade || base.grade, text: body.slice(p, pos[i + 1]).trim() })));
  };

  for (const s of SUBJECTS) {
    const f = 'indicazioni-2025-' + s.key, L = s.letter + '25';
    const i = at(s.page, /^Obiettivi specifici di apprendimento al termine della classe terza$/);
    nodes.push({ id: L, f, kind: 'area', grade: '1-3', text: s.name + ' — obiettivi specifici di apprendimento al termine della classe terza' });
    const bs = bulletsFrom(i + 1, /^Obiettivi specifici di apprendimento al termine della classe quinta$/);
    if (bs.length !== s.bullets) P(L + ': ' + bs.length + ' bullets read (' + s.bullets + ' expected)');
    bs.forEach((b, n) => {
      let body = b.text, domain = b.nucleus;
      if (s.titled) { const j = body.indexOf('. '); domain = body.slice(0, j); body = body.slice(j + 1).trim(); }
      cutUp({ id: L + '.' + (n + 1), f, kind: 'standard', grade: '1-3', parent: L, domain, page: b.page }, body, s.cut[n + 1]);
    });
    if (s.comp) {
      const j = at(s.comp.page, /^Competenze attese al termine della classe quinta$/);
      const whole = bulletsFrom(j + 1, /^Obiettivi specifici di apprendimento/);
      nodes.push({ id: L + '.C', f, kind: 'area', grade: '1-5', text: s.name + ' — competenze attese al termine della classe quinta' });
      s.comp.lines.forEach(([domain, from, to], n) => {
        const b = whole.find((x) => x.text.includes(from));
        const a = b ? b.text.indexOf(from) : -1, e = b ? b.text.indexOf(to, a) : -1;
        if (a < 0 || e < 0) { P(L + ': no competence from "' + from + '" to "' + to + '"'); return; }
        put({ id: L + '.C' + (n + 1), f, kind: 'standard', grade: '1-5', parent: L + '.C', domain, page: b.page, text: b.text.slice(a, e + to.length) });
      });
    }
    if (s.tools) {
      const j = at(101, /^Conoscenze$/), end = lines.findIndex((l, k) => k > j && l.t === s.path[0][0]);
      const para = join(lines.slice(j + 1, end).map((l) => l.t));
      const a = para.indexOf(s.tools.from), e = para.indexOf(s.tools.to);
      if (a < 0 || e < 0) P(L + ': the ideas of time are not where they should be');
      nodes.push({ id: L + '.S', f, kind: 'area', grade: '1-2', text: 'Storia — conoscenze: gli strumenti dei primi due anni' });
      const body = para.slice(a, e + s.tools.to.length), pos = [0].concat(s.tools.cut.map((c) => body.indexOf(c)));
      if (pos.some((p, k) => k && p <= pos[k - 1])) P(L + ': an idea of time was not found');
      pos.forEach((p, k) => put({ id: L + '.S' + (k + 1), f, kind: 'content', grade: '1-2', parent: L + '.S', domain: 'Gli strumenti della storia', page: 100, text: body.slice(p, pos[k + 1]).trim() }));
      s.path.forEach(([head, letter, grade, n], q) => {
        const h = lines.findIndex((l, k) => k > j && l.t === head), bs2 = bulletsFrom(h + 1, q === 0 ? /^III anno$/ : /^IV anno$/);
        if (bs2.length !== n) P(L + ' ' + head + ': ' + bs2.length + ' lines read (' + n + ' expected)');
        nodes.push({ id: L + '.' + letter, f, kind: 'area', grade, text: 'Storia — conoscenze: ' + head + ' (traccia di un possibile percorso)' });
        bs2.forEach((b, k) => put({ id: L + '.' + letter + (k + 1), f, kind: 'content', grade, parent: L + '.' + letter, domain: 'Percorso di storia, ' + head, page: b.page, text: b.text }));
      });
    }
    frameworks.push({ key: f, short: SHORT, subject: s.subject, title: TITLE + ': ' + s.name, inForce: s.inForce || YEARS });
  }
  // la scuola dell'infanzia
  for (const c of CAMPI) {
    const h = lines.findIndex((l) => l.page > 57 && l.t === 'Campo di esperienza - ' + c.name);
    if (h < 0) { P('no campo di esperienza "' + c.name + '"'); continue; }
    const id = 'INF25.' + c.no;
    nodes.push({ id, f: PRE, kind: 'area', grade: 'P', text: c.name });
    const j = lines.findIndex((l, k) => k > h && /^Competenze attese$/i.test(l.t)), o = lines.findIndex((l, k) => k > j && l.t === 'Obiettivi specifici');
    const NEXT = /^Campo di esperienza - |^Dalla scuola dell’infanzia alla scuola primaria$/;
    [['C', bulletsFrom(j + 1, /^Obiettivi specifici$/)], ['O', bulletsFrom(o + 1, NEXT)]].forEach(([k, bs], q) => {
      if (bs.length !== c.n[q]) P(id + ' ' + k + ': ' + bs.length + ' lines read (' + c.n[q] + ' expected)');
      bs.forEach((b, n) => { const part = c.part[k + (n + 1)]; put({ id: id + '.' + k + (n + 1), f: part ? PRE + '-' + part : PRE, kind: 'standard', grade: 'P', parent: id, page: b.page, text: b.text }); });
    });
  }
  const h = lines.findIndex((l) => l.page > 60 && l.t === 'Dalla scuola dell’infanzia alla scuola primaria');
  const para = join(lines.slice(h + 1, lines.findIndex((l, k) => k > h && l.page > 68)).map((l) => l.t));
  const a = para.indexOf(PROFILE.from), e = para.indexOf(PROFILE.to), g = para.indexOf(BEFORE_SCHOOL[0]), g2 = para.indexOf(BEFORE_SCHOOL[1]);
  if (a < 0 || e < 0 || g < 0 || g2 < 0) P('the profile at the end of the scuola dell’infanzia was not found');
  const items = para.slice(a, e + PROFILE.to.length).split(/;\s+/);
  if (items.length !== PROFILE.n) P('the profile holds ' + items.length + ' competences (' + PROFILE.n + ' expected)');
  nodes.push({ id: 'INF25.F', f: PRE, kind: 'area', grade: 'K', text: 'Dalla scuola dell’infanzia alla scuola primaria' });
  items.forEach((t, n) => { const part = PROFILE.part[n + 1]; put({ id: 'INF25.F' + (n + 1), f: part ? PRE + '-' + part : PRE, kind: 'standard', grade: 'K', parent: 'INF25.F', page: 67, text: t }); });
  put({ id: 'INF25.F' + (items.length + 1), f: PRE, kind: 'standard', grade: 'K', parent: 'INF25.F', page: 67, text: para.slice(g, g2 + BEFORE_SCHOOL[1].length) });
  for (const part of ['', 'arts', 'pe']) frameworks.push({ key: part ? PRE + '-' + part : PRE, short: SHORT, subject: part || 'preschool', title: TITLE + ': scuola dell’infanzia', inForce: { P: '2026/27', K: '2026/27' }, ...(part ? { part: (part === 'arts' ? 'the lines on art and music' : 'the lines on movement') + ': listed, not owed' } : {}) });
  const meta = { publisher: 'Ministero dell’Istruzione e del Merito', year: '2025', officialDocument: 'https://www.gazzettaufficiale.it/eli/id/2026/01/27/26G00021/sg', readFrom: URL, accessed: ACCESSED, sha256: sha256(buf) };
  const all = frameworks.map((f) => ({ key: f.key, short: f.short, subject: f.subject, title: f.title, ...meta,
    version: 'D.M. 9 dicembre 2025, n. 221 (G.U. Serie generale n. 21 del 27-1-2026), in force since 11 February 2026; no correction published by ' + ACCESSED,
    inForce: f.inForce, band: f.key.startsWith(PRE) ? 'one set of goals for the three years of the scuola dell’infanzia (grade P); the competences at the end of the third year: grade K' : 'objectives for the end of class 3 (years 1-3); single competences for the end of class 5 (years 1-5)' + (/storia$/.test(f.key) ? '; the ideas of time and the suggested path by years (1-2, 3)' : ''),
    ids: 'this registry\'s own (the text numbers nothing): subject + 25, the bullet, the goal inside the bullet; C = competenza attesa, O = obiettivo specifico' + (f.key.startsWith(PRE) ? ', F = the profile at the end of the scuola dell’infanzia' : '') + '; `page` is the printed page of the ministry\'s edition',
    ...(f.part ? { part: f.part } : {}),
    citation: TITLE + '. D.M. 221/2025. Ministero dell’Istruzione e del Merito.', checkedAgainstPdf: (count[f.key] || 0) + ' lines read from the ministry\'s edition; each found again in the Gazzetta Ufficiale (sha256 ' + sha256(guBuf).slice(0, 16) + '…)' }));
  return { frameworks: all, nodes };
}
const NUCLEI = new Set(['Lingua e letteratura', 'Orientamento', 'Linguaggio', 'Paesaggio e territorio', 'Relazioni e dinamiche', 'Organizzazione territoriale', 'Numeri', 'Spazio e figure', 'Relazioni, dati e previsioni', 'Per Informatica:', 'Esplorazione e osservazione della natura', 'Materia e trasformazioni', 'Esperimenti sui fenomeni fisici', 'Esseri viventi e corpo umano', 'Scienza e ambiente', 'Vedere e osservare', 'Prevedere e immaginare', 'Intervenire e trasformare', 'Percezione, ascolto e analisi', 'Alfabetizzazione e grammatica musicale', 'Creatività, esecuzione e interpretazione', 'Ritmo, movimento ed espressione corporea', 'Espressività/Produzione', 'Comunicazione', 'Osservazione/Lettura', 'Analisi/Interpretazione/Comprensione', 'Dimensione degli stili di vita attivi e sani:', 'Dimensione motoria:', 'Dimensione cognitiva:', 'Dimensione sociale:', 'Dimensione emotivo-relazionale:']);
/** the rows of one more authored file on top of those of crosswalk-authored.json: { points: { id: { rows: [{id, rel}], why } } } */
const UNREAD = 'not yet read against this curriculum';
function addRows(file, keys, rows, nodes, problems) {
  const count = { points: 0, rows: 0, teaches: 0, prepares: 0 };
  const f = path.join(ROOT, REG, file);
  if (!rows || !fs.existsSync(f)) return count;
  const byId = new Map(nodes.map((n) => [n.id, n])), parents = new Set(nodes.map((n) => n.parent).filter(Boolean));
  const authored = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const [pid, a] of Object.entries(authored.points || {})) {
    const W = file + ': ' + pid;
    if (!rows[pid]) { problems.push(W + ' is not a teaching point'); continue; }
    if (typeof a.why !== 'string' || a.why.trim().length < 18) problems.push(W + ' has no one-line `why`');
    if (!(a.rows || []).length) { problems.push(W + ' has no row'); continue; }
    const add = [];
    for (const r of a.rows) {
      const n = byId.get(r.id);
      if (!n || !keys.includes(n.f) || parents.has(n.id)) { problems.push(W + ' names ' + r.id + ', which is not a single goal of ' + file); continue; }
      if (!['teaches', 'prepares'].includes(r.rel)) problems.push(W + ' → ' + r.id + ' has the relation "' + r.rel + '"');
      if (add.some((x) => x.id === r.id) || (rows[pid].rows || []).some((x) => x.id === r.id)) problems.push(W + ' names ' + r.id + ' twice');
      add.push({ id: r.id, rel: r.rel, grade: n.grade });
      count[r.rel]++;
    }
    const e = rows[pid];
    if (e.none) rows[pid] = { rows: add, by: e.by, ...(e.none === UNREAD ? {} : { none2012: e.none }) };
    else e.rows = e.rows.concat(add);
    count.points++; count.rows += add.length;
  }
  // `none` of a file: the reason of a point that no text registered here asks for. It takes the place of "not yet read" only.
  for (const [pid, why] of Object.entries(authored.none || {})) if (rows[pid] && rows[pid].none === UNREAD) rows[pid].none = why;
  return count;
}
module.exports = { indicazioni2025, addRows, KEYS, ACCESSED, py };

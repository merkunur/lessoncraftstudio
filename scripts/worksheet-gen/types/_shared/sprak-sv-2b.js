/**
 * sprak-sv-2b.js — the language pages of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 2:
 *   G2-725 punkt, frågetecken och utropstecken   picture sentences without their end mark; the child writes the mark in
 *                                                the box and reads the sentence with the voice the mark asks for
 *   G2-726 stor bokstav i namn                  lowercase words, names among them: ring the names and write them with a
 *                                                capital; then correct the names in sentences
 *   G2-729 så säger vi, så skriver vi           spoken Swedish in speech bubbles (dom, mej, dej, nån, sen, va): write the
 *                                                sentence as it is written
 * Built on kit-sv-2b.js; the words the child reads are within the reading scope of the page's stage (data/literacy/sv-2b.js).
 */
'use strict';
const K = require('./kit-sv-2b.js');
const { B, SVA, W, T, esc, f1, label, readLine, writeRows, gapBox, num, pill, pic, head, soft, facit, vpick, lineW, svg, art, bubble } = K;

/** counts of each kind that sum to n, each between lo and hi */
function counts(rng, kinds, n, lo, hi) {
  for (let t = 0; t < 200; t++) {
    const c = kinds.map(() => rng.int(lo, hi));
    if (c.reduce((a, x) => a + x, 0) === n) return c;
  }
  const base = Math.floor(n / kinds.length); const c = kinds.map(() => base); for (let i = 0; i < n - base * kinds.length; i++) c[i]++; return c;
}
/** a mark drawn in school print in a box (the key of the end-mark page) */
const markGlyph = (m, capH) => SVA.readWord(m, { capH, kind: 'punct' }).html;

/* ================================================================ G2-725 end marks */
const MARK_NAME = { '.': ['punkt', 'berättar'], '?': ['frågetecken', 'frågar'], '!': ['utropstecken', 'ropar'] };
/** the verbs a yes-no question starts with (the teacher's tip names two of the page's own) */
const VERB_FIRST = new Set(['har', 'kan', 'vill', 'är', 'får', 'ska', 'vet']);
function tecken(level, rng) {
  const kinds = level === 1 ? ['.', '?'] : ['.', '?', '!'];
  const n = level === 1 ? 10 : level === 2 ? 12 : 6;
  const c = level === 3 ? counts(rng, kinds, n, 1, 3) : level === 1 ? counts(rng, kinds, n, 4, 6) : counts(rng, kinds, n, 3, 5);
  const own = level === 3 ? rng.sample(B.MARK_OWN, 1)[0] : null;
  let items = [];
  kinds.forEach((k, i) => { items = items.concat(rng.sample(B.MARKS.filter((m) => m[1] === k && m[2] !== own && (level === 1 || m[3] !== 1)), c[i])); });
  items = rng.shuffle(items);
  const capH = 19;
  const maxW = W - 30 - 44 - 50 - 30;
  const rows = items.map(([s, m, p], i) => `<div data-s2b-item="${esc(s)}" data-s2b-mark="${esc(m)}" style="display:flex;align-items:center;gap:10px;width:${W}px;flex-shrink:0">${num(i + 1, 17)}${pic(p, 44)}<div style="display:flex;align-items:flex-end;gap:4px;flex:1 1 auto;min-width:0">${readLine(s, capH, { maxW })}${gapBox(42, 46, m)}</div></div>`);
  const key = soft(`<div style="display:flex;justify-content:center;gap:34px;align-items:center">${kinds.map((k) => `<div data-s2b-key="${esc(k)}" style="display:flex;align-items:center;gap:8px"><div class="s2b-gap" data-dk-box style="width:38px;height:44px;display:flex;align-items:flex-end;justify-content:center;border-style:solid;border-color:${T.teal};padding-bottom:4px">${markGlyph(k, 26)}</div>${label(`${MARK_NAME[k][0]}: ${MARK_NAME[k][1]}`, 15)}</div>`).join('')}</div>`, 'flex-shrink:0;padding:5px 12px');
  let tail = '';
  if (level === 3) {
    const ownRows = ['.', '?', '!'].map((k) => `<div style="display:flex;align-items:flex-end;gap:10px">${label(MARK_NAME[k][0], 15, { color: T.teal, width: 104, align: 'right' })}${writeRows(1, W - 290, 48)}</div>`).join('');
    tail = soft(`${head('Skriv tre egna meningar om bilden.', 16)}<div style="display:flex;align-items:center;gap:14px;width:100%">${pic(own, 96, 'data-s2b-own="1"')}<div style="display:flex;flex-direction:column;gap:2px">${ownRows}</div></div>`, 'flex-shrink:0;align-items:flex-start');
  }
  const MARK_WORD = { '.': 'punkt', '?': 'frågetecken', '!': 'utropstecken' };
  // the verb-first questions of the page itself (the teacher points at them); none on the page: the two of the review
  const verbQs = items.filter(([s, m]) => m === '?' && VERB_FIRST.has(s.split(' ')[0].toLowerCase())).slice(0, 2).map(([s]) => s.split(' ').slice(0, 2).join(' '));
  const verbEx = verbQs.length ? verbQs.join(', ') : 'Har du, Kan sälen';
  const fac = items.map(([s, m], i) => `${i + 1} ${MARK_WORD[m]}`).join(', ');
  return {
    html: key + `<div style="display:flex;flex-direction:column;justify-content:space-between;gap:4px;flex:1 1 auto">${rows.join('')}</div>` + tail,
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'läs meningarna högt. Berättar meningen eller frågar den?' : 'läs högt med rätt röst: lugnt, frågande eller starkt.' },
      { b: 'Tips:', t: `en fråga börjar ofta med ett frågeord (vem, var, vad, när, varför) eller med verbet (${verbEx}). Ett utrop börjar ofta med oj, aj, akta, hurra eller mums.${level === 1 ? '' : ' Men Oj, vad …! och Vilka …! är utrop: där står verbet inte direkt efter frågeordet.'} Läs gärna samma mening med tre olika röster och låt barnen höra skillnaden.`, off: true },
      facit(fac + '.' + (level === 3 ? ' Egna meningar: en med punkt, en med frågetecken, en med utropstecken.' : ''))],
    meta: { words: items.map((x) => x[2]), marks: items.map((x) => x[1]).join('') },
  };
}

/* ================================================================ G2-726 capitals in names */
const cap1 = (w) => w.charAt(0).toUpperCase() + w.slice(1);
function namnPool(level) {
  if (level === 1) return { p: B.PERSONS };
  if (level === 2) return { p: B.PERSONS, a: B.PETS, c: B.CITIES };
  return { p: B.PERSONS, a: B.PETS, c: B.CITIES, x: B.COUNTRIES };
}
function namn(level, rng) {
  const pool = namnPool(level);
  const used = new Set();
  const take = (k, alone) => { const w = rng.sample(pool[k].filter((x) => !used.has(x) && !(alone && B.PET_WORDLIKE.includes(x))), 1)[0]; used.add(w); return w; };
  // the grid: 12 lowercase words, 4-6 of them names (level 2-3: every kind of name at least once)
  const nNames = rng.int(4, 6);
  const kinds = Object.keys(pool);
  const nameKinds = kinds.concat(Array.from({ length: nNames - kinds.length }, () => rng.sample(kinds, 1)[0])).slice(0, nNames);
  const names = nameKinds.map((k) => take(k, true));
  const commons = rng.sample(level === 1 ? B.COMMON.filter((w) => w.length <= 5) : B.COMMON, 12 - nNames);
  const grid = rng.shuffle(names.map((w) => [w, 1]).concat(commons.map((w) => [w, 0])));
  // the sentences: 5, every name new on the page
  let sents;
  if (level < 3) {
    const sk = level === 1 ? ['p', 'p', 'p', 'p', 'p'] : rng.shuffle(['p', 'p', 'a', 'c', rng.sample(['a', 'c'], 1)[0]]);
    const tmpl = {}; for (const k of new Set(sk)) tmpl[k] = rng.shuffle(B.NAME_SENT[k].slice());
    const idx = { p: 0, a: 0, c: 0 };
    sents = sk.map((k) => { const t = tmpl[k][idx[k]++]; const w = take(k); return { text: t.replace(`{${k}}`, w), names: [w], mark: null }; });
  } else {
    sents = rng.sample(B.NAME_SENT2, 5).map(([t, m]) => { const ns = []; const text = t.replace(/\{([pacx])\}/g, (_, k) => { const w = take(k); ns.push(w); return w; }); return { text, names: ns, mark: m }; });
  }
  const pills = grid.map(([w, isName]) => pill(w, 18, `data-s2b-name="${isName ? 'ja' : 'nej'}"`));
  const gridHtml = `<div data-s2b-grid="1" style="display:grid;grid-template-columns:repeat(${level === 1 ? 6 : 4},1fr);gap:8px 6px;width:${W - 30}px;justify-items:center">${pills.join('')}</div>`;
  const slots = `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:2px 20px">${Array.from({ length: 6 }, () => writeRows(1, 190, 48)).join('')}</div>`;
  const capH = 20;
  const sentHtml = sents.map((s, i) => {
    const line = s.mark ? `<div style="display:flex;align-items:flex-end;gap:4px">${readLine(s.text, capH)}${gapBox(42, 46, s.mark)}</div>` : readLine(s.text, capH);
    return `<div data-s2b-item="${esc(s.text)}" data-s2b-names="${esc(s.names.join(' '))}" style="display:flex;align-items:flex-end;gap:10px;width:${W - 20}px;padding-top:14px;flex-shrink:0">${num(i + 1, 17)}${line}</div>`;
  });
  const partA = soft(`${head('Vilka ord är namn?', 16)}${gridHtml}${label('Skriv namnen med stor bokstav:', 15, { color: T.teal })}${slots}`, 'flex-shrink:0');
  const partB = soft(`${head(level === 3 ? 'Rätta namnen och skriv tecknet som fattas.' : 'Rätta namnen i meningarna.', 16)}<div style="display:flex;flex-direction:column;justify-content:space-around;flex:1 1 auto;width:100%">${sentHtml.join('')}</div>`, 'flex:1 1 auto;align-items:flex-start');
  const allNames = names.concat(...sents.map((s) => s.names));
  return {
    html: partA + partB,
    teach: [{ b: 'Så gör ni:', t: 'i meningarna stryker barnen den lilla bokstaven och skriver den stora ovanför.' },
      { b: 'Prata om:', t: level === 1 ? 'vad heter du, din kompis och din lärare? Alla namn börjar med stor bokstav.' : 'ett namn på en person, ett djur, en stad eller ett land skrivs med stor bokstav. Katt är inget namn, men Missan är det. Stad är inget namn, men Kalmar är det.', off: true },
      facit(`Namnen: ${names.map(cap1).join(', ')}. Meningarna: ${sents.map((s) => s.names.map(cap1).join(' och ') + (s.mark ? ` (${s.mark})` : '')).join('; ')}.`)],
    meta: { words: allNames },
  };
}

/* ================================================================ G2-729 spoken and written */
const SPOKEN_W = new Set(['dom', 'mej', 'dej', 'nån', 'sen', 'va']);
/* no spoken word on more than two rows of one page (four at level 2, where each row has two) */
const spreadOk = (items, cap) => { const n = {}; for (const [s] of items) for (const w of spokenIn(s)) n[w] = (n[w] || 0) + 1; return Object.values(n).every((v) => v <= cap); };
const spokenIn = (s) => s.split(/\s+/).map((w) => w.replace(/[.,!?]/g, '').toLowerCase()).filter((w) => SPOKEN_W.has(w));
/** the hint of dom at level 2-3: dom is de or dem; the vi/oss test (de where vi fits, dem where oss fits) */
const domHint = () => `<div data-s2b-domhint="1" style="display:flex;align-items:center;justify-content:center;gap:7px;flex-shrink:0">${label('dom: de eller dem? Byt till vi eller oss:', 15, { color: T.teal })}${pill('vi', 16)}${art(arrow(22))}${pill('de', 16)}<div style="width:12px"></div>${pill('oss', 16)}${art(arrow(22))}${pill('dem', 16)}</div>`;
const arrow = (w = 34) => svg(w, 18, `<path d="M 3 9 L ${w - 8} 9" stroke="${T.teal}" stroke-width="3" stroke-linecap="round"/><path d="M ${w - 14} 3 L ${w - 4} 9 L ${w - 14} 15" fill="none" stroke="${T.teal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-s2b-arrow="1"');
function talskrift(level, rng, c) {
  if (level === 3) {
    const t = vpick(B.SPOKEN_TEXT, c);
    const text = soft(`${readLine(t.title, 24)}<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%">${t.text.map((s) => readLine(s, 18, { maxW: W - 40 })).join('')}</div>`, 'flex-shrink:0;align-items:flex-start', `data-s2b-text="${esc(t.title)}"`) + domHint();
    const rowsN = 6;
    const table = soft(`<div style="display:flex;gap:24px;width:100%;justify-content:center">${head('Så säger vi', 16)}<div style="width:120px"></div>${head('Så skriver vi', 16)}</div>${Array.from({ length: rowsN }, () => `<div style="display:flex;align-items:flex-end;gap:12px">${writeRows(1, 260, 48)}${art(arrow())}${writeRows(1, 260, 48)}</div>`).join('')}`, 'flex:1 1 auto;justify-content:space-between');
    return {
      html: text + table,
      teach: [{ b: 'Så gör ni:', t: 'läs brevet högt. Vilka ord är skrivna som man säger dem?' },
        { b: 'Prata om:', t: 'i ett sms till en kompis kan man skriva som man säger, men i en text som andra ska läsa skriver vi de, dem, mig, dig, någon, sedan och vad. Sen går också att skriva, men i skolans texter skriver vi gärna sedan.', off: true },
        facit(t.spoken.map(([a, b]) => `${a} → ${b}`).join(', ') + '.')],
      meta: { words: [t.title], text: t.title },
    };
  }
  const n = 6;
  let items = rng.sample(level === 1 ? B.SPOKEN1 : B.SPOKEN2, n);
  for (let k = 0; k < 60 && !spreadOk(items, level === 1 ? 2 : 4); k++) items = rng.sample(level === 1 ? B.SPOKEN1 : B.SPOKEN2, n);
  const capH = 18;
  const rows = items.map(([s, wr], i) => `<div data-s2b-item="${esc(s)}" data-s2b-written="${esc(wr)}" style="display:flex;flex-direction:column;align-items:flex-start;gap:12px;width:${W}px;flex-shrink:0"><div style="display:flex;align-items:center;gap:10px">${num(i + 1, 17)}${bubble(readLine(s, capH, { maxW: W - 120 }), `data-s2b-spoken="${esc(spokenIn(s).join(' '))}"`, 'padding:3px 14px')}</div><div style="padding-left:28px">${writeRows(1, W - 40, 48)}</div></div>`);
  const pairs = B.SPOKEN_KEY.map(([a, b]) => `<div data-s2b-keypair="${esc(a)}" style="display:flex;align-items:center;gap:5px">${pill(a, 16)}${art(arrow(22))}${pill(b, 16)}</div>`);
  const key = level === 1 ? soft(`<div style="display:grid;grid-template-columns:repeat(3,auto);justify-content:center;gap:5px 14px">${pairs.join('')}</div>`, 'flex-shrink:0;padding:5px 10px') : domHint();
  return {
    html: key + `<div style="display:flex;flex-direction:column;justify-content:space-between;flex:1 1 auto;gap:6px">${rows.join('')}</div>`,
    teach: [{ b: 'Så gör ni:', t: level === 1 ? 'läs pratbubblorna högt. Ett ord i varje mening skrivs på ett annat sätt.' : 'läs pratbubblorna högt. Två ord i varje mening skrivs på ett annat sätt.' },
      { b: 'Dom:', t: level === 1 ? 'skrivs de när det är de som gör något (De ska åka hem). Här är det alltid de, dem tar vi i nivå 2. I ett sms till en kompis går det bra att skriva som man säger, men i en text som andra ska läsa skriver vi som det står i facit. Sen går också att skriva, men i skolans texter skriver vi gärna sedan.' : 'skrivs de när det är de som gör något (De ska åka hem), och dem när det är någon annan som gör något med dem (Vi lekte med dem). Pröva att byta ordet: går det att säga vi skriver vi de (Vad sa vi? Vad sa de?), går det att säga oss skriver vi dem (Hon mötte oss. Hon mötte dem.). Det står överst på sidan. I ett sms till en kompis går det bra att skriva som man säger, men i en text som andra ska läsa skriver vi som det står i facit. Sen går också att skriva, men i skolans texter skriver vi gärna sedan.', off: true },
      facit(items.map(([, wr], i) => `${i + 1} ${wr}`).join(' '))],
    meta: { words: items.map((x) => x[0]) },
  };
}

const PAGES = { tecken, namn, talskrift };
const makeSprakSv2bType = (o) => K.makeType(PAGES, o);
module.exports = { makeSprakSv2bType, PAGES, spokenIn, SPOKEN_W, MARK_NAME };

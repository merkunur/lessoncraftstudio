/**
 * lit-de-litb-1.js — the kit additions and the first twelve modes of Batch DE-LIT-B (German Deutsch Klasse 1-3,
 * Daily Teaching System G5b, 2026-12-16; the factory is lit-de-litb.js, the texts data/literacy/lit-de-litb.js):
 *   G1-903 wortabstand   Satzschlangen (scope stage 5): strokes between the words, the number of words, copy with a finger
 *                        space; 1 four snakes of three words, 2 four of four, 3 three of four or five and which spacing is right
 *   G2-887 sachtext      Geschichte oder Sachtext? 1 four texts, 2 and the features, 3 two topics told both ways and a fact
 *                        sentence and a story sentence of one's own
 *   G2-888 anfang        a story's Hauptteil; 1 the Anfang and the Schluss from two, 2 from three, 3 the Anfang from three,
 *                        wer / wo / wann, and a Schluss of one's own
 *   G2-889 fassungen     the Grimm and the Perrault version of Rotkäppchen or Aschenputtel (page 2); 1 six facts Grimm or
 *                        Perrault, 2 eight facts Grimm, Perrault or both, 3 and which ending one likes better
 *   G2-890 woerterbuch   Leitwörter: 1 pages of different first letters, 2 of one letter, 3 the Grundform to look up
 *   G2-891 endungen      -el, -er, -en (de-lit-6): 1 circle the ending, 2 write the ending, 3 write the whole word
 *   G2-892 erweiterung   the Erweiterungsprobe (de-lit-7): 1 the word group that answers one question, 2 sort a store into
 *                        wo / wann / wie and write, 3 own word groups and the parts of an extended sentence
 *   G3-970 redensarten   what is meant: 1 two meanings, 2 three, 3 three and the word-for-word picture and an own sentence
 *   G3-971 bindewoerter  und, aber, weil, denn (weil: the verb at the end): 1 two choices, 2 three, 3 and joining with weil
 *   G3-972 abc3          number the words by the third letter: 1 groups of three, 2 of four, 3 of five and written in order
 *   G3-973 klaeren       a word made clear from the text: 1 two meanings, 2 three, 3 and a meaning in one's own words
 *   G3-974 stichwoerter  an animal text, the notes sorted under headings: 1 three headings, 2 four, 3 one's own notes
 * Marks (never printed): data-c3-item + data-c3-key on every closed item, data-c3-opt + data-c3-right on its options
 * (the DE-3c check); data-lb-* on the parts the gate (qa/verify-de-lit-b.js) reads back against the bank.
 */
'use strict';
const K = require('./lit-de-3c-kit.js');
const M3 = require('./lit-de-3c-1.js');
const B = require('../../data/literacy/lit-de-litb.js');
const { T, W, IW, esc, card, row, col, head, small, label, wrap, text, art, pic, box, drawBox, num, writeRow, writeRows, fieldRow, tile, opt, chip, zone, teacherPage, childPage, shuffleUnpatterned, patterned, L2A } = K;
const { vNo, grow, fillCard, plain, item, keyBox, pageOrders } = M3;
const MODES = {};

/* ================================================================ the kit additions */
const CSS = `
.lb-snake{font-family:'Nunito',sans-serif;font-weight:800;font-size:27px;line-height:34px;letter-spacing:3px;color:${T.ink};white-space:nowrap}
.lb-word{font-family:'Nunito',sans-serif;font-weight:800;color:${T.ink};white-space:nowrap}
.lb-gap{display:inline-block;border-bottom:2px solid ${T.ink};min-width:70px;height:16px;vertical-align:baseline}
.lb-key{font-family:'Baloo 2',cursive;font-weight:700;color:${T.teal};white-space:nowrap}
`;
/** an option of long text: a tick box and the text, wrapped in its own width */
const longOpt = (s, right, w, size = 14, lh = 18) => `<div class="c3-opt" data-dk-box data-c3-opt="${esc(s)}" data-c3-right="${right ? 1 : 0}" style="align-items:flex-start;gap:7px;width:${w}px">${L2A.tickBox(20)}${wrap(esc(s), w - 28, size, lh)}</div>`;
/** a closed item of long options, one under the other (opts: [[text, right]]) */
const longItem = (id, opts, w, size, lh) => `<div data-c3-item="${id}" data-c3-key="${esc(opts.find((o) => o[1])[0])}" style="display:flex;flex-direction:column;gap:4px">${opts.map(([s, r]) => longOpt(s, r, w, size, lh)).join('')}</div>`;
/** a closed item of chips (circle one) */
const chipItem = (id, opts, style = '') => `<div data-c3-item="${id}" data-c3-key="${esc(opts.find((o) => o[1])[0])}" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;${style}">${opts.map(([w, r]) => chip(w, r)).join('')}</div>`;
/** several chips right (circle all that fit): the key is the 1/0 string */
const multi = (id, chips, style = '') => `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${chips.map((c) => (c[1] ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:6px 8px;${style}">${chips.map(([w, r]) => chip(w, r)).join('')}</div>`;
/** a write box whose answer is fixed (a number, an ending, a word): the key rides on the box */
const writeKey = (id, key, w, h = 40, extra = '') => `<div data-c3-item="${id}" data-c3-key="${esc(key)}" data-lb-write="1" style="line-height:0;flex-shrink:0;${extra}">${writeRow(w, h)}</div>`;
/** the option order of a page: the right option never sits at the same place in every item */
const orders = (rng, lists) => pageOrders(rng, lists);
/** n items of which k are of kind A, in an order without a pattern a child could read off */
function mixKinds(rng, n, k) { const b = Array.from({ length: n }, (_, i) => i < k); return shuffleUnpatterned(rng, b, (x) => x); }
const pickN = (rng, pool, n) => { const s = rng.shuffle(pool.slice()); if (s.length < n) throw new Error('lit-de-litb: the bank is too small (' + s.length + ' of ' + n + ')'); return s.slice(0, n); };
/** a finger (the finger space): a rounded finger with a nail */
const finger = (h = 34) => { const w = Math.round(h * 0.42); return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-c3-icon="finger" style="display:block"><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${(w - 3) / 2}" fill="${T.coralSoft}" stroke="${T.ink}" stroke-width="1.8"/><rect x="${(w * 0.25).toFixed(1)}" y="4" width="${(w * 0.5).toFixed(1)}" height="${(h * 0.22).toFixed(1)}" rx="3" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.2"/></svg>`; };
const teacherKey = (lines) => ({ label: 'Lösungen dieser Seite', text: lines.join('\n'), pre: true, small: true });

/* ================================================================ G1-903 Wortabstände */
MODES.wortabstand = (lv, rng, ctx) => {
  const plan = lv === 1 ? { n: 4, lens: [3, 4], copy: 2 } : lv === 2 ? { n: 4, lens: [4, 5], copy: 3 } : { n: 4, lens: [5, 6], copy: 3 };
  const model = B.SATZ[3][(vNo(ctx) - 1) % B.SATZ[3].length];
  const pool = plan.lens.flatMap((l) => B.SATZ[l]).filter((s) => s !== model);
  const len = (s) => s.replace(/[.,]/g, '').split(' ').length;
  let sents;
  for (let t = 0; t < 200; t++) { sents = pickN(rng, pool, plan.n); const ls = new Set(sents.slice(0, plan.n).map(len)); if (ls.size >= 2) break; }
  const snakes = sents.slice(0, plan.n);
  const mw = model.replace(/\.$/, '').split(' ');
  const modelHtml = `<div style="display:flex;align-items:flex-end;gap:6px" data-lb-model="1">${mw.map((w, i) => `<span class="lb-word" data-dk-box style="font-size:26px;line-height:34px">${esc(w + (i === mw.length - 1 ? '.' : ''))}</span>${i < mw.length - 1 ? art(finger(32)) : ''}`).join('')}</div>`;
  const zones = [zone('regel', plain(`${head('So schreibst du: Zwischen zwei Wörtern ist ein Finger Platz.')}${modelHtml}`, '', 'l2-card l2-cream', 'padding:6px 14px 8px'))];
  const rows = snakes.map((s, i) => `<div style="display:flex;align-items:center;gap:10px;min-height:52px" data-lb-snake="${esc(s)}">${num(i + 1)}<span class="lb-snake" data-dk-box>${esc(s.replace(/ /g, ''))}</span><span style="margin-left:auto;display:flex;align-items:center;gap:6px">${label('Wörter:')}${keyBox('s' + i, String(s.replace(/[.,]/g, '').split(' ').length), 36)}</span></div>`).join('');
  zones.push(zone('schlangen', plain(`${head('Satzschlangen: Ziehe einen Strich zwischen die Wörter. Zähle die Wörter.')}${rows}`, 'data-lb-snakes="1"', 'l2-card', 'gap:4px')));
  let choose = [];
  if (lv === 3) {
    choose = pickN(rng, B.SATZ[4].filter((s) => !sents.includes(s) && s !== model && s.replace(/[.,]/g, '').split(' ').some((w) => w.length >= 4)), 2);
    const items = choose.map((s, i) => {
      // two different faults: two words run together, and one word torn apart
      const ws = s.split(' '); const j = 1 + Math.floor(rng.next() * (ws.length - 1));
      const joined = ws.slice(0, j - 1).concat([ws[j - 1] + ws[j]], ws.slice(j + 1)).join(' ');
      const long = ws.map((w, x) => [w, x]).filter(([w]) => w.replace(/[.,]/g, '').length >= 4); const [lw, li] = rng.pick(long);
      const torn = ws.map((w, x) => (x === li ? w.slice(0, 2) + ' ' + w.slice(2) : w)).join(' ');
      const o = rng.shuffle([[s, true], [joined, false], [torn, false]]);
      return `<div style="display:flex;align-items:center;gap:10px">${num(String.fromCharCode(65 + i))}${chipItem('w' + i, o, 'gap:10px')}</div>`;
    }).join('');
    zones.push(zone('abstand', plain(`${head('Wo stimmen die Abstände? Kreise den richtigen Satz ein.')}${items}`, '', 'l2-card', 'gap:5px')));
  }
  const copyFrom = snakes.slice(0, plan.copy);
  zones.push(grow(zone('abschreiben', fillCard(`${head(lv === 1 ? 'Schreibe zwei Sätze ab. Lass einen Finger Platz.' : 'Schreibe drei Sätze ab. Lass einen Finger Platz.')}${col(copyFrom.map(() => writeRow(IW, 58)).join(''), 10, 'flex:1 1 auto;justify-content:space-evenly')}`, 'data-lb-copy="1"'))));
  return { html: zones.join(''), meta: { satz: snakes.map((s) => s.split(' ').length + 'w'), aufgabe: lv === 3 ? 'vier Satzschlangen mit 5 und 6 Wörtern, Abstände prüfen (drei Fassungen), drei Sätze abschreiben' : lv === 2 ? 'vier Satzschlangen mit 4 und 5 Wörtern, drei Sätze abschreiben' : 'vier Satzschlangen mit 3 und 4 Wörtern, zwei Sätze abschreiben' }, extraPages: [
    teacherPage('Wortabstände', [
      { label: 'So arbeitet die Klasse', text: 'Zeigen Sie an der Tafel einen Satz ohne Abstände: Niemand kann ihn gut lesen. Die Kinder legen beim Schreiben den Zeigefinger der anderen Hand hinter jedes Wort: So breit ist der Abstand. In den Satzschlangen ziehen sie einen Strich zwischen die Wörter, zählen die Wörter und schreiben die Sätze ab. Die Sätze verwenden nur M, A, L, I, O, S, E, R, U, N und die Merkwörter ist, und, der, die, das, ich.' + (lv === 3 ? ' Auf Stufe 3 prüfen die Kinder, in welchem Satz die Abstände stimmen.' : '') },
      teacherKey(snakes.map((s, i) => `${i + 1}. ${s} (${s.replace(/[.,]/g, '').split(' ').length} Wörter)`).concat(choose.map((s, i) => `${String.fromCharCode(65 + i)}. ${s}`))),
    ])] };
};

/* ================================================================ G2-887 Geschichte oder Sachtext? */
/** the story/fact-text orders of the four texts (1 = Geschichte): copy k takes the k-th, so two copies never share one, and a page holds 1, 2 or 3 stories */
const KIND_PATTERNS = ['0110', '1011', '0100', '1001', '1101', '0010'];
MODES.sachtext = (lv, rng, ctx) => {
  const G = B.GESCHICHTE_SACHTEXT;
  let texts;
  if (lv === 3) { const two = pickN(rng, G, 2); const gs = rng.shuffle(two.map((x) => ({ t: x.g, k: 'g', id: x.id }))), ss = rng.shuffle(two.map((x) => ({ t: x.s, k: 's', id: x.id }))); texts = ['0110', '1001', '1100', '0011'][(vNo(ctx) - 1) % 4].split('').map((c) => (c === '1' ? gs.pop() : ss.pop())); }
  else { const four = pickN(rng, G, 4); const kinds = KIND_PATTERNS[(vNo(ctx) - 1 + (lv === 2 ? 3 : 0)) % KIND_PATTERNS.length].split('').map((c) => c === '1'); texts = four.map((x, i) => (kinds[i] ? { t: x.g, k: 'g', id: x.id } : { t: x.s, k: 's', id: x.id })); }
  const OPT = [['Geschichte', 'g'], ['Sachtext', 's']];
  const cards = texts.map((x, i) => `<div style="display:flex;gap:10px;align-items:flex-start" data-lb-text="${x.id}:${x.k}">${num(i + 1)}<div style="display:flex;flex-direction:column;gap:4px">${text(esc(x.t), IW - 50, 16.5, 23)}${item('t' + i, x.k === 'g' ? 'Geschichte' : 'Sachtext', OPT.map(([w, k]) => [w, k === x.k]), 'gap:24px')}</div></div>`).join('');
  const zones = [grow(zone('texte', fillCard(`${head('Lies jeden Text. Ist er eine Geschichte oder ein Sachtext? Kreuze an.')}${cards}`, 'data-lb-texts="1"')))];
  let feats = [];
  if (lv === 2) {
    const tp = texts.map((x) => (x.k === 'g' ? '1' : '0')).join('');
    let fp; for (let j = 0; j < KIND_PATTERNS.length; j++) { fp = KIND_PATTERNS[(vNo(ctx) + 1 + j) % KIND_PATTERNS.length]; if (!/(.)\1\1/.test(tp + fp)) break; }
    fp = fp.split('');
    const fg = rng.shuffle(B.MERKMALE.filter((f) => f.k === 'g')), fs = rng.shuffle(B.MERKMALE.filter((f) => f.k === 's'));
    feats = fp.map((c) => (c === '1' ? fg.pop() : fs.pop()));
    const rows = feats.map((f, i) => `<div style="display:flex;align-items:center;gap:8px" data-lb-feat="${f.k}">${num(i + 1)}${wrap(esc(f.w), 330, 14.5, 19)}${item('f' + i, f.k === 'g' ? 'Geschichte' : 'Sachtext', OPT.map(([w, k]) => [w, k === f.k]), 'gap:18px;margin-left:auto')}</div>`).join('');
    zones.push(zone('merkmale', plain(`${head('Woran erkennst du es? Kreuze an, wozu es passt.')}${rows}`)));
  }
  if (lv === 3) {
    const about = G.find((x) => x.id === texts[0].id).about;
    zones.push(zone('schreiben', plain(`${head(`Schreibe zwei Sätze über ${about}: einen für einen Sachtext und einen für eine Geschichte.`)}${fieldRow('für einen Sachtext:', IW, 40, 150)}${fieldRow('für eine Geschichte:', IW, 40, 150)}`)));
  }
  return { html: zones.join(''), meta: { texte: texts.map((x) => x.id + ':' + x.k), aufgabe: lv === 1 ? 'Textsorte ankreuzen' : lv === 2 ? 'Textsorte und Merkmale' : 'ein Thema, zwei Textsorten, selbst schreiben' }, extraPages: [
    teacherPage('Geschichte oder Sachtext?', [
      { label: 'So arbeitet die Klasse', text: 'Eine Geschichte erzählt, was Figuren nacheinander erleben (oft mit Namen, „eines Tages“, wörtlicher Rede). Ein Sachtext erklärt, wie etwas wirklich ist: Er informiert über Tiere, Pflanzen oder Dinge und nennt Tatsachen. Lesen Sie die Texte gemeinsam oder lassen Sie sie still lesen; die Kinder begründen ihre Entscheidung.' + (lv === 3 ? ' Auf Stufe 3 gehören immer zwei Texte zum selben Thema: einmal erzählt, einmal erklärt.' : '') },
      teacherKey(texts.map((x, i) => `${i + 1}. ${x.k === 'g' ? 'Geschichte' : 'Sachtext'}`).concat(feats.map((f, i) => `Merkmal ${i + 1}: ${f.k === 'g' ? 'Geschichte' : 'Sachtext'}`))),
    ])] };
};

/* ================================================================ G2-888 Wie eine Geschichte anfängt und endet */
MODES.anfang = (lv, rng, ctx) => {
  const S = B.ANFANG_ENDE;
  const st = S[(vNo(ctx) - 1 + (lv - 1) * 2) % S.length];
  const others = rng.shuffle(S.filter((x) => x.id !== st.id));
  // level 1: the story's own beginning and ending (which is which?); level 2 and 3: and a beginning / ending of another story
  // level 1: the story's own beginning, its ending and another story's (three); level 2: and one more of another story (four)
  const aOpts = [[st.a, true], [st.e, false], [others[0].a, false]].concat(lv === 2 ? [[others[2].a, false]] : []);
  const eOpts = [[st.e, true], [st.a, false], [others[1].e, false]].concat(lv === 2 ? [[others[3].e, false]] : []);
  const ao = rng.shuffle(aOpts), eo = rng.shuffle(eOpts);   // each question its own order
  const size = 15, lh = 20;
  const zones = [zone('mitte', plain(`${label('Der Hauptteil einer Geschichte:', '', 'font-size:15px;color:' + T.teal)}${text(esc(st.m), IW, 15, 21)}`, 'data-lb-mitte="1"', 'l2-card l2-cream'))];
  zones.push(zone('anfang', plain(`${head('Welcher Anfang passt zu dieser Geschichte? Kreuze an.')}${longItem('a', ao, IW, size, lh)}`, 'data-lb-anfang="1"')));
  if (lv < 3) {
    zones.push(zone('schluss', plain(`${head('Welcher Schluss passt? Kreuze an.')}${longItem('e', eo, IW, size, lh)}`, 'data-lb-schluss="1"')));
    zones.push(grow(zone('bild', fillCard(`${head('Lies die ganze Geschichte. Finde eine Überschrift.')}${writeRow(IW, 44)}${head('Male ein Bild zum Schluss.')}${drawBox('100%', 90, '', '', 'flex:1 1 auto')}`))));
  }
  else {
    zones.push(zone('w', plain(`${head('Der Anfang verrät: Wer? Wo? Wann? Schreibe es auf.')}${fieldRow('Wer?', IW, 38, 60)}${fieldRow('Wo?', IW, 38, 60)}${fieldRow('Wann?', IW, 38, 60)}`)));
    zones.push(grow(zone('schluss', fillCard(`${head('Schreibe einen eigenen Schluss für die Geschichte.')}${writeRows(3, IW, 42, 4)}${head('Male ein Bild zu deinem Schluss.')}${drawBox('100%', 80, '', '', 'flex:1 1 auto')}`))));
  }
  return { html: zones.join(''), meta: { geschichte: st.id, aufgabe: lv === 1 ? 'Anfang und Schluss aus drei' : lv === 2 ? 'Anfang und Schluss aus vier' : 'Anfang, W-Fragen, eigener Schluss' }, extraPages: [
    teacherPage('Anfang und Schluss einer Geschichte', [
      { label: 'So arbeitet die Klasse', text: 'Eine Geschichte hat einen Anfang (die Einleitung sagt, wer, wo und wann), einen Hauptteil (hier passiert das Wichtigste) und einen Schluss (die Geschichte geht gut oder schlecht aus). Die Kinder lesen den Hauptteil und suchen den Anfang, der dieselben Figuren und denselben Ort nennt. Der passende Schluss erzählt, wie es mit genau diesem Problem ausgeht. Zur Wahl steht immer auch der Schluss derselben Geschichte als Anfang (und umgekehrt): Er nennt dieselben Figuren, aber dort ist das Problem schon gelöst.' },
      teacherKey([`Anfang: ${st.a}`].concat(lv < 3 ? [`Schluss: ${st.e}`] : [`Wer? ${st.wer} · Wo? ${st.wo} · Wann? ${st.wann}`, 'Der eigene Schluss ist frei: Er löst das Problem aus dem Hauptteil.'])),
    ])] };
};

/* ================================================================ G2-889 Zwei Fassungen eines Märchens */
/** the orders of the facts (G Grimm, P Perrault, B beide): copy k takes the k-th, so two copies never share one */
const FACT_PATTERNS = { 1: ['GPPGGP', 'PGGPPG', 'GGPPGP', 'PPGGPG', 'GPPGPG', 'PGGPGP'], 2: ['GBPPGBGP', 'PGBGPBPG', 'BPGGPBGP', 'GPBPGGBP', 'PBGGPPBG', 'GGBPPGBP'], 3: ['GBPPBG', 'PGBBGP', 'BPGGPB', 'GPBGBP', 'PBGPGB', 'BGPBPG'] };
MODES.fassungen = (lv, rng, ctx) => {
  const tale = B.FASSUNGEN[(vNo(ctx) - 1 + lv - 1) % B.FASSUNGEN.length];
  const G = tale.facts.filter((f) => f[1] === 'G'), P = tale.facts.filter((f) => f[1] === 'P'), Bt = tale.facts.filter((f) => f[1] === 'B');
  let facts;
  if (lv === 1) facts = pickN(rng, G, 3).concat(pickN(rng, P, 3));
  else { const [g, p] = lv === 2 ? [3, 3] : [2, 2]; facts = pickN(rng, G, g).concat(pickN(rng, P, p), pickN(rng, Bt, 2)); }   // 'beide' in its share of the three columns
  { const pat = FACT_PATTERNS[lv][(vNo(ctx) - 1) % 6]; const pools = { G: rng.shuffle(facts.filter((f) => f[1] === 'G')), P: rng.shuffle(facts.filter((f) => f[1] === 'P')), B: rng.shuffle(facts.filter((f) => f[1] === 'B')) }; facts = pat.split('').map((c) => pools[c].pop()); }
  const cols = lv === 1 ? [['Grimm', 'G'], ['Perrault', 'P']] : [['Grimm', 'G'], ['Perrault', 'P'], ['beide', 'B']];
  const W1 = lv === 1 ? 420 : 390;
  const rows = facts.map(([s, k], i) => `<div style="display:flex;align-items:center;gap:8px;min-height:34px" data-lb-fact="${k}">${num(i + 1)}${wrap(esc(s), W1, 15.5, 20)}${item('f' + i, cols.find((c) => c[1] === k)[0], cols.map(([w, c]) => [w, c === k]), 'gap:10px;margin-left:auto;flex-wrap:nowrap', 20)}</div>`).join('');
  const zones = [zone('info', plain(`${head(`${tale.tale}: zwei Fassungen`)}${small('Lies zuerst auf Seite 2 die Fassung der Brüder Grimm und die Fassung von Charles Perrault aus Frankreich.')}`, '', 'l2-card l2-cream'))];
  zones.push(grow(zone('tabelle', fillCard(`${head(lv === 1 ? 'In welcher Fassung steht das? Kreuze an.' : 'In welcher Fassung steht das? Oder in beiden? Kreuze an.')}${rows}`, 'data-lb-facts="1"'))));
  if (lv === 3) zones.push(zone('unterschiede', plain(`${head('Schreibe zwei Unterschiede zwischen den Fassungen in ganzen Sätzen auf (Bei Grimm …, bei Perrault …).')}${writeRows(2, IW, 40, 2)}`)), zone('ende', plain(`${head('Welches Ende gefällt dir besser? Warum?')}${writeRows(2, IW, 40, 2)}`)));
  const page2 = `${plain(`${head('Fassung 1: So erzählen es die Brüder Grimm')}${text(esc(tale.grimm), IW, 17, 27)}`, '', 'l2-card l2-cream')}${plain(`${head('Fassung 2: So erzählt es Charles Perrault')}${text(esc(tale.perrault), IW, 17, 27)}`, '', 'l2-card l2-cream')}`;
  return { html: zones.join(''), meta: { maerchen: tale.id, aufgabe: lv === 1 ? 'Grimm oder Perrault' : lv === 2 ? 'Grimm, Perrault oder beide' : 'vergleichen und begründen' }, extraPages: [childPage(`${tale.tale}: zwei Fassungen`, page2, 'fassungen'),
    teacherPage('Zwei Fassungen eines Märchens', [
      { label: 'So arbeitet die Klasse', text: `Märchen wurden lange mündlich erzählt; darum gibt es von vielen Märchen mehrere Fassungen. ${tale.tale} kennen die Kinder meist aus der Sammlung der Brüder Grimm (1812). Der Franzose Charles Perrault schrieb das Märchen schon 1697 auf, und manches ist bei ihm anders. Lesen Sie die beiden Fassungen auf Seite 2 gemeinsam. Die Kinder vergleichen Satz für Satz und kreuzen an, in welcher Fassung etwas steht.` },
      teacherKey(facts.map(([s, k], i) => `${i + 1}. ${{ G: 'Grimm', P: 'Perrault', B: 'beide' }[k]}`)),
    ])] };
};

/* ================================================================ G2-890 Im Wörterbuch nachschlagen */
MODES.woerterbuch = (lv, rng, ctx) => {
  const base = 10 + 7 * (Math.floor(rng.next() * 9));
  const zones = [];
  let keyLines = [];
  if (lv < 3) {
    const set = (lv === 1 ? B.WB1 : B.WB2)[(vNo(ctx) - 1) % (lv === 1 ? B.WB1 : B.WB2).length];
    const pages = set.pages.map((p, i) => ({ n: base + i, l: p[0], r: p[1] }));
    const words = rng.shuffle(set.words.slice());
    const pw = Math.floor((W - (pages.length - 1) * 8) / pages.length);
    const pageCards = pages.map((p) => card(`<span class="lb-key" data-dk-box style="font-size:15px">Seite ${p.n}</span><div style="display:flex;justify-content:space-between;width:${pw - 22}px">${label(p.l, '', 'font-size:15px')}${label(p.r, '', 'font-size:15px')}</div>${small('erstes und letztes Wort', '', 'font-size:11px')}`, pw, 'auto', `data-lb-page="${p.n}:${p.l}:${p.r}"`, 'display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 8px', 'l2-card l2-cream')).join('');
    zones.push(zone('seiten', `${head('Oben auf jeder Wörterbuchseite stehen Leitwörter: das erste und das letzte Wort der Seite.')}<div style="display:flex;gap:8px;width:${W}px;margin-top:4px">${pageCards}</div>`));
    const pageOf = (w) => pages.find((p) => p.l.localeCompare(w, 'de', { sensitivity: 'base' }) <= 0 && w.localeCompare(p.r, 'de', { sensitivity: 'base' }) <= 0);
    const rows = words.map((w, i) => { const p = pageOf(w); return `<div style="display:flex;align-items:center;gap:12px;min-height:50px" data-lb-look="${esc(w)}">${num(i + 1)}<span class="lb-word" data-dk-box style="font-size:21px;width:118px">${esc(w)}</span>${label('Seite:')}${keyBox('w' + i, String(p.n), 38)}</div>`; }).join('');
    keyLines = words.map((w, i) => `${i + 1}. ${w}: Seite ${pageOf(w).n}`);
    zones.push(grow(zone('woerter', fillCard(`${head(lv === 1 ? 'Auf welcher Seite steht das Wort? Achte auf den ersten Buchstaben.' : 'Auf welcher Seite steht das Wort? Achte auf den zweiten und den dritten Buchstaben.')}<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:16px;flex:1 1 auto;align-content:space-evenly">${rows}</div>`, 'data-lb-words="1"'))));
    const pg = pages.map((p) => ({ p, ws: words.filter((w) => pageOf(w) === p) })).filter((x) => x.ws.length >= 2);
    const pick = pg[Math.floor(rng.next() * pg.length)];
    zones.push(zone('ordnen', plain(`${head(`Schreibe alle Wörter von Seite ${pick.p.n} nach dem Abc geordnet auf.`)}${writeRows(2, IW, 46, 8)}`, `data-lb-ordnen="${pick.p.n}"`)));
    keyLines.push(`Seite ${pick.p.n}: ${pick.ws.slice().sort((a, b) => a.localeCompare(b, 'de')).join(', ')}`);
  } else {
    const verbs = pickN(rng, B.GRUNDFORM.slice(0, 8), 3), nouns = pickN(rng, B.GRUNDFORM.slice(8), 3);
    const list = shuffleUnpatterned(rng, verbs.concat(nouns), (x) => B.GRUNDFORM.indexOf(x) < 8);
    zones.push(zone('regel', plain(`${head('So steht ein Wort im Wörterbuch:')}${row(`${label('Verben in der Grundform:', '', 'width:220px')}${label('er läuft → laufen', '', 'color:' + T.coral)}`)}${row(`${label('Nomen in der Einzahl:', '', 'width:220px')}${label('die Bäume → der Baum', '', 'color:' + T.coral)}`)}`, '', 'l2-card l2-cream')));
    const rows = list.map(([f, g], i) => { const s = B.GRUNDFORM_SATZ[f]; const h = esc(s).replace(new RegExp('(^|\\s)' + f + '(?=[\\s.])'), `$1<b style="color:${T.coral}">${esc(f)}</b>`); return `<div style="display:flex;align-items:center;gap:10px;min-height:46px" data-lb-grund="${esc(f)}">${num(i + 1)}${wrap(h, 290, 17.5, 22)}${label('Im Wörterbuch:')}${writeKey('g' + i, g, 190, 40)}</div>`; }).join('');
    keyLines = list.map(([f, g], i) => `${i + 1}. ${f} → ${g}`);
    zones.push(grow(zone('grundform', fillCard(`${head('Unter welchem Wort findest du das rote Wort? Schreibe es auf.')}${rows}`, 'data-lb-grundformen="1"'))));
    zones.push(zone('tipp', plain(small('Tipp: Ein Nomen schreibst du mit seinem Begleiter auf (der Tisch, die Tür).'))));
  }
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'Leitwörter, erster Buchstabe' : lv === 2 ? 'Leitwörter, zweiter Buchstabe' : 'Grundform zum Nachschlagen' }, extraPages: [
    teacherPage('Im Wörterbuch nachschlagen', [
      { label: 'So arbeitet die Klasse', text: lv < 3 ? 'Im Wörterbuch stehen oben auf jeder Seite die Leitwörter: links das erste, rechts das letzte Wort der Seite. Ein Wort steht auf der Seite, wenn es im Abc zwischen diesen beiden Wörtern kommt. Üben Sie das Nachschlagen auch mit dem Wörterbuch der Klasse: Die Kinder sagen zuerst den Anfangsbuchstaben, dann den zweiten Buchstaben.' : 'Viele Wörter stehen nicht so im Wörterbuch, wie sie im Satz stehen. Verben suchen die Kinder in der Grundform (läuft → laufen), Nomen in der Einzahl (Bäume → Baum). Die Kinder fragen: „Wie heißt das Wort, wenn ich sage: Ich will … / ein …?“' },
      teacherKey(keyLines),
    ])] };
};

/* ================================================================ G2-891 Wörter mit -el, -er und -en am Ende (de-lit-6) */
MODES.endungen = (lv, rng, ctx) => {
  const by = { el: [], er: [], en: [] };
  for (const e of B.ENDUNG) by[e[0].slice(-2)].push(e);
  const counts = rng.shuffle([[3, 3, 2], [3, 2, 3], [2, 3, 3]])[0];
  let words = [].concat(pickN(rng, by.el, counts[0]), pickN(rng, by.er, counts[1]), pickN(rng, by.en, counts[2]));
  words = shuffleUnpatterned(rng, words, (x) => x[0].endsWith('el'));
  const plain2 = (w) => w.replace(/-/g, '');
  const cards = words.map(([w, p], i) => {
    const sy = w.split('-'), end = w.slice(-2), word = plain2(w);
    const stem = word.slice(0, -2);
    let task;
    if (lv === 1) task = `<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">${art(L2A.arcs(sy.map(() => 34), 14), 'data-lb-arcs="' + sy.length + '"')}${chipItem('e' + i, rng.shuffle([['-el', end === 'el'], ['-er', end === 'er'], ['-en', end === 'en']]))}</div>`;
    else if (lv === 2) task = `<div style="display:flex;align-items:flex-end;gap:2px"><span class="lb-word" data-dk-box style="font-size:24px;line-height:32px">${esc(stem)}</span>${writeKey('e' + i, end, 64, 44)}</div>`;
    else task = `<div style="display:flex;flex-direction:column;gap:2px">${art(L2A.arcs(sy.map(() => 40), 14), 'data-lb-arcs="' + sy.length + '"')}${writeKey('e' + i, word, 168, 44)}</div>`;
    return card(`${num(i + 1)}<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p, 80)}</div>${task}`, (W - 10) / 2, 'auto', `data-lb-end="${esc(w)}"`, 'display:flex;align-items:center;gap:10px;padding:6px 10px;flex:1 1 0');
  });
  const grid = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:10px;width:${W}px;flex:1 1 auto">${cards.join('')}</div>`;
  const tasks = { 1: 'Sprich das Wort in Silben. Kreise die Endung ein: -el, -er oder -en.', 2: 'Sprich das Wort in Silben. Schreibe die Endung: el, er oder en.', 3: 'Sprich das Wort in Silben. Schreibe das ganze Wort.' };
  const zones = [zone('tipp', plain(`${head('Am Wortende hörst du das e kaum: Ta-fel, Ei-mer, Be-sen.')}${small('Schwinge die Silben und sprich das Wortende ganz deutlich. Welche Endung hörst du: -el, -er oder -en?')}`, '', 'l2-card l2-cream')), zone('karten', `${head(tasks[lv])}${grid}`, 'display:flex;flex-direction:column;gap:6px;flex:1 1 auto')];
  return { html: zones.join(''), meta: { woerter: words.map((w) => plain2(w[0])), aufgabe: lv === 1 ? 'Endung einkreisen' : lv === 2 ? 'Endung ergänzen' : 'ganzes Wort schreiben' }, extraPages: [
    teacherPage('Wörter mit -el, -er und -en am Ende', [
      { label: 'So arbeitet die Klasse', text: 'In der unbetonten Endung hört man das e kaum: Wir sagen „Tafl“, „Eima“, „Besn“. Die Kinder schwingen jedes Bildwort in Silben und sprechen das Wortende übertrieben deutlich (Pilotsprache): Ta-fel, Ei-mer, Be-sen. Welche Endung hörst du? Bei -er hören viele Kinder ein a: Dann hilft das deutliche Mitsprechen. Sprechen Sie vorher jedes Bildwort einmal mit der Klasse.' },
      teacherKey(words.map(([w], i) => `${i + 1}. ${w} (${w.slice(-2)})`)),
    ])] };
};

/* ================================================================ G2-892 Die Erweiterungsprobe (de-lit-7) */
const QW = [['wo', 'Wo?'], ['wann', 'Wann?'], ['wie', 'Wie?']];
MODES.erweiterung = (lv, rng, ctx) => {
  const zones = [];
  let keyLines = [];
  const kerne = rng.shuffle(B.KERN.slice());
  zones.push(zone('regel', plain(`${head('Die Erweiterungsprobe: Frage den Satz aus. Dann wird er genauer.')}${row(`${label('Der Hund bellt.', '', 'width:150px')}${label('Wo? im Garten · Wann? am Abend · Wie? laut', '', 'color:' + T.coral)}`)}${label('Der Hund bellt am Abend laut im Garten.', '', 'color:' + T.teal)}`, '', 'l2-card l2-cream')));
  if (lv === 1) {
    const four = kerne.slice(0, 4);
    const qs = shuffleUnpatterned(rng, [0, 1, 2, rng.pick([0, 1, 2])], (x) => x === 0);
    const lists = four.map((k, i) => QW.map(([q]) => [rng.pick(k[q]), q === QW[qs[i]][0]]));
    const ord = orders(rng, lists);
    const rows = four.map((k, i) => `<div style="display:flex;flex-direction:column;gap:4px" data-lb-kern="${esc(k.s)}" data-lb-q="${QW[qs[i]][0]}">${row(`${num(i + 1)}${label(k.s, '', 'font-size:16px')}<span class="lb-key" data-dk-box style="font-size:20px">${QW[qs[i]][1]}</span>`, 10)}${chipItem('k' + i, ord[i], 'margin-left:38px')}</div>`).join('');
    keyLines = four.map((k, i) => `${i + 1}. ${QW[qs[i]][1]} ${ord[i].find((o) => o[1])[0]}`);
    zones.push(grow(zone('fragen', fillCard(`${head('Welches Wort oder welche Wortgruppe antwortet auf die Frage? Kreise ein.')}${rows}`, 'data-lb-fragen="1"'))));
    zones.push(zone('schreiben', plain(`${head('Schreibe zwei Sätze länger: mit dem, was du eingekreist hast.')}${writeRows(2, IW, 48, 10)}`)));
  } else if (lv === 2) {
    const k = kerne[0];
    const groups = shuffleUnpatterned(rng, QW.flatMap(([q]) => k[q].map((g) => ({ g, q }))), (x) => x.q === 'wo');
    const rows = groups.map((x, i) => `<div style="display:flex;align-items:center;gap:10px;min-height:38px" data-lb-group="${x.q}">${num(i + 1)}${label(x.g, '', 'width:200px;font-size:16px')}${item('g' + i, QW.find((q) => q[0] === x.q)[1], QW.map(([q, w]) => [w, q === x.q]), 'gap:20px;margin-left:auto')}</div>`).join('');
    keyLines = groups.map((x, i) => `${i + 1}. ${x.g}: ${QW.find((q) => q[0] === x.q)[1]}`);
    zones.push(grow(zone('speicher', fillCard(`${head(`Der Kernsatz: ${k.s} Auf welche Frage antwortet jedes Wort, jede Wortgruppe?`)}${rows}`, `data-lb-kern="${esc(k.s)}"`))));
    zones.push(zone('schreiben', plain(`${head(`Mach den Satz „${k.s}“ genauer: Ergänze etwas für Wo? und etwas für Wann?`)}${writeRows(2, IW, 48, 10)}`)));
  } else {
    const k = kerne[0], e = kerne[1];
    zones.push(zone('eigen', plain(`${head(`Der Kernsatz: ${k.s} Finde eigene Antworten auf Wo? Wann? Wie?`)}${QW.map(([, w]) => fieldRow(w, IW, 38, 64)).join('')}${head('Schreibe den langen Satz:')}${writeRow(IW, 46)}`)));
    const parts = QW.map(([q]) => ({ q, g: rng.pick(e[q]) }));
    const long = `${e.subj} ${e.v} ${parts[1].g} ${parts[2].g} ${parts[0].g}.`;
    const lists = QW.map(([q]) => parts.map((p) => [p.g, p.q === q]));
    const ord = orders(rng, lists);
    const rows = QW.map(([q, w], i) => `<div style="display:flex;align-items:center;gap:10px;min-height:40px" data-lb-q="${q}">${num(i + 1)}<span class="lb-key" data-dk-box style="font-size:18px;width:180px">Was antwortet auf ${w}</span>${chipItem('p' + i, ord[i], 'margin-left:auto')}</div>`).join('');
    keyLines = ['Eigene Antworten: frei, wenn sie auf die Frage antworten.'].concat(QW.map(([q, w], i) => `${i + 1}. ${w} ${parts.find((p) => p.q === q).g}`));
    zones.push(grow(zone('teile', fillCard(`${head('Lies den langen Satz:')}${label(long, '', 'font-size:17px;color:' + T.teal)}${rows}`, `data-lb-long="${esc(long)}"`))));
  }
  return { html: zones.join(''), meta: { aufgabe: lv === 1 ? 'eine Frage, Wortgruppe wählen' : lv === 2 ? 'Wortgruppen sortieren, zwei Fragen' : 'eigene Wortgruppen, Satzteile erkennen' }, extraPages: [
    teacherPage('Die Erweiterungsprobe', [
      { label: 'So arbeitet die Klasse', text: 'Ein Kernsatz sagt nur das Nötigste: Der Hund bellt. Mit Fragen machen die Kinder ihn genauer: Wo? Wann? Wie? Jede Antwort ist ein Wort oder eine Wortgruppe, die in den Satz kommt. Im fertigen Satz steht das Verb weiter an zweiter Stelle; die Wortgruppen stehen meist in der Reihenfolge wann, wie, wo (Der Hund bellt am Abend laut im Garten). Andere Stellungen sind auch richtig, wenn der Satz gut klingt.' },
      teacherKey(keyLines),
    ])] };
};

/* ================================================================ G3-970 Redensarten */
MODES.redensarten = (lv, rng, ctx) => {
  const n = lv === 3 ? 3 : 4;
  let list;
  for (let t = 0; t < 100; t++) { list = pickN(rng, B.REDENSART, n); if (new Set(list.map((x) => x.grp)).size === n) break; }
  const lists = list.map((r) => (lv === 1 ? [[r.m, true], [r.lit, false]] : [[r.m, true], [r.lit, false], [r.o, false]]));
  const ord = orders(rng, lists);
  const size = lv === 1 ? 15.5 : lv === 2 ? 15 : 13.5, lh = lv === 3 ? 18 : 20, cs = lv === 3 ? 13.5 : 15, clh = lv === 3 ? 18 : 20;
  const cards = list.map((r, i) => `<div style="display:flex;flex-direction:column;gap:3px" data-lb-redensart="${esc(r.r)}">${row(`${num(i + 1)}<span class="lb-key" data-dk-box style="font-size:17px">${esc(r.r)}</span>`)}${text(esc(r.ctx), IW - 36, cs, clh, '', 'margin-left:36px;color:#4E483F')}<div style="margin-left:36px">${longItem('r' + i, ord[i], IW - 36, size, lh)}</div></div>`).join('');
  const zones = [zone('redensarten', (lv === 3 ? plain : fillCard)(`${head('Was ist gemeint? Kreuze an.')}${cards}`, 'data-lb-list="1"'))];
  if (lv !== 3) zones[0] = grow(zones[0]);
  if (lv === 3) {
    zones.push(grow(zone('woertlich', `<div style="display:flex;gap:10px;width:${W}px;flex:1 1 auto">${fillCard(`${head('Male, was die erste Redensart wörtlich heißt.')}${drawBox('100%', 110, '', '', 'flex:1 1 auto')}`, '', 'l2-card').replace(`width:${W}px`, 'width:330px')}${fillCard(`${head('Schreibe einen eigenen Satz mit einer Redensart.')}${writeRows(4, 300, 42, 4)}`, '', 'l2-card').replace(`width:${W}px`, 'width:335px')}</div>`)));
  }
  return { html: zones.join(''), meta: { redensarten: list.map((r) => r.grp), aufgabe: lv === 1 ? 'zwei Bedeutungen' : lv === 2 ? 'drei Bedeutungen' : 'drei Bedeutungen, malen, eigener Satz' }, extraPages: [
    teacherPage('Redensarten', [
      { label: 'So arbeitet die Klasse', text: 'Eine Redensart sagt etwas anderes, als die Wörter einzeln bedeuten: Wer „Tomaten auf den Augen hat“, sieht etwas nicht, das direkt vor ihm liegt. Lesen Sie die kleine Szene zu jeder Redensart vor oder lassen Sie sie lesen; sie hilft beim Verstehen. Ein Falsch-Angebot nimmt die Wörter der Redensart wörtlich oder spielt mit ihnen: Darüber dürfen die Kinder lachen und es malen.' },
      teacherKey(list.map((r, i) => `${i + 1}. ${r.r}: ${r.m}`)),
    ])] };
};

/* ================================================================ G3-971 Sätze verbinden: und, aber, weil, denn */
MODES.bindewoerter = (lv, rng, ctx) => {
  const n = lv === 3 ? 4 : 6;
  const kinds = rng.shuffle(['und', 'aber', 'weil', 'denn']).concat(rng.shuffle(['und', 'aber', 'weil', 'denn'])).slice(0, n);
  let ks;
  for (let t = 0; t < 100; t++) { ks = rng.shuffle(kinds); if (!ks.some((k, i) => i && k === ks[i - 1])) break; }
  const used = new Set();
  const items = ks.map((k) => { const x = rng.shuffle(B.BINDE.filter((b) => b.k === k && !used.has(b.a))).find(() => true); used.add(x.a); return x; });
  const wrong = B.BINDE_WRONG[lv === 1 ? 1 : 2];
  const lists = items.map((x) => [[x.k, true]].concat(wrong[x.k].map((w) => [w, false])));
  const ord = orders(rng, lists);
  const rows = items.map((x, i) => `<div style="display:flex;align-items:center;gap:8px;min-height:${lv === 3 ? 44 : 50}px" data-lb-binde="${x.k}">${num(i + 1)}${wrap(`${esc(x.a)} <span class="lb-gap" style="min-width:54px"></span> ${esc(x.b)}`, lv === 1 ? 430 : 380, 16, 22)}${item('b' + i, x.k, ord[i], 'gap:12px;margin-left:auto;flex-wrap:nowrap', 20)}</div>`).join('');
  const zones = [zone('regel', plain(`${head('Nach weil steht das Verb am Ende. Nach und, aber, denn steht es an zweiter Stelle.')}${small('Ich bleibe drinnen, weil es regnet. · Ich bleibe drinnen, denn es regnet.')}`, '', 'l2-card l2-cream'))];
  zones.push(grow(zone('luecken', fillCard(`${head('Welches Bindewort passt? Kreuze an.')}${rows}`, 'data-lb-luecken="1"'))));
  let weil = [];
  if (lv === 3) {
    weil = pickN(rng, B.WEIL_SCHREIBEN, 2);
    zones.push(zone('weil', plain(`${head('Verbinde die zwei Sätze mit weil. Achte auf das Verb.')}${weil.map(([a, b], i) => `<div style="display:flex;flex-direction:column;gap:2px" data-lb-weil="1">${row(`${num(i + 1)}${label(a + ' ' + b, '', 'font-size:15px')}`)}${writeRow(IW, 44)}</div>`).join('')}`)));
  }
  return { html: zones.join(''), meta: { bindewoerter: ks, aufgabe: lv === 1 ? 'zwei Bindewörter zur Wahl' : lv === 2 ? 'drei Bindewörter zur Wahl' : 'Bindewort wählen, mit weil verbinden' }, extraPages: [
    teacherPage('Sätze verbinden', [
      { label: 'So arbeitet die Klasse', text: 'Bindewörter verbinden Sätze. „und“ reiht aneinander, „aber“ zeigt einen Gegensatz, „weil“ und „denn“ nennen einen Grund. Der Unterschied zwischen weil und denn liegt im Satzbau: Nach „weil“ wandert das Verb ans Ende (…, weil es regnet), nach „denn“ bleibt es an zweiter Stelle (…, denn es regnet). Lassen Sie die Kinder bei jeder Lücke den ganzen Satz halblaut lesen und auf das Verb achten. Vor aber, weil und denn steht immer ein Komma. Vor und darf hier ein Komma stehen, weil zwei ganze Sätze verbunden werden; nötig ist es nicht.' },
      teacherKey(items.map((x, i) => `${i + 1}. ${x.a} ${x.k} ${x.b}`).concat(weil.map(([, , s], i) => `weil ${i + 1}: ${s}`))),
    ])] };
};

/* ================================================================ G3-972 Nach dem dritten Buchstaben ordnen */
const cmp = (a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' });
MODES.abc3 = (lv, rng, ctx) => {
  const plan = lv === 1 ? { g: 4, k: 3 } : lv === 2 ? { g: 3, k: 4 } : { g: 3, k: 5 };
  const keys = Object.keys(B.ABC3).filter((p) => B.ABC3[p].length >= plan.k);
  const groups = pickN(rng, keys, plan.g).map((p) => {
    const ws = pickN(rng, B.ABC3[p], plan.k);
    const sorted = ws.slice().sort(cmp);
    let shown;
    for (let t = 0; t < 200; t++) { shown = rng.shuffle(ws); if (shown.some((w, i) => w !== sorted[i])) break; }
    return { p, shown, sorted };
  });
  const tw = lv === 3 ? 116 : lv === 2 ? 145 : 190, fs = lv === 3 ? 20 : 23;
  const rows = groups.map((g, i) => `<div style="display:flex;align-items:center;gap:8px;min-height:${lv === 3 ? 74 : 70}px" data-lb-group="${esc(g.p)}">${num(i + 1)}${g.shown.map((w, j) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;width:${tw}px">${label(w, `data-lb-word="${esc(w)}"`, 'font-size:' + fs + 'px')}${keyBox('g' + i + 'w' + j, String(g.sorted.indexOf(w) + 1), 40)}</div>`).join('')}</div>`).join('');
  const zones = [zone('regel', plain(`${head('Sind die ersten zwei Buchstaben gleich, entscheidet der dritte.')}${row(`${label('Ba', '', 'font-size:20px;color:' + T.coral)}${label('d', '', 'font-size:20px;color:' + T.teal)}${label(' · ', '', 'font-size:18px')}${label('Ba', '', 'font-size:20px;color:' + T.coral)}${label('l', '', 'font-size:20px;color:' + T.teal)}${label('l · ', '', 'font-size:18px')}${label('Ba', '', 'font-size:20px;color:' + T.coral)}${label('n', '', 'font-size:20px;color:' + T.teal)}${label('k: d kommt vor l, l kommt vor n.', '', 'font-size:18px')}`, 4)}`, '', 'l2-card l2-cream'))];
  zones.push(grow(zone('ordnen', fillCard(`${head('Nummeriere die Wörter nach dem Abc: 1, 2, 3 …')}${rows}`, 'data-lb-ordnen="1"'))));
  if (lv === 3) zones.push(zone('schreiben', plain(`${head('Schreibe die Wörter der Reihe 1 in der richtigen Reihenfolge auf.')}${writeRows(2, IW, 44, 6)}`)));
  return { html: zones.join(''), meta: { gruppen: groups.map((g) => g.p), aufgabe: `Gruppen zu ${plan.k} Wörtern` + (lv === 3 ? ', abschreiben' : '') }, extraPages: [
    teacherPage('Nach dem dritten Buchstaben ordnen', [
      { label: 'So arbeitet die Klasse', text: 'Die Kinder vergleichen die Wörter Buchstabe für Buchstabe: Sind der erste und der zweite gleich, entscheidet der dritte. Es hilft, die gleichen Buchstaben mit einem Farbstift zu unterstreichen und den ersten verschiedenen Buchstaben einzukreisen. Im Wörterbuch werden ä, ö, ü wie a, o, u eingeordnet; auf diesem Blatt kommen sie in den ersten vier Buchstaben nicht vor.' },
      teacherKey(groups.map((g, i) => `${i + 1}. ${g.sorted.join(', ')}`)),
    ])] };
};

/* ================================================================ G3-973 Unbekannte Wörter aus dem Text klären */
MODES.klaeren = (lv, rng, ctx) => {
  const n = lv === 3 ? 2 : 3;
  const all = pickN(rng, B.KLAEREN, n + (lv === 3 ? 1 : 0));
  const list = all.slice(0, n);
  const lists = list.map((x) => (lv === 1 ? [[x.m, true], [x.lit, false]] : [[x.m, true], [x.lit, false], [x.o, false]]));
  const ord = orders(rng, lists);
  const bold = (t, w) => esc(t).replace(new RegExp('(' + w + ')'), `<b style="color:${T.coral}">$1</b>`);
  const cards = list.map((x, i) => `<div style="display:flex;flex-direction:column;gap:3px" data-lb-klaeren="${esc(x.w)}">${row(`${num(i + 1)}${text(bold(x.t, x.w), IW - 40, lv === 3 ? 14 : 15.5, lv === 3 ? 19 : 21)}`, 8, 'align-items:flex-start')}<div style="margin-left:36px">${head(`Was bedeutet „${x.w}“ hier?`, '', 'font-size:15px')}${longItem('k' + i, ord[i], IW - 36, lv === 3 ? 14 : 15.5, lv === 3 ? 18 : 20)}</div></div>`).join('');
  const zones = [grow(zone('texte', fillCard(`${head('Lies den Text. Das rote Wort kennst du vielleicht nicht. Der Text hilft dir.')}${cards}`, 'data-lb-texte="1"')))];
  if (lv === 3) {
    const x = all[n];
    zones.push(zone('eigen', plain(`${row(`${num(3)}${text(bold(x.t, x.w), IW - 40, 14, 19)}`, 8, 'align-items:flex-start')}${head(`Was bedeutet „${x.w}“? Schreibe es mit eigenen Worten.`, '', 'font-size:15px')}${writeRows(2, IW, 40, 4)}${small('Unterstreiche im Text den Satz, der dir geholfen hat.')}`, `data-lb-eigen="${esc(x.w)}"`)));
  }
  return { html: zones.join(''), meta: { woerter: list.map((x) => x.w), aufgabe: lv === 1 ? 'zwei Bedeutungen' : lv === 2 ? 'drei Bedeutungen' : 'drei Bedeutungen und eigene Erklärung' }, extraPages: [
    teacherPage('Unbekannte Wörter klären', [
      { label: 'So arbeitet die Klasse', text: 'Wenn die Kinder ein Wort nicht kennen, lesen sie weiter: Oft erklärt der nächste Satz das Wort. Manchmal helfen die Wortteile eines zusammengesetzten Wortes. Erst danach schlagen sie nach oder fragen. Besprechen Sie bei jedem Wort, welcher Satz geholfen hat. Ein Falsch-Angebot nimmt das Wort oft wörtlich oder in einer anderen Bedeutung: Gerade daran sehen die Kinder, warum der Text wichtig ist.' },
      teacherKey(list.map((x, i) => `${i + 1}. ${x.w}: ${x.m}`).concat(lv === 3 ? [`3. ${all[n].w}: ${all[n].m} (in eigenen Worten)`] : [])),
    ])] };
};

/* ================================================================ G3-974 Stichwörter notieren und ordnen */
MODES.stichwoerter = (lv, rng, ctx) => {
  const A = B.STICH[(vNo(ctx) - 1 + (lv - 1) * 2) % B.STICH.length];
  const kats = lv === 1 ? B.STICH_KAT.slice(0, 3) : B.STICH_KAT;
  const zones = [zone('text', plain(`${row(`${label('Ein Sachtext:', '', 'font-size:15px')}<span class="lb-key" data-dk-box style="font-size:19px">${esc(A.tier)}</span>`)}${text(esc(A.text), IW, 14.5, 21)}`, `data-lb-tier="${esc(A.tier)}"`, 'l2-card l2-cream'))];
  let notes = [];
  if (lv < 3) {
    notes = kats.flatMap(([k]) => A.notes[k].map((nn) => ({ n: nn, k })));
    if (lv === 1) notes = notes.slice(0, 6);
    notes = shuffleUnpatterned(rng, notes, (x) => x.k === kats[0][0]);
    const rows = notes.map((x, i) => `<div style="display:flex;align-items:center;gap:8px;min-height:36px" data-lb-note="${x.k}">${num(i + 1)}${label(x.n, '', 'width:' + (lv === 1 ? 240 : 196) + 'px;white-space:normal;font-size:' + (lv === 1 ? 17 : 15.5) + 'px')}${item('n' + i, kats.find((c) => c[0] === x.k)[1], kats.map(([c, w]) => [w, c === x.k]), 'gap:8px;margin-left:auto;flex-wrap:nowrap', 18)}</div>`).join('');
    zones.push(grow(zone('ordnen', fillCard(`${head('Ordne jedes Stichwort einer Überschrift zu. Kreuze an.')}${rows}`, 'data-lb-notes="1"'))));
  } else {
    const [shortN, longS] = A.satz;
    const o = rng.next() < 0.5 ? [[shortN, true], [longS, false]] : [[longS, false], [shortN, true]];
    zones.push(zone('stichwort', plain(`${head('Welche Notiz ist ein Stichwort? Kreuze an.')}${longItem('s', o, IW, 14, 18)}`)));
    const boxes = B.STICH_KAT.map(([k, w]) => card(`${label(w, '', 'font-size:14.5px;color:' + T.teal)}<div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1 1 auto">${writeRows(3, 290, 44, 2)}</div>`, 330, 'auto', `data-lb-kat="${k}"`, 'display:flex;flex-direction:column;gap:2px;padding:5px 10px;flex:1 1 0')).join('');
    zones.push(grow(zone('notizen', `${head('Schreibe zu jeder Überschrift zwei Stichwörter aus dem Text.')}<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:8px;width:${W}px;flex:1 1 auto">${boxes}</div>`, 'display:flex;flex-direction:column;gap:5px;flex:1 1 auto')));
  }
  return { html: zones.join(''), meta: { tier: A.tier, aufgabe: lv === 1 ? 'drei Überschriften' : lv === 2 ? 'vier Überschriften' : 'eigene Stichwörter' }, extraPages: [
    teacherPage('Stichwörter notieren und ordnen', [
      { label: 'So arbeitet die Klasse', text: 'Ein Stichwort ist kein ganzer Satz: Es hält nur das Wichtigste fest (Stacheln auf dem Rücken). Die Kinder lesen den Sachtext, suchen die wichtigen Wörter und ordnen sie unter Überschriften. So entsteht ein Steckbrief, mit dem sie später frei erzählen oder einen eigenen Text schreiben können.' },
      teacherKey(lv < 3 ? notes.map((x, i) => `${i + 1}. ${x.n}: ${kats.find((c) => c[0] === x.k)[1]}`) : [`Stichwort: ${A.satz[0]}`].concat(B.STICH_KAT.map(([k, w]) => `${w}: ${A.notes[k].join(', ')}`))),
    ])] };
};

/** the in-page check of the batch: no page prints a leftover of the code */
function lbVerifyInPage() {
  const f = [];
  const parts = [...document.querySelectorAll('[data-ws-content], [data-lcs-extra-page]')];
  for (const p of parts) { const t = p.textContent; for (const bad of ['undefined', 'NaN', '[object', 'null']) if (t.includes(bad)) f.push(`the page prints «${bad}»`); }
  document.querySelectorAll('[data-lb-write]').forEach((e) => { if (e.getBoundingClientRect().width < 40) f.push('a write box below 40 px'); });
  return f;
}

module.exports = { MODES, CSS, lbVerifyInPage, longOpt, longItem, chipItem, multi, writeKey, orders, mixKinds, pickN, teacherKey };

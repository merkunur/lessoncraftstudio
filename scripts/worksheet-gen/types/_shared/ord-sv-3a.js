/**
 * ord-sv-3a.js — the grammar pages of Batch SV-3a (Daily Teaching System Stage F-3, 2026-12-09), Swedish årskurs 3.
 * One mode each:
 *   G3-742 futurum     Verb i futurum, ska och kommer att: three times (dåtid – i går, nutid – i dag, framtid – i
 *                      morgon), each a colour; twelve verb forms with a box to colour in the colour of their time (at
 *                      least three of each time, the counts varying), then sentences to write in the future (1: regular
 *                      verbs, three sentences; 2: regular and irregular verbs, three sentences; 3: regular and irregular,
 *                      and a short text about the child's weekend: i går, i dag, i morgon)
 *   G3-743 ordklasser  Jaga ordklasser i en text: a short text in school print; the colour key with a test for each class
 *                      (1: substantiv blå and verb röd; 2-3: and adjektiv grön, pronomen gul); a table of three words of
 *                      each class; 3: three adjectives of the text to swap for words that say more
 * Texts: data/literacy/sv-3a-texts.js. Swedish only; themeless; PDF only.
 */
'use strict';
const K = require('./kit-sv-3a.js');

const { B, W, T, C, KEY, esc, f1, label, readLine, writeRows, colorBox, starterRow, art, head, soft, facit, vpick, svg, lineW } = K;

/** a filled colour swatch (a key: the colour itself) */
const swatch = (color, px = 28) => art(svg(px, px, `<rect x="2" y="2" width="${px - 4}" height="${px - 4}" rx="5" fill="${color}" stroke="${T.ink}" stroke-width="2"/>`), 'data-s3a-swatch="1"');

/* ================================================================ G3-742 Verb i futurum */
const TIMES = [['dåtid', 'Dåtid', 'i går', KEY.blå], ['nutid', 'Nutid', 'i dag', KEY.grön], ['framtid', 'Framtid', 'i morgon', KEY.röd]];
const COUNTS = [[3, 3, 6], [3, 4, 5], [4, 4, 4], [3, 5, 4], [5, 3, 4], [4, 3, 5], [4, 5, 3], [5, 4, 3], [6, 3, 3], [3, 6, 3]];
const form = (v, t, fut) => (t === 'dåtid' ? `jag ${v.pret}` : t === 'nutid' ? `jag ${v.pres}` : fut === 'ska' ? `jag ska ${v.inf}` : `jag kommer att ${v.inf}`);
function futurum(level, rng) {
  const reg = B.VERBS.filter((v) => !v.irr), irr = B.VERBS.filter((v) => v.irr);
  const verbs = level === 1 ? rng.sample(reg, 12) : rng.shuffle(rng.sample(reg, 6).concat(rng.sample(irr, 6)));
  const counts = rng.pick(COUNTS);
  const times = [].concat(...counts.map((n, i) => Array(n).fill(TIMES[i][0])));
  const futs = rng.shuffle(['ska', 'ska', 'ska', 'kommer', 'kommer', 'kommer']);
  let fi = 0;
  const items = rng.shuffle(verbs.map((v, i) => { const t = times[i]; return { v, t, text: form(v, t, t === 'framtid' ? futs[fi++ % futs.length] : null) }; }));
  const cw = 214, capH = 17;
  const key = `<div style="display:flex;justify-content:space-between;width:${W}px;flex-shrink:0">${TIMES.map(([k, a, b, c]) => `<div class="s3a-soft" data-dk-box data-s3a-time="${k}" style="width:212px;padding:6px 8px;display:flex;align-items:center;gap:8px">${swatch(c)}<div style="display:flex;flex-direction:column">${label(a, 17, { head: true })}${label(b, 15)}</div></div>`).join('')}</div>`;
  const pills = items.map((it) => `<div class="s3a-pill" data-dk-box data-s3a-item="${esc(it.text)}" data-s3a-time="${it.t}"${it.v.irr ? ' data-s3a-irr="1"' : ''} style="width:${cw}px;justify-content:flex-start;gap:8px;padding:5px 8px">${colorBox(28, T.inkSoft)}${readLine(it.text, capH, { space: 9 })}</div>`).join('');
  const grid = soft(`${head('Färglägg rutan med tidens färg.', 16)}<div style="display:grid;grid-template-columns:repeat(3,${cw}px);gap:8px 9px">${pills}</div>`, 'flex:1 1 auto;justify-content:space-around');
  let write, writeFacit;
  if (level === 3) {
    write = soft(`${head('Skriv en mening om i går, i dag och i morgon.', 16)}${['I går', 'I dag', 'I morgon'].map((s) => starterRow(s, W - 30, 48, 18)).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    writeFacit = 'Meningarna: i går med dåtid, i dag med nutid och i morgon med ska eller kommer att.';
  } else {
    const sents = rng.sample(B.TO_FUTURE.filter((s) => level === 2 || !/ äter | sover | skriver | går /.test(s[0])), 3);
    write = soft(`${head('Skriv meningen i framtid med ska eller kommer att.', 16)}${sents.map(([a]) => `<div data-s3a-item="${esc(a)}" style="display:flex;align-items:flex-end;gap:12px;width:100%">${readLine(a, 18)}${writeRows(1, W - 30 - lineW(a, 18) - 12, 48)}</div>`).join('')}`, 'flex-shrink:0;align-items:flex-start;gap:4px');
    writeFacit = sents.map(([a, b]) => `${b.replace(/ ska /, ' ska ')} eller ${b.replace(/ ska /, ' kommer att ')}`).join(' ');
  }
  return {
    html: key + grid + write,
    teach: [{ b: 'Så gör ni:', t: 'dåtid är det som har hänt, i går. Nutid är det som händer nu, i dag. Framtid är det som ska hända, i morgon. Framtid skrivs med ska eller kommer att och verbets grundform.' },
      { b: 'Prata om:', t: level === 1 ? 'alla verb på sidan är regelbundna. Lyssna på slutet: leker, lekte.' : 'några verb är oregelbundna och byter vokal i dåtid, till exempel springer och sprang.' },
      facit(TIMES.map(([k, a]) => `${a}: ${items.filter((it) => it.t === k).map((it) => it.text).join(', ')}.`).join(' ') + ' ' + writeFacit)],
    meta: { words: items.map((it) => it.text), text: 'futurum', counts: TIMES.map(([k]) => items.filter((it) => it.t === k).length) },
  };
}

/* ================================================================ G3-743 Jaga ordklasser i en text */
const CLASSES = [['s', 'Substantiv', 'blå', 'Går det att säga en eller ett framför? Ändra ordet om det behövs: katten – en katt.'], ['v', 'Verb', 'röd', 'Går det att säga jag eller att framför? Något man gör.'], ['a', 'Adjektiv', 'grön', 'Säger hur något är.'], ['p', 'Pronomen', 'gul', 'Ersätter ett substantiv.']];
/** a sentence of the bank: word/class tokens; the full stop sits after the class (skogen/s.) and goes back on the word */
const parse = (sent) => sent.split(' ').map((t) => { const i = t.lastIndexOf('/'); const tail = t.slice(i + 1); const p = (tail.match(/[.,!?]+$/) || [''])[0]; return [t.slice(0, i) + p, tail.slice(0, tail.length - p.length)]; });
const bare = (w) => w.replace(/[.,!?]+$/, '');
function ordklasser(level, rng, c) {
  const tx = vpick(B.POS_TEXTS, c);
  const cls = level === 1 ? CLASSES.slice(0, 2) : CLASSES;
  const toks = [].concat(...tx.sents.map(parse));
  const keyCard = soft(`${head(level === 1 ? 'Färglägg orden. Testa ordet först.' : 'Färglägg orden. Testa ordet först.', 16)}<div style="display:grid;grid-template-columns:repeat(${cls.length},1fr);gap:4px 12px;width:100%">${cls.map(([k, n, col, test]) => `<div data-s3a-class="${k}" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px"><div style="display:flex;align-items:center;gap:6px">${swatch(KEY[col], 24)}${label(n, 16, { head: true })}</div>${label(test, 14, { wrap: true, width: cls.length === 2 ? 300 : 148 })}</div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  const capH = level === 3 ? 16 : 17;
  const text = soft(`<div style="display:flex;flex-wrap:wrap;column-gap:${Math.round(capH * 0.75)}px;row-gap:${level === 3 ? 4 : 12}px;width:${W - 30}px" data-s3a-text="${esc(tx.title)}">${readLine(tx.title, level === 3 ? 20 : 24, {})}<div style="flex-basis:100%;height:0"></div>${tx.sents.map((s) => { const p = parse(s); return readLine(p.map((x) => x[0]).join(' '), capH, { contents: true, wordAttrs: (i) => `data-s3a-pos="${p[i][1]}"` }); }).join('')}</div>`, 'flex:1 1 auto;justify-content:center');
  const colW = Math.floor((W - 30 - (cls.length - 1) * 10) / cls.length);
  const table = soft(`${head(level === 3 ? 'Skriv två ord av varje sort.' : 'Skriv tre ord av varje sort.', 16)}<div style="display:flex;gap:10px;width:100%">${cls.map(([k, n, col]) => `<div data-s3a-col="${k}" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px"><div style="display:flex;align-items:center;gap:6px">${swatch(KEY[col], 22)}${label(n, 15, { head: true })}</div>${writeRows(level === 3 ? 2 : 3, colW, 46)}</div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:4px');
  let swap = '', swapFacit = '';
  if (level === 3) {
    const adjs = rng.sample([...new Set(toks.filter((x) => x[1] === 'a').map((x) => bare(x[0]).toLowerCase()))], 3);
    swap = soft(`${head('Byt adjektivet mot ett ord som säger mer.', 16)}<div style="display:flex;justify-content:space-between;width:100%">${adjs.map((a) => `<div data-s3a-item="${esc(a)}" style="display:flex;flex-direction:column;align-items:flex-start;gap:0;width:200px"><div style="display:flex;align-items:flex-end;gap:8px">${readLine(a, 17)}${art(svg(30, 20, `<path d="M 2 10 L 26 10 M 18 3 L 27 10 L 18 17" fill="none" stroke="${T.teal}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`))}</div>${writeRows(1, 200, 46)}</div>`).join('')}</div>`, 'flex-shrink:0;align-items:flex-start;gap:2px');
    swapFacit = ` Byt-ord, till exempel: ${adjs.map((a) => `${a}, ${({ liten: 'pytteliten', stor: 'jättestor', 'grå': 'askgrå', mjuk: 'silkeslen', snabb: 'blixtsnabb', 'röd': 'knallröd', 'hög': 'skyhög', 'långa': 'jättelånga', tung: 'blytung', gammalt: 'urgammalt', kall: 'iskall', 'svår': 'jättesvår' })[a] || 'ett starkare ord'}`).join('; ')}.`;
  }
  const by = (k) => [...new Set(toks.filter((x) => x[1] === k).map((x) => bare(x[0])))].join(', ');
  return {
    html: keyCard + text + table + swap,
    teach: [{ b: 'Så gör ni:', t: `läs texten tillsammans. Barnen testar varje ord och färglägger det. ${level === 1 ? 'Bara substantiv och verb färgläggs, de andra orden lämnas vita.' : 'Små ord som och, i, en och på är andra ordklasser och lämnas vita.'}` },
      { b: 'Prata om:', t: 'namn är också substantiv. Pronomen som han, hon och den ersätter substantiv.' },
      facit(cls.map(([k, n]) => `${n}: ${by(k)}.`).join(' ') + swapFacit)],
    meta: { words: [tx.title], text: tx.title },
  };
}

module.exports = { PAGES: { futurum, ordklasser }, swatch };

/**
 * lit-de-2a.js — fifteen German Klasse-2 Deutsch pages of Batch DE-2a (Daily Teaching System Stage F-3, 2026-11-30; the
 * lines of lcs-stage-d/stage-f/batch-de-2a/LINES.md). One mode each (the two Schreibschrift pages are cursive-de-2a.js):
 *   G2-638 satzarten     Satzarten: Aussagesatz, Fragesatz, Ausrufesatz   three speaking mouths; sentences without their
 *                        end mark under three pictures, a big box at the end; Stufe 3 three sentences of one's own
 *   G2-639 begleiter     Der Begleiter: der, die, das und ein, eine      a table Bild | bestimmter | unbestimmter Begleiter;
 *                        Stufe 3 small texts (first ein/eine, then der/die/das at the start of the next sentence)
 *   G2-642 abschreiben   Richtig abschreiben in fünf Schritten           the five steps; a text cut into words (1), word
 *                        groups (2) or sentences (3), a line and a tick box each; the count of the units without error
 *   G2-643 verlaengern   Verlängern: Hund oder Hunt?                    picture words with the gap at the end, the longer
 *                        word to write; Stufe 3 adjectives and verbs without a picture
 *   G2-644 ableiten      Ableiten: Bäume kommt von Baum                 bridges singular -> plural with ä/äu; the decision
 *                        e or ä, eu or äu with the related word
 *   G2-645 doppel        Doppelte Mitlaute nach kurzem Selbstlaut       two-syllable picture words with Silbenbögen, the
 *                        vowel mark (dot short, line long) and one or two consonants; Stufe 2 one-syllable words by the
 *                        longer form; Stufe 3 a dictation sorted into two columns (the words on the teacher's page)
 *   G2-646 cktz          ck und tz nach kurzem Selbstlaut              ck or k (1), tz or z (2), mixed with gap sentences (3)
 *   G2-647 ie            Langes i: Wörter mit ie                        ie into words (1), long or short i sorted with the
 *                        Merkwort heart (2), and verbs with ie or i in sentences (3)
 *   G2-648 dehnungsh     Merkwörter mit Dehnungs-h                      word cards to cut out (the h coloured, bold and
 *                        underlined), look-cover-write-check, gap sentences, verbs and adjectives (3)
 *   G2-649 sz            Wörter mit ß                                   ß (1), ß or ss (2), the longer form and sentences (3)
 *   G2-650 gespraech     Das Rechtschreibgespräch                       four strategies; words with the hard spot marked:
 *                        circle the strategy, say it in a bubble; own Fehlerwörter (3)
 *   G2-651 oberbegriffe  Oberbegriffe: Was gehört zusammen?             groups with a Kuckucksei and their group word;
 *                        collect four members for three group words; one's own group (3)
 *   G2-652 teekessel     Teekesselchen: ein Wort, zwei Bedeutungen      pairs of pictures with one name; misunderstanding
 *                        jokes to draw; two sentences for one pair (3)
 *   G2-653 sinnschritte  Über das Zeilenende lesen                      a story in narrow lines: arcs over line ends, full
 *                        stops traced red, Sinnschritt strokes given (2) or set (3); reading to a partner
 *   G2-654 tandem        Lesetandem                                     the four rules, a text with the running word count,
 *                        a table for three readings (Stufe 1 syllables coloured, Stufe 3 150 words and Betonung)
 * Every closed item has ONE right answer, stamped on the page (data-l2-key, never printed); where answers sit is drawn by
 * the seeded rng and gated over 400 seeds a level (qa/verify-f-de-2a.js). Pictures: colour library pictures only (the
 * bank names each). German only; themeless; PDF only. Built on the Batch K page kit and page check (dk-kinder.js), the
 * writing rows of trace-path.js and the people of dk-social-k-art.js; none of those files is edited.
 */
'use strict';
const TOK = require('../../primitives/_tokens.js');
const DK = require('./dk-kinder.js');
const { writingRow } = require('../../primitives/trace-path.js');
const A = require('./lit-de-2a-art.js');
const SR = require('../../primitives/school-ruling.js');
const B = require('../../data/literacy/lit-de-2a.js');

const T = TOK.color, C = TOK.codeColors;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = (p) => { const i = p.indexOf('/'); return require('../../image-cache/resolve.js').fileUri(p.slice(0, i), p.slice(i + 1)); };
const MODES = {};

/* ================================================================ the kit */
const CSS = `
.l2-card{box-sizing:border-box;background:#FFFFFF;border:2px solid #F0E4CB;border-radius:12px;position:relative;flex-shrink:0}
.l2-cream{background:${T.cream}}
.l2-lead{border:2.5px solid ${T.teal}}
.l2-sent{font-family:'Nunito',sans-serif;font-weight:800;font-size:19px;line-height:26px;color:${T.ink};white-space:nowrap}
.l2-big{font-family:'Nunito',sans-serif;font-weight:800;font-size:22px;line-height:28px;color:${T.ink};white-space:nowrap}
.l2-head{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:21px;color:${T.teal};white-space:nowrap}
.l2-small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:16px;color:#5E574D}
.l2-gap{display:inline-block;box-sizing:border-box;border:2px dashed ${T.coral};border-radius:6px;background:#FFFFFF;vertical-align:-5px;margin:0 1px}
.l2-chip{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:28px;padding:0 8px;border:2px solid ${T.teal};border-radius:999px;background:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:20px;color:${T.teal};white-space:nowrap;flex-shrink:0}
.l2-row{display:flex;align-items:center;gap:8px}
.l2-col{display:flex;flex-direction:column;align-items:center;gap:6px}
.l2-hl{color:${T.coral};font-weight:900;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.l2-cut{box-sizing:border-box;border:2px dashed ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.l2-teach{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:12px;line-height:15px;color:#5E574D}
`;
const card = (inner, w, h, attrs = '', style = '', cls = 'l2-card') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${typeof w === 'number' ? w + 'px' : w};height:${typeof h === 'number' ? h + 'px' : h};${style}">${inner}</div>`;
const row = (inner, gap = 8, extra = '') => `<div class="l2-row" style="gap:${gap}px;${extra}">${inner}</div>`;
const col = (inner, gap = 6, extra = '') => `<div class="l2-col" style="gap:${gap}px;${extra}">${inner}</div>`;
const head = (s, attrs = '', style = '') => `<span class="l2-head" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const small = (s, attrs = '', style = '') => `<span class="l2-small" data-dk-box${attrs ? ' ' + attrs : ''}${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const art = (s, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${s}</div>`;
/** pictures whose ink is wide and flat (the mountain: 481 x 252 of 512): drawn in a box this many times as wide, the
 *  picture covering it, so the ink stands as tall as the other pictures' (review: the mountain printed at half size) */
const WIDE = { 'camping/mountain': 1.5 };
const pic = (p, px, attrs = '', style = '') => `<img class="ws-icon" src="${src(p)}" alt="" data-l2-pic="${esc(p)}" style="width:${Math.round(px * (WIDE[p] || 1))}px;height:${px}px;display:block;object-fit:${WIDE[p] ? 'cover' : 'contain'};flex-shrink:0;${style}"${attrs ? ' ' + attrs : ''}>`;
const picBox = (p, px, attrs = '', style = '') => `<div data-dk-box style="line-height:0;flex-shrink:0">${pic(p, px, attrs, style)}</div>`;
/** two copies of a picture overlapping (the plural); `mirror` turns the second (a left and a right hand) */
const picPair = (p, px, mirror, attrs = '') => `<div data-dk-box ${attrs} style="position:relative;width:${Math.round(px * 1.55)}px;height:${px}px;flex-shrink:0;line-height:0">${pic(p, Math.round(px * 0.86), 'data-l2-plural="1"', 'position:absolute;left:0;top:0')}${pic(p, Math.round(px * 0.86), 'data-l2-plural="2"', `position:absolute;right:0;bottom:0${mirror ? ';transform:scaleX(-1)' : ''}`)}</div>`;
const gap = (w, h, attrs = '') => `<span class="l2-gap" data-dk-box${attrs ? ' ' + attrs : ''} style="width:${w}px;height:${h}px"></span>`;
const chip = (t, attrs = '') => `<span class="l2-chip" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(t)}</span>`;
/** a writing row (school ruling) of w x h */
const writeRow = (w, h = 50, attrs = '') => `<div data-dk-box data-dk-writerow="1"${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${writingRow({ w: Math.round(w), h, glyphH: Math.round(h * 0.6), xHeight: true }).svg}</div>`;
const tick = (px = 24, attrs = '') => art(A.tickBox(px), attrs);
/** a zone whose grid rows share the height the page leaves (never below minRow) */
const fillGrid = (cols, rows, minRow, gp = 10, extra = '') => `display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(${minRow}px,1fr));gap:${gp}px;width:${W}px;flex:1 1 auto;min-height:${rows * minRow + (rows - 1) * gp}px;${extra}`;
/** the teacher's page: a page of its own after the child's page (the same PDF) */
function teacherPage(title, parts) {
  const body = parts.map((x) => (x.label ? `<div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-l2-teacherlabel="1">${esc(x.label)}</div>` : '') +
    `<div data-l2-teacher="1" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 21 : 24}px;color:#4E483F${x.pre ? ';white-space:pre-line' : ''}">${esc(x.text)}</div>`).join('');
  return { title: 'Für die Lehrkraft: ' + title, bodyHtml: `<div data-l2-teacherpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:6px">${body}</div>` };
}
/** a word with the letters [from, from+len) replaced by a gap box (the rest printed) */
function gapWord(word, from, len, gw, attrs = '', cls = 'l2-sent') {
  return `<span class="${cls}">${esc(word.slice(0, from))}${gap(gw, 26, attrs)}${esc(word.slice(from + len))}</span>`;
}
/** pick n of the pool, at random */
const take = (rng, pool, n) => rng.shuffle(pool.slice()).slice(0, n);
/** split n into parts that add up to n, each between lo and hi (a seeded mix, never always even) */
function mix(rng, n, lo, hi, k) {
  for (let tries = 0; tries < 200; tries++) {
    const parts = Array.from({ length: k }, () => rng.int(lo, hi));
    const s = parts.reduce((a, b) => a + b, 0);
    if (s === n) return parts;
  }
  const base = Math.floor(n / k), out = Array.from({ length: k }, (_, i) => base + (i < n % k ? 1 : 0));
  return rng.shuffle(out);
}

/* ================================================================ G2-638 Satzarten */
const SATZ_KIND = { A: 'tell', W: 'ask', J: 'ask', E: 'call' };
MODES.satzarten = (lv, rng) => {
  const X = B.SATZ;
  const kinds = lv === 1 ? ['A', 'W'] : ['A', 'W', 'J', 'E'];
  // the symbol strip: Punkt / Fragezeichen (/ Ausrufezeichen)
  const SYM = [['tell', 'Aussagesatz', 'Punkt: Ich erzähle.'], ['ask', 'Fragesatz', 'Fragezeichen: Ich frage.'], ['call', 'Ausrufesatz', 'Ausrufezeichen: Ich rufe.']].slice(0, lv === 1 ? 2 : 3);
  const sw = Math.floor((W - (SYM.length - 1) * 12) / SYM.length);
  const strip = `<div data-l2-zone="symbols" style="display:flex;gap:12px;width:${W}px">${SYM.map(([k, name, cue]) => card(row(art(A.mouthSymbol(k, 96, 62), `data-l2-symbol="${k}"`) + `<div style="display:flex;flex-direction:column;gap:2px">${head(name)}${small(cue)}</div>`, 10), sw, 76, `data-l2-sym="${k}"`, 'padding:6px 10px;display:flex;align-items:center', 'l2-card l2-cream')).join('')}</div>`;
  const groups = rng.shuffle(X.groups.slice());
  const nG = lv === 3 ? 2 : 3;
  const used = groups.slice(0, nG);
  // the sentences of each group: level 1 statements and W-questions (each group both, the split drawn); level 2: exactly four
  // of each end mark (. ? !) over the three pictures, every mark in at least two pictures (review: a child writing ? everywhere
  // must not get two thirds right); level 3 (two pictures): each mark two or three times; a ? is a W- AND a yes-no question
  const pickGroup = (g, need) => {
    for (let t = 0; t < 400; t++) {
      const four = take(rng, g.s.filter((s) => kinds.includes(s[1])), 4);
      if (need(four)) return four;
    }
    throw new Error('satzarten: no sentence set for ' + g.id);
  };
  let sets;
  for (let t = 0; t < 400; t++) {
    sets = used.map((g) => pickGroup(g, (f) => new Set(f.map((s) => X.mark[s[1]])).size >= 2));
    const all = sets.flat().map((s) => s[1]);
    const n = (k) => all.filter((x) => x === k).length;
    if (lv === 1) { if (n('W') >= 4 && n('W') <= 8) break; }
    else {
      const marks = sets.map((f) => f.map((x) => X.mark[x[1]]));
      const m = (c) => marks.flat().filter((x) => x === c).length;
      const spread = ['.', '?', '!'].every((c) => marks.filter((f) => f.includes(c)).length >= 2);
      const ok = lv === 2 ? m('.') === 4 && m('?') === 4 && m('!') === 4 : ['.', '?', '!'].every((c) => m(c) >= 2 && m(c) <= 3);
      if (ok && spread && n('W') >= 1 && n('J') >= 1) break;
    }
  }
  const meta = { sentences: [] };
  const groupHtml = used.map((g, gi) => {
    const pics = g.pics.map((p) => pic(p, g.pics.length > 1 ? 56 : 74)).join('');
    const left = `<div data-dk-box data-l2-grouphead="${g.id}" style="display:flex;flex-direction:column;align-items:center;gap:4px;width:132px;flex-shrink:0"><div style="display:flex;justify-content:center;line-height:0">${pics}</div>${head(g.head)}</div>`;
    const rows = sets[gi].map(([s, k], i) => { meta.sentences.push(`${s}${X.mark[k]}`); return `<div class="l2-row" data-l2-item="${g.id}-${i}" data-l2-key="${X.mark[k]}" data-l2-kind="${k}" data-l2-sentence="${esc(s)}" style="gap:6px;align-items:flex-end;flex:1 1 0;min-height:40px"><span class="l2-sent" data-dk-box>${esc(s)}</span>${gap(36, 36, 'data-l2-markgap="1"')}</div>`; }).join('');
    return card(`${left}<div style="display:flex;flex-direction:column;justify-content:space-around;flex:1 1 auto;height:100%">${rows}</div>`, W, 'auto', `data-l2-group="${g.id}"`, 'display:flex;gap:12px;align-items:center;padding:6px 12px;flex:1 1 auto');
  });
  const zones = [strip, `<div data-l2-zone="groups" style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex:1 1 auto">${groupHtml.join('')}</div>`];
  if (lv === 3) {
    const g = groups[2];
    const lineW = W - 24 - 132 - 12;
    const lines = [['tell', 'Aussagesatz'], ['ask', 'Fragesatz'], ['call', 'Ausrufesatz']].map(([k, n]) => `<div style="display:flex;flex-direction:column;gap:0"><div data-dk-box style="display:flex;align-items:center;gap:6px;height:24px">${art(A.mouthSymbol(k, 36, 24))}<span class="l2-small" style="font-size:12px">${n}</span></div>${writeRow(lineW, 44, `data-l2-own="${k}"`)}</div>`).join('');
    zones.push(card(`<div data-dk-box style="display:flex;flex-direction:column;align-items:center;gap:4px;width:132px;flex-shrink:0"><div style="display:flex;justify-content:center;line-height:0">${g.pics.map((p) => pic(p, 56)).join('')}</div>${head(g.head)}</div><div style="display:flex;flex-direction:column;gap:2px">${lines}</div>`, W, 'auto', `data-l2-owngroup="${g.id}"`, 'display:flex;gap:12px;align-items:center;padding:6px 12px'));
    meta.own = g.id;
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-639 Der Begleiter */
const DEF = { m: 'der', f: 'die', n: 'das' }, INDEF = { m: 'ein', f: 'eine', n: 'ein' };
MODES.begleiter = (lv, rng) => {
  const N = B.BEGL.nouns;
  const nRows = lv === 3 ? 6 : 10;
  // every gender on the page, never always the same split
  let rows;
  for (let t = 0; t < 400; t++) {
    rows = take(rng, lv === 1 ? N : N.filter((n) => !(n[4] && n[4].l1only)), nRows);
    const g = (x) => rows.filter((r) => r[1] === x).length;
    if (lv === 3 ? (g('m') >= 1 && g('f') >= 1 && g('n') >= 1) : (g('m') >= 2 && g('f') >= 2 && g('n') >= 2)) break;
  }
  const c1 = 92, cw = Math.floor((W - c1 - 16) / 2);
  const headRow = `<div data-l2-zone="thead" style="display:grid;grid-template-columns:${c1}px ${cw}px ${cw}px;gap:8px;width:${W}px">` +
    card(head('Bild'), c1, 44, '', 'display:flex;align-items:center;justify-content:center', 'l2-card l2-cream') +
    card(`<div style="display:flex;flex-direction:column;align-items:center">${head('bestimmter Begleiter')}${small('der · die · das')}</div>`, cw, 44, 'data-l2-col="def"', 'display:flex;align-items:center;justify-content:center', 'l2-card l2-cream') +
    card(`<div style="display:flex;flex-direction:column;align-items:center">${head('unbestimmter Begleiter')}${small('ein · eine')}</div>`, cw, 44, 'data-l2-col="indef"', 'display:flex;align-items:center;justify-content:center', 'l2-card l2-cream') + '</div>';
  const meta = { rows: [] };
  const rowH = lv === 3 ? 50 : 52;
  const body = rows.map(([w, g, p], i) => {
    meta.rows.push(`${DEF[g]} ${w} / ${INDEF[g]} ${w}`);
    const defCell = lv === 1 ? `<span class="l2-big" data-dk-box data-l2-given="${esc(DEF[g] + ' ' + w)}">${esc(DEF[g] + ' ' + w)}</span>` : writeRow(cw - 20, rowH - 6, `data-l2-write="def"`);
    return `<div data-l2-item="b${i}" data-l2-word="${esc(w)}" data-l2-gender="${g}" data-l2-key="${esc(DEF[g] + ' ' + w + '|' + INDEF[g] + ' ' + w)}" style="display:grid;grid-template-columns:${c1}px ${cw}px ${cw}px;gap:8px;width:${W}px;flex:1 1 0;min-height:${rowH}px">` +
      card(pic(p, rowH - 8), c1, '100%', '', 'display:flex;align-items:center;justify-content:center') +
      card(defCell, cw, '100%', '', 'display:flex;align-items:center;justify-content:center;padding:0 8px') +
      card(writeRow(cw - 20, rowH - 6, 'data-l2-write="indef"'), cw, '100%', '', 'display:flex;align-items:center;justify-content:center;padding:0 8px') + '</div>';
  }).join('');
  const zones = [headRow, `<div data-l2-zone="table" style="display:flex;flex-direction:column;gap:6px;width:${W}px;flex:1 1 auto">${body}</div>`];
  if (lv === 3) {
    const used = new Set(rows.map((r) => r[0]));
    const texts = take(rng, N.filter((r) => !used.has(r[0])), 3);
    meta.texts = [];
    const tHtml = texts.map(([w, g, p, t], k) => {
      const [s1, s2] = t.split('. ').map((x, i) => (i === 0 ? x + '.' : x));
      const k1 = INDEF[g], k2 = DEF[g][0].toUpperCase() + DEF[g].slice(1);
      meta.texts.push(`${t.replace('___', k1).replace('___', k2)}`);
      const sent = (s, gw, attrs, label) => { const [a, b] = s.split('___'); return `<span style="display:inline-flex;flex-direction:column;align-items:center"><span class="l2-sent">${esc(a)}${gap(gw, 30, attrs)}${esc(b)}</span></span>`; };
      const line1 = sent(s1, 74, `data-l2-gapkey="${k1}" data-l2-gapkind="indef"`), line2 = sent(s2, 74, `data-l2-gapkey="${k2}" data-l2-gapkind="def"`);
      return card(row(pic(p, 62) + `<div style="display:flex;flex-direction:column;gap:6px">${row(line1, 4, 'flex-wrap:wrap')}${row(line2, 4)}</div>`, 14), W, 'auto', `data-l2-text="${k}" data-l2-word="${esc(w)}" data-l2-gender="${g}"`, 'padding:6px 12px;display:flex;align-items:center');
    }).join('');
    zones.push(`<div data-l2-zone="texts" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${row(chip('ein') + chip('eine') + `<span class="l2-small" style="margin:0 6px">dann</span>` + chip('der') + chip('die') + chip('das'), 6, 'justify-content:center')}${tHtml}</div>`);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-642 Richtig abschreiben */
const STEPS = [['lesen', 'lesen'], ['merken', 'merken'], ['abdecken', 'abdecken'], ['aufschreiben', 'aufschreiben'], ['vergleichen', 'vergleichen']];
/** the fold line between the models and the lines: «Hier knicken», the models are folded under (abdecken) */
const fold = () => `<div data-l2-fold="1" style="align-self:stretch;width:0;border-left:2px dashed ${T.inkSoft};flex-shrink:0;margin:0 1px"></div>`;
const foldHead = (x) => `<div data-l2-zone="foldhead" style="width:${W}px;height:16px;position:relative"><span class="l2-small" data-dk-box data-l2-foldlabel="1" style="position:absolute;left:${x}px;transform:translateX(-50%);top:0;font-size:12px;line-height:16px;color:${T.inkSoft};white-space:nowrap">Hier knicken</span></div>`;
/** ruling rows a Stufe-3 sentence needs: a line of the Klasse-2 Lineatur holds about 34 letters of joined hand */
const abschrRows = (s) => (s.length > 34 ? 2 : 1);
const ABSCHR_ROWS = 8;
function abschrUnits(text, lv) {
  const sents = text.sentences;
  // level 3: whole sentences from the start of the text, as long as their ruling rows fit (eight rows)
  if (lv === 3) { const out = []; let rows = 0; for (const s0 of sents) { const s = s0.replace(/ \| /g, ' '); if (rows + abschrRows(s) > ABSCHR_ROWS) break; out.push(s); rows += abschrRows(s); } return out; }
  const groups = [], words = [];
  for (const s of sents) { for (const g of s.split(' | ')) { groups.push(g); for (const w of g.split(' ')) words.push(w); } }
  if (lv === 2) { const out = []; let n = 0; for (const s of sents) { const gs = s.split(' | '); if (out.length + gs.length > 14) break; out.push(...gs); n += gs.length; } return out; }
  // level 1: whole sentences until 14 words (never more: every word gets a line long enough to write it)
  const out = [];
  for (const s of sents) { const ws = s.replace(/ \| /g, ' ').split(' '); if (out.length && out.length + ws.length > 14) break; out.push(...ws); }
  return out;
}
MODES.abschreiben = (lv, rng, ctx) => {
  const texts = B.ABSCHR;
  const tx = texts[(Math.max(1, Number(ctx.variant) || 1) - 1) % texts.length];
  const units = abschrUnits(tx, lv);
  const stepW = Math.floor((W - 4 * 8) / 5);
  const strip = `<div data-l2-zone="steps" style="display:flex;gap:8px;width:${W}px">${STEPS.map(([k, n], i) => card(row(art(A.stepIcon(k, 36), `data-l2-stepicon="${k}"`) + `<div style="display:flex;flex-direction:column"><span class="l2-head" style="font-size:19px;line-height:21px">${i + 1}</span><span class="l2-small" style="font-size:12px">${n}</span></div>`, 5), stepW, 56, `data-l2-stepcard="${k}"`, 'padding:4px 5px;display:flex;align-items:center', 'l2-card l2-cream')).join('')}</div>`;
  const title = `<div data-l2-zone="title" style="width:${W}px;display:flex;justify-content:center">${head(tx.title, 'data-l2-texttitle="1"', 'font-size:20px;line-height:24px')}</div>`;
  // the dative after "von": von 28 Wörtern, von 14 Wortgruppen, von 8 Sätzen
  const NAME = { 1: ['Wörtern', 'Wort'], 2: ['Wortgruppen', 'Wortgruppe'], 3: ['Sätzen', 'Satz'] }[lv];
  let body;
  if (lv === 1) {
    // one column: the word on its card, the fold line, then a line of about 105 mm
    body = foldHead(18 + 8 + 170 + 8 + 2) + `<div data-l2-zone="units" style="display:flex;flex-direction:column;gap:0;width:${W}px;flex:1 1 auto">${units.map((u, i) => `<div data-l2-unit="${i}" data-l2-copy="${esc(u)}" style="display:flex;align-items:center;gap:8px;width:${W}px;flex:1 1 0;min-height:40px"><span class="l2-small" style="width:18px;text-align:right;flex-shrink:0">${i + 1}</span>${card(`<span class="l2-sent">${esc(u)}</span>`, 170, 36, '', 'display:flex;align-items:center;justify-content:center;flex-shrink:0', 'l2-card l2-cream')}${fold()}${writeRow(W - 18 - 170 - 34 - 32 - 10, units.length > 12 ? 36 : 44)}${tick(24)}</div>`).join('')}</div>`;
  } else if (lv === 2) {
    body = foldHead(18 + 8 + 250 + 8 + 2) + `<div data-l2-zone="units" style="display:flex;flex-direction:column;gap:0;width:${W}px;flex:1 1 auto">${units.map((u, i) => `<div data-l2-unit="${i}" data-l2-copy="${esc(u)}" style="display:flex;align-items:center;gap:8px;width:${W}px;flex:1 1 0;min-height:40px"><span class="l2-small" style="width:18px;text-align:right;flex-shrink:0">${i + 1}</span>${card(`<span class="l2-sent">${esc(u)}</span>`, 250, 36, '', 'display:flex;align-items:center;padding-left:10px;flex-shrink:0', 'l2-card l2-cream')}${fold()}${writeRow(W - 18 - 250 - 34 - 32 - 10, units.length > 12 ? 36 : 44)}${tick(24)}</div>`).join('')}</div>`;
  } else {
    // the sentences in a box at the top (abdecken: the box is covered), the lines below: the Schreibschrift Lineatur of
    // G2-640 (four lines, shaded Mittelband, VA, the Klasse-2 floor X = 14), with room for the descenders
    const geom = SR.rulingGeometry({ unit: 'de-va', kind: 'lin4', X: 14 });
    const box = card(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;width:100%">${units.map((u, i) => `<div data-dk-box style="display:flex;gap:6px"><span class="l2-small" style="width:14px;text-align:right;flex-shrink:0;font-size:13px;line-height:19px">${i + 1}</span><span class="l2-sent" style="font-size:14px;line-height:19px;white-space:normal">${esc(u)}</span></div>`).join('')}</div>`, W, 'auto', 'data-l2-textbox="1" data-l2-zone="textbox"', 'padding:6px 12px', 'l2-card l2-cream');
    const RW = W - 18 - 6 - 6 - 30;
    const ruling = () => `<div data-dk-box data-l2-ruling="lin4" style="position:relative;width:${RW}px;height:${geom.rowH}px;flex-shrink:0">${SR.schoolRuling({ kind: 'lin4', w: RW, geom, marginX: 12 })}</div>`;
    const rows = units.map((u, i) => `<div data-l2-unit="${i}" data-l2-copy="${esc(u)}" data-l2-rows="${abschrRows(u)}" style="display:flex;align-items:flex-end;gap:6px;width:${W}px"><span class="l2-small" style="width:18px;text-align:right;flex-shrink:0;align-self:flex-start;padding-top:${Math.round(geom.yB - 16)}px">${i + 1}</span><div style="display:flex;flex-direction:column;gap:2px">${Array.from({ length: abschrRows(u) }, ruling).join('')}</div><div style="padding-bottom:${Math.round(geom.rowH - geom.yB)}px">${tick(24)}</div></div>`).join('');
    body = box + `<div data-l2-zone="units" style="display:flex;flex-direction:column;justify-content:space-evenly;gap:4px;width:${W}px;flex:1 1 auto">${rows}</div>`;
  }
  const count = `<div data-l2-zone="count" style="width:${W}px;display:flex;align-items:center;gap:10px;justify-content:flex-end">${head('Ohne Fehler abgeschrieben:')}${gap(52, 34, 'data-l2-countbox="1"')}<span class="l2-head" data-dk-box>von ${units.length} ${NAME[0]}</span></div>`;
  return { html: strip + title + body + count, meta: { text: tx.title, units } };
};

/* ================================================================ G2-643 Verlängern */
MODES.verlaengern = (lv, rng) => {
  const X = B.VERL;
  const [mw, ml] = X.model;
  const merk = card(row(pic('pets/dog', 64) + `<span class="l2-big">Hun</span>${gap(30, 30)}` + `<span class="l2-big" style="color:${T.inkSoft}">?</span>` + art(A.arrowRight(56, 24)) +
    `<div style="display:flex;flex-direction:column;gap:2px"><span class="l2-head">Verlängern: Mach das Wort länger!</span><span class="l2-small">${esc(ml)}: Jetzt höre ich ein d. Also schreibe ich ${esc(mw)} mit d.</span></div>`, 10), W, 'auto', 'data-l2-merk="verl"', 'padding:6px 12px;display:flex;align-items:center', 'l2-card l2-cream l2-lead');
  const pool = X.items.filter((it) => it[0] !== mw);
  const dt = pool.filter((it) => 'dt'.includes(it[2]));
  const other = pool.filter((it) => !'dt'.includes(it[2]));
  let items;
  if (lv === 1) {
    for (let t = 0; t < 400; t++) { items = take(rng, dt, 9); const d = items.filter((x) => x[2] === 'd').length; if (d >= 3 && d <= 6) break; }
  } else if (lv === 2) {
    const nOther = Math.min(other.length, rng.int(3, 4));
    let o; for (let t = 0; t < 400; t++) { o = take(rng, other, nOther); if (o.some((x) => x[2] === 'g')) break; }
    items = rng.shuffle(o.concat(take(rng, dt, 9 - nOther)));
  } else items = rng.shuffle(take(rng, other, 2).concat(take(rng, dt, 4)));
  const meta = { items: items.map((it) => `${it[0]}:${it[2]}`) };
  const cols = 3, cw = Math.floor((W - (cols - 1) * 10) / cols);
  const px = lv === 3 ? 54 : lv === 2 ? 64 : 78;
  const cardsHtml = items.map((it, i) => {
    const [w, p, k, long] = it;
    return card(`<div class="l2-col" style="gap:4px;width:100%">${pic(p, px)}${gapWord(w, w.length - 1, 1, 28, `data-l2-gapkey="${k}"`)}${writeRow(cw - 14, 42, 'data-l2-long="1"')}</div>`, cw, 'auto', `data-l2-item="v${i}" data-l2-word="${esc(w)}" data-l2-key="${k}" data-l2-long="${esc(long)}"`, 'padding:4px 6px;display:flex;align-items:center;justify-content:center');
  }).join('');
  const rowsN = Math.ceil(items.length / cols);
  const zones = [merk, `<div data-l2-zone="items" style="${fillGrid(cols, rowsN, px + 82, 10)}${lv === 3 ? ';flex:0 0 auto' : ''}">${cardsHtml}</div>`];
  if (lv >= 2) {
    let ws;
    // Stufe 2: two verbs, one with p (er pum_t, sie hu_t); Stufe 3: six words, two to four verbs, at least one p
    if (lv === 2) { const pv = X.words.filter((x) => x[1] === 'p'), bv = X.words.filter((x) => x[3] === 'verb' && x[1] !== 'p'); ws = rng.shuffle(take(rng, pv, 1).concat(take(rng, bv, 1))); }
    else for (let t = 0; t < 400; t++) { ws = take(rng, X.words, 6); const v = ws.filter((x) => x[3] === 'verb').length; if (v >= 2 && v <= 4 && ws.some((x) => x[1] === 'p')) break; }
    meta.words = ws.map((x) => `${x[0]}:${x[1]}`);
    // a word without a picture: the gap word, an arrow, and the longer form written into its frame (die ___ Uhr, wir ___)
    const wHtml = ws.map(([shown, k, long, kind], i) => {
      const at = shown.indexOf('_');
      const frame = kind === 'adj' ? long.replace(/^(\S+) \S+ (.*)$/, '$1 ___ $2') : 'wir ___';
      const [fa, fb] = frame.split('___');
      return `<div data-l2-item="w${i}" data-l2-key="${k}" data-l2-long="${esc(long)}" data-l2-word="${esc(shown)}" style="display:flex;align-items:flex-end;gap:8px;width:${W}px;flex:1 1 0;min-height:44px">` +
        `<span class="l2-sent" data-dk-box style="width:150px">${esc(shown.slice(0, at))}${gap(28, 28, `data-l2-gapkey="${k}"`)}${esc(shown.slice(at + 1))}</span>` + art(A.arrowRight(40, 18)) +
        `<span class="l2-sent" data-dk-box>${esc(fa.trim())}</span>` + writeRow(200, 46) + (fb.trim() ? `<span class="l2-sent" data-dk-box>${esc(fb.trim())}</span>` : '') + '</div>';
    }).join('');
    zones.push(`<div data-l2-zone="words" style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto">${head('Ohne Bild: Mach das Wort länger.')}${wHtml}</div>`);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-644 Ableiten */
MODES.ableiten = (lv, rng) => {
  const X = B.ABL;
  const merk = card(row(`<span class="l2-big">a</span>` + art(A.arrowRight(30, 16)) + `<span class="l2-big">ä</span>` + `<span class="l2-sent" style="margin:0 10px">und</span>` + `<span class="l2-big">au</span>` + art(A.arrowRight(30, 16)) + `<span class="l2-big">äu</span>` +
    `<div style="display:flex;flex-direction:column;margin-left:12px">${head('Ableiten: Such ein verwandtes Wort!')}${small('Äste kommt von Ast. Läufer kommt von laufen.')}</div>`, 6), W, 'auto', 'data-l2-merk="abl"', 'padding:6px 12px;display:flex;align-items:center', 'l2-card l2-cream l2-lead');
  const pool = lv === 1 ? X.bridges.filter((b) => b[3] === 'ä') : X.bridges;
  const nB = lv === 3 ? 4 : lv === 2 ? 6 : 8;
  let br;
  for (let t = 0; t < 400; t++) { br = take(rng, pool, nB); const au = br.filter((b) => b[3] === 'äu').length; if (lv === 1 || (au >= 2 && au <= nB - 2)) break; }
  const meta = { bridges: br.map((b) => `${b[0]}→${b[2]}:${b[3]}`) };
  const cw = Math.floor((W - 10) / 2);
  const bHtml = br.map(([base, p, plural, k], i) => {
    const at = plural.indexOf(k);
    const left = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${picBox(p, lv === 1 ? 70 : 62)}${writeRow(104, 40, 'data-l2-base="1"')}</div>`;
    const right = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${picPair(p, lv === 1 ? 64 : 56, base === 'Hand')}${gapWord(plural, at, k.length, 38, `data-l2-gapkey="${k}"`)}</div>`;
    return card(row(left + `<div style="display:flex;align-items:flex-end;align-self:stretch;padding-bottom:20px">${art(A.bridge(72, 40))}</div>` + right, 6, 'justify-content:space-between;width:100%'), cw, 'auto', `data-l2-item="a${i}" data-l2-word="${esc(plural)}" data-l2-base="${esc(base)}" data-l2-key="${k}"`, 'padding:6px 10px;display:flex;align-items:center');
  }).join('');
  const zones = [merk, `<div data-l2-zone="bridges" style="${fillGrid(2, Math.ceil(nB / 2), 108, 10)}">${bHtml}</div>`];
  if (lv >= 2) {
    const n = lv === 2 ? 6 : 8;
    let ws;
    // a decision word is related to the page when it or its relative sits inside a bridge word (Räder in Fahrräder, Hand)
    const onPage = br.flatMap((b) => [b[0], b[2]]).map((w) => w.toLowerCase());
    const inside = (w) => !!w && onPage.some((p) => p.includes(w.toLowerCase()) || w.toLowerCase().includes(p));
    const free = X.decide.filter((x) => !inside(x[0]) && !inside(x[2]));
    for (let t = 0; t < 400; t++) { ws = take(rng, free, n); const rel = ws.filter((x) => x[2]).length; if (rel >= 2 && rel <= n - 2) break; }
    meta.decide = ws.map((x) => `${x[0]}:${x[1]}:${x[2] || '-'}`);
    const dw = Math.floor((W - 10) / 2);
    const dHtml = ws.map(([w, k, rel], i) => {
      let shown;
      if (lv === 2) shown = `<span class="l2-sent" style="width:96px">${esc(w)}</span>`;
      else { const L = k.length, at = w.toLowerCase().indexOf(k); shown = `<span class="l2-sent" style="width:110px">${esc(w.slice(0, at))}${gap(38, 26, `data-l2-gapkey="${k}"`)}${esc(w.slice(at + L))}</span>`; }
      return card(row(shown + art(A.arrowRight(30, 16)) + writeRow(dw - 110 - 30 - 46, 40, 'data-l2-rel="1"'), 6), dw, 'auto', `data-l2-item="d${i}" data-l2-word="${esc(w)}" data-l2-key="${k}" data-l2-rel="${esc(rel || '-')}"`, 'padding:2px 8px;display:flex;align-items:center');
    }).join('');
    zones.push(`<div data-l2-zone="decide" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head(lv === 2 ? 'Gibt es ein verwandtes Wort mit a oder au? Schreibe es auf. Wenn nicht, mach einen Strich.' : 'e oder ä? eu oder äu? Schreib das verwandte Wort dazu. Wenn es keins gibt, mach einen Strich.', '', 'white-space:normal')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px">${dHtml}</div></div>`);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ the vowel mark under a letter */
/**
 * a word built of segments in one flex row; a segment { t, under } puts `under` (a printed dot or line, or the box the
 * child marks in) under its letters; { gap } is a gap box. The letters stay on one baseline (one font, one line height).
 */
function underWord(segs, cls = 'l2-big', attrs = '') {
  // the mark hangs under its letters without widening them (absolutely placed), so the word keeps its letter spacing
  return `<span data-dk-box ${attrs} style="display:inline-flex;align-items:flex-start;flex-shrink:0;padding-bottom:19px;padding-left:6px">` + segs.map((sg) => {
    if (sg.gap) return sg.gap;
    if (sg.under) return `<span style="position:relative;display:inline-block"><span class="${cls}">${esc(sg.t)}</span><span data-l2-under="1" style="position:absolute;left:50%;top:100%;transform:translateX(-50%);line-height:0;margin-top:1px">${sg.under}</span></span>`;
    return `<span class="${cls}">${esc(sg.t)}</span>`;
  }).join('') + '</span>';
}

/* ================================================================ G2-645 Doppelte Mitlaute */
/** a two-syllable word with its gap after the first vowel (one box for one or two consonants) and the box under the
 *  first vowel where the child sets a dot (short) or a line (long). No Silbenbögen are printed: where the second arc
 *  starts would show whether one consonant or two is missing (the child speaks the syllables). */
function doppWord(w, syl, cons) {
  const [s1] = syl.split('-');
  const vi = s1.search(/[aeiouäöüAEIOUÄÖÜ]/);
  return underWord([{ t: w.slice(0, vi) }, { t: w[vi], under: A.markBox(16) }, { gap: gap(40, 30, `data-l2-gapkey="${cons}"`) }, { t: w.slice(vi + 1 + cons.length) }].filter((x) => x.gap || x.t), 'l2-big', 'data-l2-gapword="1"');
}
MODES.doppel = (lv, rng) => {
  const X = B.DOPP;
  const merk = card(row(`<div style="display:flex;flex-direction:column;gap:4px;align-items:center">` +
    underWord([{ t: 'R' }, { t: 'i', under: A.vowelMark('short') }, { t: 't-ter' }]) + small('kurz: ein Punkt') + `</div>` +
    `<div style="flex:1 1 auto;display:flex;flex-direction:column;gap:2px;padding:0 8px">${head('Kurzer Selbstlaut, und du hörst nur einen Mitlaut: Du schreibst ihn doppelt (Rit-ter).', '', 'white-space:normal;font-size:15px;line-height:19px')}${head('Langer Selbstlaut: ein Mitlaut (Na-se).', '', 'font-size:15px;line-height:19px')}${small('Sprich das Wort in Silben. Ist der erste Selbstlaut oder Umlaut kurz oder lang?')}</div>` +
    `<div style="display:flex;flex-direction:column;gap:4px;align-items:center">` + underWord([{ t: 'N' }, { t: 'a', under: A.vowelMark('long') }, { t: '-se' }]) + small('lang: ein Strich') + `</div>`, 10), W, 'auto', 'data-l2-merk="dopp"', 'padding:6px 12px;display:flex;align-items:center', 'l2-card l2-cream l2-lead');
  const two = X.two, dbl = two.filter((x) => x[3].length === 2), sgl = two.filter((x) => x[3].length === 1);
  const meta = {};
  const zones = [merk];
  if (lv <= 2) {
    const n2 = lv === 1 ? 12 : 8;
    const nd = rng.int(Math.floor(n2 / 2) - 2, Math.ceil(n2 / 2) + 2);
    const items = rng.shuffle(take(rng, dbl, nd).concat(take(rng, sgl, n2 - nd)));
    let ones = [];
    if (lv === 2) { const od = X.one.filter((x) => x[2].length === 2), os = X.one.filter((x) => x[2].length === 1); const k = rng.int(1, 3); ones = rng.shuffle(take(rng, od, k).concat(take(rng, os, 4 - k))); }
    meta.items = items.map((x) => `${x[0]}:${x[3]}`).concat(ones.map((x) => `${x[0]}:${x[2]}`));
    const cw = Math.floor((W - 30) / 4);
    const iHtml = items.map(([w, p, syl, cons], i) => card(`<div class="l2-col" style="gap:4px">${pic(p, lv === 1 ? 84 : 72)}${doppWord(w, syl, cons)}</div>`, cw, 'auto', `data-l2-item="d${i}" data-l2-word="${esc(w)}" data-l2-key="${cons}" data-l2-syl="${esc(syl)}" data-l2-vowel="${cons.length === 2 ? 'short' : 'long'}"`, 'padding:6px 4px;display:flex;align-items:center;justify-content:center')).join('');
    zones.push(`<div data-l2-zone="items" style="${fillGrid(4, Math.ceil(items.length / 4), lv === 1 ? 150 : 132, 10)}">${iHtml}</div>`);
    if (lv === 2) {
      const ow = Math.floor((W - 10) / 2);
      const oHtml = ones.map(([w, p, cons, long], i) => card(row(pic(p, 54) + `<div style="display:flex;flex-direction:column;gap:2px">${gapWord(w, w.length - cons.length, cons.length, 40, `data-l2-gapkey="${cons}"`, 'l2-big')}</div>` + art(A.arrowRight(30, 16)) + writeRow(ow - 54 - 120 - 30 - 40, 42, 'data-l2-long="1"'), 8), ow, 'auto', `data-l2-item="o${i}" data-l2-word="${esc(w)}" data-l2-key="${cons}" data-l2-long="${esc(long)}"`, 'padding:4px 8px;display:flex;align-items:center')).join('');
      zones.push(`<div data-l2-zone="ones" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head('Einsilber: Mach das Wort länger. Dann hörst du, ob der Selbstlaut kurz oder lang ist.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px">${oHtml}</div></div>`);
    }
    return { html: zones.join(''), meta };
  }
  // level 3: a dictation of twelve words (the teacher's page), the child writes each into its column
  const nd = rng.int(5, 7);
  const words = rng.shuffle(take(rng, X.dictate.filter((x) => x[1] === 2), nd).concat(take(rng, X.dictate.filter((x) => x[1] === 1), 12 - nd)));
  meta.dictate = words.map((x) => `${x[0]}:${x[1]}`);
  const colW = Math.floor((W - 12) / 2);
  const colHtml = (k, label, mark) => card(`<div style="display:flex;flex-direction:column;gap:4px;align-items:center;width:100%">${row(art(A.vowelMark(mark, 18)) + head(label), 8)}${Array.from({ length: 8 }, () => writeRow(colW - 24, 54, `data-l2-dictcol="${k}"`)).join('')}</div>`, colW, '100%', `data-l2-col="${k}"`, 'padding:6px 10px;display:flex', 'l2-card');
  zones.push(`<div data-l2-zone="dictation" style="display:flex;gap:12px;width:${W}px;flex:1 1 auto">${colHtml(1, 'ein Mitlaut', 'long')}${colHtml(2, 'zwei gleiche Mitlaute', 'short')}</div>`);
  const extraPages = [teacherPage('Doppelte Mitlaute: Diktat', [
    { label: 'So geht es', text: 'Lesen Sie jedes Wort zweimal deutlich vor, gern in einem kurzen Satz. Die Kinder sprechen das Wort in Silben, hören auf den ersten Selbstlaut und schreiben das Wort in die passende Spalte: kurzer Selbstlaut mit zwei gleichen Mitlauten, langer Selbstlaut mit einem Mitlaut.', small: true },
    { label: 'Die Wörter zum Diktieren', text: words.map((x, i) => `${i + 1}. ${x[0]}`).join('   '), pre: false },
    { label: 'Lösungen', text: 'Zwei gleiche Mitlaute: ' + words.filter((x) => x[1] === 2).map((x) => x[0]).join(', ') + '. Ein Mitlaut: ' + words.filter((x) => x[1] === 1).map((x) => x[0]).join(', ') + '.', small: true }])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-646 ck und tz */
MODES.cktz = (lv, rng) => {
  const X = B.CKTZ;
  const fam = (k) => (k === 'ck' || k === 'k' ? 'k' : 'z');
  const lines = lv === 1 ? ['Nach einem kurzen Selbstlaut schreibst du ck: De-cke, Zu-cker.', 'Nach l, n, r, nach au, ei, eu und nach einem langen Selbstlaut: nie ck, nur k: On-kel, Pau-ke.']
    : lv === 2 ? ['Nach einem kurzen Selbstlaut schreibst du tz: Hit-ze, Tat-ze.', 'Nach l, n, r, nach au, ei, eu und nach einem langen Selbstlaut: nie tz, nur z: Holz, Wei-zen.']
      : ['Nach einem kurzen Selbstlaut: ck oder tz (De-cke, Hit-ze).', 'Nach l, n, r, nach au, ei, eu und nach einem langen Selbstlaut: nie ck und nie tz (On-kel, Holz).'];
  const merk = card(`<div style="display:flex;flex-direction:column;gap:3px">${head('Merke:')}${lines.map((l) => small(l, '', 'font-size:14px;line-height:18px;white-space:normal')).join('')}</div>`, W, 'auto', 'data-l2-merk="cktz"', 'padding:6px 12px', 'l2-card l2-cream l2-lead');
  const pool = (k) => X.items.filter((x) => x[2] === k);
  let items;
  if (lv === 1) { const nk = rng.int(3, 5); items = rng.shuffle(take(rng, pool('ck'), 10 - nk).concat(take(rng, pool('k'), nk))); }
  else if (lv === 2) { const nz = rng.int(3, 5); items = rng.shuffle(take(rng, pool('tz'), 8 - nz).concat(take(rng, pool('z'), nz))); }
  else { const parts = mix(rng, 8, 1, 3, 4); items = rng.shuffle(take(rng, pool('ck'), parts[0]).concat(take(rng, pool('k'), parts[1]), take(rng, pool('tz'), parts[2]), take(rng, pool('z'), parts[3]))); }
  const meta = { items: items.map((x) => `${x[0]}:${x[2]}`) };
  const cols = lv === 1 ? 5 : 4, cw = Math.floor((W - (cols - 1) * 10) / cols);
  const iHtml = items.map(([w, p, k], i) => {
    const at = w.toLowerCase().search(k === 'ck' || k === 'tz' ? k : (k === 'k' ? /k(?!.*k)/ : /z(?!.*z)/));
    const L = k.length;
    const chips = rng.shuffle(fam(k) === 'k' ? ['ck', 'k'] : ['tz', 'z']);
    return card(`<div class="l2-col" style="gap:5px">${pic(p, lv === 1 ? 70 : 76)}${gapWord(w, at, L, 34, `data-l2-gapkey="${k}"`)}${row(chips.map((c) => chip(c, `data-l2-opt="${c}" data-l2-right="${c === k ? 1 : 0}"`)).join(''), 8)}</div>`, cw, 'auto', `data-l2-item="c${i}" data-l2-word="${esc(w)}" data-l2-key="${k}"`, 'padding:6px 4px;display:flex;align-items:center;justify-content:center');
  }).join('');
  const zones = [merk, `<div data-l2-zone="items" style="${fillGrid(cols, Math.ceil(items.length / cols), lv === 3 ? 140 : 160, 10)}">${iHtml}</div>`];
  if (lv === 3) {
    const used = new Set(items.map((x) => x[0]));
    let ss;
    for (let t = 0; t < 400; t++) { ss = take(rng, X.sentences.filter((s) => !used.has(s[1])), 3); if (new Set(ss.map((s) => fam(s[2]))).size === 2) break; }
    meta.sentences = ss.map((s) => `${s[1]}:${s[2]}`);
    zones.push(`<div data-l2-zone="sentences" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${ss.map(([s, w, k], i) => { const [a, b] = s.split('__'); const chips = rng.shuffle(fam(k) === 'k' ? ['ck', 'k'] : ['tz', 'z']); return card(row(`<span class="l2-sent">${esc(a)}${gap(34, 28, `data-l2-gapkey="${k}"`)}${esc(b)}</span>` + `<div style="flex:1 1 auto"></div>` + row(chips.map((c) => chip(c, `data-l2-opt="${c}" data-l2-right="${c === k ? 1 : 0}"`)).join(''), 8), 8, 'width:100%'), W, 'auto', `data-l2-item="s${i}" data-l2-word="${esc(w)}" data-l2-key="${k}"`, 'padding:6px 12px;display:flex;align-items:center'); }).join('')}</div>`);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-647 Langes i: ie */
MODES.ie = (lv, rng) => {
  const X = B.IE;
  const merk = card(row(underWord([{ t: 'W' }, { t: 'ie', under: A.vowelMark('long', 22) }, { t: '-se' }]) +
    `<div style="display:flex;flex-direction:column;gap:2px;margin-left:14px">${head('Hörst du am Ende einer Silbe ein langes i, schreibst du meistens ie.')}${small('Manche Wörter schreibt man mit langem i, aber ohne e. Das sind Merkwörter.')}</div>` + art(A.heart(30)), 6), W, 'auto', 'data-l2-merk="ie"', 'padding:6px 12px;display:flex;align-items:center', 'l2-card l2-cream l2-lead');
  const meta = {};
  if (lv === 1) {
    const items = take(rng, X.long, 6);
    meta.items = items.map((x) => x[0]);
    const cw = Math.floor((W - 10) / 2);
    const iHtml = items.map(([w, p], i) => { const at = w.indexOf('ie'); return card(row(pic(p, 78) + `<div style="display:flex;flex-direction:column;gap:6px">${gapWord(w, at, 2, 38, 'data-l2-gapkey="ie"', 'l2-big')}${writeRow(cw - 78 - 40, 46, 'data-l2-whole="1"')}</div>`, 10), cw, 'auto', `data-l2-item="i${i}" data-l2-word="${esc(w)}" data-l2-key="ie"`, 'padding:6px 10px;display:flex;align-items:center'); }).join('');
    return { html: merk + `<div data-l2-zone="items" style="${fillGrid(2, 3, 150, 10)}">${iHtml}</div>`, meta };
  }
  // levels 2-3: numbered pictures to sort into: langes i (ie) / kurzes i / Merkwörter (heart)
  const nPic = lv === 2 ? 12 : 9;
  const nM = lv === 2 ? 2 : rng.int(1, 2);
  const nL = rng.int(Math.floor((nPic - nM) / 2) - 1, Math.ceil((nPic - nM) / 2) + 1);
  const longPool = lv === 3 ? X.long.filter((x) => !(x[3] && x[3].notL3)) : X.long;
  const pics = rng.shuffle(take(rng, longPool, nL).map((x) => [x[0], x[1], 'ie']).concat(take(rng, X.short, nPic - nM - nL).map((x) => [x[0], x[1], 'i']), take(rng, X.merk, nM).map((x) => [x[0], x[1], 'merk'])));
  meta.items = pics.map((x) => `${x[0]}:${x[2]}`);
  const cols = lv === 2 ? 6 : 9, cw = Math.floor((W - (cols - 1) * 8) / cols);
  const pHtml = pics.map(([w, p, k], i) => card(`<div class="l2-col" style="gap:2px"><span class="l2-head" style="font-size:15px;line-height:18px">${i + 1}</span>${pic(p, lv === 2 ? 86 : 56)}</div>`, cw, 'auto', `data-l2-item="p${i}" data-l2-word="${esc(w)}" data-l2-key="${k}"`, 'padding:4px;display:flex;align-items:center;justify-content:center')).join('');
  const colW = Math.floor((W - 20) / 3);
  const nLines = lv === 2 ? 7 : 5;
  const sortCol = (k, label, icon) => card(`<div style="display:flex;flex-direction:column;gap:2px;align-items:center;width:100%">${row((icon || '') + head(label), 6)}${Array.from({ length: k === 'merk' ? (lv === 2 ? 3 : 2) : nLines }, () => writeRow(colW - 20, 46, `data-l2-sortcol="${k}"`)).join('')}</div>`, colW, 'auto', `data-l2-col="${k}"`, 'padding:4px 8px', 'l2-card');
  const zones = [merk, `<div data-l2-zone="pictures" style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:8px;width:${W}px">${pHtml}</div>`,
    `<div data-l2-zone="sort" style="display:flex;gap:10px;width:${W}px;align-items:flex-start">${sortCol('ie', 'langes i: ie', art(A.vowelMark('long', 16)))}${sortCol('i', 'kurzes i', art(A.vowelMark('short', 16)))}${sortCol('merk', 'Merkwörter', art(A.heart(22)))}</div>`];
  if (lv === 3) {
    let ss;
    for (let t = 0; t < 400; t++) { ss = take(rng, X.sentences, 4); const n = ss.filter((s) => s[2] === 'ie').length; if (n >= 1 && n <= 3) break; }
    meta.sentences = ss.map((s) => `${s[1]}:${s[2]}`);
    zones.push(`<div data-l2-zone="sentences" style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;width:${W}px">${ss.map(([s, w, k], i) => { const [a, b] = s.split('__'); return card(row(`<span class="l2-sent">${esc(a)}${gap(38, 28, `data-l2-gapkey="${k}"`)}${esc(b)}</span>`, 4) + row(rng.shuffle(['ie', 'i']).map((c) => chip(c, `data-l2-opt="${c}" data-l2-right="${c === k ? 1 : 0}"`)).join(''), 6), Math.floor((W - 10) / 2), 'auto', `data-l2-item="s${i}" data-l2-word="${esc(w)}" data-l2-key="${k}"`, 'padding:4px 8px;display:flex;flex-direction:column;align-items:flex-start;gap:4px'); }).join('')}</div>`);
  }
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-648 Merkwörter mit h */
/** the word with its h in colour, bold and underlined (a grey copy still shows it) */
const hWord = (w, cls = 'l2-big') => { const at = w.toLowerCase().indexOf('h', /^h/i.test(w) ? 1 : 0); return `<span class="${cls}" data-l2-hword="${esc(w)}">${esc(w.slice(0, at))}<span class="l2-hl">${esc(w[at])}</span>${esc(w.slice(at + 1))}</span>`; };
MODES.dehnungsh = (lv, rng) => {
  const X = B.DEHN;
  const nC = lv === 1 ? 5 : lv === 2 ? 10 : 6;
  const cards = take(rng, X.cards, nC);
  const meta = { cards: cards.map((c) => c[0]) };
  const cols = lv === 3 ? 6 : 5, cw = Math.floor((W - (cols - 1) * 8) / cols);
  const cut = `<div data-l2-zone="cutline" style="display:flex;align-items:center;gap:6px;width:${W}px;height:16px">${art(A.scissors())}<div style="flex:1 1 auto;border-top:2px dashed ${T.grid}"></div><span class="l2-small">Ausschneiden für die Wörterkiste</span></div>`;
  const cardH = lv === 2 ? 122 : lv === 3 ? 118 : 150;
  const cHtml = cards.map(([w, p], i) => `<div class="l2-cut" data-dk-box data-l2-card="${esc(w)}" style="width:${cw}px;height:${cardH}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px">${pic(p, cardH - 50)}${hWord(w)}</div>`).join('');
  const zones = [cut, `<div data-l2-zone="cards" style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:8px;width:${W}px">${cHtml}</div>`];
  const practice = (ws, label) => {
    const rowsHtml = ws.map((w, i) => `<div data-l2-practice="${esc(w)}" style="display:flex;align-items:center;gap:8px;width:${W}px;flex:1 1 0;min-height:44px">${card(hWord(w, 'l2-sent'), 120, 38, '', 'display:flex;align-items:center;justify-content:center', 'l2-card l2-cream')}${writeRow(W - 120 - 40 - 16, 46)}${tick(24)}</div>`).join('');
    return `<div data-l2-zone="practice" style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto">${head(label, '', 'white-space:normal')}${rowsHtml}</div>`;
  };
  const STEPLABEL = 'ansehen · abdecken · auswendig schreiben · vergleichen und abhaken';
  if (lv === 1) zones.push(practice(cards.map((c) => c[0]), STEPLABEL));
  const partner = card(`<div style="display:flex;align-items:center;gap:10px;width:100%">${head('Partnerdiktat:', '', 'font-size:16px')}${small('Dein Partnerkind diktiert dir die Wörter. Vergleicht mit den Karten.', '', 'font-size:14px;line-height:18px;white-space:normal')}</div>`, W, 'auto', 'data-l2-partnerdiktat="1" data-l2-zone="partner"', 'padding:4px 12px', 'l2-card l2-cream');
  if (lv >= 2) {
    const nS = lv === 2 ? 5 : 2;
    const inPage = new Set(cards.map((c) => c[0]));
    const ss = take(rng, X.sentences.filter((s) => inPage.has(s[1])), nS);
    meta.sentences = ss.map((s) => `${s[1]}`);
    // level 3: three words without a picture are practised; two of them come back in the sentences
    const practised = lv === 3 ? take(rng, X.words, 3) : [];
    if (lv === 3) zones.push(practice(practised.map((x) => x[0]), 'Merkwörter ohne Bild: ' + STEPLABEL));
    const words3 = lv === 3 ? take(rng, practised, 2) : [];
    meta.words = practised.map((x) => x[0]);
    const all = rng.shuffle(ss.map((s) => ({ s: s[0], k: s[1] })).concat(words3.map((x) => ({ s: x[1], k: x[0] }))));
    zones.push(`<div data-l2-zone="sentences" style="display:flex;flex-direction:column;gap:4px;width:${W}px;flex:1 1 auto">${head(lv === 2 ? 'Setze das passende Merkwort ein.' : 'Setze das passende Merkwort ein. Die Wörter ohne Bild stehen oben.')}${all.map(({ s, k }, i) => { const [a, b] = s.split('___'); return `<div data-l2-item="s${i}" data-l2-key="${esc(k)}" style="display:flex;align-items:flex-end;gap:4px;width:${W}px;flex:1 1 0;min-height:46px"><span class="l2-sent" data-dk-box>${esc(a.trim())}</span>${writeRow(150, 46)}<span class="l2-sent" data-dk-box>${esc(b.trim())}</span></div>`; }).join('')}</div>`);
  }
  zones.push(partner);
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-649 ß oder ss */
MODES.sz = (lv, rng) => {
  const X = B.SZ;
  const merk = card(`<div style="display:flex;flex-direction:column;gap:3px">${head('Merke:')}${small('Nach einem kurzen Selbstlaut schreibst du ss: Klasse, Pass (Pässe).', '', 'font-size:14px;line-height:18px;white-space:normal')}${small('Nach einem langen Selbstlaut oder nach au, ei, eu schreibst du ß, wenn das s zischt: Floß (Flöße), draußen, beißen.', '', 'font-size:14px;line-height:18px;white-space:normal')}</div>`, W, 'auto', 'data-l2-merk="sz"', 'padding:6px 12px', 'l2-card l2-cream l2-lead');
  const meta = {};
  // what the child hears before the s: a long vowel, a short vowel (from level 2), or au, ei, eu — one right answer
  const VOW = lv === 1 ? [['l', 'lang –'], ['d', 'au ei eu']] : [['k', 'kurz ·'], ['l', 'lang –'], ['d', 'au ei eu']];
  const SZC = lv === 1 ? ['ß'] : ['ß', 'ss'];
  const choices = (k, v) => row(`<div data-l2-vgroup="1" style="display:flex;gap:4px">${rng.shuffle(VOW).map(([c, t]) => chip(t, `data-l2-vopt="${c}" data-l2-vright="${c === v ? 1 : 0}" style="font-size:14px;min-width:0;padding:0 6px;height:24px"`)).join('')}</div>` +
    (lv === 1 ? '' : `<div data-l2-sgroup="1" style="display:flex;gap:4px;margin-left:10px">${rng.shuffle(SZC).map((c) => chip(c, `data-l2-opt="${c}" data-l2-right="${k === c ? 1 : 0}"`)).join('')}</div>`), 4);
  // a picture item (half width): the picture, the word with its gap, the two choices under it
  const picCard = (x, i, cw) => {
    const at = x.w.toLowerCase().indexOf(x.k);
    return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%">${row(pic(x.p, 62) + gapWord(x.w, at, x.k.length, 38, `data-l2-gapkey="${x.k}"`, 'l2-big'), 10)}${choices(x.k, x.v)}</div>`, cw, 'auto', `data-l2-item="z${i}" data-l2-word="${esc(x.w)}" data-l2-key="${x.k}" data-l2-vowel="${x.v}"`, 'padding:6px 8px;display:flex;align-items:center');
  };
  // a sentence item (full width): the sentence with its gap, the choices at the right
  const sentRow = (x, i) => { const [a, b] = x.s.split('__'); return card(row(`<span class="l2-sent">${esc(a)}${gap(38, 28, `data-l2-gapkey="${x.k}"`)}${esc(b)}</span>` + '<div style="flex:1 1 auto"></div>' + choices(x.k, x.v), 6, 'width:100%'), W, 'auto', `data-l2-item="s${i}" data-l2-word="${esc(x.w)}" data-l2-key="${x.k}" data-l2-vowel="${x.v}"`, 'padding:6px 10px;display:flex;align-items:center;flex:1 1 0;min-height:52px'); };
  const cw = Math.floor((W - 10) / 2);
  const picsZone = (items, minRow) => `<div data-l2-zone="pictures" style="${fillGrid(2, Math.ceil(items.length / 2), minRow, 8)}">${items.map((x, i) => picCard(x, i, cw)).join('')}</div>`;
  const sentZone = (items, label) => `<div data-l2-zone="sentences" style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${label ? head(label) : ''}${items.map(sentRow).join('')}</div>`;
  const asPic = (x) => ({ w: x[0], p: x[1], k: x[2], v: x[3] }), asSent = (s) => ({ s: s[0], w: s[1], k: s[2], v: s[3] });
  if (lv === 1) {
    // ß only: the three ß pictures and four sentences
    const pics = X.pics.filter((x) => x[2] === 'ß').map(asPic), ss = take(rng, X.sentences.filter((s) => s[2] === 'ß'), 4).map(asSent);
    meta.items = pics.map((x) => `${x.w}:${x.k}:${x.v}`).concat(ss.map((x) => `${x.w}:${x.k}:${x.v}`));
    return { html: merk + `<div data-l2-zone="pictures" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:${W}px">${rng.shuffle(pics).map((x, i) => card(`<div class="l2-col" style="gap:6px">${pic(x.p, 92)}${gapWord(x.w, x.w.toLowerCase().indexOf('ß'), 1, 38, `data-l2-gapkey="ß"`, 'l2-big')}${choices(x.k, x.v)}</div>`, 'auto', 'auto', `data-l2-item="z${i}" data-l2-word="${esc(x.w)}" data-l2-key="ß" data-l2-vowel="${x.v}"`, 'padding:8px;display:flex;justify-content:center')).join('')}</div>` + sentZone(ss, 'Setze ß ein.'), meta };
  }
  if (lv === 2) {
    let items, ss;
    for (let t = 0; t < 400; t++) {
      items = take(rng, X.pics, 6).map(asPic); ss = take(rng, X.sentences, 4).map(asSent);
      const n = items.concat(ss).filter((x) => x.k === 'ß').length; if (n >= 4 && n <= 6) break;
    }
    meta.items = items.concat(ss).map((x) => `${x.w}:${x.k}:${x.v}`);
    return { html: merk + picsZone(items, 104) + sentZone(ss), meta };
  }
  // level 3: the longer form decides (6 one-syllable words), then sentences
  let lo;
  for (let t = 0; t < 400; t++) { lo = take(rng, X.longer, 6); const n = lo.filter((x) => x[1] === 'ß').length; if (n >= 2 && n <= 4) break; }
  const stem = (x) => x[0].replace('__', '').toLowerCase();
  const ss = take(rng, X.sentences.filter((s) => !lo.some((x) => s[1].toLowerCase().startsWith(stem(x)))), 4).map(asSent);
  meta.longer = lo.map((x) => `${x[0]}:${x[1]}`); meta.sentences = ss.map((x) => `${x.w}:${x.k}:${x.v}`);
  const lw = Math.floor((W - 10) / 2);
  const longZone = `<div data-l2-zone="longer" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head('Mach das Wort länger. Dann hörst du, ob der Selbstlaut lang oder kurz ist.')}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px">${lo.map(([shown, k, long], i) => card(row(`<span class="l2-big" style="width:96px">${esc(shown.replace('__', ''))}${gap(38, 28, `data-l2-gapkey="${k}"`)}</span>` + art(A.arrowRight(30, 16)) + writeRow(lw - 96 - 40 - 30 - 30, 46, 'data-l2-long="1"'), 6), lw, 'auto', `data-l2-item="l${i}" data-l2-word="${esc(shown)}" data-l2-key="${k}" data-l2-long="${esc(long)}"`, 'padding:4px 8px;display:flex;align-items:center')).join('')}</div></div>`;
  return { html: merk + longZone + sentZone(ss, 'Was hörst du vor dem s? Setze ß oder ss ein.'), meta };
};

/* ================================================================ G2-650 Das Rechtschreibgespräch */
MODES.gespraech = (lv, rng) => {
  const X = B.GESP;
  const sw = Math.floor((W - 3 * 8) / 4);
  const strip = `<div data-l2-zone="strategies" style="display:flex;gap:8px;width:${W}px">${X.strategies.map(([k, n, cue]) => card(row(art(A.strategyIcon(k, 40), `data-l2-sicon="${k}"`) + `<div style="display:flex;flex-direction:column">${head(n, '', 'font-size:16px;line-height:19px')}<span class="l2-small" style="white-space:normal;font-size:12px;line-height:14px">${esc(cue)}</span></div>`, 6), sw, 64, `data-l2-strategy="${k}"`, 'padding:4px 6px;display:flex;align-items:center', 'l2-card l2-cream')).join('')}</div>`;
  const nW = lv === 1 ? 4 : lv === 2 ? 6 : 4;
  let ws;
  if (lv === 1) ws = rng.shuffle(['mi', 've', 'ab', 'me'].map((k) => rng.pick(X.words.filter((w) => w[2] === k))));
  else for (let t = 0; t < 400; t++) {
    ws = take(rng, X.words, nW);
    const kinds = new Set(ws.map((w) => w[2]));
    if (kinds.size >= Math.min(3, nW - 1) && !(nW === 4 && kinds.size === 4 && rng.next() < 0.5)) break;
  }
  const meta = { words: ws.map((w) => `${w[0]}:${w[2]}`) };
  const marked = (w, [from, len]) => `<span class="l2-big" data-l2-spotword="${esc(w)}">${esc(w.slice(0, from))}<span class="l2-hl" data-l2-spot="${esc(w.slice(from, from + len))}">${esc(w.slice(from, from + len))}</span>${esc(w.slice(from + len))}</span>`;
  const icons = (i) => row(X.strategies.map(([k]) => `<div data-dk-box data-l2-opt="${k}" data-l2-right="${k === ws[i][2] ? 1 : 0}" style="line-height:0;padding:3px;border:2px solid ${T.grid};border-radius:50%;background:#FFFFFF">${A.strategyIcon(k, lv === 1 ? 40 : 30)}</div>`).join(''), lv === 1 ? 12 : 6);
  let body;
  if (lv === 1) {
    body = `<div data-l2-zone="words" style="${fillGrid(2, 2, 200, 12)}">${ws.map((w, i) => card(`<div class="l2-col" style="gap:14px">${marked(w[0], w[1])}${icons(i)}</div>`, 'auto', 'auto', `data-l2-item="g${i}" data-l2-word="${esc(w[0])}" data-l2-key="${w[2]}"`, 'display:flex;align-items:center;justify-content:center')).join('')}</div>`;
  } else {
    const bw = W - 210;
    body = `<div data-l2-zone="words" style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${ws.map((w, i) => card(`<div class="l2-col" style="gap:6px;width:190px;flex-shrink:0">${marked(w[0], w[1])}${icons(i)}</div>` +
      `<div data-dk-box data-l2-bubble="${i}" style="flex:1 1 auto;box-sizing:border-box;border:2.5px solid ${T.teal};border-radius:18px;padding:2px 10px;display:flex;flex-direction:column;gap:0;justify-content:center">${row(`<span class="l2-small" style="font-size:15px">Ich schreibe</span>` + writeRow(bw - 140, 38), 6)}${writeRow(bw - 40, 38)}</div>`, W, 'auto', `data-l2-item="g${i}" data-l2-word="${esc(w[0])}" data-l2-key="${w[2]}"`, 'display:flex;align-items:center;gap:10px;padding:4px 10px;flex:1 1 0')).join('')}</div>`;
  }
  const zones = [strip, body];
  if (lv === 3) {
    zones.push(`<div data-l2-zone="own" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head('Meine Fehlerwörter: Schreib das Wort richtig, kreise die Strategie ein und erkläre es deinem Partnerkind.', '', 'white-space:normal')}${[0, 1, 2].map((k) => card(row(writeRow(170, 42, `data-l2-ownword="${k}"`) + row(X.strategies.map(([s]) => `<div data-dk-box style="line-height:0;padding:2px;border:2px solid ${T.grid};border-radius:50%;background:#FFFFFF">${A.strategyIcon(s, 26)}</div>`).join(''), 4) + writeRow(W - 170 - 4 * 36 - 60, 42), 10), W, 'auto', `data-l2-own="${k}"`, 'padding:2px 10px;display:flex;align-items:center')).join('')}</div>`);
  }
  const key = ws.map((w) => `${w[0]}: ${X.strategies.find((s) => s[0] === w[2])[1]} (${w[3]})`).join(' · ');
  const extraPages = [teacherPage('Das Rechtschreibgespräch', [
    { label: 'So geht es', text: 'Die Kinder lesen jedes Wort, schauen auf die markierte Stelle und kreisen die Strategie ein, die hilft. ' + (lv === 1 ? 'Danach sagen Paare einander, warum sie die Strategie gewählt haben.' : 'In die Sprechblase schreiben sie, wie sie die Schreibung erklären. Danach besprechen Paare ihre Lösungen (zum Beispiel am Diktat-Pult) und einigen sich.'), small: true },
    { label: 'Lösungen', text: key, small: true }])];
  return { html: zones.join(''), meta, extraPages };
};

/* ================================================================ G2-651 Oberbegriffe */
/** long names broken by a soft hyphen at a Silbe (a name under a small picture) */
const SOFT = { Bohrmaschine: 'Bohr­maschine', Schraubenzieher: 'Schrauben­zieher', Lastwagen: 'Last­wagen', Motorrad: 'Motor­rad', Erdbeere: 'Erd­beere', Trompete: 'Trom­pete',
  Pullover: 'Pul­lover', Xylophon: 'Xylo­phon', Gitarre: 'Gi­tarre', Trommel: 'Trom­mel', Zitrone: 'Zi­trone', Fahrrad: 'Fahr­rad', Traktor: 'Trak­tor', Klavier: 'Kla­vier' };
MODES.oberbegriffe = (lv, rng) => {
  const X = B.OBER;
  const nG = lv === 3 ? 4 : 6;
  const cats = take(rng, X.cats, nG);
  const coll = take(rng, X.collect, 3);
  const extra = rng.pick(X.collect.filter((c) => !coll.includes(c)));
  const storeWords = X.cats.map((c) => c[0]).concat(nG === X.cats.length ? [extra] : []);
  const store = `<div data-l2-zone="store" style="display:flex;align-items:center;gap:8px;width:${W}px;justify-content:center;flex-wrap:wrap">${head('Wortspeicher:')}${rng.shuffle(storeWords).map((n) => chip(n, `data-l2-store="${esc(n)}"`)).join('')}</div>`;
  const meta = { groups: [] };
  // three groups a row (two on level 3); level 1: pictures with their names (three, then two), levels 2-3: a list of words
  const gc = lv === 3 ? 4 : 3, cw = Math.floor((W - (gc - 1) * 10) / gc);
  // the four members of every group first, then each Kuckucksei from another group's words that are NOT on the page
  // (a picture never stands twice on the page)
  const fours = cats.map(([, members]) => take(rng, members, 4));
  const onPage = new Set(fours.flat().map((x) => x[0]));
  const intrs = cats.map(([name]) => { const pool = X.cats.filter((c) => c[0] !== name).flatMap((c) => c[1]).filter((x) => !onPage.has(x[0])); const it = rng.pick(pool); onPage.add(it[0]); return it; });
  const gHtml = cats.map(([name, members], gi) => {
    const intr = intrs[gi];
    const four = fours[gi];
    const pos = rng.int(0, 4);
    const five = four.slice(); five.splice(pos, 0, intr);
    meta.groups.push(`${name}: ${five.map((x) => x[0]).join(', ')} [Kuckucksei ${intr[0]}]`);
    const nm = (w) => esc(SOFT[w] || w).split('­').join('&shy;');
    const item = (x) => (lv === 1
      ? `<div data-dk-box data-l2-member="${esc(x[0])}" data-l2-cuckoo="${x === intr ? 1 : 0}" style="display:flex;flex-direction:column;align-items:center;gap:1px;width:${Math.floor((cw - 20) / 3) - 4}px">${pic(x[1], 44)}<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:${Math.max(...(SOFT[x[0]] || x[0]).split('\u00ad').map((p) => p.length)) >= 9 ? 13 : 14}px;line-height:15px;color:${T.ink};text-align:center;hyphens:manual">${nm(x[0])}</span></div>`
      : `<div data-dk-box data-l2-member="${esc(x[0])}" data-l2-cuckoo="${x === intr ? 1 : 0}" style="display:flex;align-items:center;height:26px"><span class="l2-sent" style="font-size:${lv === 3 ? 16 : 18}px;line-height:24px">${esc(x[0])}</span></div>`);
    const body = lv === 1 ? `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 4px">${five.map(item).join('')}</div>` : `<div style="display:flex;flex-direction:column;gap:2px;padding-left:8px">${five.map(item).join('')}</div>`;
    return card(`<div style="display:flex;flex-direction:column;gap:4px;width:100%">${writeRow(cw - 26, 40, 'data-l2-groupword="1"')}${body}</div>`, cw, 'auto', `data-l2-item="o${gi}" data-l2-key="${esc(name)}" data-l2-cuckookey="${esc(intr[0])}"`, 'padding:4px 10px;display:flex;align-items:flex-start');
  }).join('');
  const zones = [store, `<div data-l2-zone="groups" style="${fillGrid(gc, Math.ceil(nG / gc), lv === 1 ? 224 : lv === 2 ? 170 : 178, 10)}">${gHtml}</div>`];
  meta.collect = coll;
  const ccw = Math.floor((W - 20) / 3);
  zones.push(`<div data-l2-zone="collect" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head('Sammle zu jedem Oberbegriff vier passende Wörter.')}<div style="display:flex;gap:10px">${coll.map((c) => card(`<div style="display:flex;flex-direction:column;align-items:center;gap:0;width:100%">${head(c, `data-l2-collect="${esc(c)}"`)}${Array.from({ length: 4 }, () => writeRow(ccw - 16, lv === 1 ? 34 : 40)).join('')}</div>`, ccw, 'auto', '', 'padding:4px 6px', 'l2-card')).join('')}</div></div>`);
  if (lv === 3) zones.push(card(`<div style="display:flex;flex-direction:column;gap:2px;width:100%">${head('Meine Gruppe mit Kuckucksei für mein Partnerkind:')}${row(Array.from({ length: 5 }, () => writeRow(Math.floor((W - 24 - 4 * 8) / 5), 42)).join(''), 8)}${small('Das Kuckucksei ist Wort Nummer: ____   Der Oberbegriff heißt: ________________')}</div>`, W, 'auto', 'data-l2-owngroup="1"', 'padding:4px 10px'));
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-652 Teekesselchen */
MODES.teekessel = (lv, rng) => {
  const X = B.TEE;
  const pairs = rng.shuffle(X.pairs.slice());
  // the odd picture: a Teekesselchen whose second meaning is NOT on the page (review: with three pairs the last match was
  // forced); the child finds it, names its second meaning and draws it in the box at the end of the left column
  const odd = rng.pick(X.odd);
  // left: one meaning of each pair (which one: drawn), then the draw box; right: the other meanings and the odd picture
  const left = pairs.map((p) => (rng.next() < 0.5 ? [p[0], p[1], p[2]] : [p[0], p[2], p[1]]));
  const R = left.map((L) => ({ word: L[0], pic: L[2][0], label: L[2][1] })).concat([{ word: odd[0], pic: odd[1][0], label: odd[1][1], odd: true }]);
  let order;
  // any order but the one with every pair straight across (a row may keep its pair straight across)
  for (let t = 0; t < 100; t++) { order = rng.shuffle([0, 1, 2, 3]); if (![0, 1, 2].every((i) => order[i] === i)) break; }
  const right = order.map((i) => R[i]);
  const meta = { left: left.map((x) => x[1][1]).concat(['(male: ' + odd[2] + ')']), right: right.map((x) => x.label) };
  const rowH = lv === 1 ? 110 : lv === 2 ? 102 : 84, px = rowH - 22;
  const dot = (attrs) => `<div data-dk-box ${attrs} style="width:16px;height:16px;border-radius:50%;background:${T.coral};flex-shrink:0"></div>`;
  const rowsHtml = [0, 1, 2, 3].map((i) => {
    const Rr = right[i];
    const leftCell = i < 3
      ? card(pic(left[i][1][0], px), rowH, rowH - 8, `data-l2-left="${i}" data-l2-word="${esc(left[i][0])}"`, 'display:flex;align-items:center;justify-content:center')
      : `<div class="dk-draw" data-dk-box data-l2-left="3" data-l2-word="${esc(odd[0])}" data-l2-draw="1" data-l2-meant="${esc(odd[2])}" style="width:${rowH}px;height:${rowH - 8}px;box-sizing:border-box;border:2.5px dashed ${T.coral};border-radius:12px;background:#FFFFFF"></div>`;
    const name = lv >= 2 ? writeRow(150, 46, `data-l2-name="${esc(i < 3 ? left[i][0] : odd[0])}"`) : '';
    return `<div style="display:flex;align-items:center;justify-content:space-between;width:${W}px;flex:1 1 0;min-height:${rowH}px">` +
      row(leftCell + name + dot(`data-l2-dotl="${i}"`), 10) +
      row(dot(`data-l2-dotr="${i}"`) + card(pic(Rr.pic, px), rowH, rowH - 8, `data-l2-right="${i}" data-l2-word="${esc(Rr.word)}"${Rr.odd ? ' data-l2-odd="1"' : ''}`, 'display:flex;align-items:center;justify-content:center'), 10) + '</div>';
  }).join('');
  const zones = [`<div data-l2-zone="pairs" style="display:flex;flex-direction:column;gap:8px;width:${W}px;flex:1 1 auto">${rowsHtml}</div>`];
  // the jokes: the child reads and draws what was meant (never a word whose meanings are pictured on the page: the
  // child would copy the picture instead of reading)
  const nJ = lv === 2 ? 3 : 2;
  const jokes = take(rng, X.jokes.filter((j) => j[1] !== odd[0] && !X.pairs.some((p) => p[0] === j[1])), nJ);
  meta.jokes = jokes.map((j) => `${j[1]}: ${j[2]}`);
  const jw = Math.floor((W - (nJ - 1) * 10) / nJ);
  zones.push(`<div data-l2-zone="jokes" style="display:flex;flex-direction:column;gap:6px;width:${W}px">${head('Was ist gemeint? Lies und male es in den Kasten.')}<div style="display:flex;gap:10px">${jokes.map(([t, w, meant], k) => card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><span class="l2-sent" style="white-space:normal;font-size:16px;line-height:21px">${esc(t)}</span><div class="dk-draw" data-dk-box data-l2-drawjoke="${k}" style="width:100%;height:${lv === 3 ? 54 : lv === 2 ? 92 : 104}px;border:2.5px dashed ${T.coral};border-radius:12px;box-sizing:border-box;background:#FFFFFF"></div></div>`, jw, 'auto', `data-l2-joke="${k}" data-l2-word="${esc(w)}" data-l2-meant="${esc(meant)}"`, 'padding:6px 8px')).join('')}</div></div>`);
  if (lv === 3) {
    const P = rng.pick(pairs);
    meta.sentences = P[0];
    zones.push(card(`<div style="display:flex;flex-direction:column;gap:2px;width:100%">${head(`Schreibe zu ${P[0]} zwei Sätze: einen für jede Bedeutung.`, 'data-l2-twosent="' + esc(P[0]) + '"')}${writeRow(W - 24, 44)}${writeRow(W - 24, 44)}</div>`, W, 'auto', '', 'padding:4px 10px'));
  }
  // the game (review: the Teekesselchen game itself)
  zones.push(card(`<div style="display:flex;align-items:center;gap:8px;width:100%">${head('Spielt Teekesselchen:', '', 'font-size:16px')}${small('„Mein Teekesselchen kräht. Mein Teekesselchen tropft.“ Was ist es?', '', 'font-size:14px;line-height:18px;white-space:normal')}</div>`, W, 'auto', 'data-l2-game="1" data-l2-zone="game"', 'padding:4px 12px', 'l2-card l2-cream'));
  return { html: zones.join(''), meta };
};

/* ================================================================ G2-653 Sinnschritte */
/** a line of the text: full stops as hollow dots to trace red, Sinnschritt strokes printed (stroke) or not */
function sinnLine(line, strokes, fs) {
  const parts = line.split(' | ');
  // a full stop: printed black like every other letter (a coloured ring would show the sentence end before reading)
  const d = Math.round(fs * 0.36);
  const seg = (s) => esc(s).replace(/\./g, '<span data-l2-stop="1">.</span>');
  void d;
  return parts.map(seg).join(strokes ? ` <span data-l2-stroke="1" style="display:inline-block;width:2px;height:${Math.round(fs * 1.1)}px;background:${T.inkSoft};vertical-align:-3px;margin:0 3px"></span> ` : ' ');
}
MODES.sinnschritte = (lv, rng, ctx) => {
  const texts = B.SINN;
  const tx = texts[(Math.max(1, Number(ctx.variant) || 1) - 1) % texts.length];
  const fs = lv === 1 ? 22 : 20;
  let lh = lv === 1 ? 38 : 36;
  let lines, arcs = [];
  if (lv === 1) {
    lines = tx.l1.flat();
    tx.l1.forEach((pair, k) => { arcs.push(2 * k); });   // the first line of each sentence ends inside the sentence
  } else {
    lines = tx.lines.map((l) => l.trim());
    // a line ends inside a sentence when its last character is not a full stop
    lines.forEach((l, k) => { if (k < lines.length - 1 && !/[.!?]$/.test(l.replace(/ \| /g, ' ').trim())) arcs.push(k); });
  }
  // the rewrapped texts (4-5 line ends at a full stop) have 15-18 lines: the line height fills the body
  if (lv >= 2) lh = Math.max(36, Math.min(42, Math.ceil(650 / lines.length)));
  const meta = { text: tx.title, arcs: arcs.map((k) => k + 1) };
  const colW = 410;
  const textHtml = lines.map((l, k) => `<div data-dk-box data-l2-line="${k + 1}" data-l2-arc="${arcs.includes(k) ? 1 : 0}" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${fs}px;line-height:${lh}px;color:${T.ink};white-space:nowrap;width:${colW}px;height:${lh}px;">${sinnLine(lv === 1 ? l : l, lv === 2, fs)}</div>`).join('');
  const legendRow = (icon, txt) => `<div style="display:flex;align-items:center;gap:8px">${art(icon)}<span class="l2-small" style="white-space:normal;font-size:14px;line-height:17px">${esc(txt)}</span></div>`;
  const legend = card(`<div style="display:flex;flex-direction:column;gap:10px">${head('So liest du über das Zeilenende:', '', 'white-space:normal')}` +
    legendRow(A.lineArc(44, 30), 'Geht der Satz weiter? Zieh einen Bogen vom Zeilenende zum nächsten Zeilenanfang.') +
    legendRow(A.circledStop(18), 'Kreise jeden Punkt rot ein. Am Punkt machst du eine Pause.') +
    legendRow(A.svg(14, 22, `<rect x="6" y="1" width="2.4" height="20" fill="${T.inkSoft}"/>`), lv === 3 ? 'Setze kleine Striche zwischen die Sinnschritte.' : lv === 2 ? 'Die kleinen Striche zeigen dir die Sinnschritte.' : 'Lies jeden Satz in einem Zug.') + '</div>', 240, 'auto', 'data-l2-legend="1"', 'padding:8px 10px', 'l2-card l2-cream');
  const partner = card(`<div style="display:flex;flex-direction:column;gap:8px">${head('Lies den Text deinem Partnerkind vor.', '', 'white-space:normal')}${small('Dein Partnerkind hakt ab:', '', 'font-size:14px')}` +
    ['Ich lese über das Zeilenende, ohne anzuhalten.', 'Ich mache am Punkt eine Pause.'].map((t, k) => `<div style="display:flex;align-items:center;gap:8px">${art(A.tickBox(24), `data-l2-partner="${k}"`)}<span class="l2-small" style="white-space:normal;font-size:14px;line-height:17px">${esc(t)}</span></div>`).join('') + '</div>', 240, 'auto', 'data-l2-partnerbox="1"', 'padding:8px 10px', 'l2-card');
  const html = `<div data-l2-zone="sinn" style="display:flex;gap:20px;width:${W}px;flex:1 1 auto;align-items:flex-start">` +
    `<div data-l2-zone="text" style="display:flex;flex-direction:column;gap:0;width:${colW}px">${head(tx.title, 'data-l2-texttitle="1"', 'font-size:22px;line-height:28px;margin-bottom:6px')}${textHtml}</div>` +
    `<div style="display:flex;flex-direction:column;gap:14px">${legend}${partner}</div></div>`;
  const allText = (lv === 1 ? tx.l1.flat().join(' ') : tx.lines.join(' ').replace(/ \| /g, ' ')).replace(/\s+/g, ' ');
  // a sentence that ends at a line end is a boundary too (the page shows it by its point)
  const sinnKey = tx.lines.map((l, i) => l.trim() + (i === tx.lines.length - 1 ? '' : /[.!?]$/.test(l.trim()) ? ' / ' : ' ')).join('').replace(/\s+/g, ' ').replace(/ \| /g, ' / ');
  const extraPages = [teacherPage('Über das Zeilenende lesen: ' + tx.title, [
    { label: 'So geht es', text: (lv === 1 ? 'Jeder Satz läuft über ein Zeilenende. ' : '') + 'Die Kinder lesen den Text still, ziehen an jedem Zeilenende, an dem der Satz weitergeht, einen Bogen zum nächsten Zeilenanfang und kreisen jeden Punkt rot ein. ' + (lv === 2 ? 'Die gedruckten Striche zeigen die Sinnschritte: Die Kinder lesen jeden Sinnschritt in einem Zug. ' : lv === 3 ? 'Dann setzen sie selbst kleine Striche zwischen die Sinnschritte. ' : '') + 'Zum Schluss liest jedes Kind den Text seinem Partnerkind vor; das Partnerkind hakt die zwei Punkte ab.', small: true },
    { label: 'Lösungen', text: 'Ein Bogen gehört an das Ende der Zeilen ' + arcs.map((k) => k + 1).join(', ') + '.' + (lv === 3 ? ' Ein Vorschlag für die Sinnschritte (andere sinnvolle Grenzen sind auch richtig): ' + sinnKey : ''), small: true },
    { label: 'Der Text', text: allText, small: true }])];
  return { html, meta, extraPages };
};

/* ================================================================ G2-654 Lesetandem */
/** the words of a text in lines of at most `max` characters (a word never broken) */
function rewrap(text, max) {
  const out = []; let cur = '';
  for (const w of text.split(/\s+/).filter(Boolean)) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) out.push(cur);
  return out;
}
/** a line of the Stufe-1 text: syllables coloured in turn (blue, red) and a Silbenbogen under each */
function sylLine(line, fs) {
  return line.split(' ').map((word) => {
    // every word starts with a blue syllable, then red, blue … (the Silbenmethode colours)
    let k = 0;
    const m = /^(.*?)([.,!?]*)$/.exec(word); const sy = m[1].split('-');
    const spans = sy.map((s) => { const c = k++ % 2 ? C.codeRed : C.codeBlue; return `<span data-l2-syl="1" style="color:${c};border-bottom:2.5px solid ${c};border-radius:0 0 40% 40%;padding-bottom:1px">${esc(s)}</span>`; }).join('');
    return spans + esc(m[2]);
  }).join(' ');
}
MODES.tandem = (lv, rng, ctx) => {
  const texts = B.TANDEM[lv];
  const tx0 = texts[(Math.max(1, Number(ctx.variant) || 1) - 1) % texts.length];
  const tx = lv === 3 ? { title: tx0.title, lines: rewrap(tx0.lines.join(' '), 56) } : tx0;
  const RULES = [['together', 'Lest zusammen halblaut.'], ['point', 'Das Trainerkind zeigt mit dem Finger mit.'], ['knock', 'Bei einem Fehler klopft das Trainerkind leise. Das Lesekind liest das Wort noch einmal.'], ['alone', 'Dann liest das Lesekind allein.']];
  const rw = Math.floor((W - 3 * 8) / 4);
  const sceneH = lv === 3 ? 44 : 56;
  const rules = `<div data-l2-zone="rules" style="display:flex;gap:8px;width:${W}px">${RULES.map(([k, t], i) => card(`<div class="l2-col" style="gap:3px;width:100%">${art(A.tandemScene(k, rw - 14, sceneH), `data-l2-rule="${k}"`)}<span class="l2-small" style="white-space:normal;text-align:center;font-size:13px;line-height:15px">${i + 1}. ${esc(t)}</span></div>`, rw, 'auto', '', 'padding:4px 6px', 'l2-card l2-cream')).join('')}</div>`;
  const fs = lv === 1 ? 21 : lv === 2 ? 18 : 16, lh = lv === 1 ? 31 : lv === 2 ? 26 : 23;
  const wc = (l) => l.replace(/-/g, '').split(/\s+/).filter((x) => /\p{L}/u.test(x)).length;
  let run = 0;
  const counts = tx.lines.map((l) => (run += wc(l)));
  const linesHtml = tx.lines.map((l, k) => `<div style="display:flex;align-items:center;justify-content:space-between;width:${W - 24}px;height:${lh}px"><div data-dk-box data-l2-tline="${k + 1}" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${fs}px;line-height:${lh}px;color:${T.ink};white-space:nowrap">${lv === 1 ? sylLine(l, fs) : esc(l)}</div><span class="l2-small" data-dk-box data-l2-count="${counts[k]}" style="font-size:13px;color:${T.inkSoft};width:30px;text-align:right">${counts[k]}</span></div>`).join('');
  const textBox = card(`<div style="display:flex;flex-direction:column;gap:0">${head(tx.title, 'data-l2-texttitle="1"', 'font-size:20px;line-height:26px;margin-bottom:2px')}${linesHtml}</div>`, W, 'auto', `data-l2-text="${esc(tx.title)}" data-l2-words="${run}"`, 'padding:6px 12px;flex:1 1 auto');
  const cols = lv === 3 ? ['Datum', 'Wörter in einer Minute', 'So war es', 'Betonung'] : ['Datum', 'Wörter in einer Minute', 'So war es'];
  const colW = lv === 3 ? [130, 170, 150, W - 24 - 130 - 170 - 150 - 60] : [150, 210, W - 24 - 150 - 210 - 50];
  const smileys = () => row(['good', 'mid', 'low'].map((s) => art(A.smiley(s, 26))).join(''), 6);
  const tRow = (k) => `<div style="display:flex;align-items:center;gap:10px"><span class="l2-head" style="width:30px">${k}.</span>${writeRow(colW[0], lv === 3 ? 32 : 36)}${writeRow(colW[1], lv === 3 ? 32 : 36)}<div style="width:${colW[2]}px;display:flex;justify-content:center">${smileys()}</div>${lv === 3 ? `<div style="width:${colW[3]}px;display:flex;justify-content:center">${smileys()}</div>` : ''}</div>`;
  const table = card(`<div style="display:flex;flex-direction:column;gap:2px">${`<div style="display:flex;align-items:center;gap:10px"><span style="width:30px"></span>${cols.map((c, i) => `<span class="l2-small" style="width:${colW[i]}px;text-align:center">${esc(c)}</span>`).join('')}</div>`}${[1, 2, 3].map(tRow).join('')}</div>`, W, 'auto', 'data-l2-table="1"', 'padding:4px 12px', 'l2-card');
  const extraPages = [teacherPage('Lesetandem: ' + tx.title, [
    { label: 'So geht es', text: 'Zwei Kinder lesen zusammen: Das Lesekind und das Trainerkind lesen den Text halblaut gemeinsam, das Trainerkind zeigt mit dem Finger mit. Macht das Lesekind einen Fehler, klopft das Trainerkind leise auf den Tisch; das Lesekind liest das Wort noch einmal. Auf ein Zeichen liest das Lesekind allein weiter. Danach wird getauscht. Für die Tabelle stoppen Sie eine Minute (Klassen-Timer): Das Kind liest vor, das Trainerkind merkt sich die Zeile, die Zahl am Ende der Zeile zeigt, wie viele Wörter es bis dahin waren. Das Kind trägt Datum und Wörter ein und kreist ein Gesicht ein. Nach drei Durchgängen an verschiedenen Tagen sieht es, wie es flüssiger wird.' + (lv === 3 ? ' Auf dieser Stufe achtet das Trainerkind auch auf die Betonung und kreist dazu ein Gesicht ein.' : ''), small: true },
    { label: 'Der Text', text: `${tx.title} (${run} Wörter)`, small: true }])];
  const onward = `<div data-l2-zone="onward" style="width:${W}px">${small('Bist du vor der Minute fertig, fang oben wieder an und zähle weiter.', 'data-l2-onward="1"', 'font-size:14px;line-height:18px')}</div>`;
  return { html: rules + textBox + onward + table, meta: { text: tx.title, words: run }, extraPages };
};

/* ================================================================ the page check */
function l2VerifyInPage() {
  const f = [];
  const R = document.querySelector('[data-dk^="l2-"]');
  if (!R) return ['no lit-de-2a root'];
  const mode = R.dataset.dk.slice(3);
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (rect(im).width < 30) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  // every printed line of text stays on one line and inside its box
  R.querySelectorAll('.l2-sent, .l2-big, .l2-head').forEach((s) => { const ws = getComputedStyle(s).whiteSpace; if (ws !== 'nowrap') return; const box = s.closest('[data-dk-box]') || R; if (rect(s).right > rect(box).right + 1) f.push(`a text runs out of its box: "${s.textContent.slice(0, 30)}"`); });
  // a choice group: exactly one right option
  R.querySelectorAll('[data-l2-item]').forEach((it) => { const o = [...it.querySelectorAll('[data-l2-opt]')]; if (o.length && o.filter((x) => x.dataset.l2Right === '1').length !== 1) f.push(`${it.dataset.l2Item}: not one right option`); });
  // every closed item carries its key
  R.querySelectorAll('[data-l2-item]').forEach((it) => { if (!it.dataset.l2Key) f.push(`${it.dataset.l2Item}: no key`); });
  // the text lines of the fluency pages fit their width (a line never wraps)
  R.querySelectorAll('[data-l2-line], [data-l2-tline]').forEach((l) => { if (l.scrollWidth > l.clientWidth + 1 || rect(l).height > parseFloat(getComputedStyle(l).lineHeight) * 1.5) f.push(`the text line ${l.dataset.l2Line || l.dataset.l2Tline} does not fit`); });
  // a fluency line ends before its word count (the count stands at the right of the same row)
  R.querySelectorAll('[data-l2-tline]').forEach((l) => { const c = l.parentElement.querySelector('[data-l2-count]'); if (c && rect(l).right > rect(c).left - 4) f.push(`the text line ${l.dataset.l2Tline} does not fit`); });
  // a word under a picture (Oberbegriffe) stays inside its box (the box is fixed, its text could overflow unseen)
  R.querySelectorAll('[data-l2-member]').forEach((m) => { if (m.scrollWidth > m.clientWidth + 1) f.push(`the word ${m.dataset.l2Member} runs out of its box`); });
  if (mode === 'tandem') { const c = [...R.querySelectorAll('[data-l2-count]')].map((e) => +e.dataset.l2Count); for (let i = 1; i < c.length; i++) if (c[i] <= c[i - 1]) f.push('the word count does not grow'); }
  // the teacher's page: inside its page, 15 px or more
  const TP = document.querySelector('[data-lcs-extra-page] [data-l2-teacherpage]');
  if (TP) { const pg = TP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(TP).bottom > rect(foot).top - 2) f.push('the teacher page runs into its footer'); TP.querySelectorAll('[data-l2-teacher]').forEach((t) => { if (parseFloat(getComputedStyle(t).fontSize) < 15) f.push('teacher text below 15 px'); }); }
  return f;
}

/** makeLitDe2aType({ id, slug, mode, exerciseType, i18n }) */
function makeLitDe2aType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('lit-de-2a: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G2', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    l2Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="l2-${mode}" data-l2-level="${level}" style="justify-content:space-between;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(l2VerifyInPage));
    },
  };
}

module.exports = { makeLitDe2aType, MODES, l2VerifyInPage, teacherPage, CSS };

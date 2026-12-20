/**
 * de-checks.js — the CHECK cards of the German Deutsch types (Stage F-5, 2026-12-08, lcs-stage-d/stage-f/f5-de/
 * BRIEF-CHECKS.md): one entry per worksheet type id, { page(args, ctx) → the type's check page of cards, write(args) →
 * the tasks of the unit check's writing or observation part }. Every card is drawn from the type's OWN bank (data/literacy/
 * lit-de-*.js, fibel-de.js) at the core level, carries its answer in its markup and has one right answer. The factories
 * spread de-check-kit.js hooks(CHECKS, id) into their types; the page build of a type is not touched.
 *
 * The rules every generator keeps (the house rules of the English checks):
 *   - one right answer: a distractor is drawn only where the bank says it is wrong (a word that holds the sound, a source
 *     the bank allows, a second Ich-Botschaft … are never options);
 *   - no answer told by position (the options are shuffled; a sentence's parts stand in their order, the grammar of the
 *     sentence is the task), by length (the comma and the speech-mark options are the same sentence with the same marks
 *     at other places, so all options are equally long; a gap box has the same width on every card of a part) or by form;
 *   - the pictures are the Fibel's own (fibel-de.js PICS) or the bank's.
 */
'use strict';
const KIT = require('./de-check-kit.js');
const { card, p, choice, gap, mix, picImg, esc } = KIT;
const lazy = (f) => { let v; return () => (v === undefined ? (v = f()) : v); };
const L1 = lazy(() => require('../../data/literacy/lit-de-1.js'));
const L2A = lazy(() => require('../../data/literacy/lit-de-2a.js'));
const L2B = lazy(() => require('../../data/literacy/lit-de-2b.js'));
const L3A = lazy(() => require('../../data/literacy/lit-de-3a.js'));
const L3B = lazy(() => require('../../data/literacy/lit-de-3b.js'));
const L3C = lazy(() => require('../../data/literacy/lit-de-3c.js'));
const FB = lazy(() => require('../../data/literacy/fibel-de.js'));
const de = (locale) => { if (String(locale || 'en').slice(0, 2) !== 'de') throw new Error('de-checks: German only'); };
const upper1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ART = /^(Der|Die|Das|Ein|Eine|Mein|Meine|Dein|Deine|Unser|Unsere)\s/;
const lowerArt = (s) => (ART.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const plainSyl = (s) => String(s).replace(/-/g, '');
const CHECKS = {};
/** a page of cards from a maker over a bank; n cards at most (a page of many cards is a big pool for the check) */
const reg = (ids, def) => { for (const id of [].concat(ids)) CHECKS[id] = def; };
const pg = (cols, make, o = {}) => function (args, ctx) { de(args.locale); const cards = make(ctx.rng, Number(args.difficulty) || 2, ctx); return KIT.page(cards, { cols, css: o.css || '' }); };
/** a sentence whose parts are the options (they stand in the sentence's order; the end mark follows) */
function partsCard(parts, rightIdx, end) {
  const opts = parts.map((t, i) => KIT.opt({ text: t, ok: i === rightIdx }));
  return card(`<div style="display:flex;align-items:flex-end;flex-wrap:nowrap;gap:6px"><div class="dec-opts" style="gap:8px;flex:0 1 auto;min-width:0">${opts.join('')}</div><span class="dec-p" style="font-size:20px;flex:0 0 auto;padding-bottom:6px">${esc(end)}</span></div>`);
}

/* ================================================================ Klasse 1: the Fibel (G1-681 … G1-707) */
// which Fibel stages a unit teaches (its letters are the options of its cards)
const FIBEL_UNITS = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16, 17, 18, 19]];
// a letter is never an option beside a word that holds its sound or a sound a child may take for it
const CONFUSE = { f: ['v', 'pf', 'ph'], v: ['f', 'w'], w: ['v'], e: ['ä'], 'ä': ['e'], ei: ['ai', 'ay'], eu: ['äu', 'oi'], 'äu': ['eu'], k: ['c', 'q', 'ch', 'x', 'g'], c: ['k', 'z'], z: ['c', 'tz', 's'], s: ['z', 'tz', 'x', 'c', 'ß'], 'ß': ['s'], t: ['d', 'tz', 'z'], d: ['t'], b: ['p'], p: ['b'], g: ['k', 'ng'], i: ['ie', 'y', 'ei', 'ai'], ie: ['i', 'y'], u: ['au'], a: ['au', 'ai'], o: ['ö'], 'ö': ['o'], 'ü': ['y', 'u'], y: ['i', 'ü', 'j'], j: ['y', 'i'], x: ['ks', 'chs', 'k'], qu: ['k', 'q'], st: ['scht', 'sch'], sp: ['schp', 'sch'], sch: ['st', 'sp', 's'], ch: ['k', 'sch'], ng: ['n', 'g', 'nk'], nk: ['ng', 'n', 'k'], ck: ['k'], pf: ['f', 'p'], n: ['ng', 'nk'] };
const lanesOf = lazy(() => { const m = {}; for (const st of FB().STAGES.slice(1)) for (const u of st.units || []) if (!m[u.id]) m[u.id] = u.lanes.join(' '); return m; });
function mustAsked(word) {
  const e = FB().PICS[word]; if (!e || !e.pic) return true;
  try {
    const R4 = require('../../lib/picture-rules-r4.js');
    const a = R4.askPics('de')[e.pic];
    return !!(a && !/^SHOULD/.test(String(a.why || '')));
  } catch (x) { return false; }
}
const holds = (lw, id) => lw.includes(id) || (CONFUSE[id] || []).some((g) => lw.includes(g));
function fibelCards(stageN, rng) {
  const B = FB(), F = require('./fibel-de.js'), st = B.STAGES[stageN], H = st.hunt;
  const unit = FIBEL_UNITS.find((u) => u.includes(stageN));
  const lanes = lanesOf();
  const unitIds = [...new Set(unit.flatMap((n) => (B.STAGES[n].units || []).map((u) => u.id)))].filter((id) => lanes[id]);
  const groups = H.kind === 'chips' ? H.options.concat(H.third ? [H.third] : []).map((o) => ({ id: o.chip.toLowerCase(), pieces: o.pieces, pos: o.pos, pool: o.pool })) : H.targets.filter((t) => t.pool.length);
  const cards = [];
  for (const g of groups) {
    if (!lanes[g.id]) continue;
    for (const w of g.pool) {
      const e = B.PICS[w];
      if (!e || !e.pic || e.draw || (e.n && e.n > 1)) continue;
      if (!(B.ALSO[w] || []).every((alt) => F.hitsTarget(alt, g)) || !F.hitsTarget(w, g) || mustAsked(w)) continue;
      // a group heard anywhere (äu in Häuser is a sound of its own beside eu): only words with the group's first spelling
      const lw = w.toLowerCase();
      if (g.pieces.length > 1 && !lw.includes(g.pieces[0])) continue;
      const names = [w].concat(B.ALSO[w] || []).map((x) => x.toLowerCase());
      const fit = (id) => id !== g.id && names.every((n) => !holds(n, id)) && !(g.pieces || []).some((pc) => (CONFUSE[pc] || []).includes(id) || (CONFUSE[id] || []).includes(pc));
      const sameStage = groups.map((x) => x.id).filter((id) => lanes[id] && fit(id));
      const others = unitIds.filter((id) => !sameStage.includes(id) && fit(id));
      const pool = rng.shuffle(sameStage).concat(rng.shuffle(others));
      if (pool.length < 2) continue;
      const opts = mix(rng, { id: g.id }, pool.slice(0, 2).map((id) => ({ id })));
      const chips = opts.map((o) => { const t = F.textSvg(lanes[o.id], { capH: 26 }); return KIT.opt({ html: t.svg, ok: o.ok, choice: o.id, style: 'min-width:64px;min-height:52px;padding:6px 10px' }); }).join('');
      cards.push(card(`<div style="display:flex;align-items:center;gap:14px">${picImg(e.pic, 104, `data-fd-pic="${esc(w)}"`)}<div class="dec-opts col" style="gap:8px">${chips}</div></div>`));
    }
  }
  return rng.shuffle(cards);
}
for (let n = 1; n <= 19; n++) CHECKS['fibel:' + n] = { page: ((stage) => pg(2, (rng) => fibelCards(stage, rng)))(n) };

/* ================================================================ Klasse 1: lit-de-1 */
// G1-679 Gesprächsregeln: the teacher reads what a child does; the child ticks a thumb up or down — not on paper here
// (the rule cards are drawn people); de1-ankommen takes its parts from the sound lessons.

/* ================================================================ Klasse 2: lit-de-2a (Rechtschreibstrategien) */
const PAIR = { d: 't', t: 'd', b: 'p', p: 'b', g: 'k', k: 'g' };
reg('G2-643', { page: pg(2, (rng) => {
  const A = L2A().VERL, out = [];
  for (const [w, pic, l] of A.items) { if (!PAIR[l] || !w.endsWith(l)) continue; out.push(card(`<div style="display:flex;align-items:center;gap:14px">${picImg(pic, 84)}<div style="display:flex;flex-direction:column;gap:8px"><div class="dec-p" style="font-size:24px;letter-spacing:0.02em">${esc(w.slice(0, -1))}<span style="display:inline-block;width:26px;border-bottom:3px solid #3A3530;margin-left:2px">&nbsp;</span></div><div class="dec-opts">${mix(rng, { text: l }, [{ text: PAIR[l] }]).map(KIT.opt).join('')}</div></div></div>`)); }
  return rng.shuffle(out);
}) });
reg('G2-644', { page: pg(2, (rng) => rng.shuffle(L2A().ABL.decide.map(([w, l]) => {
  const i = w.indexOf(l); if (i < 0) return null;
  const other = { 'ä': 'e', e: 'ä', 'äu': 'eu', eu: 'äu' }[l];
  return card(`<div class="dec-p" style="font-size:24px">${esc(w.slice(0, i))}<span style="display:inline-block;width:40px;border-bottom:3px solid #3A3530;margin:0 2px">&nbsp;</span>${esc(w.slice(i + l.length))}</div><div class="dec-opts">${mix(rng, { text: l }, [{ text: other }]).map(KIT.opt).join('')}</div>`);
}).filter(Boolean))) });
reg('G2-645', { page: pg(2, (rng) => rng.shuffle(L2A().DOPP.two.map(([w, pic, , d]) => {
  if (!d || d.length !== 2 || d[0] !== d[1]) return null;
  const i = w.indexOf(d); if (i < 1) return null;
  return card(`<div style="display:flex;align-items:center;gap:14px">${picImg(pic, 84)}<div style="display:flex;flex-direction:column;gap:8px"><div class="dec-p" style="font-size:24px">${esc(w.slice(0, i))}<span style="display:inline-block;width:40px;border-bottom:3px solid #3A3530;margin:0 2px">&nbsp;</span>${esc(w.slice(i + 2))}</div><div class="dec-opts">${mix(rng, { text: d }, [{ text: d[0] }]).map(KIT.opt).join('')}</div></div></div>`);
}).filter(Boolean))) });
const gapSent = (s, rng, right, wrong) => { const [a, b] = s.split(/_{2,}/); return card(`<div class="dec-p" style="font-size:19px">${esc(a)}<span style="display:inline-block;width:40px;border-bottom:3px solid #3A3530;margin:0 2px">&nbsp;</span>${esc(b)}</div><div class="dec-opts">${mix(rng, { text: right }, [{ text: wrong }]).map(KIT.opt).join('')}</div>`); };
reg('G2-647', { page: pg(2, (rng) => rng.shuffle(L2A().IE.sentences.map(([s, , l]) => gapSent(s, rng, l, l === 'ie' ? 'i' : 'ie')))) });
reg('G2-649', { page: pg(2, (rng) => rng.shuffle(L2A().SZ.sentences.map(([s, , l]) => gapSent(s, rng, l, l === 'ß' ? 'ss' : 'ß')))) });
reg('G2-650', { page: pg(1, (rng) => {
  const G = L2A().GESP, names = Object.fromEntries(G.strategies.map((s) => [s[0], s[1]]));
  return rng.shuffle(G.words.map(([w, [at, len], code]) => {
    const word = `${esc(w.slice(0, at))}<span style="color:#C9552E;text-decoration:underline;text-decoration-thickness:3px">${esc(w.slice(at, at + len))}</span>${esc(w.slice(at + len))}`;
    return card(`<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><div class="dec-p" style="font-size:26px;min-width:120px">${word}</div><div class="dec-opts">${rng.shuffle(G.strategies).map((s) => KIT.opt({ text: s[1], ok: s[0] === code })).join('')}</div></div>`);
  }));
}) });

/* ================================================================ Klasse 2: lit-de-2a G2-642 (abschreiben) — the writing part of de2-schreibschrift */
reg('G2-642', { write: () => L2A().ABSCHR.flatMap((t, ti) => {
  const s = t.sentences.map((x) => x.replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim());
  const out = [];
  for (let i = 0; i + 1 < s.length; i += 2) if ((s[i] + ' ' + s[i + 1]).length <= 70) out.push({ id: 'abschr:' + ti + ':' + i, prompt: `${s[i]} ${s[i + 1]}` });
  return out;
}) });

/* ================================================================ Klasse 2: Schreibschrift lesen (G2-640, G2-641) */
const VA_FAMILIES = ['iut', 'nmr', 'elbhkf', 'aäüdgq', 'oöcsß', 'pjyvwxz'];
const cursiveCss = lazy(() => require('../../templates/components-b6.js').cwFontFace('de-va'));
const cursive = (s, px) => `<span data-lcs-cursive="de-va" style="font-family:'LCS Cursive de-va';font-size:${px}px;line-height:1.5;font-weight:400;color:#3A3530;white-space:nowrap">${esc(s)}</span>`;
reg('G2-640', { page: function (args, ctx) {
  de(args.locale); const rng = ctx.rng, cards = [];
  for (const fam of VA_FAMILIES) for (const L of fam) {
    const near = rng.shuffle([...fam].filter((x) => x !== L)).concat(rng.shuffle(VA_FAMILIES.join('').split('').filter((x) => !fam.includes(x))));
    cards.push(card(`<div style="display:flex;align-items:center;gap:18px"><div style="min-width:84px;display:flex;justify-content:center">${cursive(L, 60)}</div><div class="dec-opts">${mix(rng, { text: L }, near.slice(0, 2).map((x) => ({ text: x }))).map(KIT.opt).join('')}</div></div>`));
  }
  return { bodyHtml: cursiveCss() + KIT.page(rng.shuffle(cards), { cols: 2 }).bodyHtml, meta: {} };
} });
reg('G2-641', { page: function (args, ctx) {
  de(args.locale); const rng = ctx.rng, cards = [], CAP = [...'ABCDEFGHIJKLMNOPQRSTUVWZ'];
  for (const L of CAP) {
    const others = rng.shuffle(CAP.filter((x) => x !== L && !(L + x === 'IJ' || L + x === 'JI'))).slice(0, 2);   // (F-5 review) I and J look alike in Schreibschrift
    cards.push(card(`<div style="display:flex;align-items:center;gap:18px"><div style="min-width:84px;display:flex;justify-content:center">${cursive(L, 60)}</div><div class="dec-opts">${mix(rng, { text: L }, others.map((x) => ({ text: x }))).map(KIT.opt).join('')}</div></div>`));
  }
  return { bodyHtml: cursiveCss() + KIT.page(rng.shuffle(cards), { cols: 2 }).bodyHtml, meta: {} };
} });

/* ================================================================ Klasse 2: lit-de-2b */
reg('G2-655', { page: pg(1, (rng) => { const W = L2B().NACH.who; return rng.shuffle(W.map(([s, q], i) => choice(p(`„${esc(s)}“`), mix(rng, { text: q }, rng.shuffle(W.filter((x, j) => j !== i)).slice(0, 2).map((x) => ({ text: x[1] }))), { dir: 'col' }))); }) });
reg('G2-658', { page: pg(2, (rng) => {
  const Wd = L2B().STIMME_WORDS, DIM = { v: ['laut', 'leise'], t: ['schnell', 'langsam'], f: ['froh', 'traurig', 'angst'] };
  return rng.shuffle(L2B().STIMME.map((e) => {
    const set = Object.keys(DIM).filter((k) => e[k]); if (set.length !== 1) return null;
    const k = set[0];
    return choice(p(`„${esc(e.s)}“`), mix(rng, { text: Wd[e[k]] }, DIM[k].filter((x) => x !== e[k]).map((x) => ({ text: Wd[x] }))));
  }).filter(Boolean));
}) });
reg('G2-659', { page: pg(1, (rng) => rng.shuffle(L2B().BITTEN.map(([, pic, rude, polite]) => card(`<div style="display:flex;align-items:center;gap:14px">${picImg(pic, 64)}<div class="dec-opts col">${mix(rng, { text: polite }, [{ text: rude }]).map(KIT.opt).join('')}</div></div>`)))) });
// a question that names its own sign ("Wo stehen die Märchenbücher?" → Märchen) asks nothing; and a sign a book could also stand under is never the wrong option (horses: Tiere, not Natur und Wetter or Sport; the moon: Weltraum, not Natur und Wetter; a picture book: not Märchen)
const SIGN_NEAR = { tiere: ['wissen', 'sport'], weltraum: ['wissen'], wissen: ['tiere', 'weltraum'], bilder: ['maerchen'], maerchen: ['bilder'] };
reg('G2-663', { page: pg(1, (rng) => { const S = L2B().BUECH.signs; return rng.shuffle(L2B().BUECH.find.map(([q, id]) => { const right = S.find((s) => s.id === id); if (!right || q.toLowerCase().includes(right.label.toLowerCase())) return null; return choice(p(esc(q)), mix(rng, { text: right.label }, rng.shuffle(S.filter((s) => s.id !== id && !(SIGN_NEAR[id] || []).includes(s.id))).slice(0, 2).map((s) => ({ text: s.label })))); }).filter(Boolean)); }) });
reg('G2-664', { page: pg(2, (rng) => {
  const Q = [['autorin', 'Wer hat das Buch geschrieben?'], ['illu', 'Wer hat die Bilder gemalt?']];
  const out = [];
  for (const c of L2B().COVERS) for (const [k, q] of Q) {
    const cover = `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:200px;padding:8px 10px;border-radius:10px;background:${c.color};color:#FFFFFF;font-family:'Nunito',sans-serif;text-align:center"><div style="font-weight:700;font-size:13px">${esc(c.autorin)}</div><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:1.15">${esc(c.title)}</div>${picImg(c.pic, 64)}<div style="font-weight:700;font-size:11.5px">Mit Bildern von ${esc(c.illu)}</div><div style="font-weight:600;font-size:10.5px;opacity:0.9">${esc(c.verlag)}</div></div>`;
    out.push(card(`<div style="display:flex;gap:14px;align-items:center">${cover}<div style="display:flex;flex-direction:column;gap:8px">${p(esc(q), 'dec-q')}<div class="dec-opts col">${mix(rng, { text: c[k] }, [{ text: c[k === 'autorin' ? 'illu' : 'autorin'] }, { text: c.verlag }]).map(KIT.opt).join('')}</div></div></div>`));
  }
  return rng.shuffle(out);
}) });
reg('G2-667', { page: pg(1, (rng) => { const R = L2B().ROTK, out = []; for (let i = 0; i + 1 < R.length; i++) { const j = i + 1; out.push(choice(p('Was passiert zuerst?', 'dec-q'), mix(rng, { text: R[i].what }, [{ text: R[j].what }]), { dir: 'col' })); } /* (F-5 review) neighbouring events only: in all pairs the happy ending was always wrong and the first event always right */ return rng.shuffle(out); }) });
reg('G2-669', { write: () => L2B().ERLEBNIS.ideas.map((x, i) => ({ id: 'erlebnis:' + i, prompt: `Ein Erlebnis ${x}. Erzähle, was du erlebt hast: Anfang, Mitte und Schluss.` })) });
reg('G2-672', { page: pg(1, (rng) => {
  const E = L2B().EINLADUNG, Q = Object.fromEntries(E.facts.map(([k, q]) => [k, q]));
  const out = [];
  E.notes.forEach((n) => {
    for (const miss of ['wozu', 'wann', 'wo']) {   // (F-5 review) "Was mitbringen?" is a courtesy, not a part an invitation must have: it is never the missing one
      if (!Q[miss]) continue;
      const parts = [`Liebe Kinder,`, miss === 'wozu' ? 'wir laden euch herzlich ein.' : `wir laden euch herzlich zu unserem ${n.wozu} ein.`,
        miss === 'wann' ? `Wir treffen uns ${n.wo}.` : miss === 'wo' ? `Wir treffen uns am ${n.wann}.` : `Wir treffen uns am ${n.wann} ${n.wo}.`,
        miss === 'was' ? '' : `Bitte bringt ${n.was} mit.`, `Eure ${n.wer}`].filter(Boolean);
      const letter = `<div class="dec-box" style="font-family:'Nunito',sans-serif;font-weight:700;font-size:15.5px;line-height:1.35;color:#3A3530">${parts.map(esc).join('<br>')}</div>`;
      const wrongs = rng.shuffle(['wozu', 'wann', 'wo', 'was'].filter((k) => k !== miss && Q[k])).slice(0, 2);
      out.push(choice(letter + p('Was fehlt in der Einladung?', 'dec-q'), mix(rng, { text: Q[miss] }, wrongs.map((k) => ({ text: Q[k] })))));
    }
  });
  return rng.shuffle(out);
}) });
reg('G2-673', { page: pg(2, (rng) => {
  const P = Object.fromEntries(L2B().BRIEF_PARTS), out = [];
  for (const b of L2B().BRIEF) {
    const pieces = { ort: `${b.ort}, ${b.datum}`, anrede: b.anrede, gruss: b.gruss, unter: b.unter };
    for (const [k, t] of Object.entries(pieces)) { if (!P[k]) continue; const wrongs = rng.shuffle(Object.keys(P).filter((x) => x !== k && x !== 'text')).slice(0, 2); out.push(choice(`<div class="dec-box dec-p" style="font-size:18px">${esc(t)}</div>`, mix(rng, { text: P[k] }, wrongs.map((x) => ({ text: P[x] }))))); }
  }
  return rng.shuffle(out);
}) });
const rhymeKey = (w) => { const m = /[aeiouäöüy]+[^aeiouäöüy]*$/i.exec(plainSyl(w).toLowerCase().replace(/[^a-zäöüß]/g, '')); return m ? m[0] : w; };
reg('G2-674', { page: pg(2, (rng) => {
  const out = [];
  for (const g of L2B().GEDICHTE) {
    const pairs = g.rhymes.concat(g.third || []);
    for (const [a, b] of g.rhymes) {
      if (a.length < 3) continue;
      const wrongs = rng.shuffle(pairs.flat().filter((x) => x !== a && x !== b && rhymeKey(x) !== rhymeKey(a))).slice(0, 2);
      if (wrongs.length < 2) continue;
      out.push(choice(p(`Was reimt sich auf <b style="color:#146B5E">${esc(a)}</b>?`), mix(rng, { text: b }, wrongs.map((x) => ({ text: x })))));
    }
  }
  return rng.shuffle(out);
}) });
reg('G2-675', {
  page: pg(1, (rng) => {
    const out = [];
    for (const g of L2B().MERKGEDICHTE) for (const st of g.st) for (let i = 0; i + 1 < st.length; i += 2) {
      const [l1, w1] = st[i], [l2, w2] = st[i + 1];
      const end = (w) => (w.match(/[.,!?;:]+$/) || [''])[0];
      const bare = (w) => w.replace(/[.,!?;:]+$/, '');
      const others = g.st.flat().map((x) => bare(x[1])).filter((x) => x !== bare(w2) && x !== bare(w1) && rhymeKey(x) !== rhymeKey(w1));
      const wrongs = rng.shuffle([...new Set(others)]).slice(0, 2);
      if (wrongs.length < 2) continue;
      out.push(choice(p(`${esc(l1)} ${esc(w1)}<br>${esc(l2)} <span style="display:inline-block;width:90px;border-bottom:3px solid #3A3530">&nbsp;</span>${esc(end(w2))}`), mix(rng, { text: bare(w2) }, wrongs.map((x) => ({ text: x })))));
    }
    return rng.shuffle(out);
  })
});
reg('G2-657', { write: () => (L2B().ROLLEN.topics || []).map((t, i) => ({ id: 'gespraech:' + i, prompt: `Gespräch in der Gruppe: ${typeof t === 'string' ? t : (t.q || t.title || t.text || JSON.stringify(t))}` })) });

/* ================================================================ Klasse 3: lit-de-3a (Wortarten, Sätze, Wörterbuch) */
reg('G3-654', { page: pg(2, (rng) => {
  const P = L3A().PRAET, out = [];
  for (const [, stem, rest] of P.verbs) {
    if (/[td]$|[^aeiouäöülrh][mn]$/.test(stem)) continue;
    const [pron, pe, te] = rng.pick(P.persons.filter((x) => x[0] !== 'du'));
    out.push(card(`${p(`Heute <b>${esc(stem + pe)}</b> ${esc(pron)} ${esc(rest)}.`)}${p(`Gestern ${gap(stem + te, 130)} ${esc(pron)} ${esc(rest)}.`)}`));
  }
  return rng.shuffle(out);
}) });
reg('G3-655', { page: pg(3, (rng) => rng.shuffle(L3A().UNREG.pairs.map(([inf, past]) => card(`${p(`<b style="color:#146B5E">${esc(inf)}</b>`)}${p(`ich ${gap(past, 110)}`)}`)))) });
reg('G3-656', { page: pg(1, (rng) => rng.shuffle(L3A().PERF.verbs.map(([, , part, perf, praet]) => {
  const m = /(^|\s)(habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)(?=\s)/.exec(perf);
  if (!m || !perf.includes(' ' + part)) return null;
  const at = m.index + m[1].length, aux = m[2];
  let s = perf.slice(0, at) + '\u0001' + perf.slice(at + aux.length);
  s = s.replace(' ' + part, ' \u0002');
  const html = esc(s).replace('\u0001', gap(aux, 80)).replace('\u0002', gap(part, 130));
  return card(`${p(esc(praet), 'dec-p', 'color:#46625b')}${p(html)}`);
}).filter(Boolean))) });
reg('G3-657', { page: pg(2, (rng) => { const S = L3A().STEIG; return rng.shuffle(S.regular.concat(S.umlaut, S.irregular).map(([a, b, c]) => card(p(`<b>${esc(a)}</b> – ${gap(b, 110)} – am ${gap(c, 120)}`)))); }) });
reg('G3-658', { page: pg(1, (rng) => { const F = L3A().GEF.feelings, out = []; F.forEach(([noun, , sits], i) => sits.forEach((s) => out.push(choice(p(esc(s)), mix(rng, { text: noun }, rng.shuffle(F.filter((x, j) => j !== i)).slice(0, 2).map((x) => ({ text: x[0] }))))))); return rng.shuffle(out); }) });
reg('G3-659', { page: pg(1, (rng) => rng.shuffle(L3A().UMST.three.map(([S, V, R]) => card(`${p(`${esc(S)} ${esc(V)} ${esc(R)}.`)}${p(`${esc(upper1(R))} ${gap(V + ' ' + lowerArt(S), 230)}.`)}`)))) });
reg('G3-660', { page: pg(2, (rng) => { const P = L3A().PRAED; return rng.shuffle(P.one.concat(P.questions).filter((e) => e.p.length === 1).map((e) => { const f = e.f.filter((x) => x !== '?'); return partsCard(f, e.p[0], e.f.includes('?') ? '?' : '.'); })); }) });
reg('G3-661', { page: pg(2, (rng) => { const S = L3A().SUBJ; return rng.shuffle(S.first.concat(S.elsewhere).map((e) => partsCard(e.f, e.s, '.'))); }) });
/** the same list sentence with its commas at other places (as many commas: every option is equally long) */
function commaOptions(rng, start, items, end) {
  const n = items.length, gaps = n;                       // gap 0: after the start; gap i (1 … n-1): after item i
  const right = Array.from({ length: n - 2 }, (_, i) => i + 1);
  const subsets = (arr, k) => (k === 0 ? [[]] : arr.length < k ? [] : subsets(arr.slice(1), k - 1).map((s) => [arr[0]].concat(s)).concat(subsets(arr.slice(1), k)));
  const all = subsets(Array.from({ length: gaps }, (_, i) => i), n - 2).filter((s) => s.join() !== right.join());
  const build = (set) => { let s = start + (set.includes(0) ? ',' : ''); items.forEach((it, i) => { s += (i === n - 1 ? ' und ' : ' ') + it; if (i < n - 1 && set.includes(i + 1)) s += ','; }); return s + end; };
  return mix(rng, { text: build(right) }, rng.shuffle(all).slice(0, 2).map((s) => ({ text: build(s) })));
}
reg('G3-662', { page: pg(1, (rng) => { const K = L3A().KOMMA; return rng.shuffle(K.nouns3.concat(K.nouns45, K.actions).filter((e) => e[1].length >= 3).map(([s, items, end]) => choice('', commaOptions(rng, s, items, end), { dir: 'col' }))); }) });
reg('G3-663', { page: pg(1, (rng) => {
  const R = L3A().REDE, kids = R.kids.map((k) => k[0]), out = [];
  for (const [verb, speech] of R.speech) {
    const who = rng.pick(kids), mark = speech.slice(-1), body = speech.slice(0, -1);
    const right = `${who} ${verb}: „${speech}“`;
    const wrongs = [`${who} ${verb}. „${speech}“`, `${who} ${verb}: „${body}“${mark}`];
    out.push(choice('', mix(rng, { text: right }, wrongs.map((t) => ({ text: t }))), { dir: 'col' }));
  }
  return rng.shuffle(out);
}) });
reg('G3-665', { page: pg(2, (rng) => {
  const W = L3A().WB, out = [];
  for (const list of W.second.concat(W.third)) for (let k = 0; k < 4; k++) {
    const three = rng.shuffle(list).slice(0, 3);
    const first = three.slice().sort((a, b) => a.localeCompare(b, 'de'))[0];
    out.push(choice('', three.map((w) => ({ text: w, ok: w === first }))));
  }
  return rng.shuffle(out);
}) });
reg('G3-666', { page: pg(3, (rng) => {
  const seen = new Set(), out = [];
  for (const t of L3A().GRUND.texts) for (const m of t.text.matchAll(/\{([^|}]+)\|([^|}]+)\|([A-Z])\}/g)) {
    if (seen.has(m[1]) || m[1] === m[2]) continue; seen.add(m[1]);
    out.push(card(`${p(`<b style="color:#146B5E">${esc(m[1])}</b>`)}${p(gap(m[2], 140))}`));
  }
  return rng.shuffle(out);
}) });
reg('G3-669', { page: pg(2, (rng) => rng.shuffle(L3A().VERVOR.sentences.map(([s, pre]) => { const [a, b] = s.split('___'); return card(`<div class="dec-p" style="font-size:18px">${esc(a)}<span style="display:inline-block;width:46px;border-bottom:3px solid #3A3530;margin:0 2px">&nbsp;</span>${esc(b)}</div><div class="dec-opts">${mix(rng, { text: pre }, [{ text: pre === 'ver' ? 'vor' : 'ver' }]).map(KIT.opt).join('')}</div>`); }))) });

/* ================================================================ Klasse 3: lit-de-3b (Sachtexte, Bücher, Gedichte) */
// G3-671 (F-5 review) Beim Lesen das Wichtige finden: a paragraph of the lesson's beaver text and the heading that says
// what it is about (the other paragraphs' headings and two the text has no paragraph for are the wrong options; the dam
// paragraph also names the lodge's entrance, so the lodge is never its wrong option). Without it the unit check read no Sachtext.
const BIBER_HEADS = { aussehen: 'So sieht der Biber aus', burg: 'Die Biberburg', damm: 'Der Biberdamm', futter: 'Das frisst der Biber' };
const BIBER_LURES = ['Die Feinde des Bibers', 'So alt wird ein Biber'], BIBER_NEAR = { damm: ['burg'] };
reg('G3-671', { page: pg(1, (rng) => rng.shuffle(L3B().BIBER.parts.filter((x) => BIBER_HEADS[x.id]).map((x) => {
  const wrong = Object.keys(BIBER_HEADS).filter((k) => k !== x.id && !(BIBER_NEAR[x.id] || []).includes(k)).map((k) => BIBER_HEADS[k]).concat(BIBER_LURES);
  return choice(`<div class="dec-box dec-p" style="font-size:15px;font-weight:600">${esc(x.text)}</div>${p('Welche Überschrift passt zu dem Absatz?', 'dec-q')}`, mix(rng, { text: BIBER_HEADS[x.id] }, rng.shuffle(wrong).slice(0, 2).map((t) => ({ text: t }))), { dir: 'col' });
}))) });
reg('G3-673', { page: pg(1, (rng) => { const K = L3B().TEXTSORT_KINDS; return rng.shuffle(L3B().TEXTSORTEN.filter((t) => t[3].join(' ').length <= 330).map(([, kind, title, lines]) => choice(`<div class="dec-box"><div class="dec-q">${esc(title)}</div><div class="dec-p" style="font-size:14.5px;font-weight:600">${lines.map(esc).join('<br>')}</div></div>${p('Dieser Text …', 'dec-q')}`, mix(rng, { text: K[kind] }, Object.keys(K).filter((k) => k !== kind).map((k) => ({ text: K[k] })))))); }) });
reg('G3-674', { page: pg(1, (rng) => { const Q = L3B().QUELLEN, name = Object.fromEntries(Q.sources.map((s) => [s.id, s.id === 'expertin' ? 'Försterin' : s.name])); /* the expert of the bank is a forester: named as such, and never a wrong option (an expert knows many things) */ /* (F-5 review) a source that may well answer the question too is never the wrong option: a children's magazine has articles and craft pages on any theme (it is wrong only for today's news and tomorrow's weather), the radio tips new books, a book about volcanoes explains the word, the internet knows the city forest */ const MAYBE = { zeitschrift: (q) => !/heute|morgen/.test(q), radio: (q) => /Kinderbücher/.test(q), sachbuch: (q) => /bedeutet das Wort/.test(q), suche: (q) => /unserem/.test(q) };
    return rng.shuffle(Q.questions.map(([q, ok]) => { const yes = ok.filter((id) => name[id]), no = Q.sources.map((s) => s.id).filter((id) => !ok.includes(id) && id !== 'expertin' && !(MAYBE[id] && MAYBE[id](q))); if (!yes.length || no.length < 2) return null; return choice(p(esc(q)), mix(rng, { text: name[rng.pick(yes)] }, rng.shuffle(no).slice(0, 2).map((id) => ({ text: name[id] })))); }).filter(Boolean)); }) });
// G3-675 Sachtext: the facts of the lesson's fact cards (FAKTEN) as a cluster of KEYWORDS (the child makes the sentences;
// a card's whole sentence would be copied, not written)
const SACH_NOTES = {
  eichhoernchen: 'Aussehen – rotbraunes bis dunkelbraunes Fell, buschiger Schwanz fast so lang wie der Körper · Nahrung – Nüsse, Bucheckern, Samen aus Zapfen, manchmal Pilze und Beeren · Lebensraum – Wälder, Parks, große Gärten, Nest im Baum (Kobel) · Besonderes – kopfüber den Stamm hinunter, springt weit von Ast zu Ast',
  maulwurf: 'Aussehen – schwarzes, samtweiches Fell, Vorderpfoten breit wie Schaufeln · Nahrung – am liebsten Regenwürmer, auch Käferlarven und Schnecken · Lebensraum – unter der Erde in Wiesen, Feldern und Gärten, Nest in einer Höhle · Besonderes – sieht schlecht, riecht und fühlt sehr gut, kein Winterschlaf',
  storch: 'Aussehen – weißes Gefieder, schwarze Flügelfedern, langer roter Schnabel, rote Beine · Nahrung – Frösche, Mäuse, Regenwürmer, Insekten, kleine Fische · Lebensraum – im Sommer bei uns an feuchten Wiesen und Teichen, Nest auf Dächern, Kirchtürmen, hohen Masten · Besonderes – klappert laut mit dem Schnabel, segelt lange ohne Flügelschlag',
};
reg('G3-675', { write: () => Object.entries(L3B().FAKTEN).filter(([k]) => SACH_NOTES[k]).map(([k, F]) => ({ id: 'sachtext:' + F.name, prompt: `${F.art.charAt(0).toUpperCase() + F.art.slice(1)}. Stichwörter: ${SACH_NOTES[k]}` })) });
// a mystery on an island is also an adventure, a lost fox's way home also one: those genres are never the wrong option of each other
const GENRE_NEAR = { Abenteuer: ['Detektivgeschichte'], Tiergeschichte: ['Abenteuer'], Detektivgeschichte: ['Abenteuer'] };
reg('G3-676', { page: pg(1, (rng) => { const Bk = L3B().BUECHER, genres = [...new Set(Bk.map((b) => b.genre))]; const LABEL = (g) => (g === 'Abenteuer' ? 'Abenteuergeschichte' : g);   // (F-5 review) a kind of book: "Abenteuergeschichte", like its neighbours
    return rng.shuffle(Bk.map((b) => choice(`<div class="dec-box"><div class="dec-q">${esc(b.title)}</div><div class="dec-p" style="font-size:14.5px;font-weight:600">${esc(b.blurb)}</div></div>${p('Was für ein Buch ist das?', 'dec-q')}`, mix(rng, { text: LABEL(b.genre) }, rng.shuffle(genres.filter((g) => g !== b.genre && !(GENRE_NEAR[b.genre] || []).includes(g))).slice(0, 2).map((g) => ({ text: LABEL(g) })))))); }) });
reg('G3-677', { write: () => [{ id: 'buch:lieblingsbuch', prompt: 'Stelle der Klasse dein Lieblingsbuch vor.' }, { id: 'buch:klassenbuecherei', prompt: 'Stelle der Klasse ein Buch aus der Klassenbücherei vor, das du gelesen hast.' }] });
reg('G3-683', { page: pg(2, (rng) => { const I = L3B().INTERVIEW; return rng.shuffle(I.open.map((q) => [q, 'offen']).concat(I.yesno.map((q) => [q, 'ja'])).map(([q, k]) => choice(p(esc(q)), mix(rng, { text: k === 'offen' ? 'offene Frage' : 'Ja-Nein-Frage' }, [{ text: k === 'offen' ? 'Ja-Nein-Frage' : 'offene Frage' }])))); }) });
reg('G3-684', { page: pg(1, (rng) => {
  const out = [], KINDS = ['eine Geschichte', 'ein Gedicht', 'eine Theaterszene'];
  for (const D of L3B().DREI_TEXTE) {
    for (const para of D.story) if (para.length <= 200) out.push([`<div class="dec-p" style="font-size:15px">${esc(para)}</div>`, 0]);
    for (const st of D.poem) out.push([`<div class="dec-p" style="font-size:15px">${st.map(esc).join('<br>')}</div>`, 1]);
    for (let i = 1; i + 2 < D.scene.length; i += 2) { const lines = D.scene.slice(i, i + 2).filter((l) => l[0]); if (lines.length < 2) continue; out.push([`<div class="dec-p" style="font-size:15px">${lines.map(([who, how, say]) => `<b>${esc(who)}</b>${how ? ` (${esc(how)})` : ''}: ${esc(say)}`).join('<br>')}</div>`, 2]); }
  }
  return rng.shuffle(out.map(([h, k]) => choice(`<div class="dec-box">${h}</div>${p('Das ist …', 'dec-q')}`, mix(rng, { text: KINDS[k] }, KINDS.filter((x, i) => i !== k).map((x) => ({ text: x }))))));
}) });
// (F-5 review, German reader) a stanza is its POEM (data-lcs-text): form B printed the second stanza of form A's poems,
// the same poem, rhyme form and answer. The unit check now takes the four poems, two in each form.
reg('G3-685', { page: pg(2, (rng) => {
  const out = [];
  for (const g of L3B().GEDICHTE) for (const [kind, label] of [['paar', 'Paarreim'], ['kreuz', 'Kreuzreim']]) for (const st of (g[kind] || {}).st || []) if (st.length === 4) out.push(choice(`<div class="dec-p" data-lcs-text="${esc(g[kind].title)}|reim" style="font-size:14.5px">${st.map(esc).join('<br>')}</div>`, mix(rng, { text: label }, [{ text: label === 'Paarreim' ? 'Kreuzreim' : 'Paarreim' }])));
  return rng.shuffle(out);
}) });
reg('G3-687', { write: () => L3B().VORLESEN.map((v) => ({ id: 'vorlesen:' + v.id, prompt: `${v.title}. Text: ${v.text.replace(/\s*\|+\s*/g, ' ').replace(/\s+/g, ' ').trim()}` })) });
// G2-654 Lesetandem: a text of the lesson's level, read aloud (the observation part of de2-gedichte-und-fluessig-lesen)
reg('G2-654', { write: (args) => (L2A().TANDEM[Number(args.difficulty) || 2] || L2A().TANDEM[2]).map((t, i) => ({ id: 'tandem:' + i, prompt: `${t.title}. Text: ${t.lines.join(' ').replace(/(\p{L})-(?=\p{L})/gu, '$1').replace(/\s+/g, ' ').trim()}` })) });

/* ================================================================ Klasse 3: lit-de-3c (Gespräche, Erzählung, Bericht) */
reg('G3-691', { page: pg(1, (rng) => { const K = L3C().ANLIEGEN_KINDS; return rng.shuffle(L3C().ANLIEGEN.map(([t, k]) => choice(p(`„${esc(t)}“`), mix(rng, { text: K[k] }, Object.keys(K).filter((x) => x !== k).map((x) => ({ text: K[x] })))))); }) });
reg('G3-692', { page: pg(2, (rng) => {
  const out = [];
  // (F-5 review) the first word must not tell the kind: every other Du-Botschaft starts with "Immer" / "Nie" ("Immer nimmst du
  // meinen Stift!") and every other Ich-Botschaft with "Das ärgert mich" / "Das macht mich traurig"
  L3C().STREIT.forEach((s, i) => {
    const feel = s.id === 'mitspielen' ? 'ausgeschlossen' : s.id === 'bild' ? 'gekränkt' : 'genervt';
    const inv = /^Du (\S+) (.*?)\b(immer|nie) (.*)$/.exec(s.du);
    const du = i % 2 === 0 && inv ? `${inv[3] === 'immer' ? 'Immer' : 'Nie'} ${inv[1]} du ${(inv[2] + inv[4]).replace(/\s+/g, ' ')}` : s.du;
    const ich = i % 2 === 1 ? `${feel === 'genervt' ? 'Das ärgert mich' : 'Das macht mich traurig'}, weil ${s.weil}.` : `Ich fühle mich ${feel}, weil ${s.weil}.`;
    out.push([du, 'du'], [ich, 'ich']);
  });
  return rng.shuffle(out.map(([t, k]) => choice(p(`„${esc(t)}“`), mix(rng, { text: k === 'ich' ? 'Ich-Botschaft' : 'Du-Botschaft' }, [{ text: k === 'ich' ? 'Du-Botschaft' : 'Ich-Botschaft' }]))));
}) });
reg('G3-694', { write: () => L3C().MEINUNG.map((m) => ({ id: 'meinung:' + m.id, prompt: `Gesprächsrunde: ${m.frage} Sag deine Meinung und begründe sie.` })) });
reg('G3-695', { page: pg(1, (rng) => rng.shuffle(L3C().BEITRAEGE.map((b) => { const right = b.sums.filter((x) => x[1]), wrong = b.sums.filter((x) => !x[1]); if (right.length !== 1 || wrong.length < 2) return null; return choice(`<div class="dec-box dec-p" style="font-size:15px"><b>${esc(b.who)}:</b> „${esc(b.text)}“</div>`, mix(rng, { text: right[0][0] }, wrong.slice(0, 2).map((x) => ({ text: x[0] }))), { dir: 'col' }); }).filter(Boolean))) });
reg('G3-696', { page: pg(2, (rng) => rng.shuffle(L3C().PERSONEN.map((x) => choice(p(`<b>${esc(upper1(x.label))}</b>`)+p('Wie sprichst du diese Person an?', 'dec-q'), mix(rng, { text: x.form === 'du' ? 'du' : 'Sie' }, [{ text: x.form === 'du' ? 'Sie' : 'du' }]))))) });
reg('G3-697', { page: pg(1, (rng) => {
  const out = [], KINDS = ['Einleitung', 'Höhepunkt', 'Schluss'];
  for (const g of L3C().GESCHICHTEN) { const last = g.parts.length - 1; for (const [i, k] of [[0, 0], [g.peak, 1], [last, 2]]) { if (i == null || !g.parts[i] || g.parts[i].length > 330 || (k === 1 && (i === 0 || i === last))) continue; out.push(choice(`<div class="dec-box dec-p" style="font-size:14.5px">${esc(g.parts[i])}</div>`, mix(rng, { text: KINDS[k] }, KINDS.filter((x, j) => j !== k).map((x) => ({ text: x }))))); } }
  return rng.shuffle(out);
}) });
reg('G3-698', { write: () => L3C().REIZWOERTER.map((r) => ({ id: 'reizwort:' + r.word, prompt: `Schreibe eine spannende Geschichte zum Reizwort „${r.word}“.` })) });
// (F-5 review) the lesson's unhelpful answers are all short and the helpful ones long: a check also offers unhelpful
// answers as long as the helpful ones (vague, off the story, about the writer), so length tells nothing
const RUECK_LONG = ['Ich finde deine Geschichte nicht so gut, aber ich weiß nicht genau, warum.', 'Bei uns zu Hause haben wir auch einen Hund, der heißt Bello.', 'Ich habe gestern auch eine Geschichte geschrieben, die war über Piraten.', 'Deine Geschichte ist okay. Mehr fällt mir dazu nicht ein.'];
reg('G3-701', { page: pg(1, (rng) => { const R = L3C().RUECKMELDUNGEN.concat(RUECK_LONG.map((t) => [t, false])), yes = R.filter((x) => x[1]), no = R.filter((x) => !x[1]); return rng.shuffle(yes.map(([t]) => choice('', mix(rng, { text: t }, rng.shuffle(no).slice(0, 2).map((x) => ({ text: x[0] }))), { dir: 'col' }))); }) });
const BERICHT_NOTES = {
  zoo: 'Dienstag – Klasse 3 mit dem Bus in den Zoo, Abfahrt 8 Uhr an der Schule · Elefanten, Giraffen, Pinguine, Erdmännchen · mittags Picknick am Spielplatz · nachmittags Regen, zum Glück Regenjacken dabei',
  bauernhof: 'Donnerstag – Klasse 3 mit dem Fahrrad zum Bauernhof, eine halbe Stunde Fahrt · Kühe gemolken, Ziegen gefüttert, Schweine beobachtet, Küken gestreichelt · mittags frische Milch und Brot · Stall schmutzig, zum Glück Gummistiefel an',
};
reg('G3-703', {
  page: pg(1, (rng) => {
    const out = [];
    const fill = (s, v) => s.replace(/\{k\}/g, v.kind).replace(/\{h\}/g, v.helfer).replace(/\{l\}/g, v.lehrerin).replace(/\{t\}/g, v.tag).replace(/\{a\}/g, v.andererTag).replace(/\{c\}/g, v.klasse);
    const Ws = L3C().W_FRAGEN;
    for (const v of L3C().BERICHT_VARIANTEN) for (const [w, q, right] of Ws) {
      // Was, Wie, Warum and Folgen all tell what happened: never two of them on one card (two answers would fit)
      const GROUP = ['Was', 'Wie', 'Warum', 'Folgen'], inG = GROUP.includes(w);
      // (F-5 review) "Beim Fangenspielen …" also tells when, "mitten auf dem Weg" also where: those are never the wrong option
      const NEAR = { Wie: ['Wann'], Wann: ['Wie'], Warum: ['Wo'], Wo: ['Warum'] };
      const pool = rng.shuffle(Ws.filter((x) => x[0] !== w && !(inG && GROUP.includes(x[0])) && !(NEAR[w] || []).includes(x[0])));
      const pickd = []; for (const x of pool) { if (pickd.length === 2) break; if (GROUP.includes(x[0]) && pickd.some((y) => GROUP.includes(y[0]))) continue; pickd.push(x); }
      if (pickd.length < 2) continue;
      out.push(choice(`<div class="dec-box dec-p" style="font-size:17px">${esc(fill(right, v))}</div>${p('Auf welche Frage antwortet das?', 'dec-q')}`, mix(rng, { text: fill(q, v) }, pickd.map((x) => ({ text: fill(x[1], v) }))), { dir: 'col' }));
    }
    return rng.shuffle(out);
  }),
  // the outing of the lesson "Für wen schreibe ich?" (AUSFLUEGE) as keywords for a report in the school paper
  write: () => L3C().AUSFLUEGE.filter((a) => BERICHT_NOTES[a.id]).map((a) => ({ id: 'bericht:' + a.id, prompt: `${a.name}. Stichwörter: ${BERICHT_NOTES[a.id]}` })),
});
reg('G3-706', { page: pg(1, (rng) => { const K = L3C().KRESSE, out = []; for (let i = 0; i + 1 < K.length; i++) { const j = i + 1; out.push(choice(p('Was machst du zuerst?', 'dec-q'), mix(rng, { text: K[i].brick }, [{ text: K[j].brick }]), { dir: 'col' })); } /* (F-5 review) neighbouring steps only: one step stood in most pairs */ return rng.shuffle(out); }) });
reg('G3-707', { page: pg(1, (rng) => {
  const out = [];
  for (const s of L3C().SPORTFEST) for (const b of s.bubbles) {
    const spoken = s.spoken.filter((w) => new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u').test(b));
    if (spoken.length !== 1) continue;
    const fine = s.fine.filter((w) => b.includes(w));
    if (fine.length < 2) continue;
    out.push(choice(`<div class="dec-box dec-p" style="font-size:15.5px">${esc(s.who)}: „${esc(b)}“</div>${p('Welches Wort sagt man so nur beim Sprechen?', 'dec-q')}`, mix(rng, { text: spoken[0] }, rng.shuffle(fine).slice(0, 2).map((x) => ({ text: x })))));
  }
  return rng.shuffle(out);
}) });

/* ================================================================ Mathe Klasse 3 (e1-math, e2-math-b): the tasks of the lesson, one a card */
const E1 = lazy(() => require('./e1-math.js'));
const E2B = lazy(() => require('./e2-math-b.js'));
const MN = '−';
const eqp = (html) => `<div class="dec-p" style="font-size:21px;display:flex;align-items:center;gap:7px;flex-wrap:wrap">${html}</div>`;
const rint = (rng, a, b) => rng.int(a, b);
/** n distinct tasks from a maker (a task is told by its key); the maker may return null */
function distinct(n, make, keyOf) { const out = [], seen = new Set(); for (let k = 0; k < n * 60 && out.length < n; k++) { const t = make(); if (!t) continue; const key = keyOf(t); if (seen.has(key)) continue; seen.add(key); out.push(t); } return out; }
// G3-633 Rechnen mit Hunderter- und Zehnerzahlen: the big task (300 + 400, 560 + 70)
reg('G3-633', { page: pg(3, (rng) => distinct(30, () => { const kind = rng.pick(['A', 'B', 'C']), o = rng.pick(['+', '-']); const t = E2B().hzTask(kind, o, rng); return t; }, (t) => t.b.join(t.o)).map((t) => card(eqp(`${t.b[0]} ${t.o === '+' ? '+' : MN} ${t.b[1]} = ${gap(t.b[2], 84)}`)))) });
// G3-630 Addieren in Schritten: the three steps of a + b (hundreds, tens, ones), the step results to write
reg('G3-630', { page: pg(2, (rng) => distinct(24, () => {
  const a = rint(rng, 211, 689), b = rint(rng, 111, 299);
  if (a + b >= 1000 || String(b).includes('0') || a % 10 === 0 || E1().halbCross(a, b) > 1) return null;
  return [a, b];
}, (t) => t.join('+')).map(([a, b]) => {
  const st = E1().halbSteps(a, b);
  return card(`${p(`<b style="color:#146B5E">${a} + ${b}</b>`)}${st.map(([x, y, r], i) => eqp((i ? gap(x, 70) : String(x)) + ` + ${y} = ` + gap(r, 70))).join('')}`);
})) });
// G3-634 Schrittweise abziehen: a − b, the hundreds, then the tens, then the ones of b
reg('G3-634', { page: pg(2, (rng) => distinct(24, () => {
  const a = rint(rng, 412, 899), b = rint(rng, 111, 399);
  if (a - b < 100 || String(b).includes('0') || a % 10 === 0) return null;
  const C = require('./column-arithmetic.js'); if (C.regroupCount(a, b, '-') > 1) return null;
  return [a, b];
}, (t) => t.join('-')).map(([a, b]) => {
  const st = E2B().subSteps(a, b);
  return card(`${p(`<b style="color:#146B5E">${a} ${MN} ${b}</b>`)}${st.map(([x, , y, r], i) => eqp((i ? gap(x, 70) : String(x)) + ` ${MN} ${y} = ` + gap(r, 70))).join('')}`);
})) });
// G3-638 Millimeter: a line to measure; its length in cm and mm and in mm
reg('G3-638', { page: pg(1, (rng) => { const A = require('./e2-math-b-art.js'); return distinct(20, () => { const v = rint(rng, 31, 96); return v % 10 && v !== 47 ? v : null; }, (v) => v).map((len) => card(`<div data-lcs-len="${len}" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><div style="line-height:0">${A.mmLine(len)}</div>${eqp(`${gap(Math.floor(len / 10), 46)} cm ${gap(len % 10, 46)} mm = ${gap(len, 60)} mm`)}</div>`)); }) });
// G3-639 Meter und Kilometer: how many metres to 1 km
reg('G3-639', { page: pg(2, (rng) => distinct(30, () => { const x = 10 * rint(rng, 11, 98); return x % 100 ? x : null; }, (x) => x).map((x) => card(eqp(`1 km = ${x} m + ${gap(1000 - x, 70)} m`)))) });
// G3-640 Kommaschreibweise: euros and cents, metres and centimetres
reg('G3-640', { page: pg(2, (rng) => {
  const comma = E2B().comma;
  return distinct(32, () => { const form = rng.pick(['c2ct', 'ct2c', 'm2cm', 'cm2m']), zero = rng.int(0, 3) === 0, v = 100 * rint(rng, 1, 9) + (zero ? rint(rng, 1, 9) : rint(rng, 11, 99)); return (!zero && v % 10 === 0) ? null : { form, v }; }, (t) => t.form + t.v).map(({ form, v }) => {
    const c = comma(v);
    const line = form === 'c2ct' ? `${c} € = ${gap(v, 70)} ct` : form === 'ct2c' ? `${v} ct = ${gap(c, 70)} €` : form === 'm2cm' ? `${c} m = ${gap(v, 70)} cm` : `${v} cm = ${gap(c, 70)} m`;
    return card(eqp(line));
  });
}) });

/* ================================================================ Klasse 1: lit-de-1 — the observation part of de1-ankommen */
reg('G1-679', { write: () => [
  { id: 'kreis:wochenende', prompt: 'Erzähle im Sitzkreis, was du am Wochenende gemacht hast.' },
  { id: 'kreis:spiel', prompt: 'Erzähle im Sitzkreis, was du am liebsten spielst.' },
  { id: 'kreis:vorstellen', prompt: 'Stell dich im Sitzkreis vor: Wie heißt du? Was magst du gern?' },
] });

/* ================================================================ Sachunterricht Klasse 1-3 (SU-1 … SU-3, 2026-12-08)
 * The check cards of the German Sachunterricht types (G1-751 … G1-768, G2-676 … G2-702, G3-708 … G3-736) and of the
 * English-born types the Sachunterricht units hand out (SU_SHARED below). Sachunterricht asks facts, sorting, ordering and
 * labelling: every card is ONE question with its options, drawn from the type's own bank (data/sach/su-de-*.js: the
 * reviewed facts, with the items a German teacher could answer two ways already left out) or, for a shared type, from the
 * facts its lesson teaches. One right option per card, the options shuffled; a sentence that is right on one card is a
 * wrong option only on a card of another question (lists/de.json distinctAnswers keeps two such cards out of one part). */
const SU1 = lazy(() => require('../../data/sach/su-de-1.js'));
const SU2 = lazy(() => require('../../data/sach/su-de-2.js'));
const SU3 = lazy(() => require('../../data/sach/su-de-3.js'));
const SUK = lazy(() => require('./su-de-3-kit.js'));          // fig() with every SU-1 … SU-3 drawing registered
const SU_CSS = `[data-dec] .su-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.3;color:${KIT.INK};padding:4px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start}`;
const suHash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
function suFig(f, px) {
  if (f.html) return `<div style="line-height:0;flex-shrink:0;width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center">${f.html}</div>`;
  return SUK().fig(f, px);
}
/** one card: a question (q), a sentence or a name it is about (s), a figure (f), the right option and two wrong ones drawn
 *  from `wrong` (n: the number of options); `opts` instead gives drawings as the options ([{ html, choice, ok }]) */
function suCard(rng, it) {
  let opts;
  if (it.opts) opts = rng.shuffle(it.opts.slice());
  else {
    const pool = [...new Set(it.wrong)].filter((w) => w && w !== it.right);
    if (!pool.length) throw new Error('de-checks SU: no wrong option beside «' + it.right + '»');
    opts = mix(rng, { text: it.right }, rng.shuffle(pool.slice()).slice(0, (it.n || 3) - 1).map((text) => ({ text })));
  }
  if (opts.filter((o) => o.ok).length !== 1) throw new Error('de-checks SU: a card needs exactly one right option');
  const col = !it.opts && opts.some((o) => o.text.length > 16);
  const body = `${it.q ? p(esc(it.q), 'dec-q') : ''}${it.s ? `<div class="su-s">${esc(it.s)}</div>` : ''}<div class="dec-opts${col ? ' col' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  // (the item is named on the card: two cards that ask «Was stimmt?» about two different sentences are two tasks)
  const attrs = `data-su-item="${suHash((it.q || '') + '|' + (it.s || '') + '|' + (it.right || (it.opts.find((o) => o.ok) || {}).choice))}"`;
  if (!it.f) return card(`<div style="display:flex;flex-direction:column;gap:8px">${body}</div>`, attrs);
  return card(`<div style="display:flex;align-items:center;gap:14px">${suFig(it.f, it.px || 64)}<div style="display:flex;flex-direction:column;gap:8px;min-width:0;flex:1">${body}</div></div>`, attrs);
}
// the items of a bank: true-or-false sentences, questions with their options, a sort (row → its group), a match (a stem →
// its name), steps in order
const sT = (list, yes = 'Was stimmt?', no = 'Was stimmt nicht?') => {
  const t = list.filter((x) => x[1] === true).map((x) => x[0]), f = list.filter((x) => x[1] === false).map((x) => x[0]);
  if (!t.length || !f.length) return [];
  return [...t.map((s) => ({ q: yes, right: s, wrong: f })), ...f.map((s) => ({ q: no, right: s, wrong: t }))];
};
const sQ = (list) => list.map(([q, o, i]) => ({ q, right: o[i], wrong: o.filter((_, j) => j !== i) }));
const sS = (rows, prompts) => rows.filter((r) => prompts[r[1]]).map(([t, c]) => ({ q: prompts[c], right: t, wrong: rows.filter((r) => r[1] !== c).map((r) => r[0]) }));
const sM = (rows, q, o = {}) => { const all = [...new Set(rows.map((r) => r[1]))]; return rows.map(([s, a, f]) => ({ q, ...(o.stem === 'q' ? { q: s } : s != null ? { s } : {}), ...(f ? { f } : {}), right: a, wrong: (o.not && o.not[a]) || all.filter((x) => x !== a) })); };
const sO = (steps, first = 'Was kommt zuerst?') => [{ q: first, right: steps[0], wrong: steps.slice(2) },
  ...steps.slice(0, -1).map((s, i) => ({ q: 'Was kommt gleich danach?', s, right: steps[i + 1], wrong: steps.filter((_, j) => j !== i && j !== i + 1) }))];
const SU_ITEMS = {};
const suReg = (id, items) => { SU_ITEMS[id] = items; CHECKS[id] = { page: pg(1, (rng, lv) => rng.shuffle(items(lv)).map((it) => suCard(rng, it)), { css: SU_CSS }) }; };

/* ---- Klasse 1 ---- */
suReg('G1-751', () => { const D = SU1(), T = D.TIERE, G = D.GABEN;
  return [
    { q: 'Was gibt uns die Kuh?', f: T.kuh, right: 'Milch', wrong: ['Eier', 'Honig', 'Wolle'] },
    { q: 'Was gibt uns das Huhn?', f: T.huhn, right: 'Eier', wrong: ['Milch', 'Honig', 'Wolle'] },
    // (sheep give milk and cheese too: no dairy option beside the sheep)
    { q: 'Was gibt uns das Schaf?', f: T.schaf, right: 'Wolle', wrong: ['Eier', 'Honig'] },
    { q: 'Was gibt uns die Biene?', f: T.biene, right: 'Honig', wrong: ['Milch', 'Eier', 'Wolle'] },
    { q: 'Von welchem Tier kommt der Honig?', f: G.honig, right: 'von der Biene', wrong: ['von der Kuh', 'vom Huhn', 'vom Schwein'] },
    { q: 'Von welchem Tier kommen die Eier?', f: G.eier, right: 'vom Huhn', wrong: ['von der Kuh', 'von der Biene', 'vom Schwein'] },
    { q: 'Von welchem Tier kommt die Wolle?', f: G.wolle, right: 'vom Schaf', wrong: ['von der Kuh', 'vom Huhn', 'von der Biene'] },
    { q: 'Von welchem Tier kommt der Schinken?', f: G.schinken, right: 'vom Schwein', wrong: ['vom Huhn', 'von der Biene'] },
    { q: 'Was wird aus Milch gemacht?', right: 'Käse', wrong: ['Honig', 'Wolle', 'Eier'] },
    { q: 'Was wird aus Milch gemacht?', right: 'Joghurt', wrong: ['Honig', 'Wolle', 'Schinken'] },
    { q: 'Was wird aus Milch gemacht?', right: 'Butter', wrong: ['Honig', 'Wolle', 'Eier'] },
    { q: 'Was fressen die Kühe auf der Weide?', right: 'Gras', wrong: ['Honig', 'Eier'] },
  ]; });
suReg('G1-752', () => { const D = SU1(), gut = D.ZAHN_GUT.map((x) => x.de), bad = D.ZAHN_SCHLECHT.map((x) => x.de);
  return [
    { q: 'Was putzt du nach KAI zuerst?', right: 'die Kauflächen', wrong: ['die Außenflächen', 'die Innenflächen'] },
    { q: 'Was putzt du nach KAI als Zweites?', right: 'die Außenflächen', wrong: ['die Kauflächen', 'die Innenflächen'] },
    { q: 'Was putzt du nach KAI zuletzt?', right: 'die Innenflächen', wrong: ['die Kauflächen', 'die Außenflächen'] },
    { q: 'Wie putzt du die Kauflächen?', right: 'hin und her', wrong: ['in kleinen Kreisen', 'von Rot nach Weiß'] },
    { q: 'Wie putzt du die Außenflächen?', right: 'in kleinen Kreisen', wrong: ['hin und her', 'von Rot nach Weiß'] },
    { q: 'Wie putzt du die Innenflächen?', right: 'von Rot nach Weiß', wrong: ['hin und her', 'in kleinen Kreisen'] },
    ...gut.map((x) => ({ q: 'Was ist gut für die Zähne?', right: x, wrong: bad })),
    ...bad.map((x) => ({ q: 'Was schadet den Zähnen?', right: x, wrong: gut })),
    ...sT(D.ZAHN_SAETZE),
  ]; });
suReg('G1-753', () => { const W = SU1().WINTER;
  // (the pronoun agrees with the animal: der Storch → «Er …», die Schwalbe → «Sie …», das Eichhörnchen → «Es …»)
  const DO = { zieht: 'fliegt im Herbst in den Süden.', schlaf: 'hält Winterschlaf.', ruhe: 'hält Winterruhe.', wach: 'ist den ganzen Winter wach.', bleibt: 'bleibt auch im Winter hier.' };
  // (a squirrel or a badger wakes now and then: «den ganzen Winter wach» is never a wrong option beside them, nor
  // «Winterruhe» beside the hedgehog or the fox)
  const NOT = { zieht: ['schlaf', 'wach'], schlaf: ['zieht', 'wach'], ruhe: ['zieht', 'schlaf'], wach: ['zieht', 'schlaf'], bleibt: ['zieht', 'schlaf'] };
  const PRON = { der: 'Er', die: 'Sie', das: 'Es' };
  const ART = { Storch: 'der', Schwalbe: 'die', Igel: 'der', Fledermaus: 'die', 'Eichhörnchen': 'das', Dachs: 'der', Fuchs: 'der', Hirsch: 'der', Spatz: 'der', Specht: 'der', Elster: 'die' };
  return [
    ...Object.entries(W).flatMap(([k, list]) => list.map((f) => { const P = PRON[ART[f.de]]; return { q: `Was macht ${ART[f.de]} ${f.de} im Winter?`, f, right: P + ' ' + DO[k], wrong: NOT[k].map((x) => P + ' ' + DO[x]) }; })),
    { q: 'Welches Tier hält Winterschlaf?', right: 'die Fledermaus', wrong: ['der Fuchs', 'der Specht'] },
    { q: 'Welches Tier fliegt im Herbst in den Süden?', right: 'der Storch', wrong: ['die Elster', 'das Eichhörnchen'] },
    { q: 'Welches Tier hält Winterruhe?', right: 'der Dachs', wrong: ['die Schwalbe', 'der Hirsch'] },
  ]; });
suReg('G1-754', () => { const LN = SU1().LAUB_NADEL;
  return [
    { q: 'Welcher Teil des Baumes steckt in der Erde?', right: 'die Wurzel', wrong: ['die Krone', 'der Ast'] },
    { q: 'Wie heißt der dicke Teil zwischen Wurzel und Krone?', right: 'der Stamm', wrong: ['der Zweig', 'das Blatt'] },
    { q: 'Wie heißt der obere Teil des Baumes mit den Ästen und Blättern?', right: 'die Krone', wrong: ['der Stamm', 'die Wurzel'] },
    { q: 'Was wächst an den dünnen Zweigen eines Laubbaums?', right: 'die Blätter', wrong: ['die Wurzeln', 'der Stamm'] },
    { q: 'Von welchem Baum ist dieser Zapfen?', f: LN[1][0], right: 'von einem Nadelbaum', wrong: ['von einem Laubbaum'] },
    { q: 'Welcher Baum ist ein Nadelbaum?', right: 'die Tanne', wrong: ['die Eiche', 'die Buche'] },
    { q: 'Welcher Baum ist ein Laubbaum?', right: 'die Eiche', wrong: ['die Tanne', 'die Fichte'] },
    { q: 'Was wird im Herbst bunt?', right: 'die Blätter der Laubbäume', wrong: ['die Nadeln der Tanne', 'die Nadeln der Fichte'] },
    { q: 'Was ist dicker?', right: 'der Ast', wrong: ['der Zweig'] },
    { q: 'Was wächst aus dem Stamm heraus?', right: 'die Äste', wrong: ['die Wurzeln'] },
    { q: 'Woran wachsen die Blätter?', right: 'an den Zweigen', wrong: ['an den Wurzeln', 'in der Erde'] },
    { q: 'Welcher Baum hat Nadeln?', right: 'die Fichte', wrong: ['die Buche', 'die Linde'] },
    { q: 'Welcher Baum hat breite Blätter?', right: 'die Buche', wrong: ['die Tanne', 'die Fichte'] },
  ]; });
suReg('G1-755', () => { const P = Object.fromEntries(SU1().TAG.map((t) => [t.id, { pic: t.pic, de: t.de }]));
  return [
    { q: 'Wann stehst du auf?', f: P.aufstehen, right: 'morgens', wrong: ['mittags', 'abends'] },
    { q: 'Wann frühstückst du?', f: P.fruehstuecken, right: 'morgens', wrong: ['nachmittags', 'abends'] },
    { q: 'Wann gehst du schlafen?', f: P.schlafen, right: 'abends', wrong: ['morgens', 'mittags'] },
    { q: 'Wann bist du in der Schule?', f: P.schule, right: 'vormittags', wrong: ['abends', 'nachts'] },
    { q: 'Wann spielst du nach der Schule?', f: P.spielen, right: 'nachmittags', wrong: ['morgens', 'nachts'] },
    { q: 'Was kommt am Tag zuerst?', right: 'der Morgen', wrong: ['der Mittag', 'der Abend'] },
    { q: 'Was kommt am Tag zuletzt?', right: 'die Nacht', wrong: ['der Morgen', 'der Mittag'] },
    { q: 'Was kommt zwischen Mittag und Abend?', right: 'der Nachmittag', wrong: ['der Morgen', 'die Nacht'] },
    { q: 'Was kommt zwischen Morgen und Mittag?', right: 'der Vormittag', wrong: ['der Nachmittag', 'der Abend'] },
    { q: 'Wann ist es draußen dunkel?', right: 'nachts', wrong: ['mittags', 'nachmittags'] },
  ]; });
suReg('G1-756', () => [
  { q: 'Wer ist am jüngsten?', right: 'das Baby', wrong: ['das Schulkind', 'der Erwachsene'] },
  { q: 'Wer ist am ältesten?', right: 'der alte Mensch', wrong: ['das Schulkind', 'das Baby'] },
  { q: 'Was kommt gleich nach dem Baby?', right: 'das Kindergartenkind', wrong: ['der alte Mensch', 'der Erwachsene'] },
  { q: 'Was kommt gleich nach dem Kindergartenkind?', right: 'das Schulkind', wrong: ['das Baby', 'der alte Mensch'] },
  { q: 'Was kommt gleich vor dem alten Menschen?', right: 'der Erwachsene', wrong: ['das Baby', 'das Kindergartenkind'] },
  { q: 'Was warst du, bevor du in die Schule kamst?', right: 'ein Kindergartenkind', wrong: ['ein Erwachsener', 'ein alter Mensch'] },
  { q: 'Was bist du jetzt?', right: 'ein Schulkind', wrong: ['ein Baby', 'ein Erwachsener'] },
  { q: 'Was war in deinem Leben zuerst?', right: 'Ich habe laufen gelernt.', wrong: ['Ich bin in die Schule gekommen.', 'Ich habe Fahrrad fahren gelernt.'] },
  { q: 'Was war in deinem Leben zuletzt?', right: 'Ich bin in die Schule gekommen.', wrong: ['Ich bin geboren.', 'Ich habe laufen gelernt.'] },
  { q: 'Was steht auf einer Zeitleiste ganz links?', right: 'was zuerst war', wrong: ['was zuletzt war', 'was ich morgen mache'] },
]);
suReg('G1-757', () => { const D = SU1();
  return [...sT(D.WAHR_L1, 'Was kann es wirklich geben?', 'Was ist erfunden?'), ...sT(D.WAHR_L2, 'Was ist wahr?', 'Was ist erfunden?')]; });
suReg('G1-758', () => { const D = SU1(), yes = D.SICHTBAR.filter((x) => x[1]).map((x) => x[0]), no = D.SICHTBAR.filter((x) => !x[1]).map((x) => x[0]);
  return [
    ...yes.map((s) => ({ q: 'Was hilft dir, im Dunkeln gesehen zu werden?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Womit sieht dich ein Autofahrer im Dunkeln schlecht?', right: s, wrong: yes })),
    ...sT(D.SICHT_SAETZE),
  ]; });
suReg('G1-759', () => { const A = require('./su-de-1-art.js'), Z = SU1().ZEICHEN;
  return [
    ...Z.map((z) => ({ q: 'Was bedeutet dieses Zeichen?', f: { html: A.sign(z.id, 60) }, right: z.de, wrong: Z.filter((y) => y !== z).map((y) => y.de) })),
    { q: 'Was zeigt eine Schulwegkarte?', right: 'meinen Weg von zu Hause zur Schule', wrong: ['meinen Stundenplan', 'die Regeln meiner Klasse'] },
    { q: 'Welcher Schulweg ist am sichersten?', right: 'ein Weg mit Ampel und Zebrastreifen', wrong: ['der kürzeste Weg zwischen parkenden Autos', 'ein Weg über die Straße in einer Kurve'] },
    { q: 'Wo gehst du auf dem Schulweg?', right: 'auf dem Gehweg', wrong: ['auf der Straße', 'auf dem Radweg'] },
  ]; });
suReg('G1-760', () => { const R = SU1().KRESSE_ERGEBNIS, all = Object.values(R);
  return [
    { q: 'Wie sieht die Kresse nach einer Woche aus?', s: 'Sie steht am Fenster und wird gegossen.', right: R.gut, wrong: all },
    { q: 'Wie sieht die Kresse nach einer Woche aus?', s: 'Sie steht im dunklen Schrank und wird gegossen.', right: R.dunkel, wrong: all },
    { q: 'Wie sieht die Kresse nach einer Woche aus?', s: 'Sie steht am Fenster und wird nicht gegossen.', right: R.trocken, wrong: all },
    { q: 'Was braucht die Kresse zum Wachsen?', right: 'Licht und Wasser', wrong: ['nur Dunkelheit', 'nur Licht'] },
    { q: 'Welche Kresse wächst am besten?', right: 'die Kresse am Fenster, die gegossen wird', wrong: ['die Kresse im dunklen Schrank', 'die Kresse am Fenster, die nicht gegossen wird'] },
    { q: 'Die Kresse ist gelb, lang und dünn. Was hat ihr gefehlt?', right: 'Licht', wrong: ['Wasser', 'ein bunter Topf'] },
    { q: 'Die Kresse ist welk und vertrocknet. Was hat ihr gefehlt?', right: 'Wasser', wrong: ['Licht', 'ein bunter Topf'] },
  ]; });
suReg('G1-761', () => { const L1 = SU1().PFLEGE_L1;
  // (a need of ONE pet; a pet that shares the need is never a wrong option beside it)
  const NOT = { Hund: ['Katze', 'Goldfisch', 'Hamster'], Katze: ['Hund', 'Goldfisch', 'Kaninchen'], Hamster: ['Hund', 'Goldfisch', 'Kaninchen'], Kaninchen: ['Katze', 'Goldfisch'], Goldfisch: ['Hund', 'Katze', 'Hamster'] };
  return [
    ...L1.map(([f, s]) => ({ q: 'Welches Tier ist gemeint?', s, right: f.de, wrong: NOT[f.de] })),
    { q: 'Wie oft bekommt das Kaninchen frisches Wasser?', right: 'jeden Tag', wrong: ['einmal in der Woche', 'einmal im Monat'] },
    { q: 'Wie oft bekommt das Kaninchen Heu und Futter?', right: 'jeden Tag', wrong: ['einmal in der Woche', 'einmal im Monat'] },
    { q: 'Wie oft machst du den Stall des Kaninchens sauber?', right: 'einmal in der Woche', wrong: ['einmal im Jahr', 'nie'] },
    { q: 'Wie oft schaust du nach, ob es dem Kaninchen gut geht?', right: 'jeden Tag', wrong: ['einmal im Monat', 'nie'] },
  ]; });
suReg('G1-762', () => { const D = SU1();
  const G = { 1: 'Getränke', 2: 'Gemüse und Obst', 3: 'Hülsenfrüchte und Nüsse', 4: 'Getreide und Kartoffeln', 5: 'Öle und Fette', 6: 'Milch und Milchprodukte', 7: 'Fisch, Fleisch und Eier' };
  return [
    ...D.KREIS_ESSEN.map(([f, g]) => ({ q: 'In welche Gruppe des Ernährungskreises gehört das?', f, s: f.de, right: G[g], wrong: Object.values(G) })),
    // (not "Was solltest du am meisten trinken?": the K-203 part of the same unit asks for the water)
    ...sQ(D.KREIS_FRAGEN.filter((x) => !/trinken/.test(x[0]))),
  ]; });
suReg('G1-763', () => { const E = SU1().ERNTE, W = { fruehling: 'im Frühling', sommer: 'im Sommer', herbst: 'im Herbst', winter: 'im Winter' };
  // (no neighbouring season as a wrong option: strawberries come in May, apples in August, pumpkins into November)
  const NOT = { fruehling: [W.herbst, W.winter], sommer: [W.herbst, W.winter], herbst: [W.fruehling, W.winter], winter: [W.fruehling, W.sommer] };
  return [
    ...Object.entries(E).flatMap(([k, list]) => list.map((f) => ({ q: 'Wann wird das bei uns geerntet?', f, s: f.de, right: W[k], wrong: f.de === 'Kürbis' ? [W.fruehling] : NOT[k] }))),
    { q: 'Was wird bei uns im Herbst geerntet?', right: 'Äpfel', wrong: ['Spargel', 'Kirschen'] },
    { q: 'Was wird bei uns im Sommer geerntet?', right: 'Erdbeeren', wrong: ['Grünkohl', 'Kürbisse'] },
    { q: 'Was wird bei uns im Winter geerntet?', right: 'Grünkohl', wrong: ['Kirschen', 'Erdbeeren'] },
    { q: 'Was wird bei uns im Frühling geerntet?', right: 'Spargel', wrong: ['Äpfel', 'Grünkohl'] },
  ]; });
suReg('G1-764', () => { const B = SU1().BAEUME, names = B.map((b) => b.name);
  return [
    ...B.map((b) => ({ q: 'Von welchem Baum ist dieses Blatt?', f: b.blatt, right: b.name, wrong: names })),
    ...B.map((b) => ({ q: 'Von welchem Baum ist diese Frucht?', f: b.frucht, right: b.name, wrong: names })),
  ]; });
suReg('G1-765', () => { const D = SU1(), names = D.FRUEH.map((f) => f.de);
  return [
    ...D.FRUEH.map((f) => ({ q: 'Wie heißt dieser Frühblüher?', f, right: f.de, wrong: names })),
    { q: 'Warum kann eine Tulpe so früh im Jahr blühen?', right: D.FRUEH_WARUM[0], wrong: D.FRUEH_WARUM.slice(1) },
    { q: 'Welcher Teil der Tulpe ist ihr Vorrat unter der Erde?', right: 'die Zwiebel', wrong: ['die Blüte', 'das Blatt'] },
    { q: 'Was wächst an der Zwiebel nach unten?', right: 'die Wurzeln', wrong: ['die Blüte', 'die Blätter'] },
    { q: 'Wann blüht das Schneeglöckchen?', right: 'schon im Februar oder März', wrong: ['im Juli', 'im Oktober'] },
  ]; });
suReg('G1-766', () => { const F = SU1().FESTE, names = F.map((x) => x.de);
  return [
    ...F.map((x) => ({ q: 'Zu welchem Fest gehört das?', f: x.fig, right: x.de, wrong: names })),
    { q: 'Wann feiern wir Nikolaus?', right: 'am sechsten Dezember', wrong: ['am elften November', 'am vierundzwanzigsten Dezember'] },
    { q: 'Wann feiern wir Sankt Martin?', right: 'am elften November', wrong: ['am sechsten Dezember', 'am ersten Januar'] },
    { q: 'Welches dieser Feste kommt im Schuljahr zuerst?', right: 'Sankt Martin', wrong: ['Ostern', 'Fasching'] },
    { q: 'Welches dieser Feste kommt im Schuljahr zuerst?', right: 'Erntedank', wrong: ['Weihnachten', 'Ostern'] },
    { q: 'Welches dieser Feste kommt im Schuljahr zuerst?', right: 'Nikolaus', wrong: ['Fasching', 'Ostern'] },
    { q: 'Welches dieser Feste kommt im Jahr gleich nach Weihnachten?', right: 'Fasching', wrong: ['Sankt Martin', 'Erntedank'] },
  ]; });
suReg('G1-767', () => { const D = SU1(), safe = D.STELLEN.filter((s) => s.sicher).map((s) => s.de), unsafe = D.STELLEN.filter((s) => !s.sicher).map((s) => s.de);
  return [
    ...safe.map((s) => ({ q: 'Wo gehst du sicher über die Straße?', right: s, wrong: unsafe })),
    ...unsafe.map((s) => ({ q: 'Wo ist es gefährlich, über die Straße zu gehen?', right: s, wrong: safe })),
    ...sO(D.SCHRITTE.map((s) => s.de), 'Was machst du zuerst, wenn du über die Straße gehen willst?'),
    { q: 'Warum gehst du nicht zwischen parkenden Autos über die Straße?', right: 'Die Autofahrer können mich dort nicht sehen.', wrong: ['Dort ist der Weg zu lang.', 'Dort ist es zu laut.'] },
    { q: 'Warum bleibst du am Bordstein stehen?', right: 'Damit ich schauen kann, ob ein Auto kommt.', wrong: ['Damit ich mich ausruhen kann.', 'Damit ich meine Schuhe binden kann.'] },
    { q: 'Ein Auto hält am Zebrastreifen. Was machst du, bevor du gehst?', right: 'Ich schaue, ob der Fahrer mich gesehen hat.', wrong: ['Ich renne sofort los.', 'Ich spiele auf dem Zebrastreifen.'] },
    { q: 'Wie gehst du über die Straße?', right: 'zügig, ohne zu rennen', wrong: ['ganz langsam und trödelnd', 'im Zickzack'] },
    { q: 'Hier gibt es keine Ampel und keinen Zebrastreifen. Wann gehst du über die Straße?', right: 'wenn von beiden Seiten kein Auto kommt', wrong: ['wenn ein Auto schon ganz nah ist', 'wenn ich es eilig habe'] },
    { q: 'Was ist gefährlich, wenn du über die Straße gehst?', right: 'mit dem Handy spielen', wrong: ['nach links und rechts schauen', 'am Bordstein stehen bleiben'] },
  ]; });
suReg('G1-768', () => { const D = SU1(), G = ['Es freut sich.', 'Es warnt.', 'Es hat Angst.'];
  return [
    ...D.KOERPER.map((k) => ({ q: 'Wie geht es dem Tier?', f: { art: k.art, de: k.de }, s: k.de, right: G[k.g], wrong: G })),
    ...sT(D.TIER_REGELN),
    { q: 'Ein fremder Hund kommt auf dich zu. Was machst du?', right: 'Ich bleibe ruhig stehen.', wrong: ['Ich renne schnell weg.', 'Ich schreie laut.'] },
  ]; });

/* ---- Klasse 2 ---- */
suReg('G2-676', () => [
  ...sT([['Hundert Cent sind ein Euro.', true], ['Zwei Fünfzig-Cent-Stücke sind zusammen ein Euro.', true], ['Ein Zwei-Euro-Stück ist mehr wert als ein Fünf-Euro-Schein.', false],
    ['Ein Zwanzig-Cent-Stück ist mehr wert als ein Ein-Euro-Stück.', false], ['Fünf Ein-Euro-Stücke sind so viel wert wie ein Fünf-Euro-Schein.', true], ['Ein Zehn-Euro-Schein ist weniger wert als ein Fünf-Euro-Schein.', false]]),
  { q: 'Du hast vier Euro. Der Ball kostet drei Euro. Wie viel Geld bleibt dir?', right: 'ein Euro', wrong: ['zwei Euro', 'sieben Euro'] },
  { q: 'Du hast fünf Euro. Das Heft kostet zwei Euro. Wie viel Geld bleibt dir?', right: 'drei Euro', wrong: ['zwei Euro', 'sieben Euro'] },
  { q: 'Du hast drei Euro. Was kannst du davon kaufen?', right: 'eine Milch für zwei Euro', wrong: ['einen Teddybären für vier Euro', 'einen Drachen für vier Euro'] },
  { q: 'Was bekommst du an der Kasse zurück, wenn du mit zu viel Geld bezahlst?', right: 'das Wechselgeld', wrong: ['das Pfand', 'das Taschengeld'] },
  { q: 'Du möchtest einen Ball für drei Euro und hast nur einen Euro. Was kannst du tun?', right: 'mein Taschengeld ein paar Wochen sparen', wrong: ['den Ball einfach mitnehmen', 'den Ball im Laden verstecken'] },
]);
suReg('G2-677', () => { const D = SU2(), yes = D.WERBUNG.filter((w) => w.kann).map((w) => w.versprechen), no = D.WERBUNG.filter((w) => !w.kann).map((w) => w.versprechen);
  return [
    ...yes.map((s) => ({ q: 'Welches Werbeversprechen kann stimmen?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Welches Werbeversprechen kann nicht stimmen?', right: s, wrong: yes })),
    ...sT(D.WERBE_SAETZE),
    { q: 'Welches Medium kannst du nur hören?', right: 'ein Hörspiel', wrong: ['ein Buch', 'ein Comic'] },
  ]; });
suReg('G2-678', () => [
  { q: 'Wie siehst du ein Zimmer auf einem Plan?', right: 'von oben', wrong: ['von der Seite', 'von unten'] },
  { q: 'Wie sieht ein runder Tisch von oben aus?', right: 'wie ein Kreis', wrong: ['wie ein Dreieck', 'wie ein langes Rechteck'] },
  { q: 'Wie sieht ein Buch von oben aus?', right: 'wie ein Rechteck', wrong: ['wie ein Kreis', 'wie ein Dreieck'] },
  { q: 'Wie groß ist alles auf einem Plan?', right: 'kleiner als in Wirklichkeit', wrong: ['größer als in Wirklichkeit', 'genauso groß wie in Wirklichkeit'] },
  { q: 'Was erklärt die Legende auf einem Plan?', right: 'was die Zeichen bedeuten', wrong: ['wie alt der Plan ist', 'wer den Plan gemalt hat'] },
  { q: 'Was zeichnest du auf dem Plan des Klassenzimmers nicht ein?', right: 'die Kinder, die gerade im Raum sind', wrong: ['die Tische', 'die Tür'] },
  { q: 'Was zeigt ein Plan des Klassenzimmers?', right: 'wo die Möbel stehen', wrong: ['wie spät es ist', 'wie das Wetter wird'] },
]);
suReg('G2-679', () => { const D = SU2(), dorf = D.ORT_MERKMALE.filter((m) => m.ort === 'dorf').map((m) => m.text), stadt = D.ORT_MERKMALE.filter((m) => m.ort === 'stadt').map((m) => m.text), names = D.ORTE.map((o) => o.de);
  return [
    ...dorf.map((t) => ({ q: 'Was ist typisch für ein Dorf?', right: t, wrong: stadt })),
    ...stadt.map((t) => ({ q: 'Was ist typisch für eine Stadt?', right: t, wrong: dorf })),
    ...D.ORTE.map((o) => ({ q: 'Welcher Ort ist gemeint?', s: o.zweck, right: o.de, wrong: names })),
  ]; });
suReg('G2-680', () => { const D = SU2(), Z = D.BUS_ZEICHEN;
  return [
    ...sO(D.BUS_SCHRITTE, 'Was machst du zuerst, wenn du mit dem Bus fährst?'),
    ...sT(D.BUS_SAETZE),
    ...Z.map((z) => ({ q: 'Was bedeutet dieses Zeichen?', f: z.f, right: z.de, wrong: Z.filter((y) => y !== z).map((y) => y.de) })),
  ]; });
suReg('G2-681', () => { const D = SU2(), tun = D.PARCOURS.map((x) => x.tun);
  return [...D.PARCOURS.map((x) => ({ q: 'Was machst du an dieser Station?', f: x.f, right: x.tun, wrong: tun })), ...sT(D.ROLLER_SAETZE)]; });
suReg('G2-682', () => { const D = SU2();
  return [
    ...D.LUFT.map((x) => ({ q: x.frage, f: x.f, right: x.opts[x.right], wrong: x.opts.filter((_, j) => j !== x.right) })),
    { q: 'Warum bleibt das Taschentuch im umgedrehten Glas trocken?', right: D.LUFT[0].warum, wrong: ['Das Taschentuch ist wasserdicht.', 'Das Wasser ist zu kalt.'] },
    ...sT(D.LUFT_SAETZE),
  ]; });
suReg('G2-683', () => { const D = SU2(), W = { gewitter: 'bei Gewitter', hitze: 'bei Hitze', glaette: 'bei Glätte' };
  return [
    ...D.WETTER_REGELN.map(([s, k]) => ({ q: 'Wann gilt diese Regel?', s, right: W[k], wrong: Object.values(W) })),
    ...D.WETTER_RICHTIG.map((s) => ({ q: 'Was ist richtig?', right: s, wrong: D.WETTER_FALSCH })),
    ...D.WETTER_FALSCH.map((s) => ({ q: 'Was ist falsch?', right: s, wrong: D.WETTER_RICHTIG })),
  ]; });
suReg('G2-684', () => { const D = SU2(), help = D.FEUER_SAETZE.filter((x) => x[1] === 'hilft').map((x) => x[0]), risk = D.FEUER_SAETZE.filter((x) => x[1] === 'gefahr').map((x) => x[0]);
  return [
    ...help.map((s) => ({ q: 'Wo hilft uns das Feuer?', right: s, wrong: risk })),
    ...risk.map((s) => ({ q: 'Was ist gefährlich?', right: s, wrong: help })),
    ...sT(D.FEUER_REGELN),
    ...sQ([D.FEUER_GLAS]),
  ]; });
suReg('G2-685', () => { const D = SU2();
  const DO = { Rauchmelder: 'Er piept laut, wenn es Rauch gibt.', 'Feuerlöscher': 'Das Schild zeigt, wo der Feuerlöscher hängt.', Notausgang: 'Das Schild zeigt den Weg nach draußen.', Sammelstelle: 'Das Schild zeigt, wo sich alle draußen treffen.' };
  return [
    ...D.BRAND_ZEICHEN.map((z) => ({ q: 'Was bedeutet das?', f: z.f, right: DO[z.de], wrong: Object.values(DO) })),
    // (the green sign is the sign card's answer: the order cards and the sentences do not name it)
    ...sO(D.ALARM.map((x) => (/grünen Schild/.test(x) ? 'Ich gehe mit meiner Klasse ruhig hinaus.' : x)), 'Was machst du beim Feueralarm zuerst?'),
    ...sT(D.BRAND_SAETZE.filter((x) => !/Schild/.test(x[0]))),
  ]; });
suReg('G2-686', (lv) => { const D = SU2(), help = D.HILFE.map((h) => h[1]);
  // (level 1 is the page the Klasse-3 lesson "Erste Hilfe bei kleinen Verletzungen" hands out: its part asks first aid;
  // the sentences name none of the helps the injury cards ask for)
  if (lv === 1) return [
    ...D.HILFE.map(([s, h]) => ({ q: 'Wie hilfst du?', s, right: h, wrong: help })),
    ...sT([['Bei einer Verletzung bleibe ich ruhig und hole einen Erwachsenen.', true], ['Ich lasse ein verletztes Kind nicht allein, bis Hilfe da ist.', true],
      ['Einem verletzten Kind helfe ich nur, wenn es mein Freund ist.', false], ['Den Verbandskasten darf nur eine Ärztin oder ein Arzt öffnen.', false]]),
  ];
  return [
    ...sQ(D.NOTRUF_FRAGEN),
    // (the three small injuries are the Klasse-3 lesson's, level 1 above: no box of one unit check stands in the other)
    // (the sentence «Den Notruf 112 kann man kostenlos anrufen» is not a card: «kostenlos» stands on no check)
    ...sT(D.NOTRUF_SAETZE.filter((x) => !/kostenlos|Nasenbluten/.test(x[0])).concat([['Den Notruf kann man von jedem Telefon aus anrufen.', true]])),
  ]; });
suReg('G2-687', () => { const D = SU2(), tut = D.BERUFE.map((b) => b.tut), F = D.FELDER;
  return [
    ...D.BERUFE.map((b) => ({ q: 'Was macht diese Person bei der Arbeit?', f: b.f, s: b.de, right: b.tut, wrong: tut })),
    ...D.BERUF_SAETZE.map(([s, k]) => ({ q: 'Zu welchem Bereich gehört diese Arbeit?', s, right: F[k], wrong: Object.values(F) })),
    ...sQ([D.BERUF_FRAGE]),
  ]; });
suReg('G2-688', () => { const D = SU2(), own = D.LEUCHTET.filter((x) => x.selbst).map((x) => x.f.de), not = D.LEUCHTET.filter((x) => !x.selbst).map((x) => x.f.de);
  return [
    ...own.map((s) => ({ q: 'Was leuchtet selbst?', right: s, wrong: not })),
    ...not.map((s) => ({ q: 'Was leuchtet nicht selbst?', right: s, wrong: own })),
    ...sQ(D.SONNE_FRAGEN),
    ...sT(D.SONNE_SAETZE),
  ]; });
suReg('G2-689', () => [
  ...sT(SU2().SCHATTEN_SAETZE),
  { q: 'Was brauchst du, damit ein Schatten entsteht?', right: 'Licht und einen Gegenstand', wrong: ['nur Wasser', 'nur Dunkelheit'] },
  { q: 'Die Lampe steht links vom Ball. Wo ist der Schatten des Balls?', right: 'rechts vom Ball', wrong: ['links vom Ball', 'über dem Ball'] },
  { q: 'Welche Farbe hat ein Schatten?', right: 'Er ist dunkel.', wrong: ['Er ist so bunt wie der Gegenstand.', 'Er ist so hell wie die Lampe.'] },
]);
suReg('G2-690', () => { const D = SU2(), yes = D.SAUGT.filter((x) => x.saugt).map((x) => x.f.de), no = D.SAUGT.filter((x) => !x.saugt).map((x) => x.f.de);
  return [
    ...yes.map((s) => ({ q: 'Was saugt Wasser auf?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Was saugt kein Wasser auf?', right: s, wrong: yes })),
    ...sQ(D.WASSER_FRAGEN),
    ...sT(D.WASSER_SAETZE.filter((x) => !/Schwamm/.test(x[0]))),
  ]; });
suReg('G2-691', () => { const D = SU2(), yes = D.LOESEN.filter((x) => x.loest).map((x) => x.f.de), no = D.LOESEN.filter((x) => !x.loest).map((x) => x.f.de);
  return [
    ...yes.map((s) => ({ q: 'Was löst sich in Wasser auf?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Was löst sich in Wasser nicht auf?', right: s, wrong: yes })),
    ...sQ(D.LOESEN_FRAGEN),
    ...sT([['Zucker löst sich in warmem Wasser schneller auf als in kaltem.', true], ['Gelöstes Salz ist noch im Wasser: Man kann es schmecken.', true], ['Sand löst sich auf, wenn man nur lange genug rührt.', false]]),
  ]; });
suReg('G2-692', () => { const D = SU2(), drink = D.FLASCHEN.filter((x) => x.trinken).map((x) => x.f.de), not = D.FLASCHEN.filter((x) => !x.trinken).map((x) => x.f.de), mean = D.GHS.map((g) => g.heisst);
  return [
    ...not.map((s) => ({ q: 'Was darf man auf keinen Fall trinken?', right: s, wrong: drink })),
    ...drink.map((s) => ({ q: 'Was kann man trinken?', right: s, wrong: not })),
    ...D.GHS.map((g) => ({ q: 'Was bedeutet dieses Zeichen?', f: g.f, right: g.heisst, wrong: mean })),
    ...sT(D.GEFAHR_SAETZE),
  ]; });
suReg('G2-693', () => { const D = SU2(), yes = D.PAUSE.filter((x) => x.vermeidet).map((x) => x.f.de), no = D.PAUSE.filter((x) => !x.vermeidet).map((x) => x.f.de);
  return [
    ...yes.map((s) => ({ q: 'Womit vermeidest du Müll in der Pause?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Was ist nach der Pause Müll?', right: s, wrong: yes })),
    // (the sentences and the bin question name none of the pause things the cards above ask about)
    ...sT([['Mit einer Stofftasche einkaufen spart Müll.', true], ['Kaputtes Spielzeug kann man oft reparieren.', true], ['Kleidung, die mir zu klein ist, kann ein anderes Kind weitertragen.', true],
      ['Jeden Tag eine neue Plastiktüte spart Müll.', false], ['Was kaputt ist, werfe ich immer sofort weg.', false]]),
    { q: 'In welche Tonne kommt der leere Joghurtbecher?', right: 'in die Gelbe Tonne', wrong: ['in die Papiertonne', 'in die Biotonne'] },
  ]; });
suReg('G2-694', () => { const D = SU2(), strom = D.GERAETE.filter((g) => g.braucht === 'strom').map((g) => g.f.de), wasser = D.GERAETE.filter((g) => g.braucht === 'wasser').map((g) => g.f.de);
  return [
    ...strom.map((s) => ({ q: 'Was braucht Strom?', right: s, wrong: wasser })),
    ...wasser.map((s) => ({ q: 'Was braucht Wasser?', right: s, wrong: strom })),
    ...sQ(D.SPAR_FRAGEN),
    ...sT(D.SPAR_SAETZE),
  ]; });
suReg('G2-695', () => [
  ...sT(SU2().HOF_SAETZE),
  { q: 'Was machst du mit einem Bonbonpapier auf dem Schulhof?', right: 'Ich werfe es in den Mülleimer.', wrong: ['Ich werfe es ins Beet.', 'Ich lasse es liegen.'] },
  { q: 'Wie hilfst du den Pflanzen im Schulhofbeet?', right: 'Ich gieße sie, wenn es lange nicht geregnet hat.', wrong: ['Ich pflücke alle Blüten ab.', 'Ich spiele im Beet Fußball.'] },
  { q: 'Was ist auf dem Schulhof fair?', right: 'Wir wechseln uns an der Schaukel ab.', wrong: ['Die Großen bekommen immer die Schaukel.', 'Wer am stärksten schubst, darf schaukeln.'] },
]);
suReg('G2-696', () => { const D = SU2(), names = D.WIESE.map((w) => w.de);
  return [
    ...D.WIESE.map((w) => ({ q: 'Wie heißt diese Pflanze?', f: w.f, right: w.de, wrong: names })),
    { q: 'Welche Pflanze ist giftig?', right: 'der Hahnenfuß', wrong: ['das Gänseblümchen', 'der Klee'] },
    { q: 'Welche Pflanze ist giftig?', right: 'die Herbstzeitlose', wrong: ['der Löwenzahn', 'der Spitzwegerich'] },
    ...sQ([D.GIFT_FRAGE]),
    ...sT(D.WIESE_SAETZE),
  ]; });
suReg('G2-697', () => { const D = SU2(), T = D.TIERE, names = D.TIER_RAETSEL.map(([k]) => T[k].de);
  const ins = Object.entries(D.INSEKT).filter(([, v]) => v).map(([k]) => T[k].de), not = Object.entries(D.INSEKT).filter(([, v]) => !v).map(([k]) => T[k].de);
  return [
    ...D.TIER_RAETSEL.map(([k, s]) => ({ q: 'Welches Tier ist das?', s, right: T[k].de, wrong: names })),
    ...ins.map((s) => ({ q: 'Welches Tier ist ein Insekt?', right: s, wrong: not })),
    ...not.map((s) => ({ q: 'Welches Tier ist kein Insekt?', right: s, wrong: ins })),
    { q: 'Wie viele Beine hat ein Insekt?', right: 'sechs', wrong: ['acht', 'vier'] },
  ]; });
suReg('G2-698', () => { const D = SU2();
  return [
    { q: 'Wer frisst die Schnecke?', s: 'Salat → Schnecke → ?', right: 'der Igel', wrong: ['die Heuschrecke', 'der Regenwurm'] },
    { q: 'Wer frisst die Maus?', s: 'Eichel → Maus → ?', right: 'die Eule', wrong: ['die Schnecke', 'die Heuschrecke'] },
    { q: 'Wer frisst die Heuschrecke?', s: 'Gras → Heuschrecke → ?', right: 'das Rotkehlchen', wrong: ['die Schnecke', 'der Regenwurm'] },
    { q: 'Was steht am Anfang dieser Kette?', s: '? → Maus → Eule', right: 'die Eichel', wrong: ['die Katze', 'das Rotkehlchen'] },
    { q: 'Was steht am Anfang dieser Kette?', s: '? → Schnecke → Igel', right: 'der Salat', wrong: ['die Eule', 'die Katze'] },
    { q: 'Wer frisst das Rotkehlchen?', s: 'Gras → Heuschrecke → Rotkehlchen → ?', right: 'die Katze', wrong: ['die Schnecke', 'die Maus'] },
    { q: 'Was steht am Anfang jeder Nahrungskette?', right: 'eine Pflanze', wrong: ['ein großes Tier', 'ein kleines Tier'] },
    ...sQ([D.PFEIL_FRAGE]),
    ...sT(D.KETTE_SAETZE),
  ]; });
suReg('G2-699', () => { const D = SU2(), USE = { 'Säge': 'zum Sägen', Hammer: 'zum Nageln', Schraubendreher: 'zum Schrauben', Schere: 'zum Schneiden von Papier', 'Maßband': 'zum Messen', Wasserwaage: 'um zu prüfen, ob etwas gerade ist' };
  return [
    ...D.WERKZEUG.map((w) => ({ q: 'Wozu brauchst du dieses Werkzeug?', f: w.f, right: USE[w.f.de], wrong: Object.values(USE) })),
    ...sQ(D.WERKZEUG_FRAGEN),
    ...sT(D.WERKZEUG_SAETZE),
  ]; });
suReg('G2-700', () => { const D = SU2(), fig = (f) => suFig(f, 90);
  return [
    ...D.TURM_PAARE.map((t) => ({ q: 'Welcher Turm steht stabiler?', opts: [{ html: fig(t.stabil), choice: t.stabil.de, ok: true }, { html: fig(t.wackelt), choice: t.wackelt.de, ok: false }] })),
    ...sT(D.TURM_SAETZE),
  ]; });
suReg('G2-701', () => { const D = SU2();
  return [
    ...sT(D.FAHR_SAETZE),
    ...sQ(D.FAHR_FRAGEN),
    { q: 'Was brauchen die Räder, damit sie sich drehen können?', right: 'eine Achse', wrong: ['ein Lenkrad', 'eine Hupe'] },
    { q: 'Womit misst du, wie weit das Auto gerollt ist?', right: 'mit einem Maßband', wrong: ['mit einer Uhr', 'mit einer Waage'] },
  ]; });
suReg('G2-702', () => { const D = SU2(), S = { holz: 'aus Holz', stein: 'aus Naturstein', ziegel: 'aus Ziegelsteinen' };
  return [
    ...D.BAUWERKE.map((b) => ({ q: 'Woraus ist dieses Bauwerk gebaut?', f: b.f, s: b.de, right: S[b.stoff], wrong: Object.values(S) })),
    { q: 'Was machst du zuerst, wenn du nach einem Plan baust?', right: 'Ich schaue mir den Plan genau an.', wrong: ['Ich baue einfach los.', 'Ich lege den Plan weg.'] },
    { q: 'Was zeigt eine Modellzeichnung?', right: 'wie das fertige Bauwerk aussehen soll', wrong: ['wie alt das Holz ist', 'wer das Bauwerk bezahlt'] },
  ]; });

/* ---- Klasse 3 ---- */
const words18 = (s) => s.replace('unter 18 Jahren', 'unter achtzehn Jahren').replace('unter 10 Jahren', 'unter zehn Jahren').replace('16 Bundesländer', 'sechzehn Bundesländer');
suReg('G3-708', () => { const D = SU3(), names = D.RECHTE.map((r) => r.recht), recht = D.RECHT_WUNSCH.filter((x) => x[1] === 'recht').map((x) => x[0]), wunsch = D.RECHT_WUNSCH.filter((x) => x[1] === 'wunsch').map((x) => x[0]);
  return [
    ...D.RECHTE.map((r) => ({ q: 'Welches Kinderrecht ist hier gemeint?', s: r.bsp, right: r.recht, wrong: names })),
    // (not the right-or-wish cards, and no sentence about opinions, hitting, school or having a say: each of them names
    // the answer of a scenario card above — «zur Schule gehen» beside Lena, who goes to school)
    ...sT(D.RECHTE_SAETZE.filter(([x]) => !/Meinung|schlagen|Schule|mitbestimmen/.test(x)).map(([x, v]) => [words18(x), v])),
  ]; });
suReg('G3-709', () => { const D = SU3();
  return [...sO(D.WAHL_SCHRITTE, 'Was kommt bei der Klassensprecherwahl zuerst?'), ...sT(D.WAHL_SAETZE), ...sT(D.GEMEINDE_SAETZE), ...sQ(D.WAHL_FRAGEN.slice(0, 2))]; });
suReg('G3-710', () => { const D = SU3(), names = D.FESTE.map((f) => f.de);
  return [
    ...D.FESTE.map((f) => ({ q: 'Zu welchem Fest gehört dieser Brauch?', s: f.brauch.replace('Am 31. Dezember um Mitternacht', 'Am letzten Abend des Jahres um Mitternacht'), right: f.de, wrong: names })),
    ...D.FESTE.filter((f) => f.rel).map((f) => ({ q: 'Welche Religion feiert dieses Fest?', s: f.de, right: f.rel, wrong: D.RELIGIONEN })),
    ...sT(D.FESTE_SAETZE),
  ]; });
suReg('G3-711', () => { const D = SU3(), acc = (t) => t.replace(/^der Name /, 'den Namen '), ok = D.VERRATEN.filter((x) => x[1] === 'ok').map((x) => acc(x[0])), secret = D.VERRATEN.filter((x) => x[1] === 'geheim').map((x) => acc(x[0]));
  return [
    ...ok.map((s) => ({ q: 'Was darfst du im Internet ruhig verraten?', right: s, wrong: secret })),
    ...secret.map((s) => ({ q: 'Was verrätst du im Internet nicht?', right: s, wrong: ok })),
    ...sT(D.ONLINE_SAETZE), ...sT(D.ECHT_SAETZE),
  ]; });
suReg('G3-712', () => { const D = SU3(), L = D.SCHICHTEN, names = D.ANGEPASST.map((a) => a.f.de);
  return [
    ...D.SCHICHT_DINGE.map(([s, l]) => ({ q: 'In welchem Stockwerk des Waldes findest du das?', s, right: l, wrong: L })),
    { q: 'Welches ist das oberste Stockwerk des Waldes?', right: 'die Baumschicht', wrong: ['die Strauchschicht', 'die Moosschicht'] },
    { q: 'Welches Stockwerk des Waldes liegt ganz unten?', right: 'die Wurzelschicht', wrong: ['die Krautschicht', 'die Strauchschicht'] },
    { q: 'Welches Stockwerk liegt zwischen Baumschicht und Krautschicht?', right: 'die Strauchschicht', wrong: ['die Moosschicht', 'die Wurzelschicht'] },
    ...D.ANGEPASST.map((a) => ({ q: 'Welches Tier ist gemeint?', s: a.satz, right: a.f.de, wrong: names })),
    ...sT(D.WALD_SAETZE),
  ]; });
suReg('G3-713', () => { const D = SU3(), good = D.WALD_MENSCH.filter((x) => x[1] === 'schuetzt').map((x) => x[0]), bad = D.WALD_MENSCH.filter((x) => x[1] === 'schadet').map((x) => x[0]);
  return [
    // (G2-698 already asks the mouse that eats acorns, the plant at the start of a chain and the arrow: Klasse 3 asks the web)
    ...sT(D.NETZ_SAETZE.filter((x) => !/^Die Maus frisst Eicheln|^Am Anfang jeder Nahrungskette/.test(x[0]))),
    ...good.map((s) => ({ q: 'Was schützt den Wald?', right: s, wrong: bad })),
    ...bad.map((s) => ({ q: 'Was schadet dem Wald?', right: s, wrong: good })),
    ...sQ(D.NETZ_FRAGEN.filter((x) => !/Pfeil/.test(x[0]))),
  ]; });
suReg('G3-714', () => [
  ...sT(SU3().MESS_SAETZE.filter((x) => !/Thermometer/.test(x[0]))),
  { q: 'Wo ist es an einem sonnigen Sommermittag am wärmsten?', right: 'auf der Wiese', wrong: ['im Wald', 'am Teich'] },
  { q: 'Wo ist es an einem sonnigen Sommermittag am kühlsten?', right: 'im Wald', wrong: ['auf der Wiese', 'am Teich'] },
  { q: 'Womit misst du die Temperatur?', right: 'mit einem Thermometer', wrong: ['mit einer Becherlupe', 'mit einem Kompass'] },
]);
suReg('G3-715', () => { const D = SU3(), names = Object.values(D.GETREIDE_NAMEN);
  return [
    ...Object.entries(D.GETREIDE).map(([k, f]) => ({ q: 'Welches Getreide ist das?', f, right: D.GETREIDE_NAMEN[k], wrong: names })),
    { q: 'Wo sitzen beim Weizen die Körner?', right: 'in der Ähre', wrong: ['im Halm', 'in der Wurzel'] },
    { q: 'Wie heißen die verdickten Stellen am Halm?', right: 'Knoten', wrong: ['Grannen', 'Ähren'] },
    { q: 'Welches Getreide hat eine Rispe statt einer Ähre?', right: 'Hafer', wrong: ['Weizen', 'Roggen'] },
    ...sT(D.GETREIDE_SAETZE.map((x) => [x[0], x[1]])),
  ]; });
suReg('G3-716', () => { const D = SU3(), shop = D.BACKEN.filter((x) => x[1] === 'baeckerei').map((x) => x[0]), plant = D.BACKEN.filter((x) => x[1] === 'fabrik').map((x) => x[0]);
  return [
    ...sO(D.BROT_SCHRITTE, 'Was kommt auf dem Weg vom Korn zum Brot zuerst?'),
    ...shop.map((s) => ({ q: 'Was passt zu einer Bäckerei?', right: s, wrong: plant })),
    ...plant.map((s) => ({ q: 'Was passt zu einer Brotfabrik?', right: s, wrong: shop })),
    ...sT(D.BROT_SAETZE),
  ]; });
suReg('G3-717', () => { const D = SU3(), eat = D.KARTOFFEL_ESSBAR.filter((x) => x[1] === 'essbar').map((x) => x[0]), tox = D.KARTOFFEL_ESSBAR.filter((x) => x[1] === 'giftig').map((x) => x[0]);
  const aus = D.AUS_KARTOFFELN.filter((x) => x.aus).map((x) => x.f.de), not = D.AUS_KARTOFFELN.filter((x) => !x.aus).map((x) => x.f.de);
  return [
    ...eat.map((s) => ({ q: 'Was von der Kartoffel kann man essen?', right: s, wrong: tox })),
    ...tox.map((s) => ({ q: 'Was von der Kartoffelpflanze ist giftig?', right: s, wrong: eat })),
    ...sO(D.KARTOFFEL_ANBAU, 'Was kommt beim Kartoffelanbau zuerst?'),
    ...aus.map((s) => ({ q: 'Was wird aus Kartoffeln gemacht?', right: s, wrong: not })),
    ...not.map((s) => ({ q: 'Was wird nicht aus Kartoffeln gemacht?', right: s, wrong: aus })),
  ]; });
suReg('G3-718', () => { const D = SU3(), M = D.MONATE;
  const when = (m) => (m.length === 2 ? `im ${M[m[0] - 1]} und ${M[m[1] - 1]}` : `von ${M[m[0] - 1]} bis ${M[m[m.length - 1] - 1]}`);
  const here = D.HERKUNFT.filter((x) => x.her === 'hier').map((x) => x.f.de), far = D.HERKUNFT.filter((x) => x.her === 'weit').map((x) => x.f.de);
  return [
    ...Object.values(D.SAISON).map((x) => ({ q: 'Wann werden sie bei uns geerntet?', f: x.f, s: x.f.de, right: when(x.m), wrong: ['im Januar und Februar', 'im März und April', 'im Dezember'] })),
    ...here.map((s) => ({ q: 'Was wächst bei uns in Deutschland?', right: s, wrong: far })),
    ...far.map((s) => ({ q: 'Was kommt von weit her zu uns?', right: s, wrong: here })),
    ...sT(D.SAISON_SAETZE),
    ...sQ(D.SAISON_FRAGEN),
  ]; });
suReg('G3-719', () => { const D = SU3(), V = D.VORGAENGE;
  return [
    ...D.ZUSTAND_SZENEN.map(([s, v]) => ({ q: 'Welcher Vorgang ist das?', s, right: v, wrong: V })),
    ...V.map((v) => ({ q: `Was passiert beim ${v.charAt(0).toUpperCase() + v.slice(1)}?`, right: D.VORGANG_TUT[v], wrong: Object.values(D.VORGANG_TUT) })),
    ...D.PROTOKOLLE.map((x) => ({ q: x.beob[0], s: x.versuch, right: x.beob[1][x.beob[2]], wrong: x.beob[1].filter((_, j) => j !== x.beob[2]) })),
    ...sT(D.ZUSTAND_SAETZE.map(([s, v]) => [s.replace('bei 0 °C', 'bei null Grad Celsius').replace('bei 100 °C', 'bei hundert Grad Celsius'), v])),
  ]; });
suReg('G3-720', () => { const D = SU3(), K = D.KREISLAUF, W = { sonne: 'sonnig', wolkig: 'heiter bis wolkig', bedeckt: 'bedeckt', regen: 'Regen' };
  return [
    ...K.map(([w, m]) => ({ q: `Was bedeutet „${w}“ im Wasserkreislauf?`, right: m, wrong: K.map((x) => x[1]) })),
    ...K.map(([w, m]) => ({ q: 'Wie heißt das im Wasserkreislauf?', s: m, right: w, wrong: K.map((x) => x[0]) })),
    ...Object.entries(D.WETTERBILD).map(([k, x]) => ({ q: 'Welches Wetter zeigt das Bild?', f: x.f, right: W[k], wrong: Object.values(W) })),
    // (sentences that name no step of the cycle: «Grundwasser», «Wolken», «verdunsten» would answer the cards above)
    ...sT([['Das Wasser auf der Erde ist immer im Kreislauf unterwegs.', true], ['Flüsse bringen das Wasser zurück ins Meer.', true],
      ['Im Wasserkreislauf entsteht jeden Tag neues Wasser.', false], ['Das Wasser im Meer bleibt immer im Meer.', false]]),
  ]; });
suReg('G3-721', () => { const D = SU3(), save = D.WASSER_SPAREN.filter((x) => x.key === 'spart').map((x) => x.text), waste = D.WASSER_SPAREN.filter((x) => x.key !== 'spart').map((x) => x.text);
  const keep = D.WASSER_SCHUTZ.filter((x) => x[1] === 'schuetzt').map((x) => x[0]), foul = D.WASSER_SCHUTZ.filter((x) => x[1] !== 'schuetzt').map((x) => x[0]);
  return [
    ...save.map((s) => ({ q: 'Wie sparst du Wasser?', right: s, wrong: waste })),
    ...waste.map((s) => ({ q: 'Was verschwendet Wasser?', right: s, wrong: save })),
    ...keep.map((s) => ({ q: 'Was schützt unser Wasser?', right: s, wrong: foul })),
    ...foul.map((s) => ({ q: 'Was verschmutzt unser Wasser?', right: s, wrong: keep })),
    ...sT(D.WASSER3_SAETZE.filter((x) => !/\d/.test(x[0]))),
  ]; });
suReg('G3-722', () => [
  ...sT(SU3().MAGNET_SAETZE),
  { q: 'Wie heißen die beiden Enden eines Magneten?', right: 'Nordpol und Südpol', wrong: ['Ostpol und Westpol', 'Oberpol und Unterpol'] },
  { q: 'Welcher Magnet hat die Form eines U?', right: 'der Hufeisenmagnet', wrong: ['der Stabmagnet', 'der Scheibenmagnet'] },
]);
suReg('G3-723', () => { const D = SU3(), nm = (x) => (x.f ? x.f.de : x.text), yes = D.LEITER.filter((x) => x.leitet).map(nm), no = D.LEITER.filter((x) => !x.leitet).map(nm), S = D.SCHALTZEICHEN;
  return [
    ...yes.map((s) => ({ q: 'Was leitet den Strom?', right: s, wrong: no })),
    ...no.map((s) => ({ q: 'Was leitet den Strom nicht?', right: s, wrong: yes })),
    ...Object.entries(S).map(([k, s]) => ({ q: 'Was zeigt dieses Schaltzeichen?', f: { svg: 's3-schalt-' + k }, right: s, wrong: Object.values(S) })),
    ...sT(D.STROM_SAETZE),
  ]; });
suReg('G3-724', () => { const D = SU3(), rules = D.STROM_GEFAHR.map((g) => g[1]);
  return [...D.STROM_GEFAHR.map(([s, r]) => ({ q: 'Welche Regel passt?', s, right: r, wrong: rules })), ...sT(D.GEFAHR_SAETZE.map((x) => [x[0], x[1]]))]; });
suReg('G3-725', () => { const D = SU3(), ern = D.ENERGIETRAEGER.filter((x) => x[1] === 'erneuerbar').map((x) => x[0]), end = D.ENERGIETRAEGER.filter((x) => x[1] === 'endlich').map((x) => x[0]);
  const save = D.ENERGIE_SPAREN.filter((x) => x[1] === 'spart').map((x) => x[0]), waste = D.ENERGIE_SPAREN.filter((x) => x[1] !== 'spart').map((x) => x[0]);
  return [
    ...ern.map((s) => ({ q: 'Welche Energiequelle wird nicht weniger, wenn wir sie nutzen?', right: s, wrong: end })),
    ...end.map((s) => ({ q: 'Welche Energiequelle wird immer weniger, je mehr wir davon verbrauchen?', right: s, wrong: ern })),
    ...save.map((s) => ({ q: 'Wie sparst du Energie?', right: s, wrong: waste })),
    ...waste.map((s) => ({ q: 'Was verschwendet Energie?', right: s, wrong: save })),
    ...sQ(D.ENERGIE_FRAGEN),
    ...sT(D.ENERGIE_SAETZE),
  ]; });
suReg('G3-726', () => { const D = SU3();
  return [
    { q: 'Welcher Teil des Auges ist farbig, zum Beispiel braun, blau oder grün?', right: 'die Iris', wrong: ['die Pupille', 'das Lid'] },
    { q: 'Wie heißt das schwarze Loch in der Mitte des Auges?', right: 'die Pupille', wrong: ['die Iris', 'die Wimper'] },
    { q: 'Was schließt sich, wenn du blinzelst?', right: 'das Lid', wrong: ['die Iris', 'die Pupille'] },
    { q: 'Was liegt über dem Auge und hält den Schweiß ab?', right: 'die Augenbraue', wrong: ['die Wimpern', 'die Pupille'] },
    ...sT(D.AUGE_SAETZE),
    ...sQ(D.AUGE_FRAGEN),
  ]; });
suReg('G3-727', () => { const D = SU3(), parts = D.SCHUETZER.map((x) => x.schuetzt), good = D.SCHUTZ_SORT.filter((x) => x[1] === 'schuetzt').map((x) => x[0]), bad = D.SCHUTZ_SORT.filter((x) => x[1] !== 'schuetzt').map((x) => x[0]);
  return [
    ...D.SCHUETZER.map((x) => ({ q: 'Was schützt das?', f: x.f, s: x.f.de, right: x.schuetzt, wrong: parts })),
    ...good.map((s) => ({ q: 'Was schützt deinen Körper?', right: s, wrong: bad })),
    ...bad.map((s) => ({ q: 'Was schadet deinem Körper?', right: s, wrong: good })),
    ...sT(D.DROGEN_SAETZE),
    ...D.SCHUTZ_FRAGEN.map(([q, o, i]) => ({ q, f: { svg: 's3-rauchverbot' }, right: o[i], wrong: o })),
  ]; });
suReg('G3-728', () => { const D = SU3(), good = D.GEHEIMNISSE.filter((x) => x[1] === 'gut').map((x) => x[0]), bad = D.GEHEIMNISSE.filter((x) => x[1] !== 'gut').map((x) => x[0]);
  return [
    ...good.map((s) => ({ q: 'Welches ist ein gutes Geheimnis?', right: s, wrong: bad })),
    ...bad.map((s) => ({ q: 'Welches Geheimnis erzählst du einem Erwachsenen, dem du vertraust?', right: s, wrong: good })),
    ...sT(D.GRENZEN_SAETZE),
  ]; });
suReg('G3-729', () => { const D = SU3(), A3 = require('./su-de-3-art.js'), keys = ['kirche', 'bahnhof', 'wald', 'see', 'spielplatz'].filter((k) => A3.ZEICHEN[k]), names = keys.map((k) => D.KARTE_ORTE[k]);
  return [
    ...keys.map((k) => ({ q: 'Was bedeutet dieses Kartenzeichen?', f: { svg: 's3-karte-' + k }, right: D.KARTE_ORTE[k], wrong: names })),
    ...sT(D.KARTE_SAETZE),
  ]; });
suReg('G3-730', () => { const D = SU3(), R = { Bundesland: 'ein Bundesland', Nachbarland: 'ein Nachbarland von Deutschland', Kontinent: 'ein Kontinent' };
  return [
    ...D.RAUM_NAMEN.map(([s, k]) => ({ q: 'Was ist das?', s, right: R[k], wrong: Object.values(R) })),
    { q: 'Was ist größer als ein Landkreis, aber kleiner als Deutschland?', right: 'ein Bundesland', wrong: ['ein Ort', 'Europa'] },
    { q: 'Was ist am größten?', right: 'Europa', wrong: ['Deutschland', 'ein Bundesland'] },
    { q: 'Was ist am kleinsten?', right: 'ein Ort', wrong: ['ein Landkreis', 'ein Bundesland'] },
    { q: 'Wie heißt die Hauptstadt von Deutschland?', right: 'Berlin', wrong: ['Hamburg', 'München'] },
    { q: 'Wie viele Bundesländer hat Deutschland?', right: 'sechzehn', wrong: ['neun', 'zwölf'] },
    ...sT(D.STUFEN_SAETZE.map(([s, v]) => [words18(s), v])),
  ]; });
suReg('G3-731', () => { const D = SU3(), mean = D.RAD_ZEICHEN.map((z) => z.heisst);
  return [
    ...D.RAD_ZEICHEN.map((z) => ({ q: 'Was bedeutet dieses Zeichen?', f: { svg: z.svg }, right: z.heisst, wrong: mean })),
    ...sQ(D.RAD_FRAGEN),
    ...sT(D.RAD_SAETZE.map(([s, v]) => [words18(s), v])),
    { q: 'Womit warnst du andere mit einem Ton?', right: 'mit der Klingel', wrong: ['mit dem Rücklicht', 'mit dem Speichenrückstrahler'] },
  ]; });
suReg('G3-732', () => { const D = SU3(), next = D.VORAUS.map((v) => v[1]);
  return [...D.VORAUS.map(([s, n]) => ({ q: 'Was kann gleich passieren?', s, right: n, wrong: next })), ...sQ([D.WARTEN]),
    // (not the sentences about the Lkw, its driver and his mirror: the waiting card and the turning-Lkw card ask them)
    ...sT(D.VERKEHR_SAETZE.filter(([x]) => !/Lkw|Fahrer|Spiegel/.test(x)))]; });
suReg('G3-733', () => { const E = SU3().EREIGNISSE;
  // (which happened first: three events of the sample family, their years printed; no two cards of the list share a year)
  const firstOf = (ix) => { const ev = ix.map((i) => E[i]); const min = ev.reduce((a, b) => (b[1] < a[1] ? b : a)); return { q: 'Was geschah zuerst?', right: min[0], wrong: ev.filter((x) => x !== min).map((x) => x[0]) }; };
  return [
    ...sT([['Ein Jahrzehnt hat zehn Jahre.', true], ['Ein Jahrhundert hat hundert Jahre.', true], ['Ein Jahrhundert hat zehn Jahrzehnte.', true], ['Ein Jahr hat zwölf Monate.', true],
      ['Ein Jahrzehnt hat hundert Jahre.', false], ['Ein Jahrhundert ist kürzer als ein Jahrzehnt.', false], ['Ein Jahr hat zehn Monate.', false]]),
    ...[[0, 3, 7], [1, 4, 8], [2, 5, 6]].map(firstOf),
  ]; });
suReg('G3-734', () => { const D = SU3(), old = D.STEINZEIT.filter((x) => x[1] === 'steinzeit').map((x) => x[0]), now = D.STEINZEIT.filter((x) => x[1] !== 'steinzeit').map((x) => x[0]);
  return [
    ...old.map((s) => ({ q: 'Was passt zur Steinzeit?', right: s, wrong: now })),
    ...now.map((s) => ({ q: 'Was passt zu heute?', right: s, wrong: old })),
    ...sO(D.SESSHAFT, 'Was kam in der Steinzeit zuerst?'),
    ...sT(D.STEINZEIT_SAETZE.map(([s, v]) => [s.replace('vor etwa 5300 Jahren', 'vor mehr als fünftausend Jahren'), v])),
  ]; });
suReg('G3-735', () => { const D = SU3(), A = { schriftlich: 'eine schriftliche Quelle', Bild: 'eine Bildquelle', Sache: 'eine Sachquelle', 'mündlich': 'eine mündliche Quelle' };
  const sage = D.SAGE_QUELLE.filter((x) => x[1] === 'sage').map((x) => x[0]), real = D.SAGE_QUELLE.filter((x) => x[1] !== 'sage').map((x) => x[0].replace('die Jahreszahl 1724', 'eine alte Jahreszahl'));
  return [
    ...D.QUELLEN.map(([s, k]) => ({ q: 'Was für eine Quelle ist das?', s, right: A[k], wrong: Object.values(A) })),
    ...sage.map((s) => ({ q: 'Was erzählt eine Sage?', right: s, wrong: real })),
    ...real.map((s) => ({ q: 'Was ist eine echte Spur der Vergangenheit?', right: s, wrong: sage })),
    ...sT(D.QUELLEN_SAETZE),
  ]; });
suReg('G3-736', () => { const D = SU3(), F = ['die Laufmaschine', 'das Hochrad', 'das Niederrad', 'das Elektrofahrrad'], P = { Rad: 'das Rad', Hebel: 'der Hebel', Motor: 'der Motor' };
  return [
    { q: 'Welches Fahrrad wurde zuerst erfunden?', right: F[0], wrong: [F[2], F[3]] },
    { q: 'Welches Fahrrad kam gleich nach der Laufmaschine?', right: F[1], wrong: [F[2], F[3]] },
    { q: 'Welches Fahrrad kam gleich nach dem Hochrad?', right: F[2], wrong: [F[0], F[3]] },
    { q: 'Bei welchem Fahrrad stößt man sich mit den Füßen vom Boden ab?', right: F[0], wrong: [F[1], F[2]] },
    { q: 'Bei welchem Fahrrad sitzen die Pedale am riesigen Vorderrad?', right: F[1], wrong: [F[0], F[3]] },
    { q: 'Bei welchem Fahrrad hilft ein Motor beim Treten?', right: F[3], wrong: [F[0], F[1]] },
    ...D.PRINZIP.map(([k, s]) => ({ q: 'Was macht diese Arbeit leichter?', s, right: P[k], wrong: Object.values(P) })),
    ...sT(D.ERFINDUNG_SAETZE.map(([s, v]) => [s.replace('Karl Drais erfand 1817 die Laufmaschine.', 'Karl Drais erfand die Laufmaschine.'), v])),
    ...sQ(D.ERFINDUNG_FRAGEN),
  ]; });

/* ---- the English-born types of the Sachunterricht units (their German check only: an English or any other build of
 * the type is not touched, its checkPage hands every other language to the type's own build) ---- */
const SU_SHARED = new Set();
const suShared = (id, items) => { suReg(id, items); SU_SHARED.add(id); };
suShared('K-712', () => [
  { q: 'Du möchtest etwas sagen. Was machst du?', right: 'Ich melde mich.', wrong: ['Ich rufe laut dazwischen.', 'Ich laufe nach vorn.'] },
  { q: 'Ein anderes Kind spricht. Was machst du?', right: 'Ich höre zu.', wrong: ['Ich rede dazwischen.', 'Ich singe laut.'] },
  { q: 'Wie gehst du im Schulhaus?', right: 'Ich gehe langsam.', wrong: ['Ich renne.', 'Ich schubse die anderen.'] },
  { q: 'Wohin kommt dein Müll?', right: 'in den Mülleimer', wrong: ['auf den Boden', 'unter den Tisch'] },
  { q: 'Du hast mit den Stiften gemalt. Was machst du danach?', right: 'Ich räume sie auf.', wrong: ['Ich lasse sie liegen.', 'Ich werfe sie auf den Boden.'] },
  { q: 'Ein Kind ist traurig. Was machst du?', right: 'Ich frage, ob ich helfen kann.', wrong: ['Ich lache es aus.', 'Ich nehme ihm sein Spielzeug weg.'] },
  { q: 'Wo hängst du deine Jacke hin?', right: 'an die Garderobe', wrong: ['auf den Boden', 'unter den Tisch'] },
  { q: 'Du hast einem Kind wehgetan. Was machst du?', right: 'Ich entschuldige mich.', wrong: ['Ich lache.', 'Ich laufe weg.'] },
  { q: 'Die Lehrerin erklärt etwas. Was machst du?', right: 'Ich höre leise zu.', wrong: ['Ich spiele mit meinem Nachbarn.', 'Ich laufe durch die Klasse.'] },
  { q: 'Du brauchst einen Stift von einem anderen Kind. Was machst du?', right: 'Ich frage, ob ich ihn haben darf.', wrong: ['Ich nehme ihn einfach weg.', 'Ich verstecke seinen Stift.'] },
  { q: 'Die Pause ist zu Ende. Was machst du?', right: 'Ich gehe zurück in die Klasse.', wrong: ['Ich spiele einfach weiter.', 'Ich verstecke mich auf dem Schulhof.'] },
  { q: 'Ein neues Kind kommt in die Klasse. Was machst du?', right: 'Ich sage Hallo und zeige ihm alles.', wrong: ['Ich lache es aus.', 'Ich drehe mich weg.'] },
  { q: 'Ein Kind hilft dir. Was sagst du?', right: 'Danke!', wrong: ['Geh weg!', 'Lass mich!'] },
  { q: 'Du kommst morgens in die Klasse. Was machst du?', right: 'Ich sage „Guten Morgen“.', wrong: ['Ich knalle die Tür zu.', 'Ich rufe laut durch die Klasse.'] },
  { q: 'Auf deinem Tisch liegen Papierschnipsel. Was machst du?', right: 'Ich werfe sie in den Papierkorb.', wrong: ['Ich wische sie auf den Boden.', 'Ich lasse sie liegen.'] },
]);
suShared('K-726', () => [
  { q: 'Wie viele Stimmen hat jedes Kind bei einer Abstimmung?', right: 'eine', wrong: ['zwei', 'drei'] },
  { q: 'Welches Buch gewinnt die Abstimmung?', right: 'das Buch mit den meisten Stimmen', wrong: ['das Buch mit den wenigsten Stimmen', 'das dickste Buch'] },
  { q: 'Zwei Bücher haben gleich viele Stimmen. Was machen wir?', right: 'Wir stimmen noch einmal ab.', wrong: ['Das lauteste Kind bestimmt.', 'Keiner bekommt ein Buch.'] },
  { q: 'Lisa und Tom wollen beide die Schaukel. Was ist fair?', right: 'Sie wechseln sich ab.', wrong: ['Der Stärkere nimmt sie.', 'Beide schubsen sich.'] },
  { q: 'Zwei Kinder streiten sich. Was hilft?', right: 'Jedes Kind sagt, was es will, und das andere hört zu.', wrong: ['Beide schreien sich an.', 'Ein Kind haut das andere.'] },
  { q: 'Dein Buch hat nicht gewonnen. Was machst du?', right: 'Ich lese das Gewinnerbuch mit.', wrong: ['Ich mache beleidigt nicht mehr mit.', 'Ich zerreiße das Gewinnerbuch.'] },
  { q: 'Rot hat drei Stimmen, Blau hat sieben, Grün hat fünf. Was gewinnt?', right: 'Blau', wrong: ['Rot', 'Grün'] },
]);
suShared('K-344', () => [
  { q: 'Was stimmt?', right: 'Jedes Kind ist anders, und jedes ist gut so.', wrong: ['Alle Kinder sollen gleich aussehen.', 'Nur große Kinder sind wichtig.'] },
  { q: 'Was steht auf deinem Namensschild?', right: 'dein Name', wrong: ['deine Schuhgröße', 'dein Lieblingsessen'] },
  { q: 'Was ist ganz unten in deinem Gesicht?', right: 'das Kinn', wrong: ['die Stirn', 'die Augenbrauen'] },
  { q: 'Wo ist dein Mund?', right: 'unter der Nase', wrong: ['über den Augen', 'neben dem Ohr'] },
  { q: 'Wo sind deine Augenbrauen?', right: 'über den Augen', wrong: ['unter der Nase', 'am Kinn'] },
  { q: 'Was macht dich besonders?', right: 'was ich gut kann und gern mache', wrong: ['was die anderen Kinder anhaben', 'wie groß der Tisch ist'] },
  { q: 'Ein Kind hat eine andere Haarfarbe als du. Was stimmt?', right: 'Das ist in Ordnung: Menschen sehen verschieden aus.', wrong: ['Es darf nicht mitspielen.', 'Es muss sich die Haare färben.'] },
  { q: 'Wo sind deine Ohren?', right: 'links und rechts am Kopf', wrong: ['oben auf dem Kopf', 'unter dem Kinn'] },
  { q: 'Was ist zwischen deinen Augen und deinem Mund?', right: 'die Nase', wrong: ['das Kinn', 'die Stirn'] },
  { q: 'Was ist ganz oben in deinem Gesicht?', right: 'die Stirn', wrong: ['das Kinn', 'der Mund'] },
  { q: 'Wie viele Augen hast du?', right: 'zwei', wrong: ['eins', 'drei'] },
  { q: 'Zwei Kinder malen ein Bild. Die Bilder sehen verschieden aus. Was stimmt?', right: 'Beide Bilder sind gut.', wrong: ['Nur ein Bild darf gut sein.', 'Ein Bild muss falsch sein.'] },
]);
suShared('K-331', () => [
  { q: 'Ein Kind lacht und hüpft. Wie fühlt es sich?', right: 'fröhlich', wrong: ['traurig', 'wütend'] },
  { q: 'Ein Kind weint, weil sein Ball kaputt ist. Wie fühlt es sich?', right: 'traurig', wrong: ['fröhlich', 'stolz'] },
  { q: 'Ein Kind stampft mit dem Fuß und ballt die Fäuste. Wie fühlt es sich?', right: 'wütend', wrong: ['fröhlich', 'müde'] },
  { q: 'Ein Kind hört nachts ein lautes Geräusch und zittert. Wie fühlt es sich?', right: 'Es hat Angst.', wrong: ['Es ist stolz.', 'Es ist fröhlich.'] },
  { q: 'Ein Kind hat ganz allein sein erstes Bild fertig gemalt. Wie fühlt es sich?', right: 'stolz', wrong: ['wütend', 'ängstlich'] },
  { q: 'Du bist wütend. Was hilft?', right: 'Ich atme tief durch und sage, was mich ärgert.', wrong: ['Ich haue ein anderes Kind.', 'Ich werfe Sachen herum.'] },
  { q: 'Woran erkennst du, wie sich ein anderes Kind fühlt?', right: 'an seinem Gesicht und seinem Körper', wrong: ['an seinen Schuhen', 'an seiner Haarfarbe'] },
  { q: 'Ein Kind hat Geburtstag, und seine Freunde kommen zu Besuch. Wie fühlt es sich?', right: 'fröhlich', wrong: ['wütend', 'ängstlich'] },
  { q: 'Ein Kind hat seinen Teddy verloren. Wie fühlt es sich?', right: 'traurig', wrong: ['stolz', 'fröhlich'] },
  { q: 'Woran siehst du, dass jemand fröhlich ist?', right: 'Er lächelt.', wrong: ['Er weint.', 'Er ballt die Fäuste.'] },
  { q: 'Woran siehst du, dass jemand traurig ist?', right: 'Die Mundwinkel gehen nach unten.', wrong: ['Er lacht laut.', 'Er hüpft vor Freude.'] },
  { q: 'Ein Kind soll vor der ganzen Klasse etwas vorsingen und hat Herzklopfen. Wie fühlt es sich?', right: 'aufgeregt', wrong: ['müde', 'wütend'] },
]);
suShared('G1-356', () => [
  { q: 'Wie heißt der Teil zwischen Kopf und Schultern?', right: 'der Hals', wrong: ['das Knie', 'der Ellenbogen'] },
  { q: 'Wo ist dein Knie?', right: 'am Bein', wrong: ['am Arm', 'am Kopf'] },
  { q: 'Wo ist dein Ellenbogen?', right: 'am Arm', wrong: ['am Bein', 'am Bauch'] },
  { q: 'Wie viele Finger hast du an einer Hand?', right: 'fünf', wrong: ['vier', 'sechs'] },
  { q: 'Was ist an deinem Fuß?', right: 'die Zehen', wrong: ['die Finger', 'die Ohren'] },
  { q: 'Wo ist deine Ferse?', right: 'am Fuß', wrong: ['an der Hand', 'am Kopf'] },
  { q: 'Was gehört zu deinem Gesicht?', right: 'die Nase', wrong: ['das Knie', 'der Fuß'] },
  { q: 'Was ist hinten an deinem Körper?', right: 'der Rücken', wrong: ['der Bauch', 'die Brust'] },
]);
suShared('G1-357', () => [
  { q: 'Womit hörst du?', right: 'mit den Ohren', wrong: ['mit den Augen', 'mit der Nase'] },
  { q: 'Womit siehst du?', right: 'mit den Augen', wrong: ['mit den Ohren', 'mit der Zunge'] },
  { q: 'Womit riechst du?', right: 'mit der Nase', wrong: ['mit den Ohren', 'mit den Augen'] },
  { q: 'Womit schmeckst du?', right: 'mit der Zunge', wrong: ['mit den Ohren', 'mit den Augen'] },
  { q: 'Womit fühlst du, ob etwas weich ist?', right: 'mit der Haut', wrong: ['mit den Ohren', 'mit der Nase'] },
  { q: 'Mit welchem Sinn merkst du, dass die Suppe salzig ist?', right: 'mit dem Schmecken', wrong: ['mit dem Hören', 'mit dem Sehen'] },
  { q: 'Mit welchem Sinn merkst du, dass es draußen donnert?', right: 'mit dem Hören', wrong: ['mit dem Riechen', 'mit dem Schmecken'] },
  { q: 'Mit welchem Sinn erkennst du die Farbe einer Blume?', right: 'mit dem Sehen', wrong: ['mit dem Hören', 'mit dem Schmecken'] },
  { q: 'Wie viele Sinne hat der Mensch?', right: 'fünf', wrong: ['drei', 'zehn'] },
]);
suShared('G1-361', () => [
  { q: 'Du fasst mit geschlossenen Augen in einen Fühlsack. Womit erkennst du, was darin ist?', right: 'mit den Fingern', wrong: ['mit den Augen', 'mit den Ohren'] },
  { q: 'Du hältst dir die Nase zu und isst einen Apfel. Was merkst du?', right: 'Ich schmecke weniger.', wrong: ['Ich höre besser.', 'Ich sehe nichts mehr.'] },
  { q: 'Wie riechst du vorsichtig an einem Glas?', right: 'Ich fächle mir den Duft mit der Hand zu.', wrong: ['Ich stecke die Nase ganz tief hinein.', 'Ich atme so fest ein, wie ich kann.'] },
  { q: 'Was probierst du bei einem Schmeckversuch nicht?', right: 'etwas, das ich nicht kenne', wrong: ['ein Stück Apfel von der Lehrerin', 'eine Scheibe Gurke von der Lehrerin'] },
  { q: 'Wie schmeckt eine Zitrone?', right: 'sauer', wrong: ['süß', 'salzig'] },
  { q: 'Wie schmeckt Honig?', right: 'süß', wrong: ['sauer', 'bitter'] },
  { q: 'Wie schmeckt eine Salzbrezel?', right: 'salzig', wrong: ['süß', 'sauer'] },
  { q: 'Mit geschlossenen Augen hörst du eine Glocke. Womit findest du heraus, wo sie klingelt?', right: 'mit den Ohren', wrong: ['mit der Nase', 'mit der Zunge'] },
]);
suShared('G1-651', () => [
  { q: 'Jemand fasst dich an, und das fühlt sich nicht gut an. Was sagst du laut?', right: 'Nein!', wrong: ['Danke!', 'Noch mal!'] },
  { q: 'Welche drei Schritte helfen dir?', right: 'Nein sagen, weggehen, Hilfe holen', wrong: ['still sein, stehen bleiben, nichts sagen', 'weinen, sich verstecken, schweigen'] },
  { q: 'Jemand hat dir etwas getan, das sich nicht gut anfühlt. Wem erzählst du es?', right: 'einem Erwachsenen, dem ich vertraue', wrong: ['niemandem', 'einem fremden Menschen auf der Straße'] },
  { q: 'Du erzählst es einem Erwachsenen, aber er hört dir nicht zu. Was machst du?', right: 'Ich erzähle es einem anderen Erwachsenen.', wrong: ['Ich sage es niemandem mehr.', 'Ich vergesse es einfach.'] },
  { q: 'Wem gehört dein Körper?', right: 'mir', wrong: ['allen', 'den Erwachsenen'] },
  { q: 'Darfst du auch zu einem Erwachsenen Nein sagen?', right: 'Ja, das darf ich.', wrong: ['Nein, das darf ich nie.'] },
  { q: 'Ist Hilfe holen petzen?', right: 'Nein. Hilfe holen ist richtig.', wrong: ['Ja. Hilfe holen ist petzen.'] },
]);
suShared('K-203', () => [
  { q: 'Was ist ein gesundes Pausenbrot?', right: 'ein Vollkornbrot mit Käse', wrong: ['ein Schokoriegel', 'eine Tüte Chips'] },
  { q: 'Was trinkst du am besten in der Pause?', right: 'Wasser', wrong: ['Limonade', 'Cola'] },
  { q: 'Was passt in eine gesunde Brotdose?', right: 'Apfelschnitze', wrong: ['Gummibärchen', 'Kekse'] },
  { q: 'Was gibt dir am Morgen Kraft für die Schule?', right: 'ein Frühstück mit Brot oder Müsli', wrong: ['gar kein Frühstück', 'nur Süßigkeiten'] },
  { q: 'Was ist ein gesunder Snack?', right: 'Gurkenscheiben', wrong: ['Chips', 'Bonbons'] },
  { q: 'Was ist ein gesunder Snack?', right: 'Karottenstücke', wrong: ['Lutscher', 'Kuchen'] },
  { q: 'Was hat sehr viel Zucker?', right: 'Limonade', wrong: ['Wasser', 'ungesüßter Tee'] },
]);
suShared('G1-376', () => [
  { q: 'Welcher Teil der Pflanze holt Wasser aus der Erde?', right: 'die Wurzel', wrong: ['die Blüte', 'das Blatt'] },
  { q: 'Welcher Teil trägt die Blätter und die Blüte?', right: 'der Stängel', wrong: ['die Wurzel', 'der Samen'] },
  { q: 'Woraus wächst eine neue Pflanze?', right: 'aus einem Samen', wrong: ['aus einem Stein', 'aus Sand'] },
  { q: 'Welcher Teil ist oft bunt und lockt Bienen an?', right: 'die Blüte', wrong: ['die Wurzel', 'der Stängel'] },
  { q: 'Welcher Teil hält die Pflanze im Boden fest?', right: 'die Wurzel', wrong: ['die Blüte', 'das Blatt'] },
  { q: 'Welcher Teil ist meist grün und fängt das Sonnenlicht ein?', right: 'das Blatt', wrong: ['die Wurzel', 'der Samen'] },
  { q: 'Aus welchem Teil entstehen die Samen?', right: 'aus der Blüte', wrong: ['aus der Wurzel', 'aus dem Stängel'] },
]);
suShared('K-212', () => { const need = ['Wasser zum Trinken', 'etwas zu essen', 'ein Zuhause', 'warme Kleidung im Winter'], want = ['ein eigenes Handy', 'eine Spielkonsole', 'ein Pony', 'ein neues Spielzeugauto'];
  return [
    ...need.map((s) => ({ q: 'Was braucht jeder Mensch zum Leben?', right: s, wrong: want })),
    ...want.map((s) => ({ q: 'Was ist ein Wunsch? Man braucht es nicht zum Leben.', right: s, wrong: need })),
    { q: 'Dein Geld reicht nicht für alles. Was kaufst du zuerst?', right: 'was ich wirklich brauche', wrong: ['was ich mir am meisten wünsche', 'was ich in der Werbung gesehen habe'] },
  ]; });
suShared('K-688', () => [
  { q: 'Was ist Wind?', right: 'bewegte Luft', wrong: ['fliegendes Wasser', 'Staub von der Sonne'] },
  { q: 'Woran siehst du, dass es windig ist?', right: 'Die Blätter an den Bäumen bewegen sich.', wrong: ['Die Sonne scheint.', 'Die Straße ist nass.'] },
  { q: 'Womit siehst du, woher der Wind weht?', right: 'mit einer Windfahne', wrong: ['mit einem Thermometer', 'mit einem Lineal'] },
  { q: 'Was kann der Wind drehen?', right: 'ein Windrad', wrong: ['einen Stein', 'eine Pfütze'] },
  { q: 'Wobei hilft uns der Wind?', right: 'Er trocknet die Wäsche.', wrong: ['Er macht das Wasser warm.', 'Er macht es dunkel.'] },
  { q: 'Was braucht ein Drachen zum Fliegen?', right: 'Wind', wrong: ['Regen', 'Schnee'] },
  { q: 'Bei welchem Wind biegen sich große Bäume?', right: 'bei einem Sturm', wrong: ['bei Windstille', 'bei einem leichten Wind'] },
]);
suShared('G3-585', () => [
  { q: 'Was zieht ein Magnet an?', right: 'eine Büroklammer', wrong: ['einen Radiergummi', 'ein Stück Holz'] },
  { q: 'Was zieht ein Magnet an?', right: 'einen Nagel', wrong: ['ein Blatt Papier', 'eine Glasmurmel'] },
  { q: 'Was zieht ein Magnet an?', right: 'eine Sicherheitsnadel', wrong: ['einen Plastiklöffel', 'einen Wollfaden'] },
  { q: 'Was zieht ein Magnet nicht an?', right: 'einen Korken', wrong: ['eine Reißzwecke', 'einen Nagel'] },
  { q: 'Was zieht ein Magnet nicht an?', right: 'Alufolie', wrong: ['eine Büroklammer', 'eine Sicherheitsnadel'] },
  { q: 'Woraus ist ein Ding, das der Magnet anzieht?', right: 'aus Eisen', wrong: ['aus Holz', 'aus Glas'] },
  { q: 'Wirkt die Kraft des Magneten durch ein Blatt Papier?', right: 'ja', wrong: ['nein'] },
]);
/** the hooks of a shared type: its German check; every other language keeps the type's own page */
function suSharedHooks(id) {
  const c = CHECKS[id];
  if (!c || !SU_SHARED.has(id)) return {};
  // (another language gets exactly the build it got before the hook: the cutter builds a key with check:true only for a
  // type that has a checkPage, so the key build of another language is handed check:false again)
  return { checkPage(args, ctx) { const a = args || {}, x = ctx || {}; return String(a.locale || 'en').slice(0, 2) === 'de' ? c.page(a, x) : this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x); } };
}

module.exports = { CHECKS, hooks: (id) => KIT.hooks(CHECKS, id), sharedHooks: suSharedHooks, fibelCards, SU_ITEMS, SU_SHARED,
  // (Stage G5, 2026-12-17) the cards of the Vorschule and G5 types: de-checks-g5.js
  chain: (mod, id) => require('./de-checks-g5.js').chain(mod, id) };

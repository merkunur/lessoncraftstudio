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

module.exports = { CHECKS, hooks: (id) => KIT.hooks(CHECKS, id), fibelCards };

/**
 * su-de-g6-k.js — Batch DE-G6 (2026-12-21): the two Kita/Vorschule pages of the batch on the Kita kit of DE-LIT-C2/C4
 * (lit-de-c2-kit.js, lit-de-c4-parts.js; only imported):
 *   K-183 g6schatz   «Meine Schatzkarte für dich»: which map lets a friend find the treasure (BG NRW 7.3.5), Vorschule
 *   K-184 g6koerper  «Echte Körper, gemalte Körper»: real bodies of many shapes and made-up figures (BG NRW 3.7.5), Kita
 * No reading, no numeral, no Rechenzeichen; the teacher reads every task and sentence from the teacher page. The root is
 * data-dk="c3-lc-<mode>", so the DK, DE-3c and C2 in-page checks run unchanged; the code drawings use the batch palette.
 * Words and pictures: data/sach/su-de-g6-k.js. Gate: qa/verify-de-g6.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const KIT = require('./lit-de-c2-kit.js');
const X = require('./lit-de-c4-parts.js');
const ART4 = require('./lit-de-c4-art.js');
const GA = require('./su-de-g6-art.js');
const D = require('../../data/sach/su-de-g6-k.js');

const { W, K, esc } = KIT;
const { take, sec, col, done } = X;
KIT.addSvg('g6-kreuz', (s) => `<svg data-lcs-prim="ns-art" data-c3-figure="1" width="${s}" height="${s}" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="54" height="54" rx="8" fill="#FFFDF4" stroke="#C8BFAE" stroke-width="2"/><path d="M16 16 L44 44 M44 16 L16 44" stroke="#C0392B" stroke-width="8" stroke-linecap="round"/></svg>`);

/** a room plan seen from above: the walls with the door gap drawn in code, the things as the same library colour pictures
 *  the answers show (a Kita child matches plan and picture by the picture itself), the red cross(es) on top.
 *  mode: full (things + cross) | empty (only the cross) | nocross (only the things) | twocross (things, two crosses) */
function plan(things, at, mode, w = 200, second = null) {
  const h = Math.round((w * 158) / 214), cell = Math.round((w * 52) / 214), sx = (w - 16 - cell) / 172, sy = (h - 16 - cell) / 92;
  const at2 = mode === 'twocross' ? second : null;
  const pos = (t) => [8 + t.x * sx, 8 + t.y * sy];
  let frame = `<rect x="3" y="3" width="${w - 6}" height="${h - 6}" fill="#FFFDF4" stroke="#3A3530" stroke-width="5"/><rect x="${w / 2 - 22}" y="0" width="44" height="7" fill="#FFFDF4"/>`;
  let cross = '';
  for (const k of [mode === 'nocross' ? null : at, at2].filter(Boolean)) { const tt = things.find((x) => x.k === k); const [x0, y0] = pos(tt); const x = x0 + cell / 2, y = y0 + cell / 2, r = cell * 0.34; const dd = `M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`, sw = Math.max(5, cell / 9); cross += `<path d="${dd}" stroke="#FFFFFF" stroke-width="${sw + 6}" stroke-linecap="round"/><path d="${dd}" stroke="#C0392B" stroke-width="${sw}" stroke-linecap="round"/>`; /* a white rim: the cross stands out on any picture, also the red-dotted rug (fix 2026-12-21) */ }
  const pics = mode === 'empty' ? '' : things.map((tt) => { const [x, y] = pos(tt); return `<div style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;line-height:0">${KIT.fig(tt.pic, cell)}</div>`; }).join('');
  const crosses = [mode === 'nocross' ? null : at, at2].filter(Boolean).join(',');
  return `<div data-dk-box data-g6-plan="${mode}" data-g6-cross="${crosses}" data-g6-things="${mode === 'empty' ? '' : things.map((x) => x.k).join(',')}" data-g6-pics="${mode === 'empty' ? '' : things.map((x) => x.pic).join('|')}" style="position:relative;width:${w}px;height:${h}px;flex-shrink:0;line-height:0"><svg data-lcs-prim="ns-art" data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0">${frame}</svg>${pics}<svg data-lcs-prim="ns-art" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;pointer-events:none">${cross}</svg></div>`;
}
// the room: four things on four of six places (2 rows x 3), the treasure under one of them
const SPOTS = [[0, 0], [86, 0], [172, 0], [0, 92], [86, 92], [172, 92]];
function room(rng) {
  const th = take(rng, D.THINGS, 4), sp = take(rng, SPOTS, 4);
  const things = th.map((x, i) => ({ k: x[2], pic: x[0], x: sp[i][0], y: sp[i][1] }));
  const at = rng.pick(th);
  return { list: th, things, at, other: rng.pick(th.filter((x) => x !== at)) };
}
const copyOf = (ctx) => Math.max(1, Number((ctx && (ctx.seedVariant || ctx.variant)) || 1));

/* ================================================================ K-183 my treasure map for you */
function g6schatz(lv, rng, ctx) {
  const o = [];
  const copy = copyOf(ctx);
  const pos = KIT.positions(rng, 2, 3);
  const R = room(rng);
  const modes = lv === 1 ? ['full', rng.pick(['nocross', 'empty'])] : lv === 2 ? ['full', 'empty', 'nocross'] : ['full', 'twocross', 'nocross'];
  const wrong = modes.slice(1).map((m) => ({ html: plan(R.things, R.at[2], m, 200, R.other[2]), text: D.MAPS[m] }));
  // the right map's place: level 1 has two maps, its place turns with the copy (copy 1 left, copy 2 right, …)
  const at0 = lv === 1 ? (copy + 1) % 2 : (copy + lv + pos[0]) % 3;
  const pl = KIT.place(rng, { html: plan(R.things, R.at[2], 'full'), text: D.MAPS.full }, wrong, at0);
  o.push(sec('Mit welcher Karte findet dein Freund den Schatz? Kreuze an.', () => KIT.cardAuto(KIT.pick(pl.opts, pl.right, { kind: 'tick', gap: 14, calc: `map:${modes.join(',')}` }), 'padding:8px 10px')));
  if (lv === 1) {
    const R2 = room(rng);
    o.push(sec('Versteck einen Schatz: Male ein rotes Kreuz auf ein Ding.', `<div data-lc-open="1" style="display:flex;justify-content:center;width:${W}px">${plan(R2.things, R2.at[2], 'nocross', 300)}</div>`));
    KIT.note('Aufgabe 2: Ein Kreuz auf einem der Dinge zählt.');
    o.push(KIT.fill('draw', 'Male deinen Schatz.', 'Das freie Feld: Jeder Schatz zählt.', 90));
    return done(o, 'Meine Schatzkarte für dich', AIM, HINT);
  }
  if (lv === 2) {
    const R2 = room(rng);
    const wr = R2.list.filter((x) => x !== R2.at).slice(0, 2).map((x) => [x[0], x[1]]);
    o.push(sec('Unter welchem Ding liegt der Schatz? Kreuze an.', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px">${plan(R2.things, R2.at[2], 'full', 220)}<div style="margin-left:auto">${X.picPick(rng, [R2.at[0], R2.at[1]], wr, (copy + pos[1]) % 3, { size: 56, calc: `schatz:${R2.at[2]}` })}</div></div>`, 'padding:8px 14px')));
    o.push(KIT.fill('draw', 'Male eine Schatzkarte von deinem Zimmer oder von unserem Gruppenraum.', 'Das freie Feld: Ein Plan von oben mit ein paar Dingen an ihrem Platz und einem Kreuz für den Schatz.', 110));
    return done(o, 'Meine Schatzkarte für dich', AIM, HINT);
  }
  const R2 = room(rng);
  o.push(sec('Auf dieser Karte fehlt etwas. Was braucht dein Freund? Kreuze an.', () => KIT.cardAuto(`<div style="display:flex;align-items:center;gap:16px">${plan(R2.things, R2.at[2], 'nocross', 220)}<div style="margin-left:auto">${X.picPick(rng, D.MISSING[0], take(rng, R2.list, 2).map((x) => [x[0], `${D.ART[x[2]]} ${x[1]}`]), (copy + pos[1]) % 3, { size: 56, calc: 'fehlt:kreuz' })}</div></div>`, 'padding:8px 14px')));
  o.push(KIT.fill('draw', 'Male eine Schatzkarte für einen Freund. Testet sie: Findet er den Schatz?', 'Das freie Feld: Ein Plan von oben mit Dingen an ihrem Platz und einem Kreuz; zählt, wenn ein anderes Kind mit der Karte den Schatz findet. Fehlt etwas, malt das Kind es dazu.', 110));
  return done(o, 'Meine Schatzkarte für dich', AIM, HINT);
}

const AIM = 'Die Kinder prüfen Karten mit den Augen eines anderen Kindes: Eine Schatzkarte hilft nur, wenn sie die Dinge des Raumes an ihrem Platz und ein Kreuz für den Schatz zeigt. Danach zeichnen sie selbst eine Karte für einen Freund und testen, ob er den Schatz findet.';
const HINT = 'Zeigen Sie auf jede Karte und fragen Sie: „Findet dein Freund damit den Schatz?“ Spielen Sie es im Raum nach: Ein Kind versteckt einen Schatz und zeichnet die Karte, ein anderes sucht. Zeichnen Sie gemeinsam ein, was gefehlt hat. Auf der Karte mit zwei Kreuzen weiß der Freund nicht, unter welchem Ding der Schatz liegt; auf der Karte ohne Kreuz fehlt der Schatz ganz.';

/* ================================================================ K-184 real bodies, drawn bodies */
function rows(rng, n, pos, size = 92, pad = '6px 14px') {
  const real = take(rng, D.REAL, 2 * n), made = take(rng, D.MADE, n);
  return col(Array.from({ length: n }, (_, i) => {
    const r = made[i], wr = [real[2 * i], real[2 * i + 1]];
    const pl = KIT.place(rng, r, wr, pos[i]);
    return KIT.cardAuto(KIT.pick(pl.opts.map((x) => X.picOpt(x[0], x[1], size)), pl.right, { kind: 'tick', gap: 26, calc: `made:${r[1]}` }), `padding:${pad};display:flex;justify-content:center`);
  }), 6);
}
function g6koerper(lv, rng) {
  const o = [];
  const n = lv === 1 ? 2 : 3;   // level 3 as many rows as level 2, then the story
  const pos = KIT.positions(rng, n, 3);
  o.push(sec('Welche Figur ist kein echter Mensch? Kreuze an.', () => rows(rng, n, pos, lv === 3 ? 60 : 92, lv === 3 ? '3px 14px' : '6px 14px')));
  if (lv === 3) {
    KIT.readAloud('Die Geschichte', D.MILA_STORY);
    const items = rng.shuffle(take(rng, D.MILA.filter((x) => x.yes), 1).concat(take(rng, D.MILA.filter((x) => !x.yes), 1)));
    o.push(sec('Hör die Geschichte von Mila. Stimmt das? Kreuze an.', () => col(items.map((x) => {
      const p = KIT.pick([{ html: ART4.yesNoMark(true), text: 'ja' }, { html: ART4.yesNoMark(false), text: 'nein' }], x.yes ? 0 : 1, { kind: 'tick', gap: 18, calc: `jn:${x.yes ? 'ja' : 'nein'}` });
      const lab = KIT.page().keys[KIT.page().keys.length - 1][0];
      KIT.readAloud(`Satz ${lab}`, x.say);
      return KIT.cardAuto(`<div data-lc-say="${esc(x.say)}" style="display:flex;align-items:center;gap:12px">${X.cardText(esc(`Satz ${lab}`), 120)}<div style="margin-left:auto">${p}</div></div>`, 'padding:6px 14px');
    }), 6)));
    o.push(KIT.fill('draw', 'Male, was du an dir magst.', 'Das freie Feld: Alles, was das Kind an sich mag (die Haare, die Hände, das Lachen, was der Körper kann); niemand bewertet es.', 120));
  } else if (lv === 2) o.push(KIT.fill('draw', 'Male, was dein Körper gut kann.', 'Das freie Feld: Jede Tätigkeit zählt (rennen, tanzen, klettern, malen, umarmen, singen).', 100));
  else o.push(KIT.fill('draw', 'Male dich, so wie du bist.', 'Das freie Feld: Jedes Selbstbild zählt; niemand bewertet, wie es aussieht.', 120));
  return done(o, 'Echte Körper, gemalte Körper',
    'Die Kinder unterscheiden echte Menschen, die ganz verschieden aussehen (groß, klein, rund, dünn, kräftig, alt, im Rollstuhl), von ausgedachten Figuren aus Spielzeug und Comic, deren Körper kein echter Mensch hat. Sie sagen und malen, was ihr eigener Körper kann und was sie an sich mögen.',
    'Zeigen Sie auf jede Reihe: „Welche Figur ist kein echter Mensch? Woran erkennst du das?“ Sprechen Sie über Puppen und Comic-Helden: Ihre Körper sind ausgedacht, niemand muss so aussehen. Kein Kind wird nach seinem Körper gefragt oder mit anderen verglichen; jeder Beitrag wird freundlich angenommen.');
}

const MODES = { g6schatz, g6koerper };
const tagArt = (html) => html.replace(/<svg(?![^>]*data-lcs-prim)/g, '<svg data-lcs-prim="ns-art"');

function makeG6KType({ id, slug, mode, band, exerciseType, i18n, skillSentence }) {
  if (!MODES[mode]) throw new Error('su-de-g6-k: unknown mode ' + mode);
  const t = {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    lcMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Kita lesson)`);
      const level = Number(lv) || 2;
      KIT.S.startPage(ctx.seedVariant || ctx.variant || 1);
      KIT.start(level, band, ctx.rng);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: tagArt(`<style>${DK.CSS}${KIT.CSS}[data-dk^="c3-lc-"]>*{flex-shrink:0}[data-dk^="c3-lc-"]>[data-lc-fill]{flex-shrink:1}</style><div class="dk-root" data-ws-content data-dk="c3-lc-${mode}" data-lc-band="${band}" data-c3-level="${level}" style="justify-content:flex-start;gap:${out.gap || 10}px">${out.html}</div>`),
        meta: { mode, level, tasks: KIT.page().tasks.slice() },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return (meta.tasks || []).map((x) => 'task:' + x); },
    async verify(page) {
      const pal = await page.evaluate((P) => { const ok = new Set(P), f = []; document.querySelectorAll('svg[data-lcs-prim="ns-art"] [fill], svg[data-lcs-prim="ns-art"] [stroke]').forEach((el) => { for (const a of ['fill', 'stroke']) { let v = (el.getAttribute(a) || '').toUpperCase(); if (/^#[0-9A-F]{3}$/.test(v)) v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3]; if (v.startsWith('#') && !ok.has(v)) f.push(`a drawing colour outside the palette: ${v}`); } }); return [...new Set(f)]; }, GA.PAL);
      return [].concat(pal, await page.evaluate(DK.dkVerifyInPage), await page.evaluate(KIT.K.c3VerifyInPage), await page.evaluate(KIT.lcVerifyInPage));
    },
  };
  if (skillSentence) t.skillSentence = skillSentence;
  return t;
}

module.exports = { makeG6KType, MODES };

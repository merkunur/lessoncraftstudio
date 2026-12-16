/**
 * kita-de-modes.js — the fifteen pages of Batch DE-KITA (German Kita Themen, Daily Teaching System, 2026-12-16):
 * K-984 … K-998 for the NEEDS rows de-p-1 … de-p-15 of docs/daily-teaching-system/year/YEAR-ADAPT.de.kita-themen.md.
 * Each mode (level, rng) -> { html, meta, extraPages }. Built on the SU kit (su-de-1-kit.js: fig, sortTable, matchBoard,
 * orderCards, part, mix) with the drawings in code of kita-de-art.js; every word is in data/kita/kita-de.js.
 * A Kita page: the children do not read; the adult reads every word aloud. Big pictures, few items; the child ticks,
 * circles, draws a line, colours, cuts and glues. Three levels that are three different pages. The adults' page
 * ("Für die Erwachsenen") carries how it goes, the key, the custom (Brauchtum) and, for an outing or a hot oven, the
 * safety rule.
 */
'use strict';
const S = require('./su-de-1-kit.js');
const A = require('./kita-de-art.js');
const D = require('../../data/kita/kita-de.js');

const K = S.K, W = S.W, esc = S.esc;
Object.assign(S.SVG, {
  'teig-ausrollen': (s) => A.teigAusrollen(s), 'plaetzchen-ausstechen': (s) => A.plaetzchenAusstechen(s), 'ofen-plaetzchen': (s) => A.ofenPlaetzchen(s),
  'kind-winter': (s) => A.kindWinter(s), 'kind-nacht-dunkel': (s) => A.kindNacht('dunkel', s), 'kind-nacht-hell': (s) => A.kindNacht('hell', s), 'kind-nacht-reflex': (s) => A.kindNacht('reflex', s),
  unterhemd: (s) => A.unterhemd(s), tagpfauenauge: (s) => A.tagpfauenauge(s), stein: (s) => A.stein(s),
  luftschlange: (s) => A.luftschlange(s), konfetti: (s) => A.konfetti(s), clown: (s) => A.clown(s), feuerwehrhelm: (s) => A.helm(s),
  schmetterlingseier: (s) => A.eierBlatt(s), puppe: (s) => A.puppe(s), stock: (s) => A.stock(s), warnweste: (s) => A.warnweste(s),
  reflektor: (s) => A.reflektor(s), 'adventskranz-klein': (s) => A.wreath([0, 1], s),
});
const MODES = {};
const CSS = `
.kd-chip{min-width:46px;height:46px;font-size:24px;line-height:28px;padding:0 10px}
.kd-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:19px;color:#3A3530;text-align:center;white-space:normal}
.kd-cut{border:2px dashed #3A3530;border-radius:10px;background:#FFFFFF}
.kd-glue{border:2px dashed #B9B2A6;border-radius:10px;background:#FBF3E4}
.kd-korb{border:4px solid #8A5A3B;border-radius:12px 12px 46px 46px;background:repeating-linear-gradient(0deg,#F6E3BF 0 12px,#EBCF9C 12px 14px),#F6E3BF}
`;

/* ---------------------------------------------------------------- helpers */
const adults = (title, parts) => { const p = K.teacherPage(title, parts); return [{ ...p, title: 'Für die Erwachsenen: ' + title }]; };
const keyLine = (pairs) => pairs.map(([a, b], i) => `${i + 1}. ${a}: ${b}`).join('; ') + '.';
const row = (html, gap = 10, style = '') => `<div style="display:flex;gap:${gap}px;width:${W}px;${style}">${html}</div>`;
const fig = S.fig;
// a caption under a card; a long German compound ("Luftschlange") is set smaller so it never runs out of a narrow card
// (Nunito 800 is about 0.6 em wide per letter)
const cap = (s, w) => { const long = Math.max(...String(s).split(/\s+/).map((x) => x.length)); const fz = Math.min(16, Math.floor(w / (long * 0.62)));
  return `<div class="kd-cap" data-dk-box style="width:${w}px${fz < 16 ? `;font-size:${fz}px` : ''}">${esc(s)}</div>`; };
/** a big number to circle (one option of a closed item) */
const numChip = (n, right) => `<span class="c3-chip kd-chip" data-dk-box data-c3-opt="${n}" data-c3-right="${right ? 1 : 0}">${n}</span>`;
/** n positions 0/1 that are no pattern (both values when n >= 3) */
const firsts = (rng, n) => {
  for (let t = 0; t < 400; t++) {
    const b = Array.from({ length: n }, () => rng.int(0, 1));
    if (n >= 3 && new Set(b).size < 2) continue;
    if (n >= 4 && K.patterned(b.map((x) => x === 1))) continue;
    return b;
  }
  return Array.from({ length: n }, (_, i) => i % 2);
};
/** a permutation of 0..n-1 that moves every card (n = 2: a coin; the copy, not the seed, decides from n = 3) */
const shuffledOrder = (rng, n) => (n === 2 ? (rng.int(0, 1) ? [1, 0] : [0, 1]) : S.mix(rng, n));
/** the copy number of the page being built (1, 2, 3 …) */
const copyOf = (ctx) => Math.max(1, Number(ctx && (ctx.seedVariant || ctx.variant)) || 1);
/**
 * the order of the cut-out cards of a level and copy (review 2026-12-16: step 1 always lay last, and level 3 printed
 * the order of level 2): the place of the FIRST card walks through every allowed place copy by copy, so two copies in a
 * row never put it in the same place, and levels 2 and 3 of one copy put it in different places.
 */
function levelOrder(lv, ctx, n) {
  const L = S.validPerms(n), copy = copyOf(ctx);
  const places = Array.from({ length: n }, (_, p) => p).filter((p) => L.some((q) => q.indexOf(0) === p));
  const place = places[(copy + lv * 2) % places.length];
  const fit = L.filter((q) => q.indexOf(0) === place);
  return fit[(copy * 7 + lv * 3) % fit.length].slice();
}
/** a card with one tick box under each of several figures (one right) */
function pickRow({ figs, right, id, figSize, h, head = '', key }) {
  const cells = figs.map((f, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${fig(f, figSize)}${S.tickOpt(f.de, i === right, 30)}</div>`).join('');
  return K.card((head ? `<span class="s1-word" data-dk-box style="color:${S.T.teal};font-size:20px;line-height:24px">${esc(head)}</span>` : '') +
    `<div data-c3-item="${id}" data-c3-key="${esc(key || figs[right].de)}" style="display:flex;justify-content:space-around;align-items:flex-end;width:100%">${cells}</div>`,
  W, h, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px 14px;');
}
/** a grid of picture cards, each with one tick box; ONE item whose key names every box (data-c3-multi) */
function multiPick({ items, id, cols, figSize = 96, cardH = 160, gap = 10 }) {
  const cw = Math.floor((W - (cols - 1) * gap) / cols);
  const cells = items.map((x) => K.card(`${fig(x.f, figSize)}${cap(x.f.de, cw - 12)}${S.tickOpt(x.f.de, x.right, 30)}`, cw, cardH, '',
    'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px;')).join('');
  return `<div data-c3-item="${id}" data-c3-multi="1" data-c3-key="${items.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:${gap}px;width:${W}px">${cells}</div>`;
}
/** n of a pool split into right / wrong, in an order that is no pattern, with nr right ones */
function mixedPick(rng, rights, wrongs, n, nr) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(rng.shuffle(rights).slice(0, nr).map((x) => ({ ...x, right: true })).concat(rng.shuffle(wrongs).slice(0, n - nr).map((x) => ({ ...x, right: false }))));
    if (!K.patterned(s.map((x) => x.right))) return s;
  }
  throw new Error('kita-de: no mixed pick');
}
/**
 * cut and glue: a strip of numbered glue fields on top, the picture cards to cut out below in a mixed order; each card
 * is an item whose key is its place in the strip. cards: [{ f, text }] in the RIGHT order.
 */
function orderStrip(rng, cards, { figSize, capW = null, cardH, glueH = null, id = 'k', perm: fixed = null }) {
  const n = cards.length, gap = 10, cw = Math.floor((W - (n - 1) * gap) / n);
  const perm = fixed || shuffledOrder(rng, n);
  const dots = (k) => `<div style="display:flex;gap:4px">${Array.from({ length: k }, () => '<span class="s1-dot" data-dk-box style="width:12px;height:12px"></span>').join('')}</div>`;
  const glue = Array.from({ length: n }, (_, i) => `<div class="kd-glue" data-dk-box style="width:${cw}px;height:${glueH || cardH}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;padding-top:8px;box-sizing:border-box">${K.num(i + 1)}${dots(i + 1)}</div>`).join('');
  const cut = perm.map((j, i) => `<div class="kd-cut" data-dk-box data-c3-item="${id}${i + 1}" data-c3-key="${j + 1}" style="width:${cw}px;height:${cardH}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-sizing:border-box">${fig(cards[j].f, figSize)}${cap(cards[j].text, capW || cw - 12)}</div>`).join('');
  return { glue: row(glue, gap), cut: row(cut, gap), order: perm.map((j) => cards[j].text) };
}
const lantern = (kind, s) => `<div data-dk-box style="line-height:0;flex-shrink:0">${A.lantern(kind, kind === 'leer' ? 'kugel' : D.LATERNEN[kind].shape, s)}</div>`;

/* ================================================================ K-984 Erntedank: Was liegt im Korb? */
MODES.erntedank = (lv, rng) => {
  let html = '', keys = [];
  const kinds = rng.shuffle(D.ERNTE.filter((x) => x.id !== 'mais'));
  if (lv === 1 || lv === 2) {
    const max = lv === 1 ? 3 : 5;
    html += S.part(1, lv === 1 ? 'Wie viele liegen im Korb? Kreise die Zahl ein.' : 'Zähle nur die eine Sorte. Kreise die Zahl ein.');
    const cards = [];
    for (let i = 0; i < 3; i++) {
      const k = kinds[i], n = rng.int(1, max);
      let pics = Array.from({ length: n }, () => k);
      let other = null;
      if (lv === 2) { other = kinds[3 + i] || kinds[(i + 3) % kinds.length]; const m = rng.int(1, 4); pics = rng.shuffle(pics.concat(Array.from({ length: m }, () => other))); }
      const size = lv === 1 ? 92 : 58;
      const basket = `<div style="display:flex;flex-wrap:wrap;gap:${lv === 1 ? 10 : 6}px;align-content:center;width:${lv === 1 ? 330 : 320}px">${pics.map((p) => fig(p.f, size)).join('')}</div>`;
      const q = `Wie viele ${k.many}?`;
      const opts = Array.from({ length: max }, (_, j) => numChip(j + 1, j + 1 === n)).join('');
      cards.push(K.card(`<div style="display:flex;flex-direction:column;gap:6px">${S.word(q, 'font-size:19px;color:' + S.T.teal)}${basket}</div><div data-c3-item="z${i + 1}" data-c3-key="${n}" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;width:${lv === 1 ? 190 : 250}px">${opts}</div>`,
        W, lv === 1 ? 196 : 196, '', 'display:flex;align-items:center;justify-content:space-between;padding:8px 14px;'));
      keys.push([k.many, String(n)]);
    }
    html += `<div style="display:flex;flex-direction:column;gap:12px">${cards.join('')}</div>`;
  } else {
    html += S.part(1, 'In welchem Korb liegt mehr? Kreuze den Korb an.');
    const fs = firsts(rng, 3), cards = [];
    for (let i = 0; i < 3; i++) {
      const k = kinds[i];
      let a, b; do { a = rng.int(2, 6); b = rng.int(2, 6); } while (a === b);
      const more = Math.max(a, b), less = Math.min(a, b);
      const counts = fs[i] ? [more, less] : [less, more];
      // six places in each basket: the pictures sit on places drawn at random, so both baskets fill the same area; each
      // group is drawn as a basket (a woven body with a handle; review 2026-12-16: a dashed box did not read as a basket)
      const basket = (n, side) => { const slots = rng.shuffle([0, 1, 2, 3, 4, 5]).slice(0, n); return `<div data-dk-box style="line-height:0;height:24px;margin-bottom:-6px">${A.korbHenkel(290, 24)}</div><div class="kd-korb" data-dk-box style="width:290px;height:132px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);align-items:center;justify-items:center;box-sizing:border-box;padding:4px">${[0, 1, 2, 3, 4, 5].map((s) => (slots.includes(s) ? fig(k.f, 54) : '<div></div>')).join('')}</div><div style="display:flex;justify-content:center;margin-top:4px">${S.tickOpt(side, counts[side === 'links' ? 0 : 1] === more, 32)}</div>`; };
      cards.push(K.card(`<div data-c3-item="v${i + 1}" data-c3-key="${fs[i] ? 'links' : 'rechts'}" style="display:flex;gap:28px;justify-content:center;width:100%"><div style="display:flex;flex-direction:column;gap:6px">${basket(counts[0], 'links')}</div><div style="display:flex;flex-direction:column;gap:6px">${basket(counts[1], 'rechts')}</div></div>`,
        W, 214, '', 'display:flex;align-items:center;padding:4px 14px;'));
      keys.push([`${k.many}: ${counts[0]} und ${counts[1]}`, fs[i] ? 'der linke Korb' : 'der rechte Korb']);
    }
    html += `<div style="display:flex;flex-direction:column;gap:10px">${cards.join('')}</div>`;
  }
  return { html, meta: { korb: keys.map((k) => k[0]) }, extraPages: adults('Unser Erntedank-Tisch', [
    { label: 'Erntedank', text: 'Im Herbst feiern viele Familien, Kirchengemeinden und Kitas Erntedank: Wir danken für das, was auf den Feldern und in den Gärten gewachsen ist. Viele Gruppen legen einen Erntetisch oder einen Erntekorb an.' },
    { label: 'So geht es', text: lv === 3 ? 'Stellen Sie zwei echte Körbe hin: Die Kinder legen Äpfel oder Kartoffeln hinein und zählen. In welchem Korb liegt mehr? Dann lesen Sie jede Aufgabe vor; die Kinder zählen mit dem Finger und kreuzen den Korb an, in dem mehr liegt.' : 'Legen Sie Obst und Gemüse vom Erntetisch in einen Korb und zählen Sie gemeinsam, mit dem Finger auf jedem Stück. Dann lesen Sie jede Frage vor; die Kinder zählen ' + (lv === 2 ? 'nur die Sorte, nach der Sie fragen, ' : '') + 'und kreisen die Zahl ein.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-985 Sankt Martin teilt seinen Mantel */
MODES.martin = (lv, rng) => {
  const cards = D.MARTIN.filter((x) => x.lv <= lv);
  const caps = { reitet: 'Martin reitet', sieht: 'Der Mann friert', teilt: 'Martin teilt', warm: 'Dem Mann ist warm', umzug: 'Wir gehen mit Laternen' };
  const n = cards.length;
  const sz = { 3: [200, 300, 304], 4: [150, 300, 304], 5: [118, 300, 304] }[n];
  const st = orderStrip(rng, cards.map((c) => ({ f: c.f, text: caps[c.id] })), { figSize: sz[0], cardH: sz[1], glueH: sz[2], id: 'm' });
  const html = S.part(1, 'Schneide die Bilder aus. Klebe sie in der richtigen Reihenfolge auf.') + st.glue + st.cut;
  const story = cards.map((c, i) => `${i + 1}. ${c.text}`).join(' ');
  return { html, meta: { bild: st.order }, extraPages: adults('Sankt Martin teilt seinen Mantel', [
    { label: 'Sankt Martin', text: 'Am 11. November denken wir an Sankt Martin. Die Legende erzählt: Martin war Soldat. An einem kalten Abend traf er einen armen Mann, der fror, und teilte seinen Mantel mit ihm. Daran erinnern Laternenumzug, Martinsfeuer und Weckmann (Stutenkerl).' },
    { label: 'So geht es', text: `Erzählen Sie die Geschichte mit diesen Sätzen, Bild für Bild: ${story} Dann schneiden die Kinder die Bilder aus (oder Sie schneiden mit ihnen) und kleben sie auf die Felder 1 bis ${n}. Ein Feld hat so viele Punkte wie seine Zahl.` },
    { label: 'Lösung', text: keyLine(cards.map((c, i) => [`Feld ${i + 1}`, caps[c.id]])) },
  ]) };
};

/* ================================================================ K-986 Laternen-Muster */
// a pattern unit (indices into the kinds of the row) and how many lanterns the row shows before the empty place
const UNITS = { AB: [0, 1], ABC: [0, 1, 2], AAB: [0, 0, 1], ABB: [0, 1, 1], AABB: [0, 0, 1, 1] };
// how many lanterns a row shows before the empty place: always at least one and a half units, never ending on a whole
// unit only, so the next lantern is sometimes the first, sometimes another one (review 2026-12-16: a row of six AB
// lanterns always went on with the first lantern)
const SHOWN = { AB: [5, 6], ABC: [5, 6, 7], AAB: [5, 6], ABB: [5, 6], AABB: [6, 7] };
MODES.laternen = (lv, rng) => {
  const LW = 76; // a lantern on its stick: 76 px wide, 95 px (2.5 cm) high
  for (let t = 0; t < 400; t++) {
    const rows = lv === 1 ? ['AB', 'AB', 'AB'] : lv === 2 ? rng.shuffle(['ABC', 'AAB', 'ABB']) : rng.shuffle(['AABB', 'ABC']);
    const made = rows.map((u) => {
      const unit = UNITS[u], nk = new Set(unit).size;
      const kinds = rng.shuffle(['kugel', 'stern', 'mond']).slice(0, Math.max(nk, lv === 1 ? 2 : 3));
      // every row starts at the beginning of its unit (review 2026-12-16: a row may not start in the middle of a run)
      const shown = rng.pick(SHOWN[u]);
      const seq = Array.from({ length: shown + 1 }, (_, k) => kinds[unit[k % unit.length]]);
      return { u, kinds, shown, seq, next: seq[shown], opts: rng.shuffle(kinds.slice()) };
    });
    // per page: the right box is not in the same place in every row (a level-1 page has a right box on the left and one
    // on the right), and no lantern is the answer of more than two rows
    const pos = made.map((m) => m.opts.indexOf(m.next));
    if (new Set(pos).size < 2) continue;
    if (lv === 1 && !(pos.includes(0) && pos.includes(1))) continue;
    const cnt = {}; made.forEach((m) => { cnt[m.next] = (cnt[m.next] || 0) + 1; });
    if (Object.values(cnt).some((c) => c > 2)) continue;
    // no two rows of a page the same
    if (new Set(made.map((x) => x.seq.join())).size !== made.length) continue;
    const keys = [], cards = [];
    made.forEach((m, i) => {
      const q = `<div class="kd-glue" data-dk-box style="width:${LW}px;height:${LW * 1.25}px;display:flex;align-items:center;justify-content:center;font-family:'Baloo 2',cursive;font-weight:800;font-size:40px;color:#146B5E;box-sizing:border-box">?</div>`;
      const seqHtml = m.seq.slice(0, m.shown).map((k) => lantern(k, LW)).join('') + q;
      const optHtml = m.opts.map((k) => `<div style="display:flex;align-items:center;gap:8px">${lantern(k, 54)}${S.tickOpt(D.LATERNEN[k].de, k === m.next, 30)}</div>`).join('');
      cards.push(K.card(`<div style="display:flex;gap:4px;align-items:flex-end;justify-content:center;width:100%">${seqHtml}</div><div data-c3-item="l${i + 1}" data-c3-key="${esc(D.LATERNEN[m.next].de)}" style="display:flex;gap:40px;justify-content:center;width:100%;border-top:2px solid #E5DCCB;padding-top:4px">${optHtml}</div>`,
        W, 190, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:6px 10px;'));
      keys.push([m.seq.slice(0, m.shown).map((k) => D.LATERNEN[k].de).join(', '), D.LATERNEN[m.next].de]);
    });
    let html = S.part(1, 'Welche Laterne kommt als Nächstes? Kreuze sie an.') + `<div style="display:flex;flex-direction:column;gap:${lv === 3 ? 20 : 10}px">${cards.join('')}</div>`;
    if (lv === 3) html += S.part(2, 'Erfinde dein eigenes Laternen-Muster. Male die Laternen an.') + K.card(Array.from({ length: 7 }, () => lantern('leer', 90)).join(''), W, 150, '', 'display:flex;align-items:center;justify-content:space-around;padding:4px 8px;');
    else html += S.part(2, 'Male die Laterne in das Fragezeichen.');
    return { html, meta: { muster: keys.map((k) => k[0]) }, extraPages: adults('Laternen-Muster', [
      { label: 'So geht es', text: 'Hängen Sie echte Laternen oder Papierlaternen in einer Reihe auf: rote Kugel, gelber Stern, rote Kugel … Die Kinder sprechen das Muster laut mit („Kugel, Stern, Kugel, Stern …“). Dann lesen Sie die Aufgabe vor: Die Kinder zeigen mit dem Finger die Reihe entlang, sagen, was als Nächstes kommt, und kreuzen die Laterne an.' + (lv === 3 ? ' Zum Schluss erfindet jedes Kind ein eigenes Muster und malt es auf die leeren Laternen; lassen Sie es sein Muster vorsprechen.' : ' Zum Schluss malen sie die Laterne in das Fragezeichen.') },
      { label: 'Lösung', text: keyLine(keys.map((k) => [k[0], k[1]])) },
    ]) };
  }
  throw new Error('kita-de: no lantern page');
};

/* ================================================================ K-987 Wir backen Plätzchen */
MODES.backen = (lv, rng, ctx) => {
  const steps = lv === 1 ? D.BACKEN.filter((x) => D.BACKEN_L1.includes(x.id)) : D.BACKEN;
  const n = steps.length;
  const sz = { 3: [200, 300, 304], 5: lv === 3 ? [100, 200, 200] : [118, 300, 304] }[n];
  const st = orderStrip(rng, steps, { figSize: sz[0], cardH: sz[1], glueH: sz[2], id: 'b', perm: levelOrder(lv, ctx, n) });
  let html = S.part(1, 'Was kommt zuerst? Schneide die Bilder aus und klebe sie der Reihe nach auf.') + st.glue + st.cut;
  const keys = steps.map((s, i) => [`Feld ${i + 1}`, s.text]);
  const meta = { schritt: st.order };
  if (lv === 3) {
    const c = rng.int(3, 8);
    html += S.part(2, 'Wie viele Plätzchen liegen auf dem Blech? Kreise die Zahl ein.') +
      K.card(`<div data-dk-box style="line-height:0">${A.blech(c, 300)}</div><div data-c3-item="z1" data-c3-key="${c}" style="display:flex;flex-wrap:wrap;gap:8px;width:250px;justify-content:center">${[3, 4, 5, 6, 7, 8].map((k) => numChip(k, k === c)).join('')}</div>`, W, 160, '', 'display:flex;align-items:center;justify-content:space-between;padding:4px 14px;');
    keys.push(['Plätzchen auf dem Blech', String(c)]); meta.blech = [String(c)];
  }
  return { html, meta, extraPages: adults('Wir backen Plätzchen', [
    { label: 'Advent', text: 'In der Adventszeit backen viele Kitas Plätzchen: Teig kneten, ausrollen, mit Förmchen ausstechen und backen. Die Kinder riechen, fühlen und zählen dabei.' },
    { label: 'So geht es', text: `Backen Sie mit den Kindern und sprechen Sie jeden Schritt aus. Danach zeigen Sie die Bilder und fragen: „Was haben wir zuerst gemacht? Und dann?“ Die Kinder schneiden die Bilder aus und kleben sie auf die Felder 1 bis ${n}.` + (lv === 3 ? ' Zum Schluss zählen sie die Plätzchen auf dem Blech, mit dem Finger auf jedem Stern, und kreisen die Zahl ein.' : '') },
    { label: 'Sicherheit', text: 'Vor dem Backen waschen alle die Hände. Den Backofen öffnet nur ein Erwachsener: Ofen und Blech sind heiß. Die Kinder bleiben einen Schritt vom Ofen weg. Fragen Sie vorher nach Allergien (Ei, Nüsse, Weizen) und backen Sie mit einem Rezept, das alle Kinder essen dürfen.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-988 Der Adventskranz */
const kz = (n) => n === 1 ? '1 Kerze' : n + ' Kerzen';
const fl = (n) => n === 1 ? '1 Flamme' : n + ' Flammen';
function litSet(rng, n) { return rng.shuffle([0, 1, 2, 3]).slice(0, n).sort(); }
MODES.advent = (lv, rng) => {
  const keys = [], cards = [];
  let html = '';
  const wr = (lit, s) => `<div data-dk-box style="line-height:0">${A.wreath(lit, s)}</div>`;
  if (lv === 1) {
    html += S.part(1, 'Wie viele Kerzen brennen? Kreise die Zahl ein.');
    const ns = rng.shuffle([1, 2, 3, 4]).slice(0, 3);
    for (let i = 0; i < 3; i++) {
      const n = ns[i];
      cards.push(K.card(`${wr(litSet(rng, n), 230)}<div data-c3-item="a${i + 1}" data-c3-key="${n}" style="display:flex;gap:10px">${[1, 2, 3, 4].map((k) => numChip(k, k === n)).join('')}</div>`, W, 200, '', 'display:flex;align-items:center;justify-content:space-between;padding:6px 18px;'));
      keys.push([`Kranz ${i + 1}`, kz(n)]);
    }
  } else if (lv === 2) {
    html += S.part(1, 'Wie viele Kerzen brennen? Kreise die Zahl ein.');
    const ns = rng.shuffle([1, 2, 3, 4]).slice(0, 2);
    for (let i = 0; i < 2; i++) {
      const n = ns[i];
      cards.push(K.card(`${wr(litSet(rng, n), 190)}<div data-c3-item="a${i + 1}" data-c3-key="${n}" style="display:flex;gap:10px">${[1, 2, 3, 4].map((k) => numChip(k, k === n)).join('')}</div>`, W, 166, '', 'display:flex;align-items:center;justify-content:space-between;padding:4px 18px;'));
      keys.push([`Kranz ${i + 1}`, kz(n)]);
    }
    html += `<div style="display:flex;flex-direction:column;gap:10px">${cards.join('')}</div>` + S.part(2, 'Male so viele Flammen auf die Kerzen, wie der Würfel zeigt.');
    const two = [], ds = rng.shuffle([1, 2, 3, 4]).slice(0, 2);
    for (let i = 0; i < 2; i++) {
      const n = ds[i];
      two.push(K.card(`<div data-dk-box style="line-height:0">${A.die(n, 84)}</div>${wr([], 210)}`, (W - 10) / 2, 270, `data-c3-item="w${i + 1}" data-c3-key="${fl(n)}"`, 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;'));
      keys.push([`Würfel ${i + 1}`, fl(n)]);
    }
    html += row(two.join(''));
    return { html, meta: { kranz: keys.map((k) => k[1]) }, extraPages: adventAdults(lv, keys) };
  } else {
    html += S.part(1, 'Nächsten Sonntag brennt eine Kerze mehr. Wie viele sind es dann? Kreise ein.');
    const ns = rng.shuffle([1, 2, 3]).slice(0, 2);
    for (let i = 0; i < 2; i++) {
      const n = ns[i];
      cards.push(K.card(`${wr(litSet(rng, n), 190)}<div data-c3-item="a${i + 1}" data-c3-key="${n + 1}" style="display:flex;gap:10px">${[2, 3, 4].map((k) => numChip(k, k === n + 1)).join('')}</div>`, W, 168, '', 'display:flex;align-items:center;justify-content:space-between;padding:4px 18px;'));
      keys.push([`Kranz ${i + 1} (${n === 1 ? '1 brennt' : n + ' brennen'})`, kz(n + 1)]);
    }
    html += `<div style="display:flex;flex-direction:column;gap:10px">${cards.join('')}</div>` + S.part(2, 'Male die Flamme für den nächsten Sonntag dazu.');
    const n = rng.int(1, 3);
    html += K.card(wr(litSet(rng, n), 300), W, 254, `data-c3-item="w1" data-c3-key="${fl(n + 1)}"`, 'display:flex;align-items:center;justify-content:center;');
    keys.push([`großer Kranz (${n === 1 ? '1 brennt' : n + ' brennen'})`, `eine Flamme dazu, dann ${n + 1}`]);
    return { html, meta: { kranz: keys.map((k) => k[1]) }, extraPages: adventAdults(lv, keys) };
  }
  html += `<div style="display:flex;flex-direction:column;gap:14px">${cards.join('')}</div>`;
  return { html, meta: { kranz: keys.map((k) => k[1]) }, extraPages: adventAdults(lv, keys) };
};
const adventAdults = (lv, keys) => adults('Der Adventskranz', [
  { label: 'Advent', text: 'Der Adventskranz hat vier Kerzen. Am ersten Adventssonntag brennt eine Kerze, am zweiten zwei, am dritten drei und am vierten alle vier. So zählen wir die Wochen bis Weihnachten.' },
  { label: 'So geht es', text: lv === 1 ? 'Zählen Sie im Morgenkreis die brennenden Kerzen am Adventskranz der Gruppe. Dann lesen Sie die Aufgabe vor: Die Kinder zeigen auf jede Flamme, zählen und kreisen die Zahl ein.'
    : lv === 2 ? 'Zählen Sie im Morgenkreis die brennenden Kerzen. Dann zählen die Kinder auf dem Blatt die Flammen und kreisen die Zahl ein. Danach zählen sie die Augen auf dem Würfel und malen so viele Flammen auf die Kerzen.'
      : 'Fragen Sie im Morgenkreis: „Heute brennen zwei Kerzen. Wie viele brennen am nächsten Sonntag?“ Die Kinder zählen die Flammen, zählen eins dazu und kreisen die Zahl ein. Zum Schluss malen sie die neue Flamme auf eine Kerze, die noch nicht brennt.' },
  { label: 'Sicherheit', text: 'Echte Kerzen brennen nur, wenn ein Erwachsener dabei ist, und nie, wenn niemand im Raum ist. Die Kinder blasen keine Kerzen aus und fassen keine Flamme an. In der Gruppe sind LED-Kerzen eine gute Wahl.' },
  { label: 'Lösung', text: keyLine(keys) },
]);

/* ================================================================ K-989 Nikolaus: Welche Stiefel gehören zusammen? */
const bootId = (b) => `${b.col}-${b.pat}-${b.n}-${b.cuff}`;
function boots(rng, lv) {
  const n = lv === 1 ? 3 : lv === 2 ? 5 : 6;
  for (let t = 0; t < 400; t++) {
    let set;
    if (lv === 1) set = rng.shuffle(D.STIEFEL_FARBEN).slice(0, 3).map((col) => ({ col, pat: rng.pick(D.STIEFEL_MUSTER), n: 3, cuff: 'weiss' }));
    else if (lv === 2) { const cols = rng.shuffle(D.STIEFEL_FARBEN).slice(0, 3); set = [cols[0], cols[0], cols[1], cols[1], cols[2]].map((col) => ({ col, pat: rng.pick(D.STIEFEL_MUSTER), n: 3, cuff: 'weiss' })); }
    else {
      // the same colour three times; the pairs differ in the pattern, the number of marks or the cuff
      const cols = rng.shuffle(D.STIEFEL_FARBEN).slice(0, 2);
      set = [0, 1, 2, 3, 4, 5].map((i) => ({ col: cols[i % 2], pat: rng.pick(['stars', 'dots', 'hearts']), n: rng.int(1, 3), cuff: rng.pick(['weiss', 'dunkel']) }));
    }
    if (new Set(set.map(bootId)).size === n) return set;
  }
  throw new Error('kita-de: no boot set');
}
const BOOT_DE = (b) => `${{ rot: 'rot', blau: 'blau', gruen: 'grün', gelb: 'gelb', lila: 'lila', braun: 'braun' }[b.col]}, ${{ plain: 'ohne Muster', stars: b.n + (b.n === 1 ? ' Stern' : ' Sterne'), dots: b.n + (b.n === 1 ? ' Punkt' : ' Punkte'), hearts: b.n + (b.n === 1 ? ' Herz' : ' Herzen'), stripes: 'Streifen' }[b.pat]}${b.cuff === 'dunkel' ? ', dunkler Rand' : ''}`;
MODES.stiefel = (lv, rng) => {
  const set = boots(rng, lv), n = set.length;
  const perm = S.mix(rng, n);
  // level 3: boots of 100 px, so every star, dot or heart is about 5 mm big and can be counted (review 2026-12-16)
  const fs = { 1: [150, 184], 2: [96, 112], 3: [100, 104] }[lv];
  const lefts = set.map((b) => ({ f: { svg: 'boot-' + bootId(b) + '-L', de: 'Stiefel' } }));
  const rights = perm.map((j) => ({ f: { svg: 'boot-' + bootId(set[j]) + '-R', de: 'Stiefel' }, key: BOOT_DE(set[j]) }));
  set.forEach((b) => { S.SVG['boot-' + bootId(b) + '-L'] = (s) => A.boot(b, s, true); S.SVG['boot-' + bootId(b) + '-R'] = (s) => A.boot(b, s, false); });
  const key = set.map((_, i) => perm.indexOf(i));
  const html = S.part(1, 'Welche Stiefel gehören zusammen? Verbinde sie mit einer Linie.') +
    S.matchBoard({ lefts, rights, key, cardW: lv === 1 ? 210 : 170, cardH: fs[1], figSize: fs[0], gap: lv === 1 ? 20 : lv === 2 ? 10 : 4, id: 's' });
  return { html, meta: { stiefel: set.map(BOOT_DE) }, extraPages: adults('Nikolaus: Welche Stiefel gehören zusammen?', [
    { label: 'Nikolaus', text: 'Am Abend vor dem 6. Dezember putzen viele Kinder ihre Stiefel und stellen sie vor die Tür. Am Nikolausmorgen finden sie darin Nüsse, Mandarinen oder einen Schokoladen-Nikolaus. Das erinnert an den heiligen Nikolaus, der Kindern half und Geschenke brachte.' },
    { label: 'So geht es', text: 'Stellen Sie die Hausschuhe oder Stiefel der Kinder durcheinander in die Mitte: Wer findet seine zwei? Dann lesen Sie die Aufgabe vor: Die Kinder schauen auf Farbe, Muster und Rand, finden die zwei Stiefel, die gleich sind, und verbinden sie.' + (lv === 3 ? ' Hier sind manche Stiefel gleich bunt: Die Kinder zählen die Sterne, Punkte oder Herzen und schauen auf den Rand.' : '') },
    { label: 'Lösung', text: keyLine(set.map((b, i) => [`Stiefel ${i + 1} links`, `rechts Nummer ${perm.indexOf(i) + 1} (${BOOT_DE(b)})`])) },
  ]) };
};

/* ================================================================ K-990 Spuren im Schnee */
// what tells each track apart, said only for the tracks printed on the page (review 2026-12-16)
const SPUR_TEXT = {
  vogel: 'Vogel: drei dünne Zehen nach vorn und eine nach hinten; Spatzen hüpfen, die Spuren stehen paarweise nebeneinander.',
  hase: 'Hase: zwei lange Abdrücke vorn und zwei kleine hintereinander.',
  fuchs: 'Fuchs: ovale Abdrücke mit zwei Krallenpunkten vorn; alle Tritte stehen genau auf einer Linie.',
  katze: 'Katze: runde Abdrücke ohne Krallen; die Tritte stehen etwas versetzt, immer zwei und zwei.',
  reh: 'Reh: zwei spitze Hufhälften.',
  kind: 'Kind: ein Stiefel mit Rillen.',
};
const spurenText = (xs) => D.SPUREN.filter((x) => xs.some((y) => y.id === x.id)).map((x) => SPUR_TEXT[x.id]).join(' ');
MODES.spuren = (lv, rng) => {
  const keys = [];
  let pool;
  if (lv === 1) pool = D.SPUREN.filter((x) => ['vogel', 'hase', 'kind'].includes(x.id));
  else if (lv === 2) pool = rng.shuffle(D.SPUREN.filter((x) => x.id !== 'reh')).slice(0, 5);
  else pool = rng.shuffle(D.SPUREN.filter((x) => ['fuchs', 'katze', 'reh'].includes(x.id)).concat([rng.pick(D.SPUREN.filter((x) => ['vogel', 'hase', 'kind'].includes(x.id)))]));
  const order = rng.shuffle(pool);
  const perm = S.mix(rng, order.length);
  order.forEach((x) => { S.SVG['spur-' + x.id] = (s) => A.track(x.id, s); });
  const lefts = order.map((x) => ({ f: { svg: 'spur-' + x.id, de: 'Spur' } }));
  const rights = perm.map((j) => ({ f: order[j].f, text: order[j].de, key: order[j].de }));
  const key = order.map((_, i) => perm.indexOf(i));
  const fs = { 1: [150, 180, 22], 2: [104, 116, 12], 3: [82, 90, 6] }[lv];
  const withKind = order.some((x) => x.id === 'kind');
  let html = S.part(1, withKind ? 'Wer war das? Verbinde die Spur mit dem Tier oder dem Kind.' : 'Wer war das? Verbinde die Spur mit dem Tier.') + S.matchBoard({ lefts, rights, key, cardW: lv === 1 ? 200 : 160, rightW: 250, cardH: fs[1], figSize: fs[0], gap: fs[2], id: 's' });
  order.forEach((x) => keys.push([`Spur ${keys.length + 1}`, x.de]));
  const meta = { spur: order.map((x) => x.id) };
  let who3 = [];
  if (lv === 3) {
    const who = rng.shuffle(D.SPUREN.filter((x) => ['vogel', 'hase', 'fuchs', 'kind'].includes(x.id))).slice(0, 3);
    who3 = who;
    const to = S.mix(rng, 3), places = D.VERSTECKE;
    html += S.part(2, 'Wohin führt die Spur? Fahre sie mit dem Finger nach. Male einen Strich.');
    const top = row(places.map((p) => `<div style="width:${(W - 20) / 3}px;display:flex;flex-direction:column;align-items:center;gap:2px">${fig(p.f, 48)}${cap(p.de, 120)}</div>`).join(''));
    const bottom = row(who.map((x, i) => `<div data-c3-item="w${i + 1}" data-c3-key="${esc(places[to[i]].de)}" style="width:${(W - 20) / 3}px;display:flex;flex-direction:column;align-items:center;gap:2px">${fig(x.f, 48)}${cap(x.de, 160)}</div>`).join(''));
    html += `<div style="display:flex;flex-direction:column;gap:4px;width:${W}px">${top}<div data-dk-box style="line-height:0">${A.trails(who.map((x) => x.id), [0, 1, 2], to, W, 128)}</div>${bottom}</div>`;
    who.forEach((x, i) => keys.push([x.de, places[to[i]].de]));
    meta.weg = who.map((x, i) => x.id + '>' + places[to[i]].id);
  }
  return { html, meta, extraPages: adults('Spuren im Schnee', [
    { label: 'So geht es', text: 'Gehen Sie nach frischem Schnee mit den Kindern hinaus: Wer hat hier Spuren gemacht? Die Kinder machen eigene Spuren mit ihren Stiefeln und vergleichen. Dann lesen Sie die Aufgabe vor: Die Kinder schauen sich jede Spur genau an und verbinden sie mit dem Tier' + (withKind ? ' oder dem Kind.' : '.') + (lv === 3 ? ' Im zweiten Teil fahren sie jede Spur mit dem Finger nach, vom Tier bis zum Ort, und malen einen Strich.' : '') },
    { label: 'Woran man die Spuren erkennt', text: spurenText(order.concat(lv === 3 ? who3 : [])) },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-991 Anziehen: Was ziehe ich zuerst an? */
MODES.anziehen = (lv, rng, ctx) => {
  const chains = D.KETTEN[lv], keys = [], meta = { kette: [] };
  let html = '';
  const heads = { socke: 'An die Füße', unterhemd: 'Oben herum' };
  chains.forEach((ch, c) => {
    // the foot pair: which card comes first goes by the copy, so copy 1 and copy 2 of a level never both start with the
    // socks (review 2026-12-16: the socks were always the left card)
    const perm = ch.length === 2 ? ((copyOf(ctx) + lv) % 2 ? [1, 0] : [0, 1]) : shuffledOrder(rng, ch.length);
    const n = ch.length, gap = 10, cw = Math.floor((W - (n - 1) * gap) / n);
    const figS = lv === 1 ? 200 : lv === 2 ? 170 : 140;
    const cardH = lv === 1 ? 344 : lv === 2 ? 276 : 270;
    const cards = perm.map((j, i) => K.card(`${fig(D.KLEIDUNG[ch[j]], figS)}${cap(D.KLEIDUNG[ch[j]].de, cw - 14)}<div data-c3-item="c${c + 1}-${i + 1}" data-c3-key="${j + 1}">${S.numBox(44)}</div>`,
      cw, cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px 10px;')).join('');
    // level 1: the youngest children draw dots, they do not write numerals yet (review 2026-12-16)
    const ask = lv === 1 ? 'Was ziehst du zuerst an? Male 1, 2 oder 3 Punkte in das Kästchen.' : 'Was ziehst du zuerst an? Schreib 1, 2' + (n > 2 ? ', 3' : '') + (n > 3 ? ', 4' : '') + '.';
    html += S.part(c + 1, (chains.length > 1 ? heads[ch[0]] + ': ' : '') + ask) + row(cards, gap);
    keys.push([chains.length > 1 ? heads[ch[0]] : 'Anziehen', ch.map((k) => D.KLEIDUNG[k].de).join(', dann ')]);
    meta.kette.push(perm.map((j) => ch[j]).join('-'));
  });
  if (lv === 1) {
    const items = mixedPick(rng, [{ f: { pic: 'clothing/beanie', de: 'Mütze' } }, { f: { pic: 'clothing/scarf', de: 'Schal' } }, { f: { pic: 'clothing/mitten', de: 'Handschuhe' } }],
      [{ f: { pic: 'clothing/swimsuit', de: 'Badeanzug' } }, { f: { pic: 'clothing/flip-flops', de: 'Flip-Flops' } }, { f: { pic: 'beach/sun_hat', de: 'Sonnenhut' } }], 4, 2);
    html += S.part(2, 'Draußen ist es kalt. Was ziehst du an? Kreuze an.') + multiPick({ items, id: 'k', cols: 4, figSize: 110, cardH: 200 });
    keys.push(['Kalt', items.filter((x) => x.right).map((x) => x.f.de).join(' und ')]);
  }
  return { html, meta, extraPages: adults('Anziehen: Was ziehe ich zuerst an?', [
    { label: 'So geht es', text: 'Üben Sie in der Garderobe mit echter Kleidung oder mit der Puppenkleidung: Was muss zuerst an, was kommt darüber? Die Kinder sagen es laut: „Erst ziehe ich das Unterhemd an, dann den Pullover.“ Dann lesen Sie die Aufgabe vor; ' + (lv === 1 ? 'die Kinder malen 1, 2 oder 3 Punkte in die Kästchen (wer schon Zahlen schreibt, darf die Zahl schreiben).' : lv === 2 ? 'die Kinder schreiben 1, 2, 3 (oben herum) und 1, 2 (Füße) in die Kästchen (oder malen so viele Punkte; Sie können die Zahl mit dem Kind schreiben).' : 'die Kinder schreiben 1, 2, 3, 4 (oben herum) und 1, 2 (Füße) in die Kästchen (oder malen so viele Punkte; Sie können die Zahl mit dem Kind schreiben).') + (lv === 1 ? ' Im zweiten Teil kreuzen sie an, was man anzieht, wenn es kalt ist.' : '') },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-992 Die Faschingsmaske: Male die andere Hälfte */
const mirrorOf = (deco) => deco; // the mask draws the right half mirrored from the left half's description
function maskSet(rng, lv) {
  if (lv === 1) { const [a, b] = rng.shuffle(D.MASKEN_FARBEN).slice(0, 2); return { deco: { kind: 'farben', top: a, bottom: b }, wrong: [{ kind: 'farben', top: b, bottom: a }] }; }
  if (lv === 2) {
    const shapes = rng.shuffle(D.MASKEN_FORMEN).slice(0, 3), spots = rng.shuffle([0, 1, 2, 3]).slice(0, 3);
    const items = shapes.map((s, i) => [s, spots[i]]);
    // a copy that is not mirrored: each shape at the other spot of its row (inner <-> outer)
    const swap = { 0: 1, 1: 0, 2: 3, 3: 2 };
    const copy = items.map(([s, p]) => [s, swap[p]]);
    const other = items.map(([s, p], i) => (i === 0 ? [D.MASKEN_FORMEN.find((x) => !shapes.includes(x)), p] : [s, p]));
    return { deco: { kind: 'formen', items }, wrong: [{ kind: 'formen', items: copy }, { kind: 'formen', items: other }] };
  }
  for (let t = 0; t < 200; t++) {
    const cols = rng.shuffle(D.MASKEN_FARBEN).slice(0, 2);
    const cells = [];
    // big cells a Kita child can compare: A.RG.cols x A.RG.rows (2 x 3), two to four of them coloured (review 2026-12-16)
    for (let c = 0; c < A.RG.cols; c++) for (let r = 0; r < A.RG.rows; r++) if (rng.int(0, 1) === 0) cells.push([c, r, rng.pick(cols)]);
    if (cells.length < 2 || cells.length > 4) continue;
    const copy = cells.map(([c, r, col]) => [A.RG.cols - 1 - c, r, col]);
    const key = (cs) => cs.map((x) => x.join(':')).sort().join('|');
    if (key(copy) === key(cells)) continue;
    const other = cells.map(([c, r, col], i) => (i === 0 ? [c, r, cols.find((x) => x !== col)] : [c, r, col]));
    return { deco: { kind: 'raster', cells }, wrong: [{ kind: 'raster', cells: copy }, { kind: 'raster', cells: other }] };
  }
  throw new Error('kita-de: no grid mask');
}
const decoDe = (d) => (d.kind === 'farben' ? `oben ${D.FARBE_DE[d.top]}, unten ${D.FARBE_DE[d.bottom]}` : d.kind === 'formen' ? d.items.map(([s]) => D.FORM_DE[s]).join(', ') : d.cells.length + ' bunte Kästchen');
MODES.maske = (lv, rng) => {
  const { deco, wrong } = maskSet(rng, lv);
  const opts = rng.shuffle([{ d: mirrorOf(deco), right: true }].concat(wrong.map((d) => ({ d, right: false }))));
  const big = 640;
  let html = S.part(1, 'Welche Hälfte passt zur Maske? Kreuze sie an.') +
    K.card(`<div data-c3-item="h1" data-c3-key="${opts.findIndex((o) => o.right) + 1}" style="display:flex;justify-content:space-around;width:100%">${opts.map((o, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div data-dk-box style="line-height:0">${A.maskHalfR(o.d, 190)}</div>${S.tickOpt(String(i + 1), o.right, 30)}</div>`).join('')}</div>`, W, 216, '', 'display:flex;align-items:center;padding:6px 12px;') +
    S.part(2, lv === 3 ? 'Male die Kästchen der anderen Hälfte genauso an.' : 'Male die andere Hälfte genauso an wie im Spiegel.') +
    K.card(`<div data-dk-box style="line-height:0">${A.mask(deco, null, big)}</div>`, W, big / 2 + 24, '', 'display:flex;align-items:center;justify-content:center;');
  return { html, meta: { maske: [decoDe(deco)] }, extraPages: adults('Die Faschingsmaske', [
    { label: 'Fasching', text: 'Zu Fasching (Karneval, Fastnacht) verkleiden sich Kinder und Erwachsene, tragen Masken, singen und feiern. In vielen Kitas gibt es eine Faschingsfeier mit Verkleidung.' },
    { label: 'So geht es', text: 'Stellen Sie einen Spiegel auf den Tisch: Die Kinder halten eine Hälfte eines Bildes daran und sehen das ganze Bild. Dann lesen Sie die Aufgabe vor: Welche Hälfte sieht aus wie im Spiegel? Die Kinder kreuzen sie an. Danach malen sie die leere Hälfte der großen Maske genauso an. Wer mag, schneidet die Maske aus; die Augenlöcher schneiden Erwachsene aus.' },
    { label: 'Lösung', text: `Hälfte ${opts.findIndex((o) => o.right) + 1} (die gespiegelte Hälfte: ${decoDe(deco)}).` },
  ]) };
};

/* ================================================================ K-993 Bildkarten Fasching */
// the things of other festivals, named only when they are printed on the page (review 2026-12-16)
const FEST_SATZ = { osterei: 'das Osterei gehört zu Ostern', adventskranz: 'der Adventskranz gehört zum Advent', laterne: 'die Laterne gehört zu Sankt Martin' };
const otherFest = (items) => { const xs = D.NICHT_FASCHING.filter((x) => items.some((y) => y.f.de === x.f.de)).map((x) => FEST_SATZ[x.id]);
  const s = xs.length > 1 ? xs.slice(0, -1).join(', ') + ' und ' + xs[xs.length - 1] : xs[0]; return s.charAt(0).toUpperCase() + s.slice(1) + '.'; };
MODES.fasching = (lv, rng) => {
  const keys = [];
  let html = '', four = [], pick2 = [];
  const cardsOf = (list, cols, h, figS) => { const cw = Math.floor((W - (cols - 1) * 10) / cols); return `<div style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${list.map((x) => `<div class="kd-cut" data-dk-box style="width:${cw}px;height:${h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-sizing:border-box">${fig(x.f, figS)}${cap(x.de, cw - 12)}</div>`).join('')}</div>`; };
  if (lv === 1) {
    four = rng.shuffle(D.FASCHING).slice(0, 4);
    html += S.part(1, 'Unsere Faschingskarten: Sag die Namen. Male sie an und schneide sie aus.') + cardsOf(four, 2, 140, 100);
    html += S.part(2, 'Hör gut zu. Kreuze an, was ich sage.');
    const rows = [];
    for (let i = 0; i < 2; i++) {
      const three = rng.shuffle(D.FASCHING).slice(0, 3);
      const r = rng.int(0, 2);
      rows.push(pickRow({ figs: three.map((x) => ({ ...x.f })), right: r, id: 'h' + (i + 1), figSize: 72, h: 164, head: 'Kreuze an: ' + three[r].de, key: three[r].f.de }));
      keys.push([`Reihe ${i + 1}`, three[r].de]);
    }
    html += `<div style="display:flex;flex-direction:column;gap:10px">${rows.join('')}</div>`;
  } else if (lv === 2) {
    const eight = rng.shuffle(D.FASCHING).slice(0, 8);
    html += S.part(1, 'Unsere Faschingskarten: Sag die Namen. Schneide sie aus.') + cardsOf(eight, 4, 180, 120);
    const items = mixedPick(rng, D.FASCHING.map((x) => ({ f: { ...x.f, de: x.f.de } })), D.NICHT_FASCHING.map((x) => ({ f: x.f })), 5, 3);
    html += S.part(2, 'Was gehört zu Fasching? Kreuze an.') + multiPick({ items, id: 'p', cols: 5, figSize: 84, cardH: 190 });
    pick2 = items.filter((x) => !x.right);
    keys.push(['Fasching', items.filter((x) => x.right).map((x) => x.f.de).join(', ')], ['nicht Fasching', items.filter((x) => !x.right).map((x) => x.f.de).join(', ')]);
  } else {
    const six = rng.shuffle(D.FASCHING).slice(0, 6);
    // 3 rows of 4 big cards (review 2026-12-16: 2 rows of 6 were too small to cut)
    html += S.part(1, 'Unser Memory: Schneide die Karten aus. Spielt Memory zu zweit.') + cardsOf(rng.shuffle(six.concat(six)), 4, 140, 96);
    const same = rng.pick(D.FASCHING), others = rng.shuffle(D.FASCHING.filter((x) => x !== same)).slice(0, 3);
    const five = rng.shuffle([{ ...same, right: true }, { ...same, right: true }].concat(others.map((x) => ({ ...x, right: false }))));
    html += S.part(2, 'Welche zwei Karten sind gleich? Kreuze beide an.') + multiPick({ items: five.map((x) => ({ f: x.f, right: x.right })), id: 'g', cols: 5, figSize: 88, cardH: 184 });
    keys.push(['gleich', same.de + ' (zweimal)']);
  }
  return { html, meta: { karte: keys.map((k) => k[1]) }, extraPages: adults('Bildkarten Fasching', [
    { label: 'Fasching', text: 'Zu Fasching (Karneval, Fastnacht) verkleiden sich Kinder und Erwachsene, werfen Konfetti und Luftschlangen und feiern zusammen.' },
    { label: 'So geht es', text: (lv === 1 ? 'Legen Sie echte Dinge wie auf den Karten dazu: ' + four.filter((x) => x.id !== 'clown').map((x) => x.f.de).join(', ') + '. Zeigen Sie jede Karte und sagen Sie das Wort mit dem Begleiter („' + four[0].de + '“); die Kinder sprechen nach. Dann malen sie die Karten an und schneiden sie aus. Im zweiten Teil lesen Sie das Wort jeder Reihe vor; die Kinder kreuzen das Bild an.'
      : lv === 2 ? 'Zeigen Sie jede Karte und sagen Sie das Wort mit dem Begleiter; die Kinder sprechen nach und schneiden die Karten aus. Im zweiten Teil nennen Sie jedes Bild: Gehört es zu Fasching? ' + otherFest(pick2)
        : 'Kleben Sie das Blatt vor dem Ausschneiden auf Karton, dann scheinen die Bilder nicht durch. Die Kinder schneiden die Karten aus und spielen Memory zu zweit: Wer eine Karte aufdeckt, sagt ihren Namen mit dem Begleiter. Im zweiten Teil finden sie die zwei gleichen Karten und kreuzen beide an.') + ' Kinder, die Deutsch als zweite Sprache lernen, können das Wort auch in ihrer Familiensprache sagen.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-994 Was braucht die Feuerwehr? */
MODES.feuerwehr = (lv, rng) => {
  const keys = [];
  let html = '';
  if (lv === 1) {
    html += K.card(`${fig(D.BERUFE.feuerwehr.f, 124)}<span class="s1-word" data-dk-box style="font-size:22px;line-height:26px;color:${S.T.teal}">Die Feuerwehr</span>`, W, 140, '', 'display:flex;align-items:center;justify-content:center;gap:20px;');
    const items = mixedPick(rng, D.FEUERWEHR, D.NICHT_FEUERWEHR, 6, 3);
    html += S.part(1, 'Was braucht die Feuerwehr? Kreuze an.') + multiPick({ items, id: 'f', cols: 3, figSize: 120, cardH: 222 });
    keys.push(['Feuerwehr', items.filter((x) => x.right).map((x) => x.f.de).join(', ')]);
  } else {
    const cols = lv === 2 ? ['feuerwehr', 'baeckerei'] : ['feuerwehr', 'baeckerei', 'arzt'];
    // no Feuerlöscher here: a bakery and a doctor's practice have one too (review 2026-12-16; it stays on level 1)
    const pools = { feuerwehr: D.FEUERWEHR.filter((x) => x.id !== 'feuerloescher'), baeckerei: D.BAECKEREI, arzt: D.ARZTPRAXIS };
    let rowsSel;
    for (let t = 0; t < 400; t++) {
      const per = lv === 2 ? [3, 3] : [2, 2, 2];
      rowsSel = rng.shuffle(cols.flatMap((c, ci) => rng.shuffle(pools[c]).slice(0, per[ci]).map((x) => ({ ...x, key: ci }))));
      if (!K.patterned(rowsSel.map((r) => r.key === 0))) break;
    }
    html += S.part(1, 'Zu wem gehört das? Kreuze an.') + S.sortTable({ cols: cols.map((c) => ({ f: { ...D.BERUFE[c].f, de: D.BERUFE[c].person }, text: D.BERUFE[c].person })), rows: rowsSel.map((r) => ({ f: r.f, text: r.f.de, key: r.key })), colW: lv === 2 ? 150 : 132, rowH: lv === 2 ? 82 : 56, figSize: lv === 2 ? 72 : 50, gap: lv === 2 ? 8 : 6, headH: lv === 2 ? 112 : 80, headFig: lv === 2 ? 76 : 52, id: 'r' });
    rowsSel.forEach((r) => keys.push([r.f.de, D.BERUFE[cols[r.key]].person]));
    if (lv === 3) html += S.part(2, 'Male das Feuerwehrauto fertig: Leiter, Blaulicht und Räder.') + `<div data-dk-box style="line-height:0;align-self:center">${A.feuerwehrauto(340)}</div>`;
  }
  return { html, meta: { ding: keys.map((k) => k[0]) }, extraPages: adults('Was braucht die Feuerwehr?', [
    { label: 'So geht es', text: (lv === 1 ? 'Sprechen Sie über die Feuerwehr: Was hat sie dabei, wenn es brennt? ' : 'Sprechen Sie über Berufe: Was gehört zum Feuerwehrmann, was zum Bäcker' + (lv === 3 ? ', was zum Arzt' : '') + '? ') + 'Dann nennen Sie jedes Bild; die Kinder kreuzen an.' + (lv === 3 ? ' Zum Schluss malen sie am Feuerwehrauto die Leiter, das Blaulicht und die Räder fertig.' : '') + ' Schön ist ein Besuch bei der Freiwilligen Feuerwehr im Ort.' },
    { label: 'Sicherheit', text: 'Feuer, Streichhölzer und Feuerzeuge sind nur für Erwachsene. Wenn es brennt: raus aus dem Raum, laut Hilfe rufen, einem Erwachsenen sagen. Die Feuerwehr ruft man mit der 112. Einen Feuerlöscher benutzen nur Erwachsene.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-995 Ostereier mit Mustern */
MODES.ostereier = (lv, rng) => {
  const keys = [];
  let html = '';
  if (lv < 3) {
    // a row of upright eggs (one mark each) that starts at the beginning of its unit; it shows six or seven eggs, so the
    // next mark is not always the first one; per page the right box is not in the same place on every card (level 1:
    // one on the left, one on the right) and no mark is the answer more than twice (review 2026-12-16)
    let made = null;
    for (let t = 0; t < 400 && !made; t++) {
      const units = lv === 1 ? ['AB', 'AB', 'AB'] : rng.shuffle(['ABC', 'AAB', 'ABB']);
      const try1 = units.map((u) => {
        const unit = UNITS[u], toks = rng.shuffle(D.EI_TOKEN).slice(0, lv === 1 ? 2 : 3);
        const shown = rng.pick([6, 7]);
        const seq = Array.from({ length: shown + 1 }, (_, k) => toks[unit[k % unit.length]]);
        return { seq, shown, next: seq[shown], opts: rng.shuffle(toks.slice()), col: rng.pick(D.EI_FARBEN) };
      });
      const pos = try1.map((x) => x.opts.indexOf(x.next));
      const cnt = {}; try1.forEach((x) => { cnt[x.next] = (cnt[x.next] || 0) + 1; });
      if (new Set(pos).size >= 2 && (lv !== 1 || (pos.includes(0) && pos.includes(1))) && Object.values(cnt).every((c) => c <= 2) && new Set(try1.map((x) => x.seq.join())).size === try1.length) made = try1;
    }
    if (!made) throw new Error('kita-de: no egg page');
    const cards = made.map((x, i) => {
      const eggHtml = `<div data-dk-box style="line-height:0">${A.eierReihe(x.seq.slice(0, x.shown).concat([null]), x.col, (x.shown + 1) * (lv === 1 ? 60 : 54))}</div>`;
      const optHtml = x.opts.map((t) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div data-dk-box style="line-height:0">${A.eiZeichen(t, 56)}</div>${S.tickOpt(D.TOKEN_DE[t], t === x.next, 28)}</div>`).join('');
      keys.push([`Reihe ${i + 1}`, D.TOKEN_DE[x.next]]);
      return K.card(`${eggHtml}<div data-c3-item="e${i + 1}" data-c3-key="${esc(D.TOKEN_DE[x.next])}" style="display:flex;gap:8px">${optHtml}</div>`, W, lv === 1 ? 184 : 176, '', 'display:flex;align-items:center;justify-content:space-between;padding:6px 12px;');
    });
    html += S.part(1, 'Was kommt auf das nächste Ei? Kreuze an.') + `<div style="display:flex;flex-direction:column;gap:12px">${cards.join('')}</div>` + S.part(2, 'Male das Muster weiter auf das leere Ei.');
  } else {
    let set;
    for (let t = 0; t < 400; t++) {
      const base = { col: rng.pick(D.EI_FARBEN), bands: [rng.pick(D.EI_TOKEN), rng.pick(D.EI_TOKEN), rng.pick(D.EI_TOKEN)] };
      const vary = () => { const v = { col: base.col, bands: base.bands.slice() }; if (rng.int(0, 3) === 0) v.col = rng.pick(D.EI_FARBEN.filter((c) => c !== base.col)); else { const b = rng.int(0, 2); v.bands[b] = rng.pick(D.EI_TOKEN.filter((x) => x !== base.bands[b])); } return v; };
      const others = [vary(), vary(), vary(), vary()];
      const id = (e) => e.col + ':' + e.bands.join(',');
      if (new Set(others.map(id).concat([id(base)])).size !== 5) continue;
      set = rng.shuffle([{ ...base, right: true }, { ...base, right: true }].concat(others.map((o) => ({ ...o, right: false }))));
      if (!K.patterned(set.map((x) => x.right))) break;
    }
    const cw = Math.floor((W - 50) / 6);
    html += S.part(1, 'Finde die zwei gleichen Eier. Kreuze beide an.') +
      `<div data-c3-item="g1" data-c3-multi="1" data-c3-key="${set.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;gap:10px;width:${W}px">${set.map((e, i) => K.card(`<div data-dk-box style="line-height:0">${A.eiStehend(e.bands, e.col, cw - 14)}</div>${S.tickOpt('Ei ' + (i + 1), e.right, 30)}`, cw, 252, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:8px 4px;')).join('')}</div>`;
    const empty = `<div data-dk-box style="line-height:0">${A.eierReihe([null, null, null, null, null, null], 'gelb', 560)}</div>`;
    html += S.part(2, 'Erfinde dein eigenes Muster. Male es auf die Eier.') + K.card(empty + empty, W, 290, '', 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;');
    keys.push(['gleich', 'Ei ' + set.map((x, i) => (x.right ? i + 1 : 0)).filter(Boolean).join(' und Ei ')]);
  }
  return { html, meta: { ei: keys.map((k) => k[1]) }, extraPages: adults('Ostereier mit Mustern', [
    { label: 'Ostern', text: 'Zu Ostern bemalen und färben viele Familien Eier, suchen Ostereier und schmücken einen Osterstrauch. In der Kita bemalen die Kinder ausgeblasene Eier oder Papiereier.' },
    { label: 'So geht es', text: lv < 3 ? 'Legen Sie mit Steckwürfeln oder Knöpfen ein Muster und sprechen Sie es: „Punkt, Herz, Punkt, Herz …“ Dann lesen Sie die Aufgabe vor; die Kinder sprechen das Muster in jeder Eier-Reihe, kreuzen an, was auf das nächste Ei kommt, und malen es auf das leere Ei.' : 'Die Kinder schauen jedes Ei genau an: Farbe und jede Reihe. Welche zwei sind ganz gleich? Sie kreuzen beide an. Dann erfinden sie ein eigenes Muster, malen es auf die leeren Eier und sprechen es vor.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-996 Von der Raupe zum Schmetterling */
MODES.raupe = (lv, rng, ctx) => {
  const keys = [];
  let html = '', meta;
  const V = D.VERWANDLUNG;
  if (lv === 1 || lv === 3) {
    const cards = lv === 1 ? V.slice(1) : V;
    const sz = lv === 1 ? [200, 300, 304] : [130, 200, 200];
    const st = orderStrip(rng, cards, { figSize: sz[0], cardH: sz[1], glueH: sz[2], id: 'r', ...(lv === 3 ? { perm: levelOrder(lv, ctx, cards.length) } : {}) });
    html += S.part(1, 'Was kommt zuerst? Schneide die Bilder aus und klebe sie der Reihe nach auf.') + st.glue + st.cut;
    cards.forEach((c, i) => keys.push([`Feld ${i + 1}`, c.text]));
    meta = { bild: st.order };
    if (lv === 3) {
      const r = rng.int(0, 3), wrong = rng.shuffle(D.RAUPE_FUTTER.wrong);
      const figs = wrong.slice(0, 3); figs.splice(r, 0, D.RAUPE_FUTTER.right);
      html += S.part(2, 'Was frisst eine echte Raupe draußen in der Natur? Kreuze an.') + pickRow({ figs, right: r, id: 'f1', figSize: 92, h: 150 });
      keys.push(['Futter', 'Blätter']);
    }
  } else {
    // the circle: four glue fields around a ring of arrows, field 1 at the top, going round like the clock
    // the order of level 2 and of level 3 of one copy differ (review 2026-12-16: both printed the same order)
    const perm = levelOrder(lv, ctx, 4), gs = 150;
    const field = (i) => `<div class="kd-glue" data-dk-box style="width:${gs}px;height:${gs}px;display:flex;flex-direction:column;align-items:center;padding-top:6px;gap:4px;box-sizing:border-box">${K.num(i + 1)}</div>`;
    const ring = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" data-lcs-prim="sk-art" data-s1-icon="kreis" style="display:block"><defs><marker id="kdArr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#146B5E"/></marker></defs>` +
      ['M128,30 A84,84 0 0 1 170,72', 'M170,128 A84,84 0 0 1 128,170', 'M72,170 A84,84 0 0 1 30,128', 'M30,72 A84,84 0 0 1 72,30'].map((d) => `<path d="${d}" fill="none" stroke="#146B5E" stroke-width="5" marker-end="url(#kdArr)"/>`).join('') + '</svg>';
    html += S.part(1, 'So wird aus dem Ei ein Schmetterling. Schneide aus und klebe im Kreis auf.') +
      `<div style="display:grid;grid-template-columns:${gs}px 200px ${gs}px;grid-template-rows:${gs}px 120px ${gs}px;gap:6px;justify-content:center;align-items:center;justify-items:center;width:${W}px"><div></div>${field(0)}<div></div>${field(3)}<div data-dk-box style="line-height:0;width:120px;height:120px;display:flex;align-items:center;justify-content:center;overflow:hidden">${ring.replace('width="200" height="200"', 'width="120" height="120"')}</div>${field(1)}<div></div>${field(2)}<div></div></div>`;
    const cw = Math.floor((W - 30) / 4);
    html += row(perm.map((j, i) => `<div class="kd-cut" data-dk-box data-c3-item="r${i + 1}" data-c3-key="${j + 1}" style="width:${cw}px;height:${gs}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-sizing:border-box">${fig(V[j].f, 100)}${cap(V[j].text, cw - 12)}</div>`).join(''));
    V.forEach((c, i) => keys.push([`Feld ${i + 1}`, c.text]));
    meta = { bild: perm.map((j) => V[j].text) };
  }
  return { html, meta, extraPages: adults('Von der Raupe zum Schmetterling', [
    { label: 'So geht es', text: 'Lesen oder erzählen Sie „Die kleine Raupe Nimmersatt“ und sprechen Sie danach über echte Raupen: Ein Schmetterling legt Eier an ein Blatt. Aus dem Ei schlüpft eine Raupe. Sie frisst Blätter und wird groß. Dann wird sie eine Puppe. Aus der Puppe schlüpft ein Schmetterling. Die Kinder schneiden die Bilder aus und kleben sie ' + (lv === 2 ? 'im Kreis auf, bei Feld 1 oben angefangen.' : 'der Reihe nach auf.') + (lv === 3 ? ' Zum Schluss: Was frisst eine echte Raupe draußen in der Natur? (Im Buch frisst die Raupe auch Kuchen und Wurst; eine echte Raupe frisst nur Blätter.)' : '') },
    { label: 'Gut zu wissen', text: 'Puppe heißt hier die feste Hülle, in der sich die Raupe verwandelt – nicht die Spielpuppe. Der Schmetterling auf dem Bild ist ein Tagpfauenauge; seine Raupen fressen Brennnesselblätter.' },
    { label: 'Sicherheit', text: 'Raupen schauen wir nur an und fassen sie nicht an: Manche Raupen haben Brennhaare (zum Beispiel der Eichenprozessionsspinner). Nach dem Draußensein Hände waschen.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-997 Gut gesehen: Wer leuchtet im Dunkeln? */
MODES.gesehen = (lv, rng) => {
  const keys = [];
  let html = '';
  const pairs = lv === 1 ? rng.shuffle(D.SICHT_PAARE) : rng.shuffle(D.SICHT_PAARE).slice(0, 2);
  const fs = firsts(rng, pairs.length);
  const sz = lv === 1 ? [150, 200] : lv === 2 ? [118, 166] : [108, 150];
  html += S.part(1, 'Wen sieht die Autofahrerin im Dunkeln besser? Kreuze an.');
  html += `<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 12 : 10}px">` + pairs.map(([good, bad], i) => {
    const figs = fs[i] ? [D.SICHTBAR[good], D.SICHTBAR[bad]] : [D.SICHTBAR[bad], D.SICHTBAR[good]];
    keys.push([`Reihe ${i + 1}`, D.SICHTBAR[good].de]);
    return pickRow({ figs, right: fs[i] ? 0 : 1, id: 'p' + (i + 1), figSize: sz[0], h: sz[1] });
  }).join('') + '</div>';
  if (lv >= 2) {
    const items = mixedPick(rng, D.HILFT.filter((x) => x.right), D.HILFT.filter((x) => !x.right), lv === 2 ? 6 : 4, lv === 2 ? 3 : 2);
    html += S.part(2, 'Was hilft, im Dunkeln gesehen zu werden? Kreuze an.') + multiPick({ items, id: 'h', cols: lv === 2 ? 3 : 4, figSize: lv === 2 ? 76 : 60, cardH: lv === 2 ? 150 : 130 });
    keys.push(['hilft', items.filter((x) => x.right).map((x) => x.f.de).join(', ')]);
  }
  if (lv === 3) html += S.part(3, 'Male Leuchtstreifen auf die Jacke, damit man dich gut sieht.') + `<div data-dk-box style="line-height:0;align-self:center">${A.jacke(160)}</div>`;
  return { html, meta: { sicht: keys.map((k) => k[1]) }, extraPages: adults('Gut gesehen: Wer leuchtet im Dunkeln?', [
    { label: 'So geht es', text: 'Machen Sie den Raum dunkel und leuchten Sie mit einer Taschenlampe auf eine dunkle Jacke, eine helle Jacke und eine Jacke mit Leuchtstreifen: Was leuchtet am hellsten? Dann lesen Sie die Aufgabe vor; die Kinder kreuzen das Kind an, das die Autofahrerin im Dunkeln besser sieht.' + (lv >= 2 ? ' Im zweiten Teil nennen Sie jedes Bild: Hilft es, gesehen zu werden?' : '') + (lv === 3 ? ' Zum Schluss malen oder kleben die Kinder Leuchtstreifen auf die Jacke.' : '') },
    { label: 'Sicherheit', text: 'In der dunklen Jahreszeit tragen alle Kinder auf Ausflügen eine Warnweste. Reflektoren an Jacke und Rucksack helfen; eine helle Jacke ist besser als eine dunkle, Leuchtstreifen und Reflektoren leuchten am meisten.' },
    { label: 'Lösung', text: keyLine(keys) },
  ]) };
};

/* ================================================================ K-998 Wald-Bingo */
MODES.wald = (lv, rng) => {
  const n = lv === 1 ? 4 : 9, cols = lv === 1 ? 2 : 3;
  // the counting level shows only finds a child can count one by one (review 2026-12-16: moss and sticks cannot be)
  const pick = rng.shuffle(lv === 3 ? D.WALD.filter((x) => !D.WALD_NICHT_ZAEHLEN.includes(x.id)) : D.WALD).slice(0, n);
  const cw = Math.floor((W - (cols - 1) * 10) / cols), ch = lv === 1 ? 296 : 206;
  const figS = lv === 1 ? 190 : lv === 2 ? 128 : 104;
  const cells = pick.map((x) => K.card(`${fig(x.f, figS)}${cap(x.f.de, cw - 14)}` + (lv === 3 ? `<div style="display:flex;align-items:center;gap:6px">${S.word('Wie oft?', 'font-size:15px')}<div class="c3-box" data-dk-box style="width:${cw - 100}px;height:34px"></div></div>` : `<div data-dk-box style="line-height:0">${K.L2A.tickBox(34)}</div>`),
    cw, ch, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px;')).join('');
  const html = S.part(1, lv === 3 ? 'Was findest du im Wald? Mach für jedes Ding einen Strich.' : 'Was entdeckst du im Wald? Kreuze an, was du findest. Alles gefunden? Ruf: Bingo!') +
    `<div style="display:flex;flex-wrap:wrap;gap:10px;width:${W}px">${cells}</div>`;
  return { html, meta: { feld: pick.map((x) => x.id) }, extraPages: adults('Wald-Bingo', [
    { label: 'So geht es', text: 'Nehmen Sie das Blatt mit auf den Waldtag, auf ein Klemmbrett geklemmt. Schauen Sie die Bilder vorher gemeinsam an und benennen Sie sie: Was suchen wir? Im Wald kreuzen die Kinder an, was sie finden' + (lv === 3 ? ', und machen für jedes Ding, das sie sehen, einen Strich. Zurück in der Kita zählen sie die Striche.' : '. Wer alles gefunden hat, ruft „Bingo!“.') + ' Es gibt kein Richtig und Falsch.' },
    { label: 'Sicherheit', text: 'Pilze schauen wir nur an: nicht anfassen, nicht pflücken, nicht essen. Tiere bleiben im Wald; Käfer und Schnecken nur anschauen und an ihrem Platz lassen. Nichts in den Mund stecken. Lange Hosen und Ärmel anziehen. Nach dem Waldtag informiert die Kita die Eltern; die Eltern suchen ihr Kind zu Hause nach Zecken ab.' },
    { label: 'Lösung', text: 'Kein Richtig und Falsch: Jedes Kind kreuzt an, was es gefunden hat.' },
  ]) };
};

module.exports = { MODES, CSS };

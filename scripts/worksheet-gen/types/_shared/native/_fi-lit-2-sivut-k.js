/**
 * _fi-lit-2-sivut-k.js: Finnish 2. luokka, the workshop: G1-496 syllable puzzle, G1-535 and G1-537 crosswords, G1-507 a comic.
 * These four types print in Finnish with a picture theme (the makers use that); the themeless Finnish copies are these pages.
 * Data: data/literacy/fi-lit-2-palat.js. Layout of the crosswords: lib/puzzles/crossword-layout.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, H2, third, pc, wpick, rowCard, kys, parit, step, sjekk, linje, felt, svgBox } = D;
const B = require('../../../data/literacy/fi-lit-2-palat.js');
const CL = require('../../../lib/puzzles/crossword-layout.js');
const { lapsi } = require('./_fi-lit-2-sivut-i.js');
const vari = `color:${T.teal}`, sana = (x) => x.replace(/-/g, '');

/* ================================================================ G1-496 a syllable puzzle */
/** one piece: a dashed box with a tab to the right (kind 1), a hollow to the left (kind 2) or both (3) */
const pala = (s, w, h, kind, inner = '') => { const y = h / 2, r = 9, x0 = 2, x1 = w - 12; const d = `M ${x0} 2 L ${x1} 2 ${kind & 1 ? `L ${x1} ${y - r} A ${r} ${r} 0 0 1 ${x1} ${y + r}` : ''} L ${x1} ${h - 2} L ${x0} ${h - 2} ${kind & 2 ? `L ${x0} ${y + r} A ${r} ${r} 0 0 0 ${x0} ${y - r}` : ''} Z`; return `<div data-dk-box style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg data-lcs-prim="sk-art" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0"><path d="${d}" fill="${T.cream}" stroke="${T.teal}" stroke-width="2.4"/></svg><div style="position:absolute;left:${kind & 2 ? 10 : 4}px;top:0;width:${x1 - (kind & 2 ? 10 : 4)}px;height:${h}px;display:flex;align-items:center;justify-content:center;gap:8px">${inner}${X.t(s, 22, { read: false })}</div></div>`; };
const sekoita = (rng, l) => { let o = l.slice(); for (let k = 0; k < 40; k++) { o = rng.shuffle(l.slice()); if (o.join() !== l.join()) break; } return o; };
function tavupalat({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = []; for (const w of step(B.TAVUT2, v, 12, 4, 't')) { const e = w.split('-')[1]; if (L.length < 6 && !L.some((x) => x.split('-')[1] === e)) L.push(w); }
    const o = sekoita(rng, L.map((_, i) => i));
    h += X.sec('Mitkä palat sopivat yhteen? Kirjoita oikea numero.', () => X.row(
      X.col(L.map((w, i) => X.row(`<span class="no-t" data-dk-box style="font-size:20px;${vari}">${i + 1}</span>` + pala(w.split('-')[0], 210, 54, 1, pc(sana(w), 44)), 10)).join(''), 8)
      + X.col(o.map((k) => X.row(X.ans(k + 1, { w: 40, h: 36, calc: 'pala:' + sana(L[k]) }) + pala(L[k].split('-')[1], 150, 54, 2), 12)).join(''), 8), 110, 'justify-content:center;'));
    h += X.sec('Kirjoita kolme valmista sanaa.', () => X.lines(1, { h: 54 })); X.pushKey(`${X.page().sec}a`, `kolme näistä: ${L.map(sana).join(' · ')}`);
    h += X.sec('Kirjoita virke, jossa on kaksi sanoista.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    const L = step(B.TAVUT3, v, 5, 3, 'k'), M = step(B.TAVUT3, v + 2, 8, 3, 'k').filter((x) => !L.includes(x)).slice(0, 3);
    h += X.sec('Kokoa sana paloista. Kirjoita se.', () => L.map((w) => X.card(X.row(pc(sana(w), 48) + X.row(sekoita(rng, w.split('-')).map((s) => pala(s, 88, 44, 0)).join(''), 2) + X.open(sana(w), X.lines(1, { w: 270, h: 52, write: sana(w) }), 'kokoa:' + sana(w)), 14), W, 62, 'padding:0 12px;')).join(''));
    h += X.sec('Mikä tavu puuttuu? Ympyröi se.', () => { const pos = X.positions(rng, 3, 3); return M.map((w, i) => { const t = w.split('-'), oo = B.TAVUT3.map((x) => x.split('-')[1]).filter((s) => s !== t[1] && s.length === t[1].length), wr = X.rot([...new Set(oo)], v + i * 2).slice(0, 2); return rowCard(i, pc(sana(w), 40) + X.t(`${t[0]} - ____ - ${t[2]}`, 21, { read: false, style: 'margin-right:auto' }) + wpick(rng, t[1], wr, pos[i], { fs: 19, minW: 56, calc: 'tavu:' + sana(w) }), 48); }).join(''); }, { gap: 4 });
    h += X.sec('Kirjoita virke, jossa on yksi sanoista.', () => X.lines(1, { h: 52 }));
  } else {
    const V = step(B.TAVUT3.filter((x) => B.VIHJE[sana(x)]), v, 3, 2, 'v'), N = step(B.TAVUT4, v, 3, 2, 'n');
    h += X.sec('Kokoa tavuista sanat. Jokaista tavua käytetään kerran.', () => X.cream(sekoita(rng, V.flatMap((x) => x.split('-'))).map((s) => X.t(s, 22, { read: false })).join(''), W, 50, 'justify-content:space-around;padding:0 14px;')
      + V.map((w, i) => X.row(X.num(i) + `<div style="width:330px">${X.p(B.VIHJE[sana(w)], 330, 17, { lh: 21 })}</div>` + X.open(sana(w), X.lines(1, { w: W - 370, h: 50, write: sana(w) }), 'vihje:' + sana(w)), 10)).join(''));
    h += X.sec('Järjestä palat pitkäksi sanaksi.', () => N.map((w) => X.card(X.row(X.row(sekoita(rng, w.split('-')).map((s) => pala(s, 80, 42, 0)).join(''), 2) + X.open(sana(w), X.lines(1, { w: 290, h: 50, write: sana(w) }), 'jarjesta:' + sana(w)), 12), W, 58, 'padding:0 12px;')).join(''));
    h += X.sec('Tee palapeli kaverille. Yksi tavu yhteen palaan.', () => X.row([1, 2, 3, 4].map(() => felt('', (W - 24) / 4, 60)).join(''), 8));
  }
  X.note('Leikatkaa palat halutessanne irti ja sekoittakaa ne. Tavun raja on konsonantin ja sitä seuraavan vokaalin edellä: kis-sa, o-ra-va. Lue ensin jokainen tavu ääneen ja sitten koko sana.');
  return h;
}

/* ================================================================ G1-535, G1-537 crosswords */
function ristikko(words, rng, { cell = 34, given = [] } = {}) {
  const lay = CL.layout(words, { rng, starts: 160, maxRows: 9, maxCols: 13 });
  if (!lay || lay.unplaced.length) return null;
  const nro = CL.number(lay.entries), cells = new Map();
  lay.entries.forEach((e) => [...e.word].forEach((ch, i) => cells.set(`${e.r + (e.dir === 'D' ? i : 0)},${e.c + (e.dir === 'A' ? i : 0)}`, ch)));
  const num = new Map(); nro.forEach((e, i) => { num.set(`${e.r},${e.c}`, e.n); lay.entries[i].n = e.n; });
  const w = lay.cols * cell + 2, h = lay.rows * cell + 2; let s = '';
  for (const [k, ch] of cells) { const [r, c] = k.split(',').map(Number), x = c * cell + 1, y = r * cell + 1; s += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="#FFFFFF" stroke="${T.ink}" stroke-width="1.8"/>`; if (num.has(k)) s += `<text x="${x + 3}" y="${y + 11}" font-family="Nunito" font-weight="800" font-size="11" fill="${T.teal}">${num.get(k)}</text>`; if (given.includes(k)) s += `<text x="${x + cell / 2}" y="${y + cell * 0.76}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="20" fill="${T.ink}">${ch}</text>`; }
  return { entries: lay.entries.slice().sort((a, b) => a.n - b.n || (a.dir < b.dir ? -1 : 1)), w, h, cells, svg: () => svgBox(`<svg data-lcs-prim="sk-art" data-fi-ristikko="${lay.entries.map((e) => e.word).join(' ')}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${s}</svg>`, w, h) };
}
const suunta = (e) => (e.dir === 'A' ? 'vaakaan' : 'alas');
function sanaristikko(lista) {
  return ({ level, v }, rng) => {
    const n = { 1: 6, 2: 7, 3: 8 }[level], ALL = Object.keys(B.VIHJE); let R = null, W0 = null;
    const OMA = lista && v === 2 ? { 2: ['kirja', 'avain', 'pipo', 'karhu', 'juna', 'pöytä', 'omena'], 3: ['tuoli', 'koira', 'siili', 'orava', 'juna', 'kello', 'karhu', 'pöllö'] }[level] : null;   // words that copy 1 does not have
    for (let k = 0; OMA && k < 20 && !R; k++) { W0 = OMA; R = ristikko(W0, rng, { cell: level === 3 ? 31 : 34 }); if (R && R.h > (level === 3 ? 260 : 310)) R = null; }
    for (let k = 0; k < 60 && !R; k++) { W0 = X.rot(X.deal(ALL, 99, 1, 'r' + level + (lista ? 'L' : '')), (v - 1) * n + k * 3).slice(0, n); R = ristikko(W0, rng, { cell: level === 3 ? 31 : 34 }); if (R && R.h > (level === 3 ? 260 : 310)) R = null; }
    if (!R) throw new Error('fi-lit-2 ristikko: no layout');
    const extra = ALL.filter((x) => !W0.includes(x)), lisa = X.rot(X.deal(extra, 99, 1, 'x'), v * 3).slice(0, 3);
    const E = R.entries, kuva = (e) => level === 1 || (level === 2 && !lista && E.indexOf(e) % 2 === 0); let h = '';
    if (lista) h += X.sec(level === 3 ? 'Lue sanalista. Kolme sanaa jää yli.' : 'Lue sanalista.', () => { const l = rng.shuffle(level === 3 ? W0.concat(lisa) : W0.slice()); const c = level === 3 ? 6 : 4; return X.cream(`<div style="display:grid;grid-template-columns:repeat(${c},1fr);width:100%;gap:2px 0;justify-items:center">${l.map((w) => X.t(w, 19, { read: false })).join('')}</div>`, W, 66, 'padding:0 14px;'); });
    h += X.sec(level === 1 ? 'Kirjoita kuvan sana ruutuihin. Aloita numeron kohdalta.' : 'Lue vihje. Kirjoita sana ruutuihin.', () => {
      const vih = (e, w) => X.open(e.word, X.row(`<span class="no-t" data-dk-box style="font-size:18px;width:20px;${vari}">${e.n}</span>` + (kuva(e) ? pc(e.word, level === 1 ? 54 : 44) + X.small(suunta(e)) : `<div style="flex:1">${X.p(`${B.VIHJE[e.word]} (${suunta(e)})`, w - 34, 16, { lh: 19 })}</div>`), 8), `vihje:${e.n}${e.dir}`);
      const grid = `<div style="display:flex;justify-content:center;width:${W}px">${R.svg()}</div>`;
      return grid + X.grid(E.map((e) => X.card(vih(e, (level === 1 ? third : H2) - 16), level === 1 ? third : H2, level === 1 ? 62 : 48, 'padding:0 8px;')), level === 1 ? 3 : 2, 5);
    });
    if (level < 3) h += X.sec('Kirjoita virke, jossa on kaksi ristikon sanaa.', () => X.lines(1, { h: 52 }));
    else h += X.sec(lista ? 'Keksi vihje yhdelle yli jääneelle sanalle.' : `Keksi vihje sanalle ${lisa[0]}.`, () => X.lines(1, { h: 50 }));
    if (level === 3 && lista) X.pushKey(`${X.page().sec}a`, `Yli jäivät ${lisa.join(' · ')}.`);
    X.note('Vaakaan tarkoittaa vasemmalta oikealle, alas ylhäältä alas. Yhteen ruutuun tulee yksi kirjain, myös pitkässä äänteessä: kis-sa on viisi ruutua. Ristikon risteyskohdassa sama kirjain kuuluu kahteen sanaan ja paljastaa virheen.');
    return h;
  };
}

/* ================================================================ G1-507 a comic of my own */
const tyhja = (w, h) => `<div data-dk-box data-lc-open="1" style="width:${w}px;height:${h}px;border:2px solid ${T.ink};border-radius:18px;background:#FFFFFF;box-sizing:border-box"></div>`;
/** one picture of the comic: the speech bubble above the one who speaks */
const ruutu = (F, i, w, o = {}) => { const a = i % 2 === 0, bw = w - 26; const teksti = o.tyhja ? tyhja(bw, o.bh || 62) : `<div data-dk-box style="width:${bw}px;height:${o.bh || 62}px;border:2px solid ${T.ink};border-radius:18px;background:#FFFFFF;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center">${X.p(F.r[i], bw - 18, 15, { lh: 18 })}</div>`; const hanta = `<div data-dk-box style="height:12px;width:${bw}px;line-height:0"><svg data-lcs-prim="sk-art" width="${bw}" height="12" viewBox="0 0 ${bw} 12"><path d="M ${a ? bw * 0.24 : bw * 0.76} 0 l 14 0 l ${a ? -10 : -4} 11 Z" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2"/></svg></div>`; return X.card(X.col((o.nro || '') + teksti + hanta + X.row(lapsi(F.a, 74) + lapsi(F.b, 74), 8, 'justify-content:center;'), 0), w, (o.bh || 62) + 100 + (o.nro ? 42 : 0), `padding:6px 11px;justify-content:center;align-items:flex-start;border:2px solid ${T.ink};border-radius:6px;`); };
function sarjakuva({ level, v }, rng) {
  const F = X.nth(B.SARJA, v + (level === 2 ? 2 : 0)); let h = '';
  if (level === 1) {
    h += X.sec('Lue sarjakuvan alku. Kaksi puhekuplaa on tyhjiä.', () => X.title(F.t, false) + X.row([0, 1, 2].map((i) => ruutu(F, i, third, { tyhja: i > 0, bh: 66 })).join(''), 8));
    h += X.sec('Mitä kuplissa lukee? Ympyröi se.', () => kys(rng, [[`Mitä ${F.b} sanoo toisessa kuvassa?`, F.r[1], ...F.e2], [`Mitä ${F.a} sanoo kolmannessa kuvassa?`, F.r[2], ...F.e3]], { wide: true }));
    h += X.sec(`Mitä ${F.b} vastaa lopuksi? Kirjoita.`, () => X.lines(2, { h: 52 })); X.pushKey(`${X.page().sec}a`, `esimerkiksi: ${F.r[3]}`);
  } else if (level === 2) {
    const o = [[1, 3, 0, 2], [2, 0, 3, 1], [3, 1, 0, 2], [1, 2, 3, 0], [2, 3, 1, 0]][(v - 1) % 5];
    h += X.sec('Missä järjestyksessä kuvat ovat? Kirjoita numerot 1–4.', () => X.title(F.t, false) + X.grid(o.map((i) => X.card(X.row(X.ans(i + 1, { w: 38, h: 36, calc: 'ruutu:' + (i + 1) }) + lapsi(i % 2 ? F.b : F.a, 66) + `<div data-dk-box style="width:188px;min-height:56px;border:2px solid ${T.ink};border-radius:16px;box-sizing:border-box;display:flex;align-items:center;justify-content:center">${X.p(F.r[i], 170, 15, { lh: 18 })}</div>`, 10), H2, 78, `padding:0 10px;border:2px solid ${T.ink};border-radius:6px;`)), 2, 8));
    h += X.sec('Mikä osa se on? Kirjoita oikea numero.', () => parit(rng, step(B.OSAT, v, 4, 1, 'o'), { lw: 200, fs2: 17, h: 40, calc: 'osa' }));
    h += X.sec('Mikä äänisana sopii? Kirjoita oikea numero.', () => parit(rng, step(B.AANI, v, 3, 2, 'a'), { lw: 250, fs2: 18, h: 40, calc: 'aani' }));
    h += X.sec('Keksi oma äänisana. Milloin se kuuluu?', () => X.lines(1, { h: 52 }));
  } else {
    h += X.sec('Suunnittele sarjakuva. Pulma voi olla vaikka tämä.', () => X.cream(X.t(X.nth(B.PULMA, v), 18, { read: false }), W, 42, 'justify-content:center;') + ['hahmot', 'pulma', 'loppu'].map((s) => linje(s, { lw: 80, h: 48 })).join(''), { gap: 2 });
    h += X.sec('Piirrä kuusi kuvaa. Lisää puhekuplat ja äänisana.', () => X.grid([1, 2, 3, 4, 5, 6].map((k) => felt(String(k), third, 128)), 3, 8));
    h += X.sec('Tarkista sarjakuvasi.', () => sjekk(['Kuplat ovat järjestyksessä.', 'Teksti mahtuu.', 'Loppu yllättää.'], 46));
  }
  X.note('Sarjakuvaa luetaan vasemmalta oikealle ja ylhäältä alas, myös kuplia yhden kuvan sisällä. Neuvo tekijää kirjoittamaan teksti ensin ja piirtämään kupla vasta sen ympärille. Toinenkin vastaus kelpaa, jos se jatkaa juttelua.');
  return h;
}

const PAGES = {
  'G1-496': { fn: tavupalat, mode: 'tavupalat', short: 'tavuista sana', aim: 'Oppilas kokoaa sanan tavuista ja kirjoittaa sen oikein.', hint: 'Sanokaa palat ääneen, ennen kuin yhdistätte ne.' },
  'G1-535': { fn: sanaristikko(false), mode: 'ristikko', short: 'sanaristikko', aim: 'Oppilas päättelee sanan kuvasta tai vihjeestä ja kirjoittaa sen kirjain kerrallaan.', hint: 'Aloittakaa sanasta, jonka tiedätte varmasti.' },
  'G1-537': { fn: sanaristikko(true), mode: 'ristikko-lista', short: 'sanaristikko ja sanalista', aim: 'Oppilas löytää listasta vihjeeseen sopivan sanan ja kirjoittaa sen ruutuihin.', hint: 'Laskekaa ruudut ja sanan kirjaimet.' },
  'G1-507': { fn: sarjakuva, mode: 'sarjakuva-oma', short: 'oma sarjakuva', aim: 'Oppilas lukee sarjakuvaa ja tekee oman, jossa on puhekuplia.', hint: 'Mitä ilme kertoo, vaikka kupla on tyhjä?' },
};
module.exports = { PAGES, build: D.builder(PAGES) };

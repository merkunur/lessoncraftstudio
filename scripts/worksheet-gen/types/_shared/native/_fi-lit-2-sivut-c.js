/**
 * _fi-lit-2-sivut-c.js: Finnish 2. luokka, «Selkeä virke»: G2-725, G2-726, G1-594, G2-892. Sentences: data/literacy/fi-lit-2-virke.js.
 */
'use strict';
const D = require('./_fi-lit-2-osat.js');
const { X, W, T, esc, H2, pc, third, wpick, rowCard, bank, kolonner, hull, start, step, felt, RM } = D;
const B = require('../../../data/literacy/fi-lit-2-virke.js');
const MERKKI = ['.', '?', '!'], NIMET = { '.': 'piste', '?': 'kysymysmerkki', '!': 'huutomerkki' };
const merkit = () => X.row(MERKKI.map((m) => X.cream(X.row(X.t(m, 28, { read: false, style: `color:${T.coral}` }) + X.small({ '.': 'piste: kerron', '?': 'kysymysmerkki: kysyn', '!': 'huutomerkki: huudan' }[m]), 10), third, 44, 'justify-content:center;')).join(''), 8);
const vari = (s) => `color:${T.teal}`;

/* ================================================================ G2-725 */
function lopetus({ level, v }, rng) {
  const A = step(B.PISTE, v, 3, 2, 'a').map((s) => [s, '.']), K = step(B.KYSYMYS, v, 6, 3, 'k'), Q = K.slice(0, 3).map((x) => [x[0], '?']), H = step(B.HUUTO, v, 3, 2, 'h').map((s) => [s, '!']); let h = '';
  const jono = () => { for (let k = 0; k < 80; k++) { const l = D.mix(rng, [...A, ...Q, ...H]); if (l.every((x, i) => !i || !(l[i - 1][1] === x[1] && i > 1 && l[i - 2][1] === x[1])) && l[0][1] !== MERKKI[(v + 1) % 3]) return l; } return [...A, ...Q, ...H]; };
  if (level === 1) {
    h += X.sec('Lue merkkien nimet.', merkit);
    h += X.sec('Mikä merkki kuuluu loppuun? Ympyröi se.', () => jono().slice(0, 7).map(([s, m], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 19)}</div>` + X.pick(MERKKI, MERKKI.indexOf(m), { fs: 24, h: 36, minW: 42, pad: 6, gap: 8, calc: 'merkki:' + s, keyText: NIMET[m] }), 48)).join(''), { gap: 5 });
    h += X.sec('Mistä sanasta huomaat kysymyksen? Ympyröi se.', () => K.slice(3, 6).map(([s, w], i) => { const ws = s.split(' '); return rowCard(i, X.pick(ws, ws.indexOf(w), { fs: 18, h: 34, pad: 10, gap: 10, calc: 'kysysana:' + s }) + X.t('?', 24, { read: false, style: vari() }), 46); }).join(''), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Kirjoita puuttuva merkki: piste, kysymysmerkki tai huutomerkki.', () => jono().map(([s, m], i) => rowCard(i, X.t(s, 19) + X.ans(m, { w: 38, h: 34, calc: 'merkki:' + s, keyText: NIMET[m] }), 44)).join(''), { gap: 5 });
    h += X.sec('Tee kysymys. Käytä päätettä -ko tai -kö.', () => step(B.KYSY, v, 2, 2, 'q').map(([s, q], i) => X.row(X.num(i) + X.t(s, 19, { style: 'width:205px' }) + X.open(q, X.lines(1, { w: W - 245, h: 54, write: q }), 'kysy:' + s), 10)).join(''), { gap: 5 });
    X.note('Tehtävässä 2 sana, johon pääte liitetään, siirtyy virkkeen alkuun: Omar osaa uida. – Osaako Omar uida?');
  } else {
    const F = X.nth(B.TEKSTI, v);
    h += X.sec('Lopetusmerkit ovat kadonneet. Lue teksti ja kirjoita ne.', () => X.cream(X.row(X.col(X.t(F.t, 21, { style: vari(), attrs: 'data-no-title="1"' }) + F.l.map(([s, m, q]) => X.row(X.t(s, 19) + X.ans(m, { w: 34, h: 31, calc: 'merkki:' + s, keyText: NIMET[m] }) + (q ? X.t(q, 19, { read: false }) : ''), 5)).join(''), 5, `width:${W - 150}px`) + pc(F.p, 92), 14), W, F.l.length * 36 + 52, 'padding:0 18px;', ' data-no-text="1"'));
    h += X.sec('Mikä sana tekee virkkeestä kysymyksen? Ympyröi se.', () => K.slice(3, 5).map(([s, w], i) => { const ws = s.split(' '); return rowCard(i, X.pick(ws, ws.indexOf(w), { fs: 18, h: 34, pad: 10, gap: 10, calc: 'kysysana:' + s }) + X.t('?', 24, { read: false, style: vari() }), 46); }).join(''), { gap: 5 });
    h += X.sec('Kirjoita säästä kolme virkettä: kerro, kysy ja huudahda.', () => X.lines(3, { h: 54 }));
  }
  X.note('Suomessa kysymys tunnistetaan kysymyssanasta (kuka, mikä, missä, milloin) tai päätteestä -ko, -kö. Huutomerkki sopii huutoon ja voimakkaaseen tunteeseen; tavallisen virkkeen lopussa on piste.');
  return h;
}

/* ================================================================ G2-726 */
function nimet({ level, v }, rng) {
  let h = ''; const iso = (s) => /^\p{Lu}/u.test(s);
  if (level === 1) {
    h += X.sec('Nimi alkaa isolla kirjaimella. Muut sanat kirjoitetaan pienellä alkukirjaimella.', () => X.row([['Musti', 'koira'], ['Oulu', 'kaupunki'], ['Aino', 'tyttö']].map(([a, b]) => X.cream(X.row(X.t(a, 22, { html: `<span style="${RM}">${a[0]}</span>${a.slice(1)}` }) + X.t('–', 20, { read: false }) + X.t(b, 19), 8), third, 44, 'justify-content:center;')).join(''), 8));
    const it = X.unpat(rng, step(B.NIMI, v, 4, 2, 'n').concat(step(B.YLEIS, v, 3, 2, 'y')), (x) => iso(x[1]));
    h += X.sec('Kumpi on oikein? Ympyröi se.', () => hull(rng, it.map(([s, r, w]) => [s, r, [w]]), { calc: 'iso', w: 318, fs: 18, ofs: 17, h: 52 }), { gap: 6 });
    h += X.sec('Kirjoita jonkun luokkalaisesi nimi ja kotikuntasi nimi.', () => X.row([0, 1].map(() => X.lines(1, { w: H2, h: 54 })).join(''), 10));
  } else if (level === 2) {
    const R = B.RYHMA, pick = { 'henkilö': step(R.henkilö, v, 3, 2, 'h'), 'eläin': step(R['eläin'], v, 2, 1, 'l'), paikka: step(R.paikka, v, 3, 2, 'p'), muu: step(R.muu, v, 2, 1, 'm') };
    h += X.sec('Lue sanat. Mitkä ovat nimiä?', () => { const l = X.unpat(rng, Object.values(pick).flat(), iso); return X.cream(X.col([l.slice(0, 5), l.slice(5)].map((r) => X.row(r.map((s) => X.t(s.toUpperCase(), 19, { read: false })).join(''), 0, 'width:100%;justify-content:space-around')).join(''), 6, 'width:100%'), W, 76, 'padding:0 6px;'); });
    h += X.sec('Kirjoita sanat oikeaan ryhmään. Mieti alkukirjainta.', () => kolonner([['ihmisen nimi', pick.henkilö], ['paikan nimi', pick.paikka]], 3, { h: 50 }) + kolonner([['eläimen nimi', pick['eläin']], ['ei ole nimi', pick.muu]], 2, { h: 50 }), { gap: 8 });
    h += X.sec('Kirjoita virke, jossa on ihmisen nimi ja paikan nimi.', () => X.lines(2, { h: 54 }));
  } else {
    const F = X.nth(B.KORJAA, v);
    h += X.sec('Lue teksti. Ympyröi sanat, joista puuttuu iso alkukirjain.', () => X.open(F.o.join(', '), X.cream(X.col(F.l.map((s) => X.t(s, 20, { read: false, style: 'line-height:30px' })).join(''), 0), W, F.l.length * 30 + 18, 'padding:0 18px;', ' data-no-text="1"'), 'isot'));
    h += X.sec('Kirjoita kaksi ensimmäistä virkettä oikein.', () => X.lines(3, { h: 52 }));
    h += X.sec('Kumpi on oikein? Ympyröi se.', () => hull(rng, X.unpat(rng, step(B.YLEIS, v + 1, 3, 2, 'y').concat(step(B.NIMI, v + 2, 2, 2, 'n')), (x) => iso(x[1])).map(([s, r, w]) => [s, r, [w]]), { calc: 'iso', w: 318, fs: 17, ofs: 17, h: 48 }), { gap: 5 });
    X.note(`Tehtävän 1 virkkeet oikein: ${F.l.map((s, i) => { let n = -1; return s.replace(/[a-zäöå]+/gi, (w) => { n++; return F.o.map((x) => x.toLowerCase()).includes(w.toLowerCase()) ? w[0].toUpperCase() + w.slice(1) : w; }); }).join(' ')} Pienellä kirjoitetaan ${F.pieni}.`);
  }
  X.note('Isolla kirjoitetaan ihmisten, eläinten ja paikkojen nimet. Suomessa viikonpäivät (maanantai), kuukaudet (kesäkuu), kielet (suomi) ja juhlat (joulu) kirjoitetaan pienellä. Virkkeen ensimmäinen sana alkaa aina isolla.');
  return h;
}

/* ================================================================ G1-594 joining words */
const SANA = ['ja', 'mutta', 'koska', 'joten'], LAHDE = { ja: 'JA', jap: 'JAP', mutta: 'MUTTA', koska: 'KOSKA', joten: 'JOTEN' }, VAARA = { ja: ['koska', 'mutta'], mutta: ['koska', 'joten'], koska: ['joten', 'mutta'], joten: ['koska', 'mutta'] };
function yhdista({ level, v }, rng) {
  const M = (w, n, s = 0) => step(B[LAHDE[w]], v + s, n, 1, w).map((x) => [x, w === 'jap' ? 'ja' : w]); let h = '';
  const apu = X.grid([['ja', 'lisää'], ['mutta', 'yllättää'], ['koska', 'kertoo syyn'], ['joten', 'kertoo, mitä siitä seuraa']].map(([a, b]) => X.cream(X.row(X.t(a, 21, { style: vari() }) + X.small(b), 12), H2, 40, 'justify-content:center;')), 2, 6);
  if (level === 1) {
    h += X.sec('Mitä yhdistävät sanat tekevät?', () => apu);
    const it = X.unpat(rng, [...M('jap', 1), ...M('mutta', 2), ...M('koska', 2), ...M('joten', 1)], (x) => x[1] === 'koska');
    h += X.sec('Mikä sana sopii? Ympyröi se.', () => hull(rng, it.map(([s, w]) => [s, w, w === 'ja' ? ['koska', 'joten'] : VAARA[w]]), { calc: 'liite', w: 330, fs: 18, ofs: 17, minW: 50, h: 54 }), { gap: 6 });
    h += X.sec('Kirjoita virke loppuun.', () => start(X.nth(B.JATKA, v), { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    h += X.sec('Kirjoita virkkeeseen sopiva sana. Käytä jokaista sanaa kaksi kertaa.', () => bank(SANA, { fs: 21 }) + X.unpat(rng, SANA.flatMap((w) => (w === 'ja' ? [...M('ja', 1), ...M('jap', 1, 2)] : M(w, 2))), (x) => x[1] === 'koska' || x[1] === 'ja').map(([s, w], i) => { const [a, b] = s.split('_'); return rowCard(i, X.row(X.t(a.trim(), 18) + X.ans(w, { w: 74, h: 34, calc: 'liite:' + s }) + X.t(b.trim(), 18), 6), 46); }).join(''), { gap: 5 });
    h += X.sec('Kirjoita virkkeet loppuun.', () => [0, 1].map((i) => start(X.nth(B.JATKA, v + i * 2 + 1), { h: 54 }) + X.lines(1, { h: 54 })).join(''), { gap: 3 });
  } else {
    h += X.sec('Kumpi virke on järkevä? Ympyröi se.', () => { const q = step(B.JARKI, v, 3, 2, 'j'), pos = X.positions(rng, 3, 2); return q.map((x, i) => X.card(X.row(X.num(i) + wpick(rng, x[0], [x[1]], pos[i], { fs: 16, h: 33, pad: 12, gap: 5, vertical: true, calc: 'jarki:' + x[0] }), 12), W, 82, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Yhdistä virkkeet. Valitse mutta, koska tai joten.', () => { const q = D.mix(rng, ['mutta', 'koska', 'joten'].flatMap((w) => step(B.YHDISTA.filter((x) => x[1] === w), v, 1, 1, 'y' + w))); return q.map(([s, w, r], i) => X.row(X.num(i) + X.p(s, W - 40, 18), 10) + X.open(r, X.lines(1, { h: 54, write: r }), 'yhdista:' + s)).join(''); }, { gap: 4 });
    h += X.sec('Kirjoita itse virke, jossa on sana koska.', () => X.lines(1, { h: 54 }));
  }
  X.note('Sanojen mutta, koska ja joten edessä on pilkku, kun niiden molemmilla puolilla on oma tekeminen. Sanan ja edessä ei ole pilkkua, kun tekijä on sama (Otan kirjan ja menen sohvalle), mutta pilkku tulee, kun tekijä vaihtuu (Aurinko paistaa, ja linnut laulavat). Oppilaan ei tarvitse osata sääntöä: pilkku on valmiina.');
  return h;
}

/* ================================================================ G2-892 longer sentences */
const KYS = ['missä', 'milloin', 'miten'];
function laajenna({ level, v }, rng) {
  const R = step(B.RUNKO, v, 3, 2, 'r'); let h = '';
  const kortti = (r) => X.cream(X.row(X.t(r[0], 21, { style: vari() }) + '<span style="flex:1"></span>' + r[1].map((s, i) => X.col(X.small(['milloin?', 'missä?', 'miten?'][i]) + X.t(s, 18), 0, 'align-items:center')).join('<span style="width:14px"></span>'), 10, 'width:100%'), W, 58, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Mihin kysymykseen sana vastaa? Ympyröi se.', () => { const it = D.mix(rng, KYS.flatMap((k) => step(B.OSA[k], v, 2, 2, k).map((s) => [s, k]))); return it.map(([s, k], i) => rowCard(i, `<div style="margin-right:auto">${X.t(s, 20)}</div>` + X.pick(KYS, KYS.indexOf(k), { fs: 17, h: 34, minW: 60, pad: 9, gap: 8, calc: 'osa:' + s }), 45)).join(''); }, { gap: 5 });
    h += X.sec('Lue lyhyt virke ja kortit. Kirjoita pitkä virke.', () => R.slice(0, 2).map((r) => kortti(r) + X.open(r[2], X.lines(2, { h: 52 }), 'pitka:' + r[0])).join(''), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Mihin kysymykseen virke ei vielä vastaa? Ympyröi se.', () => step(B.PUUTTUU, v, 4, 2, 'p').map(([s, k], i) => rowCard(i, `<div style="width:352px;margin-right:auto">${X.p(s, 352, 18, { lh: 22 })}</div>` + X.pick(KYS, KYS.indexOf(k), { fs: 16, h: 34, minW: 50, pad: 8, gap: 6, calc: 'puuttuu:' + s }), 48)).join(''), { gap: 5 });
    h += X.sec('Tee pitkä virke. Aloita sanalla, joka kertoo, milloin.', () => R.slice(0, 2).map((r) => kortti(r) + X.open(r[3], X.lines(2, { h: 52 }), 'pitka:' + r[0])).join(''), { gap: 5 });
    h += X.sec('Lisää virkkeeseen paikka ja aika: Minä leikin.', () => X.lines(2, { h: 52 }));
  } else {
    h += X.sec('Mikä virke kertoo tarkimmin? Ympyröi se.', () => D.valg(rng, ...(([a, ...b]) => [a, b])(X.nth(B.TARKIN, v)), v % 3, { calc: 'tarkin', h: 32, gap: 3 }));
    h += X.sec('Mihin kysymykseen virke ei vastaa? Ympyröi se.', () => step(B.PUUTTUU, v + 2, 3, 2, 'p').map(([s, k], i) => rowCard(i, `<div style="width:352px;margin-right:auto">${X.p(s, 352, 18, { lh: 22 })}</div>` + X.pick(KYS, KYS.indexOf(k), { fs: 16, h: 34, minW: 50, pad: 8, gap: 6, calc: 'puuttuu:' + s }), 44)).join(''), { gap: 5 });
    h += X.sec('Kirjoita virke kahdella tavalla. Aloita eri sanalla.', () => kortti(R[2]) + X.open(`${R[2][2]} / ${R[2][3]}`, X.lines(3, { h: 51 }), 'kaksi:' + R[2][0]), { gap: 5 });
    h += X.sec('Tee itse: kuka, mitä tekee, missä, milloin ja miten.', () => X.lines(2, { h: 52 }));
  }
  X.note('Suomessa virkkeen osien järjestys on vapaa: ”Eilen Elsa hiihti” ja ”Elsa hiihti eilen” ovat molemmat oikein. Jos virke alkaa ajalla, aika korostuu. Lukekaa vaihtoehdot ääneen ja valitkaa luontevin.');
  return h;
}

const PAGES = {
  'G2-725': { fn: lopetus, mode: 'lopetusmerkit', short: 'lopetusmerkit', aim: ['', 'Oppilas tietää, milloin virkkeen lopussa on piste, kysymysmerkki tai huutomerkki.', 'Oppilas kirjoittaa oikean lopetusmerkin ja tekee väitteestä kysymyksen.', 'Oppilas lukee tekstin ja kirjoittaa siihen puuttuvat lopetusmerkit.'], hint: 'Lukekaa sama virke kolmella äänellä: kerro, kysy ja huuda. Mikä merkki kuuluu?' },
  'G2-726': { fn: nimet, mode: 'erisnimet', short: 'iso alkukirjain nimissä', aim: 'Oppilas kirjoittaa ihmisten, eläinten ja paikkojen nimet isolla alkukirjaimella ja muut sanat pienellä.', hint: 'Kysy sanasta: Onko tämä juuri yhden ihmisen, eläimen tai paikan oma nimi?' },
  'G1-594': { fn: yhdista, mode: 'yhdistyssanat', short: 'ja, mutta, koska ja joten', aim: 'Oppilas yhdistää kaksi asiaa samaan virkkeeseen sanalla, joka kertoo, miten ne liittyvät toisiinsa.', hint: 'Sano alku ja pysähdy yhdistävään sanaan: ”Jäin kotiin, koska…” Luokka keksii jatkon.' },
  'G2-892': { fn: laajenna, mode: 'laajenna', short: 'pidempi ja tarkempi virke', aim: 'Oppilas tekee lyhyestä virkkeestä tarkemman kertomalla, missä, milloin ja miten jotakin tapahtuu.', hint: 'Kirjoita virkkeen osat lapuille. Oppilaat asettuvat riviin ja vaihtavat paikkaa.' },
};
for (const k in PAGES) { const a = PAGES[k].aim; if (Array.isArray(a)) PAGES[k].aim = (l) => a[l]; }
module.exports = { PAGES, build: D.builder(PAGES) };

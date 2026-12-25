/**
 * _fi-lit-1-sivut-c.js: Finnish 1. luokka pages on talking, listening and books (Batch fi-lit-1, 2026-12-24): units «puhe» and «lukuhetki».
 * The class has few letters here: the child answers with pictures and signs, and the teacher reads everything aloud from the teacher page.
 * Texts: data/literacy/fi-lit-1-puhe.js, fi-lit-1-uudet.js.
 */
'use strict';
const D = require('./_fi-lit-1-osat.js'), Z = require('./_fi-lit-1-merkit.js');
const { X, P, W, T, H2, pc, rowCard, svgBox, ppick, rinki, kylla, face, mix, lista, start, jono } = D;
const { TEGN, MED } = Z;
const M = require('../../../data/literacy/fi-lit-1-puhe.js'), N = require('../../../data/literacy/fi-lit-1-uudet.js');
const A = require('../lit-de-1-art.js');
const third = (W - 16) / 3;
const eller = (right, o = {}) => X.pick(Array.from({ length: o.n || 2 }, (_, i) => ({ html: String(i + 1), text: String(i + 1) })), right, { fs: 24, h: 44, minW: o.n > 2 ? 50 : 62, gap: 14, ...o });
const tegn = (k, text) => ({ html: TEGN[k], text });
const forklar = (list) => { const w = Math.floor((W - 8 * (list.length - 1)) / list.length); return X.row(list.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, w - 74), 10), w, 58, 'padding:0 12px;')).join(''), 8); };
/** the next copy starts where this one ends, so an entry comes back as late as it can; k = the step when that would give the same set twice */
const step = (list, v, n, k, salt) => X.rot(X.deal(list, 99, 1, salt), (v - 1) * ([1, 2, 3, 4].some((j) => (n * j) % list.length === 0) ? k : n)).slice(0, n);
const rings = (n, s = 34) => Array.from({ length: n }, () => rinki(s)).join('');
const box = (w, h, lab = '') => `<div data-lc-open="1" style="display:flex">${X.K.drawBox(w, h, lab)}</div>`;
const harjoitus = (list, n, h = 58) => list.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:330px">${X.small(s)}</div>` + rings(n), 12), W, h, 'padding:0 14px;')).join('');
const kaksi = (rng, it, right, wrong, title, calc, label = 'Lue ääneen') => { const n = it.length, pos = X.positions(rng, n, 2); X.readAloud(label, X.rows(it.map((x, i) => `${calc.lead ? calc.lead(x) + ' ' : ''}1: ”${pos[i] ? wrong(x) : right(x)}” 2: ”${pos[i] ? right(x) : wrong(x)}”`))); return X.sec(title, () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: calc.k + ':' + right(x) }), 24), n > 4 ? third : H2, 62, 'padding:0 18px;')), n > 4 ? 3 : 2, 8)); };
const merkki = (it, opts, idx, title, calc) => X.sec(title, () => X.grid(it.map((x, i) => X.card(X.row(X.num(i) + X.pick(opts.map(([k, s]) => tegn(k, s)), idx(x), { h: 50, minW: 66, pad: 4, gap: 10, calc: calc + ':' + (x.q || x[0]) }), 16), H2, 64, 'padding:0 14px;')), 2, 7));

/* ================================================================ G1-732 */
const KUU = [['korva', 'Kuuntelin.'], ['kasi', 'Odotin vuoroani.'], ['palikat', 'Jatkoin toisen ajatusta.']];
function jatkan({ level, v }, rng) {
  let h = ''; const two = (n, salt) => kaksi(rng, step(M.JATKO, v, n, 5, salt), (x) => x[1], (x) => x[2], 'Kuuntele. Kumpi vastaus jatkaa samaa asiaa, 1 vai 2? Ympyröi numero.', { k: 'jatko', lead: (x) => x[0] });
  if (level === 1) { h += two(4, 'j1'); h += X.sec('Jutelkaa. Väritä yksi ympyrä aina, kun onnistut.', () => harjoitus(KUU, 4), { gap: 7 }); h += X.sec('Mistä te juttelitte? Piirrä.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += two(6, 'j2'); h += X.sec('Jutelkaa. Väritä yksi ympyrä aina, kun onnistut.', () => harjoitus(KUU, 5), { gap: 7 }); h += X.sec('Mitä toinen sanoi? Mitä sinä lisäsit? Piirrä molemmat.', () => X.drawRow(['Toinen sanoi', 'Minä lisäsin'], 200));
  } else {
    const L = [['kysy', 'kysyy lisää'], ['lisaa', 'lisää jotakin samasta asiasta'], ['muu', 'puhuu muusta']]; h += forklar(L);
    const kind = (r) => (r.includes('?') ? 0 : 1), cand = step(M.JATKO, v, 12, 5, 'j3').map((x) => ({ q: x[0], x, k: kind(x[1]) })), a = cand.filter((c) => c.k === 0).slice(0, 2), b = cand.filter((c) => c.k === 1).slice(0, 2), c = cand.filter((q) => !a.includes(q) && !b.includes(q) && !q.x[2].includes('?')).slice(0, 2).map((q) => ({ ...q, k: 2 })), it = X.unpat(rng, a.concat(b, c), (q) => q.k === 1);
    X.readAloud('Lue ääneen', X.rows(it.map((q) => `${q.q} Toinen vastaa: ”${q.k === 2 ? q.x[2] : q.x[1]}”`)));
    h += merkki(it, L, (q) => q.k, 'Kuuntele. Mitä vastaaja tekee? Ympyröi merkki.', 'laji');
    h += X.sec('Jutelkaa pienessä ryhmässä. Piirrä viiva joka kerrasta.', () => X.row(['kysy', 'lisaa', 'kasi'].map((k, i) => X.card(X.col(X.row(TEGN[k] + X.small(['kysyin lisää', 'lisäsin jotakin', 'odotin vuoroani'][i]), 8) + box(third - 26, 88), 6), third, 150, 'justify-content:center;')).join(''), 8));
    const left = X.nth(X.deal(M.JATKO.filter((x) => !it.some((q) => q.x === x)), 99, 1, 'j4'), v); X.readAloud(`Lue ääneen tehtävässä ${X.page().sec + 1}`, left[0]); X.note('Viimeiseen tehtävään ei ole yhtä oikeaa vastausta: vastaus on hyvä, kun se kysyy lisää tai lisää jotakin samasta asiasta.');
    h += X.sec('Kuuntele vielä yksi lapsi. Vastaa hänelle ja piirrä, mitä sanoit.', () => X.draw('', 110), { grow: true });
  }
  X.note('Toisen ajatusta voi jatkaa kahdella tavalla: kysymällä lisää tai lisäämällä jotakin samasta asiasta. Anna kaikille aikaa ajatella. Oppilas, joka ei halua puhua koko ryhmälle, voi puhua parille.');
  return h;
}

/* ================================================================ G1-737 */
const PLAN = [['esine', 'Mikä se on?'], ['paikka', 'Mistä se on?'], ['miksi', 'Miksi valitsin sen?']];
function nayta({ level, v }, rng) {
  let h = ''; const kortti = (bh, w) => X.row(PLAN.map(([k, s]) => X.card(X.col(X.row(TEGN[k] + X.small(s, 130), 8) + box(third - 26, bh) + (w ? X.lines(1, { w: third - 26, h: 46 }) : ''), 7), third, bh + (w ? 118 : 64), 'justify-content:center;')).join(''), 8);
  const kuuntele = (n) => { const it = step(M.ESINE, v, n, 1, 'es' + level), p1 = X.positions(rng, n, 3), p2 = X.positions(rng, n, 3); X.readAloud('Lue ääneen', X.rows(it.map((k) => `${k[0]} sanoo: ”${k[1]}”`))); X.names(it.flatMap((k) => [k[2], ...k[3]]).filter((w, i, a) => a.indexOf(w) === i).concat('paikat: metsä, ranta, koti')); return X.sec('Kuuntele. Mitä lapsi näyttää, ja mistä se on? Ympyröi kaksi kuvaa.', () => it.map((k, i) => rowCard(i, ppick(rng, k[2], k[3], p1[i], { sz: 64, calc: 'mika:' + k[0], gap: 8 }) + `<span data-dk-box style="width:2px;height:64px;background:${T.grid}"></span>` + ppick(rng, k[4], Object.keys(M.PAIKKA).filter((x) => x !== k[4]), p2[i], { name: M.PAIKKA, sz: 64, calc: 'mista:' + k[0], gap: 8 }), 82, W, 'justify-content:space-between')).join(''), { gap: 7 }); };
  if (level === 1) { h += kuuntele(2); h += X.sec('Mitä sinä haluat näyttää? Piirrä se.', () => X.draw('', 220), { grow: true }); h += X.sec('Kerro luokalle. Väritä ympyrä, kun olet sanonut sen.', () => X.row(PLAN.map(([k, s]) => X.cream(X.row(TEGN[k] + X.small(s, 100) + rinki(34), 8), third, 74, 'padding:0 10px;justify-content:space-between;')).join(''), 8)); } else if (level === 2) {
    h += kuuntele(2); h += X.sec('Tee suunnittelukortti. Piirrä joka ruutuun.', () => kortti(190)); h += X.sec('Kerro parille. Mitä hän kysyi sinulta? Piirrä.', () => X.draw('', 90), { grow: true });
  } else {
    const L = [['esine', 'mikä se on'], ['paikka', 'mistä se on'], ['miksi', 'miksi lapsi valitsi sen']], K = ['mikä', 'mistä', 'miksi'], it = K.flatMap((k) => step(M.PUUTTUU.filter((x) => x[1] === k), v, 1, 1, 'p')).concat(step(M.PUUTTUU, v, 9, 2, 'p2')).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4), q = mix(rng, it); h += forklar(L);
    X.readAloud('Lue ääneen', X.rows(q.map((x) => `”${x[0]}”`))); h += merkki(q, L, (x) => K.indexOf(x[1]), 'Kuuntele. Mitä lapsi unohti kertoa? Ympyröi merkki.', 'puuttuu');
    h += X.sec('Tee oma kortti. Piirrä ja kirjoita kirjaimia, joita osaat.', () => kortti(130, true)); h += X.sec('Kerro ilman korttia. Väritä ympyrä, kun se on tehty.', () => lista(['Katsoin kuulijoita.', 'Puhuin selvästi.', 'Vastasin kysymykseen.']));
  }
  X.note('Kivi, lehti tai oma piirustus on yhtä hyvä näytettävä kuin lelu. Pidä luokassa koria, jossa on löytöjä koulun pihalta, niin kaikilla on jotakin näytettävää. Kenenkään ei tarvitse kertoa kodistaan.');
  return h;
}

/* ================================================================ G1-738 */
const KAIKKI = Object.keys(M.GEN);
function tee({ level, v }, rng) {
  let h = ''; const say = [], g = (w) => M.GEN[w];
  const rowsOf = (n, f, sz, lh) => Array.from({ length: n }, (_, i) => { const r = f(i); say.push(r.say); return rowCard(i, X.open(r.key, X.row(r.p.map((w) => pc(w, sz)).join(''), 0, 'width:580px;justify-content:space-between'), 'tee:' + r.key), lh); }).join('');
  const four = (i, salt) => X.deal(KAIKKI, 24, 1, `${salt} ${v}`).slice(i * 4, i * 4 + 4);
  if (level === 1) h += X.sec('Kuuntele koko ohje. Tee sitten, mitä pyydän.', () => rowsOf(6, (i) => { const p = four(i, 't1'), a = (v + i) % 4, b = (a + 1 + ((v + i) % 3)) % 4; return { p, say: `Ympyröi ${p[a]}. Vedä sitten viiva ${g(p[b])} alle.`, key: `${p[a]} ympyröity, viiva ${g(p[b])} alla` }; }, 68, 92), { gap: 7 });
  else if (level === 2) h += X.sec('Kuuntele koko ohje. Tee asiat oikeassa järjestyksessä.', () => rowsOf(6, (i) => { const p = four(i, 't2'), k = (v + i) % 3, a = (v + i * 2) % 4, b = (a + 1 + ((v + i) % 3)) % 4; if (k === 0) return { p, say: 'Piirrä rasti ensimmäisen kuvan päälle. Ympyröi sitten viimeinen kuva.', key: `rasti ${g(p[0])} päällä, ${p[3]} ympyröity` }; if (k === 1) return { p, say: `Piirrä ensin rasti ${g(p[a])} päälle. Piirrä sitten pieni tähti ${g(p[b])} viereen.`, key: `rasti ${g(p[a])} päällä, tähti ${g(p[b])} vieressä` }; return { p, say: `Ennen kuin ympyröit ${g(p[a])}, vedä viiva ${g(p[b])} alle.`, key: `ensin viiva ${g(p[b])} alle, sitten ympyrä ${g(p[a])} ympärille` }; }, 68, 92), { gap: 7 });
  else {
    const G = Object.keys(M.RYHMA);
    h += X.sec('Kuuntele tarkasti. Joskus oikeita kuvia on monta.', () => rowsOf(5, (i) => {
      const r = G[(v + i) % 4], n = 2 + ((v + i) % 2), yes = X.deal(M.RYHMA[r], n, v + i, 'y' + r, 2), no = X.deal(G.filter((x) => x !== r && !(r === 'ruoka' && x === 'eläimet') && !(r === 'eläimet' && x === 'ruoka')).flatMap((x) => M.RYHMA[x]).filter((w) => !(r === 'kulkuneuvot' && w === 'hevonen')), 5 - n, v * 2 + i, 'n' + r, 3), p = X.unpat(rng, yes.concat(no), (w) => yes.includes(w)), side = (v + i) % 2, e = side ? p[4] : p[0];
      return { p, say: `Ympyröi ${M.RYHMAKO[r]}. Piirrä sitten rasti sen kuvan päälle, joka on ${side ? 'oikeassa' : 'vasemmassa'} reunassa.`, key: `ympyröity: ${p.filter((w) => yes.includes(w)).join(', ')}; rasti: ${e}` };
    }, 66, 88), { gap: 7 });
    h += X.sec('Anna parille ohje, jossa on kaksi asiaa. Piirrä, mitä tapahtui.', () => X.draw('', 110), { grow: true });
    X.note('Näytä ensin, kumpi on vasen ja kumpi oikea, esimerkiksi rannekkeella oikeassa kädessä.');
  }
  X.readAloud('Anna ohjeet kerran, rauhallisesti ja kokonaan', X.rows(say));
  X.note('Oppilas aloittaa vasta, kun koko ohje on sanottu. Toista ohje kerran, jos joku tarvitsee sitä. Harjoitelkaa ensin liikkuen: koske nenään ja istu sitten alas.');
  return h;
}

/* ================================================================ G1-795 */
const EP = [['uudelleen', 'Voisitko sanoa sen uudelleen?'], ['sana', 'Mitä se tarkoittaa?'], ['kuka', 'Ketä tarkoitat?']], EPI = { uudelleen: 0, tarkoittaa: 1, kuka: 2 };
function kysyn({ level, v }, rng) {
  let h = forklar(EP.slice(0, level === 1 ? 2 : 3));
  const run = (n, kinds) => { const it = X.unpat(rng, kinds.flatMap((k, j) => X.osa(M.EPASELVA.filter((x) => x[1] === k), v + (level === 3 ? 2 : 0), n > 4 ? () => 2 : (c) => (j ? 4 - X.kyllaN(c) : X.kyllaN(c)))), (x) => x[1] === kinds[0]); X.readAloud('Lue ääneen', X.rows(it.map((x) => x[0]))); return merkki(it, EP.slice(0, kinds.length), (x) => EPI[x[1]], 'Kuuntele. Mikä kysymys auttaa? Ympyröi merkki.', 'kysy'); };
  if (level === 1) { h += run(4, ['uudelleen', 'tarkoittaa']); h += X.sec('Kokeile kysymyksiä luokassa. Väritä ympyrä, kun kysyt.', () => harjoitus(EP.slice(0, 2), 4), { gap: 7 }); h += X.sec('Milloin on hyvä kysyä? Piirrä.', () => X.draw('', 190), { grow: true }); } else if (level === 2) {
    h += run(6, ['uudelleen', 'tarkoittaa', 'kuka']); h += X.sec('Kokeile kysymyksiä luokassa. Väritä ympyrä, kun kysyt.', () => harjoitus(EP, 4, 54), { gap: 7 }); h += X.sec('Mitä sanaa et ennen tuntenut? Piirrä, mitä se tarkoittaa.', () => X.draw('', 130), { grow: true });
  } else {
    h += run(6, ['uudelleen', 'tarkoittaa', 'kuka']); const w = X.nth(M.OUDOT, v), w2 = X.nth(X.rot(M.OUDOT, 5), v);
    X.readAloud('Selitä sanat, kun oppilaat ovat kysyneet', `${w[0]}: ${w[1]} · ${w2[0]}: ${w2[1]}`); h += X.sec('Kuuntele kaksi uutta sanaa. Kysy, mitä ne tarkoittavat, ja piirrä.', () => X.drawRow([w[0], w2[0]], 140));
    h += X.sec('Leikkikää: toinen puhuu epäselvästi, toinen kysyy. Vaihtakaa.', () => X.row(EP.map(([k]) => X.cream(X.row(TEGN[k] + rings(2), 14), third, 58, 'justify-content:center;')).join(''), 8));
    const e = X.nth(M.OMA, v); X.readAloud('Lue ääneen viimeisessä tehtävässä', e[0]); X.note(`Viimeisessä tehtävässä auttaa esimerkiksi: ${e[1]} Anna oppilaan keksiä kysymys itse.`);
    h += X.sec('Kuuntele epäselvä ohje. Keksi oma kysymys ja piirrä se.', () => X.draw('', 80), { grow: true });
  }
  X.note('Joskus useampi kysymys auttaa. Jos oppilas valitsee toisen merkin, kysy: mikä jäi sinulle epäselväksi? Kehu kysyjää: kun kysyy, on kuunnellut.');
  return h;
}

/* ================================================================ G2-668 */
function pidin({ level, v }, rng) {
  let h = ''; const two = (n, salt) => kaksi(rng, step(M.MIELIPIDE, v, n, 3, salt), (x) => `${x[0]} ${x[1]}`, (x) => `${x[0]} ${x[2]}`, 'Kuuntele. Kumpi kertoo, miksi: 1 vai 2? Ympyröi numero.', { k: 'miksi' }, 'Lue ääneen. Toinen kertoo, miksi.');
  const naamat = (labels) => X.row(labels.map((s) => X.card(X.row(X.small(s, 130) + face(0) + face(1) + face(2), 10), H2, 60, 'padding:0 12px;justify-content:space-between;')).join(''), 10);
  if (level === 1) { h += two(4, 'm1'); h += X.sec('Mitä mieltä olet kirjasta, jonka luimme? Väritä yksi naama.', () => naamat(['Tarina oli', 'Kuvat olivat'])); h += X.sec('Mistä pidit eniten? Piirrä se ja kerro, miksi.', () => X.draw('Pidin eniten …', 260), { grow: true }); } else if (level === 2) {
    h += two(6, 'm2'); h += X.sec('Mitä mieltä olet? Väritä yksi naama joka ruudussa.', () => naamat(['Tarina oli', 'Loppu oli'])); h += X.sec('Piirrä mielipiteesi ja syy siihen. Kerro parille.', () => X.drawRow(['Pidin tästä kirjasta, / En pitänyt, …', '… koska …'], 220));
    h += X.sec('Mitä mieltä parisi oli? Väritä ympyrä.', () => X.row(['Olemme samaa mieltä.', 'Olemme eri mieltä.'].map((s) => X.cream(X.row(X.small(s) + rinki(34), 14), H2, 54, 'justify-content:center;')).join(''), 10));
  } else {
    h += two(4, 'm3'); const own = X.nth(X.rot(M.MIELIPIDE, 5), v)[0]; X.readAloud(`Lue ääneen tehtävässä ${X.page().sec + 1}`, `”${own} koska …”`); X.note('Tehtävään 2 ei ole yhtä oikeaa vastausta: jokainen syy, joka liittyy kirjaan, käy.');
    h += X.sec('Kuuntele alku. Keksi itse syy: …, koska …', () => X.cream(X.row(X.small('Sanoin syyn.') + rinki(34) + X.small('Kuulin toisen syyn.') + rinki(34), 18), W, 54, 'justify-content:center;'));
    const S = ['hauska', 'jännittävä', 'surullinen', 'pelottava', 'kaunis', 'tylsä']; X.readAloud('Ruutujen sanat', X.rot(S, v).join(', '));
    h += X.sec('Mitkä sanat sopivat kirjaan? Väritä ne.', () => X.grid(X.rot(S, v).map((w) => X.cream(X.t(w, 20, { read: false }), third, 42, 'justify-content:center;')), 3, 7));
    h += X.sec('Piirrä syy. Aikuinen voi kirjoittaa, mitä sanot.', () => X.draw('Kirja oli minusta …, koska …', 84) + X.lines(2, { h: 50 }), { gap: 6 });
    h += X.sec('Kysy kolmelta: piditkö kirjasta? Väritä vastaus.', () => X.row([1, 2, 3].map(() => X.card(X.row([0, 1, 2].map((m) => face(m, 38)).join(''), 12), third, 54, 'justify-content:center;')).join(''), 8));
  }
  X.note('Mielipide ei ole koskaan väärä, mutta se on vahvempi, kun sille on syy. Tehtävän 1 molemmat virkkeet ovat luvallisia; vain toisessa on syy. Myös ”en pitänyt” on hyvä vastaus.');
  return h;
}

/* ================================================================ G1-969 */
const T6 = N.TUNNE, tn = Object.fromEntries(T6.map((t) => [t[0], t[1]])), SEKA = { 'emotions/scared': 'emotions/surprised', 'emotions/surprised': 'emotions/scared', 'emotions/sad': 'emotions/tired', 'emotions/tired': 'emotions/sad' };
function tunne({ level, v }, rng) {
  let h = ''; const keho = (bh) => svgBox(A.bodyOutline(Math.round(bh * 0.68), bh), Math.round(bh * 0.68), bh, ' data-lc-open="1"');
  const mika = (n) => { const it = step(T6, v, n, 1, 'tu' + level), pos = X.positions(rng, n, 3); X.readAloud('Lue ääneen', X.rows(it.map((t) => t[level === 1 ? 3 : 4]))); return X.sec('Kuuntele. Miltä lapsesta tuntuu? Ympyröi kuva.', () => X.grid(it.map((t, i) => X.card(X.row(X.num(i) + ppick(rng, t[0], X.deal(T6.filter((q) => q !== t && SEKA[t[0]] !== q[0]).map((q) => q[0]), 2, v + i, 'td' + i), pos[i], { name: tn, sz: 66, gap: 8, minW: 82, calc: 'tunne:' + t[1] }), 10), H2, 90, 'padding:0 12px;')), 2, 7)); };
  const kuusi = (title) => X.sec(title, () => X.grid(X.rot(T6, v).map((t) => X.card(X.row(pc(t[0], 62) + X.small(t[2], 92) + rinki(32), 8), third, 78, 'padding:0 8px;justify-content:space-between;')), 3, 7));
  X.readAloud('Tunteiden nimet', T6.map((t) => t[2]).join(' '));
  if (level === 1) { h += mika(4); h += kuusi('Miltä sinusta tuntuu tänään? Väritä ympyrä.'); h += X.sec('Piirrä kasvosi tänään.', () => X.draw('', 200), { grow: true }); } else if (level === 2) {
    h += mika(4); h += kuusi('Miltä sinusta tuntuu tänään? Väritä yksi ympyrä tai monta.'); h += X.sec('Missä tunne tuntuu? Väritä se kehoon. Piirrä, mitä tapahtui.', () => X.row(keho(250) + box(W - 200, 250, 'Voit piirtää, jos haluat.'), 30));
  } else {
    const it = step(N.TUNNEPARI, v, 4, 1, 'tp'), pos = X.positions(rng, 4, 2), oth = it.map((t, i) => it[(i + 1 + (v % 3)) % 4] === t ? it[(i + 2) % 4] : it[(i + 1 + (v % 3)) % 4]); X.readAloud('Lue ääneen', X.rows(it.map((t, i) => `”${t[1]}” 1: ${pos[i] ? oth[i][0] : t[0]} 2: ${pos[i] ? t[0] : oth[i][0]}`)));
    h += X.sec('Kuuntele, mitä lapselle tapahtui. Kumpi sopii: 1 vai 2?', () => X.grid(it.map((t, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: 'tunnepari:' + t[2] }), 24), H2, 62, 'padding:0 18px;')), 2, 8));
    h += X.sec('Missä jännitys tuntuu? Väritä. Mikä silloin auttaa? Piirrä.', () => X.row(keho(230) + box(W - 186, 230, 'Kun minua jännittää, minua auttaa …'), 30));
    X.readAloud('Ruutujen sanat', N.APU.join(', ')); h += X.sec('Mikä auttaa sinua, kun harmittaa? Väritä ympyrät.', () => X.grid(X.rot(N.APU, v).map((s) => X.cream(X.row(rinki(28) + X.small(s), 10), third, 46, 'padding:0 14px;')), 3, 7)); h += X.sec('Miltä sinusta tuntuu tänään? Piirrä.', () => X.draw('', 80), { grow: true });
  }
  X.note('Kenenkään ei tarvitse kertoa tunteestaan muille eikä sanoa, miksi tuntuu siltä. Kaikki tunteet ovat sallittuja, ja samaan aikaan voi tuntua monelta. Jos jokin vastaus huolestuttaa sinua, juttele oppilaan kanssa kahden kesken ja kysy neuvoa oppilashuollosta.');
  return h;
}

/* ================================================================ G1-884 */
const an = (w) => M.ARVAANIMI[w] || w;
const kansi = (B, w, hh) => { const s = Math.min(96, hh - 74); return `<div data-dk-box style="width:${w}px;height:${hh}px;box-sizing:border-box;border:3px solid ${T.ink};border-left-width:12px;border-radius:4px 10px 10px 4px;background:${T.tealSoft};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex-shrink:0"><div class="no-p" data-dk-box data-c3-fit="1" data-no-title="1" style="width:${w - 40}px;text-align:center;font-size:20px;line-height:26px">${X.esc(B.t)}</div>${X.row(B.kansi.map((p) => pc(p, s)).join(''), 10)}</div>`; };
function luulen({ level, v }, rng) {
  const i0 = v - 1, B = X.nth(M.ARVAA, v); let h = ''; const nm = (l) => Object.fromEntries(l.map((w) => [w, an(w)]));
  const arvaa = (b, pos, sz, i) => ppick(rng, b.r, b.w, pos, { name: nm([b.r, ...b.w]), sz, gap: 10, calc: 'arvaa:' + b.t + (i || '') });
  if (level < 3) {
    const pos = (v + level) % 3; X.readAloud(B.t, `Tarinan alku: ${B.alku}\nKysymys: ${B.q}`); X.names([...B.kansi, an(B.r), ...B.w].filter((w, i, a) => a.indexOf(w) === i));
    h += X.sec('Katso kantta ja kuuntele tarinan alku. Mitä luulet? Ympyröi kuva.', () => X.row(kansi(B, 260, 186) + X.card(arvaa(B, pos, 92), W - 274, 186, 'justify-content:center;'), 14));
    if (level === 2) { const p = (v + 1) % 2; X.readAloud('Lue ääneen tehtävässä 2', `Luulen niin, … 1: ”${p ? B.ei : B.syy}” 2: ”${p ? B.syy : B.ei}”`); h += X.sec('Kumpi lapsi löysi vihjeen tarinasta: 1 vai 2? Ympyröi numero.', () => X.card(eller(p, { calc: 'vihje:' + B.t }), W, 60, 'justify-content:center;')); }
    h += X.sec(level === 1 ? 'Mitä sitten tapahtuu? Piirrä.' : 'Piirrä, mitä sitten tapahtuu ja miksi luulet niin.', () => (level === 1 ? X.draw('Luulen, että …', 230) : X.drawRow(['Luulen, että …', '…, koska …'], 210)), { grow: level === 1 });
    X.readAloud('Tarinan loppu (lue vasta, kun kaikki ovat piirtäneet)', B.jatko); h += X.sec('Kuuntele loppu. Kävikö niin kuin luulit? Väritä ympyrä.', () => X.row(['kyllä', 'melkein', 'ei'].map((s) => X.cream(X.row(X.t(s, 20, { read: false }) + rinki(32), 14), third, 54, 'justify-content:center;')).join(''), 8));
    X.readAloud('Ruutujen sanat', 'kyllä, melkein, ei');
  } else {
    const two = [M.ARVAA[(i0 + 2) % 5], M.ARVAA2[i0 % 5]], pos = X.positions(rng, 2, 3), ps = [(v + 1) % 3, (v + 2 + (v % 2)) % 3]; X.names([...new Set(two.flatMap((b) => [...b.kansi, an(b.r), ...b.w]))]);
    X.readAloud('Lue tarinan alku, kysymys ja kolme syytä', X.rows(two.map((b, i) => { const s = [b.ei, b.ei2]; s.splice(ps[i], 0, b.syy); return `${/[?!]$/.test(b.t) ? b.t : b.t + '.'} ${b.alku} ${b.q}\nSyyt: ${s.map((x, j) => `${j + 1}: ”${x}”`).join(' ')}`; })));
    h += X.sec('Kuuntele alku. Mitä luulet? Kuka löysi vihjeen: 1, 2 vai 3?', () => two.map((b, i) => X.card(X.row(X.num(i) + kansi(b, 200, 140) + X.col(arvaa(b, pos[i], 66, 'x') + eller(ps[i], { n: 3, calc: 'vihje3:' + b.t }), 12, 'align-items:center;flex:1'), 14, 'width:100%'), W, 158, 'padding:0 12px;')).join(''), { gap: 7 });
    X.readAloud('Loput (lue lopuksi)', two.map((b) => `${X.otsi(b.t)} ${b.jatko}`).join('\n'));
    h += X.sec('Valitse kirja luokasta. Katso vain kantta. Mitä luulet ja miksi?', () => X.drawRow(['Luulen, että …', '…, koska …'], 170)); h += X.sec('Lukekaa kirja. Kävikö niin kuin luulit?', () => X.row(['kyllä', 'melkein', 'ei'].map((s) => X.cream(X.row(X.t(s, 20, { read: false }) + rinki(32), 14), third, 54, 'justify-content:center;')).join(''), 8));
  }
  X.note('Nämä kirjat on keksitty tätä sivua varten. Arvaus on hyvä, kun siihen on vihje kannessa tai tarinassa, vaikka tarina jatkuisi toisin. Kysy aina: mistä päättelit sen?');
  return h;
}

/* ================================================================ G1-733 */
const EAJ = [['kiinni', 'ennen lukemista'], ['auki', 'kun luemme'], ['luettu', 'lukemisen jälkeen']];
function kirjasta({ level, v }, rng) {
  let h = forklar(level === 1 ? [EAJ[0], EAJ[2]] : EAJ);
  const run = (kinds) => { const it = X.unpat(rng, kinds.flatMap((k, j) => X.osa(M.KYSYMYS.filter((x) => x[1] === k), v, kinds.length > 2 ? () => 2 : (c) => (j ? 4 - X.kyllaN(c) : X.kyllaN(c)))), (x) => x[1] === kinds[0]), O = kinds.map((k) => EAJ['eaj'.indexOf(k)]); X.readAloud('Lue kysymykset', X.rows(it.map((x) => x[0]))); return merkki(it, O, (x) => kinds.indexOf(x[1]), 'Kuuntele kysymys. Milloin se sopii? Ympyröi kirja.', 'milloin'); };
  if (level === 1) { h += run(['e', 'j']); h += X.sec('Katso kantta. Mistä luulet kirjan kertovan? Piirrä.', () => X.draw('Luulen, että …', 160)); h += X.sec('Mitä jäi mieleesi kirjasta? Piirrä.', () => X.draw('Mieleeni jäi …', 160), { grow: true }); } else if (level === 2) {
    h += run(['e', 'a', 'j']); h += X.sec('Piirrä kaikkiin ruutuihin, kun luette kirjaa.', () => X.drawRow(['Ennen: luulen, että …', 'Kun luemme: ihmettelen …', 'Lopuksi: pidin …'], 220)); h += X.sec('Kävikö niin kuin luulit? Väritä ympyrä.', () => X.row(['kyllä', 'melkein', 'ei'].map((s) => X.cream(X.row(X.t(s, 20, { read: false }) + rinki(32), 14), third, 54, 'justify-content:center;')).join(''), 8));
  } else {
    h += run(['a', 'j']); h += X.sec('Keksi kysymys ennen lukemista. Kysy se parilta.', () => X.cream(X.row(TEGN.kiinni + X.small('Minä kysyin.') + rinki(34) + X.small('Kuulin kysymyksen.') + rinki(34), 18), W, 60, 'justify-content:center;'));
    h += X.sec('Keksi kysymys joka riville. Piirrä tai kirjoita se.', () => EAJ.map(([k, s]) => X.card(X.row(TEGN[k] + `<div style="width:130px">${X.small(s)}</div>` + X.lines(1, { w: W - 228, h: 54 }), 12), W, 66, 'padding:0 12px;')).join(''), { gap: 6 }); h += X.sec('Mitä ihmettelet vielä? Piirrä.', () => X.draw('', 90), { grow: true });
  }
  X.note('Valitse kirja, joka on luokalle uusi, ja pysähdy lukiessa kerran tai kaksi. Avoimista kysymyksistä syntyy paras keskustelu: Mitä luulet? Mitä huomasit? Mitä ihmettelet?');
  return h;
}

/* ================================================================ G1-734 */
function kuka({ level, v }, rng) {
  const F = X.nth(M.TARINA, v), tur = Math.floor((v - 1) / 5); let h = X.title(F.t, false), all = [F.paa, ...F.muut]; X.readAloud(F.t, F.s); X.names(all.concat(level === 2 ? F.ei : [], level < 3 ? [F.paikka[0], ...F.paikka[1]] : []).map((w) => (w === 'talo' ? 'talo (piha)' : w)).filter((w, i, a) => a.indexOf(w) === i));
  const rivit = (l, sz, rh, sel = (x) => x[2]) => { const pos = X.positions(rng, l.length, 3); X.readAloud(level === 3 ? 'Lue ääneen tehtävässä 1' : 'Lue kysymykset', X.rows(l.map((x) => x[0]))); return l.map((x, i) => rowCard(i, `<div style="width:300px">${X.t(x[0], 18, { read: false })}</div>` + ppick(rng, x[1], sel(x), pos[i], { sz, gap: 12, calc: 'kuka:' + x[0] }), rh)).join(''); };
  const Pai = { talo: 'piha', 'järvi': 'järvi', 'metsä': 'metsä' }, missa = (sz, title) => X.sec(title, () => X.card(ppick(rng, F.paikka[0], F.paikka[1], (v + level) % 3, { name: Pai, sz, gap: 40, calc: 'missa:' + F.t }), W, sz + 24, 'justify-content:center;'));
  if (level === 1) { h += X.sec('Kuuntele tarina. Kuka tai mikä se on? Ympyröi kuva.', () => rivit(X.rot(F.q, tur * 2).slice(0, 3), 58, 76), { gap: 6 }); h += missa(76, 'Missä tarina tapahtuu? Ympyröi paikka.'); h += X.sec(tur ? 'Miten tarina päättyi? Piirrä.' : 'Kenestä pidit eniten? Piirrä.', () => X.draw('', 170), { grow: true }); } else if (level === 2) {
    h += X.sec('Ketkä ovat mukana tarinassa? Ympyröi kolme kuvaa.', () => X.multi(X.unpat(rng, all.concat(F.ei), (d) => all.includes(d)).map((d) => ({ html: pc(d, 74), text: d, right: all.includes(d) })), { h: 88, minW: 98, pad: 2, wrap: false, calc: 'mukana:' + F.t, style: `width:${W}px` }));
    h += X.sec('Kuka on päähenkilö, ja missä tarina tapahtuu? Ympyröi kaksi kuvaa.', () => X.row([[F.paa, F.muut, 'paa', {}], [F.paikka[0], F.paikka[1], 'missa', Pai]].map((q, i) => X.card(ppick(rng, q[0], q[1], (v + i * (1 + (v % 2))) % 3, { name: q[3], sz: 70, gap: 8, minW: 86, calc: q[2] + ':' + F.t }), H2, 92, 'justify-content:center;')).join(''), 10));
    h += X.sec('Piirrä tarinan alku, keskikohta ja loppu.', () => X.drawRow(['Alussa', 'Keskellä', 'Lopussa'], 210)); X.note('Päähenkilö on se, josta tarina kertoo eniten.'); h += X.sec('Kerro tarina parille piirrosten avulla.', () => X.cream(X.row(X.small('Minä kerroin.') + rinki(32) + X.small('Minä kuuntelin.') + rinki(32), 18), W, 52, 'justify-content:center;'));
  } else {
    h += X.sec('Kuuntele tarina. Kuka voisi sanoa näin? Ympyröi kuva.', () => rivit(F.sanoo, 54, 68, (x) => all.filter((d) => d !== x[1])), { gap: 6 });
    const T4 = F.tapahtui, pairs = [[0, 1], [1, 3], [0, 2], [2, 3]].slice(tur, tur + 3), pos = X.positions(rng, 3, 2); X.readAloud(`Lue ääneen tehtävässä ${X.page().sec + 1}`, X.rows(pairs.map(([a, b], i) => `1: ${T4[pos[i] ? b : a]} 2: ${T4[pos[i] ? a : b]}`)));
    h += X.sec('Kumpi tapahtui ensin: 1 vai 2? Ympyröi numero.', () => X.grid(pairs.map((p, i) => X.card(X.row(X.num(i) + eller(pos[i], { calc: `ensin:${p.join('-')}` }), 24), third, 60, 'padding:0 18px;')), 3, 8));
    h += X.sec('Mitä sitten tapahtuu? Piirrä. Kirjoita, kuka on mukana.', () => X.draw('', 150) + X.lines(1, { h: 52 }), { gap: 6, grow: true });
  }
  if (level === 3) X.note(`Viimeinen tehtävä: ${F.uusi}`); X.note('Lue tarina kahdesti ja kysymykset ääneen.');
  return h;
}

/* ================================================================ G1-735 */
function kansansatu({ level, v }, rng) {
  const E = X.nth(M.KANSANSATU, v), tur = Math.floor((v - 1) / 5), nm = (w) => E.nimet[w] || w; let h = X.title(E.t, false); X.readAloud(`${E.t} (${E.lahde})`, E.s); X.names(E.jono.map(nm));
  if (level === 1) {
    h += X.sec(`Kuuntele satu. Mikä järjestys on oikea? Kirjoita 1, 2 ja 3.`, () => jono(rng, E.kolme, { sz: 120, calc: 'satu', v })); const l = X.rot(E.q, tur * 2).slice(0, 2), pos = X.positions(rng, 2, 3); X.readAloud('Lue kysymykset', X.rows(l.map((x) => x[0]))); X.names([...new Set(l.flatMap((x) => [x[1], ...x[2]]))].filter((w) => !E.jono.includes(w)));
    h += X.sec('Kuka tai mikä se on? Ympyröi kuva.', () => l.map((x, i) => rowCard(i, `<div style="width:300px">${X.t(x[0], 18, { read: false })}</div>` + ppick(rng, x[1], x[2], pos[i], { sz: 56, gap: 12, calc: 'satuq:' + x[0] }), 72)).join(''), { gap: 6 }); h += X.sec(tur ? 'Mikä kohta oli hauskin? Piirrä ja kerro.' : 'Piirrä sadun loppu. Kerro se parille.', () => X.draw('', 160), { grow: true });
  } else if (level === 2) { h += X.sec('Kuuntele satu. Kirjoita järjestys numeroilla.', () => jono(rng, E.jono, { sz: 110, calc: 'satu' })); h += X.sec('Piirrä satu kolmeen ruutuun.', () => X.drawRow(['Alussa', 'Sitten', 'Lopuksi'], 290)); h += X.sec('Kerro satu omin sanoin. Väritä ympyrä, kun kerroit sen.', () => lista(['miten satu alkoi', 'mitä sitten tapahtui', 'miten satu loppui'])); } else {
    const l = X.unpat(rng, X.rot(X.deal(E.vai, 99, 1, 'kei'), tur * 2 + (v % 3)).slice(0, 5), (x) => x[1]); X.readAloud('Lue ääneen. Pitääkö se paikkansa?', X.rows(l.map((x) => x[0]))); X.readAloud('Vastaukset riveillä', 'kyllä, ei');
    h += X.sec('Kuuntele satu. Kirjoita järjestys numeroilla.', () => jono(rng, E.jono, { sz: 84, calc: 'satu' })); h += X.sec('Kuuntele virke. Pitääkö se paikkansa? Ympyröi.', () => X.grid(l.map((x, i) => X.card(X.row(X.num(i) + kylla(x[1], { calc: 'tosi:' + x[0] }), 16), third, 54, 'padding:0 14px;')), 3, 7));
    h += X.sec('Keksi sadulle uusi loppu. Piirrä ja kirjoita sana tai kaksi.', () => X.draw('', 150) + X.lines(1, { h: 52 }), { gap: 6, grow: true });
  }
  X.note('Satu on kerrottu tätä sivua varten uudelleen. Kerro se mieluummin kuin lue, ja vaihda ääntä eri hahmoille. Oppilaat voivat sanoa toistuvat kohdat mukana.');
  return h;
}

/* ================================================================ G1-803 */
function kirjasto({ level, v }, rng) {
  let h = ''; const set = level === 1 ? X.nth([[0, 2, 3], [0, 1, 2], [1, 2, 3], [0, 1, 3], [0, 2, 3]], v) : [0, 1, 2, 3], n = set.length, S = N.KIRJASTO;
  const jarj = (cw, sz, t) => { let idx; const all = set.map((_, i) => i); for (let g = 0; g < 80; g++) { idx = mix(rng, all); if (idx[0] !== 0 && idx.some((x, i) => x !== n - 1 - i)) break; } if (level === 1) idx = [[1, 0, 2], [2, 0, 1], [1, 2, 0], [2, 1, 0], [1, 2, 0]][(v - 1) % 5]; return X.row(idx.map((k) => X.card(X.col(Z.stegbilde(set[k], sz) + (t ? X.p(S[set[k]], cw - 12, 16, { lh: 20, read: false, style: 'text-align:center;min-height:40px' }) : '') + X.ans(k + 1, { w: 42, h: 38, calc: `kirjasto:${S[set[k]]}` }), 6, 'align-items:center'), cw, Math.round(sz * 0.78) + (t ? 112 : 66), 'justify-content:center;')).join(''), 8); };
  const cw = (W - 8 * (n - 1)) / n; X.readAloud('Kuvien tekstit', S.filter((_, i) => set.includes(i)).slice().sort().join(' '));
  const kansiT = (w, hh) => `<div data-lc-open="1" data-dk-box style="width:${w}px;height:${hh}px;box-sizing:border-box;border:3px solid ${T.ink};border-left-width:12px;border-radius:4px 10px 10px 4px;background:#FFFFFF;padding:6px 10px">${X.small('Kansi')}</div>`;
  if (level === 1) {
    h += X.sec('Mitä teemme ensin, sitten ja lopuksi? Kirjoita 1, 2 ja 3.', () => jarj(cw, 206, false)); X.readAloud('Ruutujen virkkeet', 'Kuvat ovat hienoja. Kirja on hauska. Haluan lainata lisää.');
    h += X.sec('Minkä kirjan lainasit? Piirrä kansi. Väritä, mikä on totta.', () => X.row(kansiT(300, 350) + X.col(['Kuvat ovat hienoja.', 'Kirja on hauska.', 'Haluan lainata lisää.'].map((s) => X.cream(X.row(rinki(34) + X.small(s), 12), 330, 62, 'padding:0 16px;')).join(''), 14), 26));
  } else if (level === 2) {
    h += X.sec('Mikä järjestys on oikea? Kirjoita 1, 2, 3 ja 4.', () => jarj(cw, 142, true)); h += X.sec('Minkä kirjan lainasit? Piirrä kansi ja jäljennä nimi.', () => X.row(kansiT(236, 250) + X.col(X.small('Kirjan nimi') + X.lines(3, { w: W - 262, h: 62 }), 6), 26));
    h += X.sec('Piditkö kirjasta? Väritä tähtiä.', () => X.cream([0, 1, 2, 3, 4].map(() => Z.stjerne(40)).join(''), W, 56, 'justify-content:center;gap:20px;'));
  } else {
    h += X.sec('Mikä järjestys on oikea? Kirjoita 1, 2, 3 ja 4.', () => jarj(cw, 142, false)); X.readAloud('Rivien alussa lukee', 'Kirjan nimi. Kirjailija. Tähdet.');
    h += X.sec('Jäljennä kirjan nimi ja kirjailija. Väritä tähtiä.', () => ['Kirjan nimi', 'Kirjailija'].map((s) => X.row(`<div style="width:90px">${X.small(s)}</div>` + X.lines(1, { w: W - 102, h: 60 }), 12)).join('') + X.row(`<div style="width:90px">${X.small('Tähdet')}</div>` + [0, 1, 2, 3, 4].map(() => Z.stjerne(32)).join(''), 12), { gap: 5 });
    const D0 = ['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'], first = [3, 9, 5, 11, 2][(v - 1) % 5], lent = first + ((v * 2) % 5), due = lent + 14; X.readAloud('Tehtävä 3', `Lainaat kirjan ${lent}. päivä. Laina-aika on kaksi viikkoa. Mikä on eräpäivä eli päivä, jolloin kirja pitää viimeistään palauttaa?`);
    h += X.sec('Milloin on eräpäivä? Kuuntele ja ympyröi päivä.', () => `<div style="display:flex;flex-direction:column;gap:3px">${X.row(D0.map((d) => `<div style="width:84px;text-align:center">${X.small(d)}</div>`).join(''), 6)}${X.multi(Array.from({ length: 21 }, (_, i) => first + i).map((d) => ({ text: String(d), right: d === due })), { h: 36, minW: 84, fs: 18, gap: 6, justify: 'flex-start', calc: `pvm:${lent}+14`, keyText: `${due}.`, style: `width:${W}px` })}</div>`); h += X.sec('Mitä haluat lukea seuraavaksi? Piirrä.', () => X.draw('', 70), { grow: true });
  }
  X.note('Kirjaston käyttö ja lainaaminen on maksutonta. Lapsi tarvitsee kirjastokorttiin huoltajan suostumuksen. Kirjan voi usein lainata itse automaatilla ja palauttaa automaattiin. Laina-aika vaihtelee: katsokaa eräpäivä kuitista. Moneen paikkaan tulee myös kirjastoauto.');
  return h;
}

/* ================================================================ G1-804 */
function naytan({ level, v }) {
  const K = X.rot(Object.keys(N.TAVAT), v - 1), w5 = (W - 32) / 5; let h = X.sec('Miten haluat näyttää tarinan? Ympyröi yksi merkki.', () => X.row(K.map((k) => `<div data-lc-open="1" style="display:flex">${X.card(X.col(Z.signSvg(k, 62) + X.small(N.TAVAT[k]), 5, 'align-items:center'), w5, 104, 'justify-content:center;')}</div>`).join(''), 8));
  X.readAloud('Merkit', K.map((k) => N.TAVAT[k]).join(', '));
  if (level === 1) { h += X.sec('Mikä tarinan kohta on paras? Piirrä se.', () => X.draw('', 260), { grow: true }); h += X.sec('Näytä se muille. Väritä yksi naama jokaisesta, joka arvasi oikein.', () => X.cream([0, 1, 2, 3, 4].map(() => face(0, 42)).join(''), W, 60, 'justify-content:center;gap:24px;')); X.readAloud(`Vinkki: ${N.TAVAT[K[0]]}`, N.TAPAVINKKI[K[0]]); } else if (level === 2) {
    h += X.sec('Minkä osan näytät? Väritä ympyrä.', () => X.row(['alku', 'keskikohta', 'loppu'].map((s) => X.cream(X.row(rinki(30) + X.small(s), 12), third, 54, 'justify-content:center;')).join(''), 8));
    h += X.sec('Tee suunnitelma: mitä tapahtuu, mitä tarvitsette, ketkä ovat mukana?', () => X.row(box(W - 230, 248, 'näin tapahtuu') + X.col(box(220, 119, 'tarvitsemme') + box(220, 119, 'he ovat mukana'), 10), 10)); h += X.sec('Näyttäkää se muille. Väritä, kun se on tehty.', () => lista(['harjoittelimme', 'näytimme sen', 'muut arvasivat, mikä osa se oli'])); X.readAloud('Kysymys suunnitelmaan', X.nth(['Mitä tapahtuu juuri ennen sitä?', 'Mitä tapahtuu heti sen jälkeen?', 'Ketkä ovat mukana?', 'Missä he ovat?', 'Miltä heistä tuntuu?'], v));
  } else {
    h += X.sec('Teitä on kolme. Kuka tekee mitäkin? Kirjoita nimet ja piirrä.', () => X.row(['Ensin', 'Sitten', 'Lopuksi'].map((s) => X.card(X.col(X.small(s) + X.lines(1, { w: third - 24, h: 48 }) + box(third - 24, 148), 6), third, 250, 'justify-content:center;')).join(''), 8));
    h += X.sec('Mitä tarvitsette? Piirrä tai kirjoita lista.', () => X.grid([0, 1, 2, 3].map(() => X.row(rinki(22) + X.lines(1, { w: H2 - 34, h: 54 }), 10)), 2, 6)); h += X.sec('Esittäkää. Mikä auttoi muita ymmärtämään? Piirrä.', () => X.draw('', 90), { grow: true }); X.readAloud('Kysymys ryhmälle', X.nth(['Kuka aloittaa?', 'Milloin on ihan hiljaista?', 'Kuka puhuu ja kuka ei?', 'Missä te seisotte?', 'Mistä katsojat tietävät, että esitys loppui?'], v));
  }
  X.note('Ota tarina, jonka luokka on kuullut, esimerkiksi Nauris: mummon voi piirtää, vetämisen näytellä, avunhuudon laulaa, nauriin rakentaa tyynyistä ja ilon tanssia. Yhtä oikeaa tapaa ei ole. Katsojat arvaavat, mikä kohta oli, ja kertovat, mikä auttoi.');
  return h;
}

/* ================================================================ G1-004 */
const kupla = (s) => Z.rit(`<path d="M5 7 H35 V26 H20 L12 34 V26 H5 Z" fill="${T.tealSoft}" stroke="${T.ink}" stroke-width="2.4" stroke-linejoin="round"/><text x="20" y="21" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="${T.ink}">Hej!</text>`, s, s);
const KAKSI = (s, f) => Z.rit(`<circle cx="13" cy="${f ? 11 : 15}" r="${f ? 6 : 5}" ${Z.line}/><path d="M3 35 C4 ${f ? 21 : 25} 22 ${f ? 21 : 25} 23 35" ${Z.line}/><circle cx="28" cy="15" r="5" ${Z.line}/><path d="M22 27 C30 21 37 27 37 35" ${Z.line}/>`, s, s);
const signs = (k, s) => ({ kaksi: () => KAKSI(s, true), kaveri: () => KAKSI(s, false), sarja: () => MED.sarjakuva.html(s), luurit: () => MED['äänikirja'].html(s), kieli: () => kupla(s), nuotti: () => Z.signSvg('synge', s), nauru: () => face(0, s).replace(' data-lc-open="1"', '') }[k]());
const bingoKuva = (b, s) => (b[1].startsWith('sign:') ? `<div data-dk-box style="line-height:0;flex-shrink:0">${signs(b[1].slice(5), s)}</div>` : pc(b[1], s));
function bingo({ level, v }) {
  const n = level === 3 ? 16 : 9, c = level === 3 ? 4 : 3, base = N.BINGO, l = level === 3 ? X.rot(base, (v - 1) * 4).slice(0, 16) : X.rot(level === 1 ? base.slice(0, 13) : base, (v - 1) * (level === 1 ? 3 : 7)).slice(0, 9); let h = ''; const w = (W - (c - 1) * 8) / c, s = level === 3 ? 44 : 58;
  X.readAloud('Ruudut vasemmalta oikealle', l.map((b) => b[0]).join(', '));
  const ruudukko = (hh) => (level === 3 ? X.grid(l.map((b) => X.card(X.col(X.row(bingoKuva(b, 40) + rinki(28), 0, 'width:100%;justify-content:space-between') + X.small(b[0], w - 24, 'min-height:19px'), 4, 'width:100%'), w, hh, 'padding:0 12px;')), 4, 7) : X.grid(l.map((b) => X.card(X.row(bingoKuva(b, s) + X.small(b[0], w - s - (level === 3 ? 62 : 74)) + rinki(level === 3 ? 26 : 30), 8, 'width:100%;justify-content:space-between'), w, hh, 'padding:0 8px;')), c, 7));
  if (level === 1) { h += X.sec('Missä ja miten luit tai kuuntelit? Väritä kolme ympyrää viikossa.', () => ruudukko(96)); h += X.sec('Piirrä yksi kirja, jota luit tai kuuntelit.', () => X.draw('', 240), { grow: true }); } else if (level === 2) {
    h += X.sec('Missä ja miten luit tai kuuntelit? Väritä ympyrä.', () => ruudukko(92)); h += X.sec('Kirjoita kolmen kirjan nimi. Jäljennä ne kannesta.', () => X.lines(3, { h: 60 }), { gap: 5 }); h += X.sec('Mikä ruutu oli hauskin? Piirrä.', () => X.draw('', 110), { grow: true });
  } else { h += X.sec('Missä ja miten luit tai kuuntelit? Väritä ympyrä.', () => ruudukko(94)); h += X.sec('Kirjoita kahden kirjan nimi ja mistä pidit. Aikuinen voi auttaa.', () => [1, 2].map(() => X.row(`<div style="width:70px">${X.small('Kirja')}</div>` + X.lines(1, { w: W - 82, h: 50 }), 12) + X.row(`<div style="width:70px">${X.small('Pidin')}</div>` + X.lines(1, { w: W - 82, h: 50 }), 12)).join(''), { gap: 5 }); }
  X.note('Kaikki lukeminen lasketaan: kuunteleminen, kuvien katseleminen, sarjakuvat, ohjeet ja kaikki kielet. Bingossa ei ole voittajaa eikä sivuja lasketa. Lähetä sivu kotiin noin kuukaudeksi, ja anna aikaa lukemiseen myös koulussa, jotta kaikki saavat ruutuja täyteen.');
  return h;
}

/* ================================================================ G1-886 */
function mieleen({ level, v }, rng) {
  const R = X.nth(M.MUISTO, v), tur = Math.floor((v - 1) / 5), nm = M.TEKO; let h = X.title(R.t, false); X.readAloud(R.t, R.s); if (level < 3) X.names([...new Set(R.q.flatMap((q) => [q[1], ...q[2]]))].map((w) => nm[w] || w));
  const pos = X.positions(rng, 2, 3); if (level < 3) X.readAloud('Kysymykset', X.rows(R.q.map((x) => x[0])));
  if (level < 3) h += X.sec('Kuuntele tarina. Ympyröi kuva, joka on oikea vastaus.', () => X.row(R.q.map((x, i) => X.card(X.row(X.num(i) + ppick(rng, x[1], x[2], pos[i], { name: nm, sz: 62, gap: 8, minW: 78, calc: 'muisto:' + x[0] }), 12), H2, 88, 'padding:0 12px;')).join(''), 10));
  if (level === 1) { h += X.sec(tur ? 'Mikä kohta tarinassa jännitti sinua? Piirrä.' : 'Piirrä, mitä tarinassa tapahtui.', () => X.draw('Tarinassa', 170)); h += X.sec('Tuleeko mieleesi jotain omaa? Piirrä.', () => X.draw('Tästä tulee mieleeni …', 200), { grow: true }); } else if (level === 3) {
    const it = X.rot(R.kohta, tur), pos3 = X.positions(rng, 3, 2); X.readAloud('Lue ääneen, mitä lapsi sanoo, ja kaksi kohtaa tarinasta', X.rows(it.map((k, i) => `”${k[0]}” 1: ${pos3[i] ? k[2] : k[1]} 2: ${pos3[i] ? k[1] : k[2]}`)));
    h += X.sec('Kuuntele. Mistä kohdasta lapsen muisto tuli: 1 vai 2? Ympyröi.', () => X.grid(it.map((k, i) => X.card(X.row(X.num(i) + eller(pos3[i], { calc: 'kohta:' + k[0] }), 24), third, 62, 'padding:0 18px;')), 3, 8));
    h += X.sec('Mitä sinulle tulee mieleen? Piirrä kohta ja oma muistosi.', () => X.drawRow(['Tarinan kohta', 'Tästä tulee mieleeni …'], 230)); h += X.sec('Kirjoita siitä sanoja, joita osaat.', () => X.lines(2, { h: 54 }), { gap: 5 });
  } else {
    const l = X.unpat(rng, R.lapsi.filter((x) => x[1]).slice(0, X.kyllaN(v)).concat(R.lapsi.filter((x) => !x[1]).slice(0, 4 - X.kyllaN(v))), (x) => x[1]); X.readAloud('Mitä lapset sanovat', X.rows(l.map((x) => `”${x[0]}”`)) + '\nVastaukset riveillä: kyllä, ei');
    h += X.sec('Kuuntele lasta. Liittyykö se tarinaan? Ympyröi.', () => X.row(l.map((x, i) => X.card(X.row(X.num(i) + kylla(x[1], { calc: 'liittyy:' + x[0], minW: 46, gap: 5, fs: 17, pad: 6 }), 6), (W - 24) / 4, 56, 'justify-content:center;')).join(''), 8));
    h += X.sec('Piirrä tarinasta ja jotain omaa, mikä tulee siitä mieleen.', () => X.drawRow(['Tarinassa', 'Tästä tulee mieleeni …'], 260)); h += X.sec('Miltä sinusta tuntui silloin? Väritä naama.', () => X.row([0, 1, 2].map((m) => X.cream(face(m, 42), third, 56, 'justify-content:center;')).join(''), 8));
  }
  X.note(`Tarinasta voi tulla mieleen monta asiaa: ${R.vinkki}. Pienikin muisto käy. Jos mitään ei tule mieleen, voi sanoa: ”Minulle ei ole käynyt näin, mutta olen nähnyt sen.”`);
  return h;
}

const PAGES = {
  'G1-732': { fn: jatkan, mode: 'jatkan', short: 'kuuntelen ja jatkan toisen ajatusta', stage: 2, aim: 'Oppilas kuuntelee muita, odottaa vuoroaan ja sanoo jotakin, mikä jatkaa toisen ajatusta.', hint: 'Jutelkaa kolmen ryhmissä. Puhuja pitää kädessään pientä kiveä ja antaa sen sitten seuraavalle.' },
  'G1-737': { fn: nayta, mode: 'nayta', short: 'näytä ja kerro', stage: 2, aim: 'Oppilas suunnittelee ja kertoo, mikä esine on, mistä se on ja miksi hän valitsi sen.', hint: 'Näytä ensin oma korttisi: kerro yhdestä esineestä ja osoita merkkejä, kun puhut.' },
  'G1-738': { fn: tee, mode: 'tee', short: 'tee, mitä pyydän', stage: 2, aim: 'Oppilas kuuntelee kaksiosaisen ohjeen loppuun ja tekee asiat oikeassa järjestyksessä.', hint: 'Jos kaksi asiaa on liikaa, anna ensin yksi ja lisää toinen, kun se sujuu.' },
  'G1-795': { fn: kysyn, mode: 'kysyn', short: 'kysy, kun et ymmärtänyt', stage: 2, aim: 'Oppilas huomaa, mikä jäi epäselväksi, ja valitsee kysymyksen, joka auttaa.', hint: 'Kiinnitä kysymykset seinälle ja käytä niitä itse, kun oppilas sanoo jotakin, mitä et ymmärrä.' },
  'G2-668': { fn: pidin, mode: 'pidin', short: 'pidin tästä kirjasta, koska …', stage: 2, aim: 'Oppilas kertoo mielipiteensä kirjasta ja antaa sille syyn sanalla koska.', hint: 'Toista oppilaan ajatus ja kysy: miksi olet sitä mieltä? Yksikin sana on hyvä alku.' },
  'G1-969': { fn: tunne, mode: 'tunne', short: 'miltä minusta tuntuu', stage: 2, aim: 'Oppilas tunnistaa tunteen kuvasta ja kertomuksesta ja saa sanoja omille tunteilleen.', hint: 'Käytä virkkeitä itse pitkin päivää: Minua harmittaa. Olen iloinen. Minua jännittää.' },
  'G1-884': { fn: luulen, mode: 'luulen', short: 'mitä tarinassa tapahtuu', stage: 5, aim: 'Oppilas arvaa kannen ja alun perusteella, mitä tapahtuu, ja löytää vihjeen, joka tukee arvausta.', hint: 'Peitä luokan kirjan kannesta puolet paperilla. Kysy ensin, mitä näkyy, ja vasta sitten, mitä se voisi kertoa.' },
  'G1-733': { fn: kirjasta, mode: 'kirjasta', short: 'puhutaan kirjasta', stage: 5, aim: 'Oppilas juttelee kirjasta ennen lukemista, lukemisen aikana ja sen jälkeen.', hint: 'Kirjoita oppilaiden arvaukset taululle ja palatkaa niihin, kun kirja on luettu.' },
  'G1-734': { fn: kuka, mode: 'kuka', short: 'kuka, missä ja mitä tapahtui', stage: 5, aim: 'Oppilas löytää kuulemastaan tarinasta päähenkilön, tapahtumapaikan ja tärkeät tapahtumat.', hint: 'Kysy aina jatkokysymys: missä kohdassa tarinaa kuulit sen?' },
  'G1-735': { fn: kansansatu, mode: 'kansansatu', short: 'kuuntele ja kerro omin sanoin', stage: 5, aim: 'Oppilas kuuntelee kansansadun ja kertoo sen omin sanoin oikeassa järjestyksessä.', hint: 'Anna oppilaiden ensin leikkiä satu paperihahmoilla ja kertoa se vasta sitten.' },
  'G1-803': { fn: kirjasto, mode: 'kirjasto', short: 'lainaan kirjan kirjastosta', stage: 5, aim: 'Oppilas tietää, mitä kirjastossa tehdään: valitaan, lainataan, luetaan ja palautetaan kirja.', hint: 'Käytä sivua samana päivänä, kun käytte kirjastossa tai kirjastoautossa, ja pitäkää kirja esillä.' },
  'G1-804': { fn: naytan, mode: 'naytan', short: 'näytä tarina', stage: 5, aim: 'Oppilas valitsee tavan, jolla hän näyttää osan tarinasta: piirtää, näyttelee, laulaa, rakentaa tai tanssii.', hint: 'Kokeilkaa ensin kaikkia viittä tapaa samaan tarinaan, minuutti kutakin.' },
  'G1-004': { fn: bingo, mode: 'bingo', short: 'lukubingo', stage: 5, aim: 'Oppilas lukee, katselee ja kuuntelee kirjoja monessa paikassa ja huomaa, mistä hän itse pitää.', hint: 'Näytä oma lukubingosi: missä sinä luit tällä viikolla?' },
  'G1-886': { fn: mieleen, mode: 'mieleen', short: 'tästä tulee mieleeni', stage: 5, aim: 'Oppilas yhdistää tarinan johonkin, mitä on itse kokenut.', hint: 'Kerro ensin, mitä sinulle tuli mieleen, ja näytä, missä kohdassa tarinaa se tapahtui.' },
};
for (const k of Object.keys(PAGES)) PAGES[k].puhe = true;
module.exports = { PAGES, build: D.builder(PAGES), M, eller, tegn, forklar, step, rings, box, signs, third };

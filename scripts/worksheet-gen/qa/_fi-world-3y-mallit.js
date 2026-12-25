/**
 * _fi-world-3y-mallit.js: the twelve patterns of the native and pedagogical review of batch fi-world-3y (2026-12-25), as rules on the finished page.
 *   one page (sivu):   1 what a statement or a pair asks stands on the sheet · 2 joke answers · 5 the key of an open task speaks of its sheet
 *                      7 a line for every six or seven words of the key · 8 the word bank holds a word more than the gaps · 9 the comma before "ennen kuin"
 *                      10 "hän" has a name or a person before it · 12 two answers only where the question itself has two
 *   one type (tyyppi): 3 a single question is another one on each of the five copies · 4 level 2 does not ask level 1 of the same copy again
 *                      6 no order that only rises or falls, none twice in a type · 11 the line under the title is true on every copy
 * LUETTU: finds that the author read one by one, with the reason why they stand.
 */
'use strict';
const { low, norm } = require('./_fi-world-3y-read.js');
const YL = new Set('myös ovat olla olet olen kuin mutta joka jotka jossa silloin sinä sinun hänen hänet niiden niitä sitä siitä tämä tuo mitä mikä missä mistä miten miksi milloin kaikki kaikkien aina vain usein eivät että koska kanssa sekä voi voivat saa pitää'.split(' '));
const varsi = (s) => [...new Set((low(s).replace(/#\S*/g, '').match(/[a-zåäöéšž]{4,}/g) || []).filter((w) => !YL.has(w)).map((w) => w.slice(0, 5)))];
const yhteys = (a, b) => { const B = varsi(b); return varsi(a).some((x) => B.some((y) => y === x || y.startsWith(x.slice(0, 4)) || x.startsWith(y.slice(0, 4)))); };
/** 2: words of answers no child believes */
const VITSI = /karkkipaper|pehmolel|vitsikirj|karttapall|lumikas|laulaa koneel|säätiedotuks\S+ .*keittokirj|tunturilla|on lasia|viime vuonna rakennet|heittää lahjan|kysyy tähdiltä|kaksi kertaa kovempaa|televisio myydään|reikäinen tasku|jalkapalloliit|ostaa kaupasta ihmis|liian sini|pienimmillä kirjaim/i;
const HENKILÖ = /lapsi|laps|oppila|kaver|ystäv|toise|toine|uude|ihmi|mies|nain|opettaj|joku|jonku|äiti|isä|mummi|naapur|auttaj|kirjoittaj|pelaaj|yksinäi|muhamma|papp|miehe|jokai|tietäj|siddhar|buddh/i;
const HAN = /(^|[^a-zåäöA-ZÅÄÖ])[Hh]än(en|et|tä|elle|eltä|ellä|essä|estä|een)?(?![a-zåäö])/;
const plus = (it) => (it.t || '') + ' ' + (it.kind === 'ask' ? it.key : '');
const lause = (x) => String(x).split(/(?<=[.!?”]) /);
function sivu(p) {
  const f = [], bad = (n, m) => f.push([n, m]), of = p.parts.map((_, i) => p.items.filter((it) => it.part === i));
  const el = p.$('#c [data-w1-part]').get(), txt = el.map((e) => { const c = p.$(e).clone(); c.find('*').append(' '); return norm(c.text()); });
  /* 1: what is read (parts without a task, the head and the rows of the others) */
  p.parts.forEach((x, i) => { const muu = txt.filter((_, j) => j !== i).join(' ') + ' ' + Object.values(p.big || {}).join(' ').replace(/<[^>]*>/g, ' '), luku = p.parts.map((y, j) => (j !== i && (!of[j].length || ['table', 'sort', 'match'].includes(y.kind)) ? txt[j] : '')).join(' ') + ' ' + Object.values(p.big || {}).join(' ').replace(/<[^>]*>/g, ' ');
    if (x.kind === 'tf') for (const it of of[i]) if (it.opts.some((o) => o.right && o.w === 'O') || it.key === 'O') { if (!yhteys(it.t, luku)) bad(1, 'nothing on the sheet speaks of: ' + it.t); }
    void muu; });
  for (const it of p.items) { for (const o of it.opts) if (VITSI.test(o.w)) bad(2, 'a joke: ' + o.w); if (it.kind === 'tf' && VITSI.test(it.t)) bad(2, 'a joke: ' + it.t);
    if (it.kind === 'ask' && !it.multi && it.opts.length === 2 && !it.opts.every((o) => /riit|^kyllä$|^ei$/.test(o.w))) bad(12, 'only two answers: ' + it.t);
    if (['tf', 'sort', 'match', 'order', 'letters', 'ask'].includes(it.kind)) { const s = it.t + ' ' + (it.kind === 'match' ? it.key : ''), m = HAN.exec(s); if (m && !HENKILÖ.test(s.slice(0, m.index).replace(/^\S/, (c) => c.toLowerCase()) + (it.kind === 'ask' ? txt.join(' ') : ''))) { const eka = lause(s)[0]; if (!/^[A-ZÅÄÖ][a-zåäö]+ /.test(eka) || /^H[äÄ]n/.test(eka) || !new RegExp('(^|[^a-zåäö])' + eka.split(' ')[0] + '( ja |,| )').test(eka) || !NIMI.has(eka.split(' ')[0].replace(/[^A-Za-zÅÄÖåäö]/g, ''))) bad(10, 'who is "hän": ' + it.kind + ': ' + s); } } }
  { const m = /.{0,30}[^,\s”:] (jo |vasta |juuri )?ennen kuin .{0,10}/i.exec(p.child + ' ¶ ' + p.teacher); if (m && !/(^|[.!?…”] )(jo |vasta )?[Ee]nnen kuin/.test(m[0]) && !/, (jo |vasta |juuri |vähän |heti )?ennen kuin/i.test(m[0])) bad(9, 'no comma: ' + m[0]); }
  /* 5 and 7: the open tasks, by their number in the key */
  const F = p.T.Ratkaisut || '', nyc = {}; String(F).split('\n').forEach((r) => { const m = /^(\d+)\. ([\s\S]*)$/.exec(norm(r)); if (m) nyc[m[1]] = m[2]; });
  el.forEach((e, i) => { if (p.parts[i].kind !== 'write') return; const n = norm(p.$(e).find('.c3-num').first().text()), k = (nyc[n || '1'] || norm(F)).replace(/^(oma|omat|omin)[^:]*(: )?/i, '').replace(/^(esimerkiksi|erilaisia vastauksia): /i, ''), riv = p.$(e).find('[data-dk-writerow]').length, sanat = k.split(' ').filter((w) => /[a-zåäö]/i.test(w)).length;
    if (!k) return; if (sanat > 7 * riv + 2) bad(7, `${riv} lines for ${sanat} words: ${k}`); p.avoin = (p.avoin || []).concat([{ i, h: p.parts[i].h, k, luku: txt.join(' ') }]); });
  /* 8 */
  p.parts.forEach((x, i) => { if (x.kind !== 'fill') return; const g = of[i].filter((it) => !/^oma /.test(it.key)), n = new Set(p.$(el[i]).find('.c3-tile').get().map((c) => norm(p.$(c).text())).filter(Boolean)).size; if (n && n <= new Set(g.map((it) => it.key)).size) bad(8, `the bank has no word left over: ${x.h} (${n} words, ${g.length} gaps)`); });
  return f;
}
const NIMI = new Set('Aino Eetu Noor Leo Sofia Venla Ali Eino Hawa Daniel Iida Helmi Lumi Onni Sara Niilo Amina Fatima Elias Omar Olena Mikael Pekka Anna Liisa Hilja Impi Martti Luther Agricola'.split(' '));
/** five copies of three levels: L[level][copy] = page */
function tyyppi(L) {
  const f = [], bad = (n, m) => f.push([n, m]);
  L.forEach((C, l) => { const N = C[0].parts.length; for (let i = 0; i < N; i++) { const x = C[0].parts[i]; if (!C.every((p) => p.parts[i] && p.parts[i].kind === x.kind)) continue; const it = C.map((p) => p.items.filter((z) => z.part === i));
    if (x.kind === 'ask' && it.every((y) => y.length === 1)) { const q = it.map((y) => (y[0].t || y[0].h) + ' => ' + y[0].key); if (new Set(q).size < 5) bad(3, `level ${l + 1}: the same question on two copies: ${q.find((y, j) => q.indexOf(y) !== j)}`); }
    /* one heading over different copies: every copy has its own key, and it speaks of the sheet; a heading that changes brings its own key */
    if (x.kind === 'write') { const A = C.map((p) => (p.avoin || []).find((y) => y.i === i)).filter(Boolean); A.forEach((y, j) => { const sama = A.filter((z) => z.h === y.h); if (sama.length < 2) return; if (sama.some((z, m) => z !== y && z.k === y.k && z.luku !== y.luku && m < j)) bad(5, `level ${l + 1}: one key for two different sheets: ${y.h} => ${y.k}`); if (!yhteys(y.k, y.luku)) bad(5, `level ${l + 1}: the key speaks of nothing on the sheet: ${y.h} => ${y.k}`); }); } } });
  /* the rows of a table of words may come back at level 2, half of them at most; statements and questions never */
  for (let s = 0; s < 5; s++) { const nyc = (it) => low(it.t) + '|' + low(it.key), a = new Set(L[0][s].items.map(nyc)), B = L[1][s].items.filter((it) => it.t); B.filter((it) => ['tf', 'ask', 'match'].includes(it.kind) && a.has(nyc(it))).forEach((it) => bad(4, `copy ${s + 1}: level 2 asks level 1 again: ${it.t}`));
    const r = B.filter((it) => it.kind === 'sort'), sama = r.filter((it) => a.has(nyc(it))); if (2 * sama.length > r.length || sama.some((it) => it.t.split(' ').length > 3)) bad(4, `copy ${s + 1}: level 2 sorts the rows of level 1 again: ${sama.map((it) => it.t).join(', ')}`); }
  const J = []; L.forEach((C, l) => C.forEach((p, s) => p.parts.forEach((x, i) => { const k = p.items.filter((it) => it.part === i && ['order', 'steps', 'letters'].includes(it.kind) && /^\d$/.test(it.key)).map((it) => +it.key); if (k.length < 3) return; const d = k.slice(1).map((y, j) => y - k[j]); if (d.every((y) => y > 0) || d.every((y) => y < 0)) bad(6, `level ${l + 1} copy ${s + 1}: the order only runs one way: ${k.join('-')}`); J.push([k.join('-'), l, s]); })));
  J.forEach(([k, l, s], i) => { if (J.findIndex((y) => y[0] === k) !== i) bad(6, `the same order twice in the type: ${k} (level ${l + 1} copy ${s + 1})`); });
  return f;
}
/** every rule must find a page made wrong for it, and be quiet on the same page untouched. sivut(id, level, copy) gives { h, e }: the page and its page for the teacher */
function myrkyt(sivut) {
  const { read } = require('./_fi-world-3y-read.js'), out = [], lue = (x) => read(x.h, x.e), taso = (id) => [1, 2, 3].map((l) => [1, 2, 3, 4, 5].map((c) => ({ ...sivut(id, l, c) })));
  const yksi = (nimi, n, id, l, fn) => { const x = sivut(id, l, 1), y = fn({ ...x }), on = (z) => sivu(lue(z)).some((f) => f[0] === n); out.push([`pattern ${n}: ${nimi}`, !on(x) && on(y)]); };
  const viisi = (nimi, n, id, fn) => { const A = taso(id), C = taso(id); fn(C); const on = (L) => { const P = L.map((c) => c.map((z) => { const p = lue(z); sivu(p); return p; })); return tyyppi(P).some((f) => f[0] === n); }; out.push([`pattern ${n}: ${nimi}`, !on(A) && on(C)]); };
  yksi('a statement nothing on the sheet speaks of', 1, 'G3-036', 1, (x) => ({ ...x, h: x.h.replace(/>[^<>]{12,}(<\/div><div data-c3-item="[^"]+" data-c3-key="O")/, '>Saksofoni soittaa valssin.$1') }));
  yksi('a joke answer', 2, 'G3-039', 3, (x) => ({ ...x, h: x.h.replace(/data-c3-opt="[^"]+" data-c3-right="0"/, 'data-c3-opt="karkkipaperista" data-c3-right="0"') }));
  viisi('the same question on two copies', 3, 'G3-735', (C) => { C[2][1] = C[2][0]; });
  viisi('level 2 is level 1 again', 4, 'G3-039', (C) => { C[1][0] = C[0][0]; });
  viisi('one key under two sheets', 5, 'G3-236', (C) => { C[2][1] = { ...C[2][1], e: C[2][0].e }; });
  viisi('an order that only rises', 6, 'G2-031', (C) => { let i = 0; C[0][0].h = C[0][0].h.replace(/data-c3-key="[1-4]"/g, () => `data-c3-key="${++i}"`); });
  viisi('an order twice', 6, 'G2-031', (C) => { C[0][1] = C[0][0]; });
  yksi('two lines for forty words', 7, 'G3-236', 3, (x) => ({ ...x, e: x.e.replace(/esimerkiksi: /, 'esimerkiksi: ' + 'pitkä sana '.repeat(20)) }));
  yksi('a bank without a word left over', 8, 'G2-031', 2, (x) => ({ ...x, h: x.h.replace(/(class="c3-tile"[^>]*>)[^<]+/g, '$1sama') }));
  yksi('no comma before ennen kuin', 9, 'G3-036', 1, (x) => ({ ...x, e: x.e.replace(/(>Näin teette<\/div><div[^>]*>)/, '$1Syömme ennen kuin lähdemme. ') }));
  yksi('hän without a name', 10, 'G3-036', 1, (x) => ({ ...x, h: x.h.replace(/>[^<>]{12,}(<\/div><div data-c3-item="[^"]+" data-c3-key="O")/, '>Hän lähtee kotiin sodan jälkeen.$1') }));
  yksi('two answers to choose from', 12, 'G3-039', 3, (x) => ({ ...x, h: x.h.replace(/class="c3-opt"(?=[^>]*data-c3-right="0")/, 'class="x"') }));
  return out;
}
const LUETTU = require('./_fi-world-3y-luettu.js');
const suodata = (id, f) => f.filter(([n, m]) => !(LUETTU[id] || []).some(([k, re]) => k === n && re.test(m)));
module.exports = { sivu, tyyppi, myrkyt, suodata, yhteys, varsi };

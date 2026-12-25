/**
 * _fi-world-3y-laske.js: the answers of batch fi-world-3y that a copy must give itself: read off the chart, the table, the agreement, the
 * text of the news or the shop list that is printed on it. laske(p, it) returns the answer, or undefined when it is a fact of the bank.
 */
'use strict';
const { texts, norm, low } = require('./_fi-world-3y-read.js');
const num = (s) => { const m = /\d+/.exec(String(s)); return m ? Number(m[0]) : NaN; }, sum = (L) => L.reduce((a, b) => a + b, 0);
/** the bars of a chart: [label, value]; the value is read from the height of the bar on the printed scale */
function bars(p) {
  const svg = p.big.staaf; if (!svg) return null;
  const T = texts(svg), ax = T.filter((t) => t.x < 60 && /^\d+$/.test(t.t)).map((t) => [num(t.t), t.y]); if (ax.length < 2) return null;
  const lo = ax[0], hi = ax[ax.length - 1], per = (lo[1] - hi[1]) / (hi[0] - lo[0]), zero = lo[1] - 5;
  const R = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*fill="#5B9BD0"/g)].map((m) => ({ x: +m[1] + m[3] / 2, v: (zero - m[2]) / per }));
  return R.map((r) => [(T.filter((t) => t.y > zero + 8).sort((a, b) => Math.abs(a.x - r.x) - Math.abs(b.x - r.x))[0] || { t: '?' }).t, Math.round(r.v)]);
}
/** which part of an agreement a sentence is: who, what, when, what if */
const osa = (s) => (/^Jos /.test(s) ? 'mitä jos jokin menee pieleen' : /^([A-ZÅÄÖ][a-zåäö]+) ja ([A-ZÅÄÖ][a-zåäö]+)$/.test(s) ? 'ketkä sopivat' : /päivinä|aamulla|puoli tuntia|arkisin|joka perjantai/.test(s) ? 'milloin' : 'mistä sovitaan');
/** the news: what stands in the sentence of the sheet for each question word */
const UUTINEN = { 'Mitä?': [[/siilin syvästä ojasta/, 'Siili pelastettiin ojasta.'], [/korjasi lauantaina kylätalon katon/, 'Kylätalon katto korjattiin.'], [/piti perjantaina yökoulun/, 'Lapset lukivat yöllä kirjastossa.'], [/keräsivät torstaina omenoita/, 'Omenoita kerättiin talteen.'], [/maalattiin maanantaina suojatie/, 'Koulun eteen tuli suojatie.']],
  'Missä?': [[/Koivurannan/, 'Koivurannassa'], [/Harjukylän/, 'Harjukylässä'], [/Mäntylahden/, 'Mäntylahdessa'], [/Kivijoen/, 'Kivijoella'], [/Saarijoen/, 'Saarijoella']], 'Milloin?': [[/tiistaina/, 'Tiistaina'], [/lauantaina/, 'Lauantaina'], [/perjantaina/, 'Perjantaina'], [/torstaina/, 'Torstaina'], [/maanantaina/, 'Maanantaina']],
  'Kuka löysi siilin?': [[/koulun oppilaat löysivät/, 'Koulun oppilaat']], 'Kuka pyysi suojatietä?': [[/Oppilaat olivat pyytäneet/, 'Oppilaat']],
  'Kuka?': [[/väki korjasi/, 'Kylän väki'], [/kolmasluokkalaisille/, 'Kolmasluokkalaiset'], [/koululaiset keräsivät/, 'Koululaiset']], 'Miksi?': [[/reunat olivat liukkaat/, 'Reunat olivat liukkaat.'], [/myrsky oli irrottanut/, 'Myrsky oli rikkonut katon.'], [/innostuu lukemisesta/, 'Lapsia haluttiin innostaa lukemaan.'], [/mätänemään/, 'Omenat olisivat muuten mädäntyneet.'], [/autot ajoivat kovaa/, 'Autot ajoivat kovaa.']],
  otsikko: [[/siili/i, 'Oppilaat pelastivat siilin'], [/kylätalon/, 'Kylätalo sai uuden katon'], [/yökoulun/, 'Kirjasto järjesti yökoulun'], [/omenoita/, 'Koululaiset keräsivät omenat talteen'], [/suojatie/, 'Saarijoen koulu sai uuden suojatien']] };
const pick = (L, text) => { const R = L.filter(([re]) => re.test(text)); return R.length === 1 ? R[0][1] : 'nothing or two things'; };
/** the beginning and the end of the story of G3-091 */
const TUNNE = [[/Sara/, 'yksinäinen', 'iloinen'], [/Eetu/, 'pettynyt', 'helpottunut'], [/Niilo/, 'nolostunut', 'ylpeä'], [/Fatima/, 'surullinen', 'toiveikas'], [/Ainon silmät/, 'loukkaantunut', 'yllättynyt']];
function laske(p, it) {
  const id = p.id, t = norm(it.t || ''), h = it.h || '', child = p.child, B = bars(p), T = p.tables, years = (T.find((x) => x.heads[0] === 'vuosi') || { rows: [] }).rows.map((r) => [low(r[1]), num(r[0])]);
  if (id === 'G3-709') {
    const V = B ? B.map((x) => x[1]) : (T.find((x) => /ääniä/.test(x.heads.join())) || { rows: [] }).rows.map((r) => num(r[1])), S = V.slice().sort((a, b) => b - a);
    if (/eniten ääniä/.test(t) && B) return B.find((x) => x[1] === S[0])[0]; if (/ääntä annettiin yhteensä|Ääniä annettiin yhteensä/.test(t)) return String(sum(V)); if (/toista/.test(t)) return String(S[0] - S[1]); if (/Enemmistöön/.test(t)) return String(Math.floor(sum(V) / 2) + 1);
  }
  if (id === 'G3-038' && it.kind !== 'ask' && /…/.test(t)) {
    const row = (re) => { const x = T.find((y) => re.test(y.h)); return x ? sum(x.rows.flat().concat(/€/.test(x.heads.join()) ? x.heads : []).filter((z) => /€/.test(z)).map((z) => num(z.replace(/\s/g, '')))) : NaN; }, tax = row(/maksaa veroa/), use = row(/yhteisiä asioita/), cost = row(/menot/);
    if (/^Veroja kertyi/.test(t)) return String(tax); if (/^Yhteiset asiat/.test(t)) return String(use); if (/^Rahaa jää/.test(t)) return String(tax - use); if (/^Menot/.test(t)) return String(cost); const m = /saamatta (\d+)/.exec(t); if (m) return String(cost - +m[1]);
  }
  if (id === 'G3-193') {
    if (it.kind === 'letters') { const r = T[0].rows.find((x) => osa(x[1].replace(/\.$/, '')) === t || osa(x[1]) === t); return r ? r[0] : undefined; }
    if (/^Mikä osa/.test(it.q || t || h)) { const s = child.slice(child.indexOf('puuttuu.') + 8, child.indexOf('Mikä osa sopimuksesta puuttuu?')).split(/(?<=\.) /).map(norm).filter((x) => /[a-z]{4}/.test(x)).map((x) => osa(x.replace(/^Me olemme (.*)\.$/, '$1'))); return ['ketkä sopivat', 'mistä sovitaan', 'milloin', 'mitä jos jokin menee pieleen'].filter((x) => !s.includes(x)).join(); }
  }
  if (id === 'G3-091' && it.kind === 'fill' && /^tarinan/.test(t)) { const r = TUNNE.find(([re]) => re.test(child)); return r && r[/alussa/.test(t) ? 1 : 2]; }
  if (id === 'G3-416') {
    if (it.kind === 'cell') { const m = /^(.+?) – (.+?)(?: – vuotta)?$/.exec(low(t)), y = (n) => (years.find((x) => x[0] === n) || [])[1]; return m ? String(y(m[2]) - y(m[1])) : undefined; }
    /* the letters stand on the line at their year, read off the printed scale */
    const X = texts(p.big.aikajana || ''), ax = X.filter((x) => /^\d{4}$/.test(x.t)), at = X.filter((x) => /^[A-D]$/.test(x.t)).sort((a, b) => a.x - b.x), yr = (x) => 1750 + (x - ax[0].x) * 250 / (ax[5].x - ax[0].x);
    const VU = { Kivijoen: { 'kirkko valmistuu': 1784, 'rautatie tulee': 1862, 'tehdas avataan': 1905, 'uusi koulu avataan': 1956 }, 'Mäntylahden': { 'kirkko valmistuu': 1791, 'höyrylaiva saa laiturin': 1874, 'kylään tulee sähkö': 1912, 'kirjasto avataan': 1964 }, Koivurannan: { 'puinen silta valmistuu': 1802, 'saha alkaa toimia': 1876, 'kansakoulu avataan': 1921, 'terveyskeskus avataan': 1978 }, 'Harjukylän': { 'mylly rakennetaan': 1776, 'rautatie tulee': 1882, 'urheilukenttä avataan': 1934, 'uimahalli avataan': 1989 }, Saarijoen: { 'kauppias avaa kaupan': 1799, 'kirkko valmistuu': 1868, 'linja-auto alkaa kulkea': 1927, 'uusi koulu avataan': 1971 } }, V = VU[(/keksityn (\S+) (?:kylän )?aikajanaa/.exec(child) || [])[1]];
    if (!V || ax.length !== 6) return undefined; const S = Object.keys(V); if (it.kind === 'letters') { const l = at.find((x) => Math.abs(yr(x.x) - V[t.replace(/ \d{4}$/, '')]) < 5); return l && +t.slice(-4) === V[t.replace(/ \d{4}$/, '')] ? l.t : 'no letter at ' + t; }
    if (/ensin\?/.test(t)) return S[0]; if (/viimeksi\?/.test(t)) return S[3]; if (/1900/.test(t)) return { 'rautatie tulee': 'rautatie', 'höyrylaiva saa laiturin': 'höyrylaivan laituri', 'saha alkaa toimia': 'saha', 'kirkko valmistuu': 'kirkko' }[S[1]];
  }
  /* the museum card: the thing in the picture says what it is made of and what it was for */
  if (id === 'G3-417' && it.kind === 'cell') { const O = { pyykkilauta: ['puuta ja metallia', 'pyykin pesemiseen käsin'], 'öljylamppu': ['lasia ja metallia', 'huoneen valaisemiseen ennen sähköä'], kirjoituskone: ['metallia', 'tekstin kirjoittamiseen paperille'], 'vanha puhelin': ['puuta ja metallia', 'puhuminen toisen ihmisen kanssa'], rukki: ['puuta', 'langan tekemiseen villasta'], kahvimylly: ['puuta ja metallia', 'kahvipapujen jauhamiseen'], 'vesiämpäri': ['metallia', 'veden kantamiseen kaivosta'] }[(p.items.find((x) => /^Mikä esine/.test(x.t)) || {}).key]; if (O && /^Mistä se/.test(t)) return O[0]; if (O && /^Mihin sitä/.test(t)) return O[1]; }
  if (id === 'G3-036' && /Mitä oikeutta/.test(it.q || h)) return pick([[/kirjoittaa päättäjistä/, 'sananvapaus'], [/istua bussissa/, 'oikeus tasa-arvoon'], [/vankilaan/, 'oikeus oikeudenmukaiseen oikeudenkäyntiin'], [/työnantaja ei maksa/, 'oikeus palkkaan'], [/ei saa rukoilla/, 'uskonnonvapaus']], child);
  if (id === 'G3-201' && it.kind === 'cell') { const m = /Niistä (\d+) esittää .*? ja (\d+)/.exec(child); return String(+m[1] - +m[2]); }
  if (id === 'G3-241') { const K = /^(Mitä\?|Missä\?|Milloin\?|Kuka[^?]*\?|Miksi\?)/.exec(t); if (K && it.kind !== 'ask') return pick(UUTINEN[K[1]], child); if (/otsikko sopii/.test(it.q || h)) return pick(UUTINEN.otsikko, child.slice(0, child.indexOf('Etsi vastaukset uutisesta.'))); }
  if (id === 'G3-902' && /Mitä mainos haluaa/.test(it.q || h)) { return pick([[/takki/, 'takkeja'], [/shampoolla/, 'shampoota'], [/kengillä/, 'kenkiä'], [/juoma/, 'juomaa'], [/puhelin/, 'puhelinta']], child.slice(child.indexOf('Mainoksessa lukee:'), child.indexOf('Mitä mainos haluaa'))); }
  if (id === 'G3-894') {
    const E = T.find((x) => x.heads.includes('tulot')), S = E ? E.rows.slice(0, 3) : [], a = sum(S.map((r) => num(r[1]))), b = sum(S.map((r) => num(r[3]) || 0));
    if (E) { if (it.kind === 'cell' && /tulot yhteensä|menot yhteensä/.test(low(t))) return String(/menot yhteensä/.test(low(t)) ? b : a); if (/rahaa jää/.test(t)) return String(a - b); const m = /maksaa (\d+) euroa\. Riittääkö/.exec(t); if (m) return a - b >= +m[1] ? 'riittää' : 'ei riitä'; }
    const L = T.find((x) => x.heads.includes('jää')); if (L && it.kind === 'cell') { const r = L.rows[0], c = [...r[1].matchAll(/(\d+) €/g)].map((x) => +x[1]); return `${num(r[0]) - sum(c)} €`; }
    const m = /viikko (\d+) euroa\. Hän haluaa ostaa [^,]+, jo(?:ka|tka) maksaa?v?a?t? ?(\d+) euroa/.exec(child); if (m && it.kind === 'cell') { if (/viikkoa hänen/.test(t)) return `${m[2] / m[1]} viikkoa`; if (/neljän viikon/.test(t)) return `${4 * m[1]} euroa`; }
  }
  return undefined;
}
module.exports = { laske };

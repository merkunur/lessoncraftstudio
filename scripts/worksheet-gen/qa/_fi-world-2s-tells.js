/**
 * _fi-world-2s-tells.js: what a clever child reads off a sheet of batch fi-world-2s without knowing the subject.
 * longest: is the right one of three options the longest; TELL: the answer stands in its own item or in another task of the sheet
 * that speaks of the same thing (words are compared by their first letters, because Finnish words change at the end);
 * nyTre: the closed items of level 3 that levels 1 and 2 never ask. READ: finds that the author read one by one and that give nothing away.
 */
'use strict';
const { low } = require('./_fi-world-2s-read.js');
const STOP = new Set('ovat olla olet olen kuin mutta joka jotka jossa kun jos sitten silloin sinä sinun hänen hänet niiden niitä sitä siitä sille siihen siinä mitä mikä missä mistä mihin miten miksi milloin montako kuinka vain myös enää aina enemmän vähän yksi kaksi kolme neljä viisi toinen yhtä koko ennen jälkeen kanssa sekä eikä ettei että voit voiko voi saat teet tekee tulee menee kaikki moni ihan aivan yhteensä monta'.split(' '));
const st = (s) => (low(s).replace(/#.*/, '').match(/[a-zäöå’-]{3,}/g) || []).filter((w) => w.length > 3 && !STOP.has(w)).map((w) => w.slice(0, w.length > 7 ? 6 : w.length > 5 ? 5 : 4));
const has = (S, K) => K.length > 0 && K.every((w) => S.some((x) => x === w || x.startsWith(w) || w.startsWith(x)));
function TELL(p, it) {
  if (it.multi || !it.key || /^(oma .*|kyllä|ei|oikein|väärin|[−-]?\d+( (cm|min|dl|kpl|h|tuntia|litraa|°C))?|[A-Fa-f])$/.test(it.key) || !['ask', 'letters', 'gap', 'fill', 'sort'].includes(it.kind)) return null;
  const W = it.opts.filter((o) => !o.right).map((o) => st(o.w)), all = st(it.key), k = all.filter((w) => !W.some((x) => x.includes(w))), q = st(it.t || ''); if (!k.length) return null;
  const only = (T) => has(T, k) && !W.some((w) => has(T, w.filter((x) => !all.includes(x))));
  if (only(q)) return 'OWN ' + it.kind + ': ' + it.t + ' => ' + it.key;
  if (it.kind === 'sort') return null;
  for (const o of p.items) {
    if (o === it || (o.part === it.part && it.kind !== 'ask')) continue;
    const T = o.multi ? o.opts.map((z) => z.w).join(' ¶ ') : (o.t || '') + (['tf', 'ask', 'match'].includes(o.kind) ? ' ' + o.key : ''), S = st(T);
    const sh = q.filter((w) => S.includes(w) && !k.includes(w)); if (only(S) && sh.length >= (it.opts.length ? 1 : 2)) return 'SHEET ' + it.kind + ': ' + it.t + ' => ' + it.key + '  <<  ' + o.kind + ': ' + T;
  }
  return null;
}
const longest = (it) => { const r = it.opts.find((o) => o.right); return !!r && r.w.length > Math.max(...it.opts.filter((o) => !o.right).map((o) => o.w.length)); };
const lukket = (p) => p.items.filter((it) => !/^(oma .*|oma|)$/.test(it.key) || it.multi).flatMap((it) => (it.multi ? it.opts.map((o) => o.w) : [(it.t || it.h + (it.pic || it.key)) + (it.kind === 'match' ? '|' + it.key : '')])).map(low);
const nyTre = (three, seen) => { const c = lukket(three); return [c.filter((x) => !seen.has(x)).length, c.length]; };
const READ = {
  'G3-712': /=> pensaskerros/, 'G2-045': /poronhoitajalle/, 'G2-133': /=> (flunssa|vesirokko|vatsatauti|silmätulehdus)/, 'G2-904': /=> (terveydenhoitaja|lääkäri|hammaslääkäri)$|=> terveydenhoitaja /, 'G2-809': /=> Hän on surullinen/, 'G3-026': /=> Utsjoella/,
  'G2-596': /(Kumpi sulaa ensin|Mitä se on nyt)/, 'G2-691': /Mitä astiaan jää/, 'G2-071': /=> pohjoistuuli/, 'G2-700': /Mistä kohdasta/, 'G2-682': /ilma jää ___/, 'G2-903': /Mitä tämä krassi on saanut/, 'G2-600': /Siitä kasvaa puu/,
};
const tells = (p) => p.items.map((it) => TELL(p, it)).filter((x) => x && !(READ[p.id] && READ[p.id].test(x)));
module.exports = { TELL, longest, lukket, nyTre, tells, READ };

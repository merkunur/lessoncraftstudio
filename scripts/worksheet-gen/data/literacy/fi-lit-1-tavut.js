/**
 * fi-lit-1-tavut.js: Finnish syllables for the 1. luokka pages of Batch fi-lit-1 (Daily Teaching System, 2026-12-24).
 * tavut(word) → ['kis', 'sa'] by the rules of Kielitoimiston ohjepankki (Tavutus), the same rules as scripts/readers/gate.fi.js (R1-R6);
 * qa/verify-fi-lit-1.js compares every printed word with that parser. SAUMA holds what no rule can see: the seam of a compound (|)
 * and a boundary the spelling hides (.). Kept here so that a printed page does not change when the word list of the readers grows.
 */
'use strict';
const V = 'aeiouyäöå', isV = (c) => !!c && V.includes(c);
const DIPH = new Set(['ai', 'ei', 'oi', 'ui', 'yi', 'äi', 'öi', 'au', 'eu', 'iu', 'ou', 'ey', 'iy', 'äy', 'öy', 'ie', 'uo', 'yö']), FIRST = new Set(['ie', 'uo', 'yö']);
const SAUMA = {};
for (const e of ('lumi|ukko ilma|pallo sateen|varjo kilpi|konna sateen|kaari lohi|käärme lento|kone leppä|kerttu polku|pyörä joulu|kuusi hammas|harja meri|tähti liuku|mäki palo|mies muste|kala kaivin|kone '
  + 'lumi|ukon lumi|ukkoa paperi|vene paperi|veneen paperi|venettä kirja|hylly pallo|pelin lumi|pallo lumi|pallon kevät|juhla kevät|juhlan lyijy|kynä kana|muna kala|keitto tieto|kirja joulu|kortti joulu|kortin '
  + 'posti|laatikko koti|avain sade|takki kumi|saappaat uima|puku ruoka|kauppa leikki|kenttä jalka|pallo jalka|palloa koulu|laukku lukko|pyörä maa|pallo vesi|pullo vesi|meloni juna|rata pesä|puu talvi|uni talvi|unta '
  + 'syntymä|päivä syntymä|päivän syntymä|päivää liikenne|valo kirja|kauppa hiekka|laatikko hiekka|kakku mustikka|piirakka kissan|pentu koiran|pentu lapin|pöllö luku|hetki luku|kirja äiti|en|päivä hinta|lappu '
  + 'linnun|pesä linnun|pönttö lintu|lauta puu|kiipeily auton|rengas avain|nauha maito|lasi kahvi|kuppi hillo|purkki neulas|pesä kävyn|siemen kävyn|siemeniä päivä|koti päivä|kodissa itse|palvelu polku|pyörästä polku|pyörät jalka|pallosta lumi|ukosta omena|puuroa uima|lasit satu|kirja yö|paita käpy|lehmä talvi|lomaa retki|lista ostos|lista uima|kassi juhla|lista').split(' ')) SAUMA[e.replace(/[|.]/g, '')] = e;
function osa(p) {
  const end = (i, first) => {
    const two = p.slice(i, i + 2);
    if (!isV(p[i + 1])) return i + 1;
    if (two[0] === two[1]) return i + 2;
    if (!DIPH.has(two) || (FIRST.has(two) && !first)) return i + 1;
    if (!first && /[uy]/.test(two[1])) { let j = i + 2; while (j < p.length && !isV(p[j])) j++; const run = p.slice(i + 2, j); if (isV(p[i + 2]) || (j === p.length ? run.length > 0 : run.length > 1)) return i + 1; }
    return i + 2;
  };
  const cuts = []; let i = 0, first = true; while (i < p.length && !isV(p[i])) i++; if (i === p.length) return [p];
  while (i < p.length) { const e = end(i, first); first = false; if (e >= p.length) break; if (isV(p[e])) { cuts.push(e); i = e; continue; } let j = e; while (j < p.length && !isV(p[j])) j++; if (j === p.length) break; cuts.push(j - 1); i = j; }
  const out = []; let from = 0; for (const c of [...cuts, p.length]) { out.push(p.slice(from, c)); from = c; } return out;
}
/** the syllables of a word in lower case letters */
const tavut = (w) => (SAUMA[w] || w).split(/[|.]/).flatMap(osa);
/** a word or a whole text with syllable hyphens; the capital letters and the marks stay where they are */
const viivat = (s) => String(s).replace(/[A-Za-zÄÖÅäöåšž]+/g, (w) => { let i = 0; return tavut(w.toLowerCase()).map((t) => { const x = w.slice(i, i + t.length); i += t.length; return x; }).join('-'); });
/* what a word asks of its reader: the codes and stages (vaiheet) of scripts/readers/scope.fi.js */
const KIRJAIN = {}; ['aius', 'ole', 'nm', 'tr', 'äk', 'pv', 'hj', 'yöd'].forEach((l, i) => [...l].forEach((c) => { KIRJAIN[c] = i + 1; }));
const DIP = { i: ['ai', 4], u: ['au', 6], e: ['ie', 7], o: ['ie', 7], y: ['äy', 8], ö: ['yö', 8] };
const SANOINA = { on: 2, ja: 2, ei: 3, 'hän': 4 };
/** [[code, stage] …]: 'kissa' → k 5, ss 9 …; codes: kirjain, umpi, pitkä, dift, ll, kk, kolme, hiatus, nk, neljä, vieras, yhtymä, yhdys */
function tarve(w) {
  if (SANOINA[w]) return [['sana', SANOINA[w]]];
  const parts = (SAUMA[w] || w).split('|'), out = []; let n = 0;
  for (const part of parts) {
    const t = part.split('.').flatMap(osa); n += t.length;
    t.forEach((s, k) => {
      const m = /^([^aeiouyäöå]*)([aeiouyäöå]+)([^aeiouyäöå]*)$/.exec(s), next = t[k + 1] || ''; if (!m) { out.push(['vieras', 99]); return; }
      [...s].forEach((c, i) => { if (c === 'g' && i === 0 && k && t[k - 1].endsWith('n')) return; out.push(KIRJAIN[c] ? ['kirjain', KIRJAIN[c]] : ['vieras', 15]); });
      const [, on, nu, co] = m; if (on.length > 1) out.push(['yhtymä', 16]); if (co) out.push(['umpi', 3]); if (co.length > 1) out.push(['yhtymä', 16]);
      if (nu.length === 2) out.push(nu[0] === nu[1] ? ['pitkä', 2] : ['dift', DIP[nu[1]][1]]);
      if (!co && next && isV(next[0])) out.push(['hiatus', 12]);
      const last = co[co.length - 1]; if (co && next && last === next[0]) out.push('kpt'.includes(last) ? ['kk', 10] : ['ll', 9]);
      if (co && next && last === 'n' && 'kg'.includes(next[0]) || /n[kg]$/.test(co)) out.push(['nk', 13]);
    });
  }
  if (parts.length > 1) out.push(['yhdys', 17]);
  out.push(n <= 2 ? ['kaksi', 1] : n === 3 ? ['kolme', 11] : n === 4 ? ['neljä', 14] : ['pitkä sana', 17]);
  return out;
}
const vaihe = (w) => Math.max(...tarve(w.toLowerCase()).map((x) => x[1]));
/** can a child who knows the stages up to n, and the skills in `lisa` besides, read the word? */
const osaa = (w, n, lisa = []) => tarve(w.toLowerCase()).every(([c, s]) => s <= n || lisa.includes(c));
module.exports = { tavut, viivat, SAUMA, tarve, vaihe, osaa };

/**
 * _fi-world-3s-kierros.js: the patterns of the native review of batch fi-world-3s (2026-12-25), each a check over a page or over the five copies
 * of a type. Used by verify-fi-world-3s.js, which also holds the poison of each.
 *   sivu(p, ins)      one page: kyllä / ei is circled; the comma before "ennen kuin" and before "ja" between two clauses; a chart or a table that
 *                     is read is asked about; the line under the title promises only what a task asks; a date has one reading only
 *   tyyppi(id, P)     P[level] = the five copies: no task holds the same things on all five; level 3 asks no question of levels 1 and 2 again
 */
'use strict';
const { low, norm } = require('./_fi-world-3s-read.js');
/** verbs of the batch that have a subject of their own when they stand after "ja" + noun (or pronoun) */
const VERBI = require('./_fi-world-3s-verbit.js');
const isV = (w) => VERBI.has(w);
/** "Lautanen pyörii ja ruoka lämpenee": a verb before ja, then up to three words that are no verb, then a verb of its own, no comma */
function pilkku(t) {
  const out = [];
  for (const s of norm(t).split(/(?<=[.!?”:])\s|\s¶\s|\s·\s/)) {
    for (const m of s.matchAll(/([^\s,;–]+) ennen kuin/g)) if (!/^(jo|vähän|juuri|heti|päivää|viikkoa|tuntia)$/i.test(m[1])) out.push(m[0]);
    const W = s.replace(/[”"()]/g, '').split(' ');
    W.forEach((w, i) => { if (w !== 'ja' || i < 2 || /[,;:–]$/.test(W[i - 1])) return;
      let a = i - 1, v1 = false; for (; a >= 0 && !/[,;:]$/.test(W[a]); a--) if (isV(low(W[a]))) { v1 = true; break; }
      if (!v1) return; let z = i - 1; while (z > 0 && !/[,;:]$/.test(W[z - 1])) z--; if (SIVU.test(low(W[z])) || SIVU.test(low(W[i + 1] || ''))) return; const nx = W.slice(i + 1, i + 5).map((x) => low(x).replace(/[.!?,]+$/, '')); if (!nx.length || isV(nx[0])) return;
      const k = nx.findIndex(isV); if (k < 1) return; if (/[,;]/.test(W.slice(i + 1, i + 1 + k).join(' '))) return;
      /* the word right before the verb is its subject only in the nominative */
      if (!subj(nx.slice(0, k))) return; out.push(W.slice(Math.max(0, i - 4), i + k + 2).join(' ')); });
  }
  return [...new Set(out)];
}
/** two subordinate clauses that hang on the same main clause ("kun …  ja …", "mistä … ja mihin …") take no comma */
const SIVU = /^(kun|koska|jos|että|jotta|vaikka|joka|jota|jotka|joita|jolla|joilla|jossa|jonka|joiden|mitä|mikä|mihin|mistä|missä|miksi|miten|kuka|kuinka|milloin|kumpi|kumpaa|montako|miltä)$/;
const PRON = new Set(['minä', 'sinä', 'hän', 'me', 'te', 'he', 'se', 'ne', 'tämä', 'joku', 'kaikki', 'moni']);
const subj = (L) => { const w = L[L.length - 1]; return L.some((x) => PRON.has(x)) || !/(ssa|ssä|sta|stä|lla|llä|lta|ltä|lle|ksi|tta|ttä|an|än|en|in|on|un|yn|ön|ia|iä|ja|jä|oa|ua|ea|eä|yä|öä|aa|ää|ta|tä|sti|vasta|taas|sitten|silti|myös|ei|heti|pois)$/.test(w); };
const KAAVIO = /kaavio|taulukko|taulukos|kaavaa|tilasto|pylvä|nauha|laske|kartta|kartan|kartal/i;
/** a promise of the line under the title and what has to stand on the sheet for it */
const LUPAUS = [[/[Yy]hdistä/, (p) => p.parts.some((x) => x.kind === 'match'), 'yhdistä'], [/[Nn]umeroi/, (p) => p.parts.some((x) => ['steps', 'order', 'letters'].includes(x.kind)) || p.items.some((x) => x.kind === 'cell'), 'numeroi'], [/[Rr]astita/, (p) => p.items.some((x) => x.opts.length && !x.ring) || p.parts.some((x) => ['ark', 'pick', 'choose', 'check'].includes(x.kind)), 'rastita'],
  [/[Yy]mpyröi/, (p) => p.items.some((x) => x.ring), 'ympyröi'], [/[Pp]iirrä|[Vv]äritä/, (p) => p.parts.some((x) => x.kind === 'draw' || /[Pp]iirrä|[Vv]äritä|[Ss]uunnittele/.test(x.h)), 'piirrä'], [/[Ss]elitä|[Pp]erustele/, (p) => p.parts.some((x) => x.kind === 'write'), 'selitä'],
  [/[Ll]aske/, (p) => p.items.some((x) => /\d/.test(x.key) || /^(yksi|kaksi|kolme|neljä|viisi|kuusi)/.test(x.key)) || p.parts.some((x) => /[Ll]aske|[Mm]ontako|[Pp]aljonko|[Kk]uinka/.test(x.h)), 'laske'], [/kaavio|taulukko|taulukos/i, (p) => p.parts.some((x, i) => x.kind === 'art' && p.html.includes('data-w1-big="staaf"')) || p.tables.length > 0, 'kaavio'],
  [/[Tt]äydennä|[Kk]irjoita|[Nn]imeä/, (p) => p.items.some((x) => !x.opts.length) || p.parts.some((x) => ['write', 'fill'].includes(x.kind)) || p.tables.length > 0, 'kirjoita']];
function sivu(p, ins) {
  const f = [], bad = (m) => f.push(m); p.items.forEach((it) => { it.ring = !!(it.el && p.$(it.el).attr('data-fi3s-ring')); });
  for (const it of p.items) if (it.opts.length === 2 && it.opts.map((o) => o.w).sort().join() === 'ei,kyllä' && !it.ring) bad('kyllä or ei has a box to tick: ' + it.h);
  if (p.items.some((x) => x.ring) && !/[Yy]mpyröi/.test(ins)) bad('the line under the title does not say that kyllä or ei is circled');
  const seen = new Set(); for (const e of p.$('#c .s1-sent, #c .l2-head, #c .c3-optw, #c .w1-read div, #c .s1-word, #c .w1-cap').get().map(p.tx).concat(Object.values(p.T).flatMap((x) => x.split('\n')))) for (const x of pilkku(e)) if (!seen.has(x)) { seen.add(x); bad('no comma between two clauses: ' + x); }
  const kuva = p.html.includes('data-w1-big="staaf"'), kysyy = p.items.some((x) => ['cell', 'fill', 'letters'].includes(x.kind)) || p.parts.some((x) => KAAVIO.test(x.h) && !/^(Näin|Saimaannorppien|Suomen vuoden)/.test(x.h)) || p.items.some((x) => KAAVIO.test(x.t));
  if (kuva && !kysyy) bad('nobody asks about the chart'); if (p.parts.some((x) => /^Korjaa yksi väärä/.test(x.h)) && !p.items.some((x) => x.key === 'väärin')) bad('no wrong statement to put right');
  for (const [re, on, w] of LUPAUS) if (re.test(ins) && !on(p)) bad('the line under the title promises what no task asks: ' + w);
  paivat(p).forEach(bad); return f;
}
/** a date without a year, seen from "Tänään on": its nearer reading is at most 70 days away, the other one at least three times as far */
const VUOSI = (d, m) => [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].slice(0, m - 1).reduce((a, b) => a + b, 0) + d;
function paivat(p) {
  const m = /Tänään on (\d+)\.(\d+)\./.exec(p.child); if (!m) return []; const t = VUOSI(+m[1], +m[2]), out = [];
  for (const x of p.child.matchAll(/(\d{1,2})\.(\d{1,2})\./g)) { const d = Math.abs(VUOSI(+x[1], +x[2]) - t), a = Math.min(d, 365 - d); if (a > 80) out.push(`the date ${x[0]} may be past or to come (today ${m[1]}.${m[2]}.)`); }
  return out;
}
const JOUKKO = new Set(['match', 'steps', 'order', 'letters', 'sort', 'fill', 'pick', 'ark', 'ask', 'table', 'text']);
/** LUPA: tasks that are the same on purpose, each with its reason */
const LUPA = require('./_fi-world-3s-samat.js');
function tyyppi(id, P) {
  const f = [];
  for (const lv of [1, 2, 3]) { const five = P[lv]; if (!five || five.length < 5) continue; const n = Math.min(...five.map((p) => p.parts.length));
    const sets = five.map((p) => { const by = {}; p.parts.forEach((x, i) => { if (!JOUKKO.has(x.kind)) return; const L = p.items.filter((it) => it.part === i && it.key !== '' && !/^(oma|oppilaan)/.test(it.key)).map((it) => (['steps', 'order'].includes(x.kind) ? it.q : it.q + '>' + (x.kind === 'letters' || /^[A-H]$/.test(it.key) ? '' : it.key))).sort().join(' / '); const k = x.kind; (by[k] = by[k] || []).push([x.h, L]); }); return by; });
    void n; for (const k of Object.keys(sets[0])) sets[0][k].forEach(([h, L], j) => { if (!L) return; if (sets.every((s) => s[k] && s[k][j] && s[k][j][1] === L) && !(LUPA[id] || []).includes(`${lv}|${k}`)) f.push(`level ${lv}: the same ${k} on all five copies: ${h} (${L.slice(0, 70)})`); }); }
  const old = new Map(), kys = (p) => p.items.filter((it) => it.kind === 'ask' && !it.multi).map((it) => low(it.t || it.h)).concat(p.parts.filter((x) => x.kind === 'write').map((x) => low(x.h)));
  for (const lv of [1, 2]) for (const p of P[lv] || []) kys(p).forEach((q) => old.set(q, lv)); for (const [i, p] of (P[3] || []).entries()) for (const q of kys(p)) if (old.has(q)) f.push(`level 3 copy ${i + 1} asks a question of level ${old.get(q)} again: ${q}`);
  return f;
}
module.exports = { sivu, tyyppi, pilkku, paivat };

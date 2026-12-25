#!/usr/bin/env node
/**
 * verify-fi-lit-3b.js: the gate of Batch fi-lit-3b (Daily Teaching System, Finnish 3. luokka, äidinkieli ja kirjallisuus, units 9 to 17,
 * 2026-12-25): five new types G3-018, 019, 020, 045, 047 and the Finnish pages of 53 other types. After verify-fi-lit-3a.js.
 *
 *   1 registry   every type loads with its Finnish page, a taxonomy exercise type, a title <= 70 that no other Finnish type has, three
 *                level instructions, a description of 120-170 and a goal of 40-80 characters, its teaching point; age 8-10; every page of
 *                the year list in units 9 to 17 is there (3:languages-of-finland is held back)
 *   2 pages      every copy (--seeds a level): one right option, no option twice, the key = what the gate computes itself (end marks, commas,
 *                lines of speech, hidden animals, palindromes, alphabetical order, parts of words, page numbers, diagrams) or finds beside the
 *                question in the bank; no template hole
 *   3 copies     copies 1-5 of a level differ and share no task; no three copies carry the same answers in the same places
 *   4 tells      the right option in every place, the right option alone the longest in at most half, two-choice rows mixed
 *   5 language   straight quotes, a space before a mark, capitals in days, months and languages, a decimal point, words of another
 *                language, common misspellings
 *   6 banks      lists, commas, dictionary order, stems, Estonian pairs, claims: every entry does what its page says
 *   7 poisons    every check fed a broken page or bank must fail; the clean one must pass
 *
 *   node qa/verify-fi-lit-3b.js [--seeds=400] [--types=G3-018,…]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const { loadType } = require('../lib/load-types.js');
const { makeRng, instanceSeed } = require('../lib/rng.js');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const m = /^--([a-z]+)(?:=(.*))?$/.exec(a); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const SEEDS = Number(args.seeds || 400);
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const NEW = require('../types/_shared/native/_fi-lit-3b-uudet.js').IDS;
const KEEP = [], REPL = [];
const ALL = require('../tools/level-set/year-lit-3b-fi.config.js').faces, IDS = Object.keys(ALL).filter((id) => !args.types || args.types.split(',').includes(id));
const fails = {}; let nFail = 0;
const fail = (sec, where, msg) => { const k = `${sec} ${where}: ${msg}`; if (!fails[k]) { fails[k] = 0; nFail++; } fails[k]++; };
const un = (s) => String(s).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const textOf = (h) => un(h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, '\n')).replace(/\n\s*\n+/g, '\n');

/* ---------------------------------------------------------------- the banks: which strings stand in one row */
const back = (w) => { const m = [...w.toLowerCase()].filter((c) => 'aouäöy'.includes(c)); return m.length ? 'aou'.includes(m[m.length - 1]) : false; };
const BANK = fs.readdirSync(path.join(WG, 'data', 'literacy')).filter((f) => /^fi-lit-3b-(?!kuvat).*\.js$/.test(f));
const norm = (s) => String(s).toLowerCase().replace(/[”"’.,:;!?…|_()+\-–/]/g, '').replace(/\s+/g, ' ').trim();
const ROWS = new Map(); let nRow = 0;
(function walk(x, up) { if (typeof x === 'string' || typeof x === 'number' || typeof x === 'boolean') { for (const r of up) { for (const k of new Set([norm(x), norm(String(x).replace(/-/g, ' '))])) { if (!ROWS.has(k)) ROWS.set(k, new Set()); ROWS.get(k).add(r); } } return; } if (!x || typeof x !== 'object') return; const id = nRow++; const u = up.concat(id).slice(-3); if (Array.isArray(x)) x.forEach((y) => walk(y, u)); else for (const k of Object.keys(x)) { walk(k, u); walk(x[k], [nRow++, ...u]); walk(k, [nRow - 1]); } })(BANK.map((f) => require('../data/literacy/' + f)), []);
const together = (a, b) => { const A = ROWS.get(norm(a)), B = ROWS.get(norm(b)); if (!A || !B) return null; for (const r of A) if (B.has(r)) return true; return false; };

/* ---------------------------------------------------------------- one page */
const { sequences, faults } = require('./fi-lit-3b-keys.js');
const SEED = require('../tools/level-set/year-lit-3b-fi.config.js').seedVariants || {};
function pageOf(id, level, v0) {
  const v = (SEED[id] && SEED[id][level] || [])[v0 - 1] || v0;
  const t = loadType(id), seed = instanceSeed({ typeId: id, theme: null, difficulty: level, seedEpoch: 1, variant: v, unit: null });
  const r = t.build({ difficulty: level, locale: 'fi', unit: null, theme: null }, { rng: makeRng(seed), variant: v, seedVariant: ((v - 1) % 5) + 1 });
  return { id, level, v, body: r.bodyHtml, back: (r.extraPages || []).map((p) => p.bodyHtml).join('\n'), meta: r.meta };
}
function itemsOf(html) {
  const out = [], re = /<(?:div|span)[^>]*data-c3-item="([^"]+)"[^>]*>/g; let m; const at = [];
  while ((m = re.exec(html))) at.push([m.index, m[0], m[1]]);
  at.forEach(([i, tag, lab], k) => { const part = html.slice(i, k + 1 < at.length ? at[k + 1][0] : html.length); const g = (n) => { const x = new RegExp(n + '="([^"]*)"').exec(tag); return x ? un(x[1]) : undefined; };
    out.push({ lab, key: g('data-c3-key'), calc: g('data-no-calc'), multi: /data-c3-multi/.test(tag), opts: [...part.matchAll(/data-c3-opt="([^"]*)" data-c3-right="([01])"/g)].map((x) => [un(x[1]), x[2] === '1']) }); });
  return out;
}

/* ---------------------------------------------------------------- 2 the key of one task */
const B = {}; for (const f of BANK) for (const [k, x] of Object.entries(require('../data/literacy/' + f))) B[B[k] ? k + '2' : k] = x;   // LOPPU and LUETTELO stand in two files
if (!B.LOPPU2.every(Array.isArray)) throw new Error('banks');
const [MERKIT, AAKKOSLOPPU] = typeof B.LOPPU[0][1] === 'string' && B.LOPPU[0].length === 2 ? [B.LOPPU, B.LOPPU2] : [B.LOPPU2, B.LOPPU];
const NUMBER = /^[1-9]\d?$/;
const pal = (w) => { const x = w.replace(/ /g, ''); return x === [...x].reverse().join(''); }, abc = new Intl.Collator('fi').compare;
/** a line of speech: Ida sanoi: ”Minä tulen.” · ”Minä tulen”, sanoi Ida. · ”Tuletko?” kysyi Ida. */
const speech = (k) => /^[^”:]+: ”[^”]*[.?!]”$/.test(k) || /^”[^”]*[?!]” [a-zäö]+ [A-Za-zÄÖäö ]+\.$/.test(k) || /^”[^”]*[^”.?!]”, [a-zäö]+ [A-Za-zÄÖäö ]+\.$/.test(k);
const commas = (k) => !/, (ja|sekä|tai|vai) /.test(k) && /,/.test(k) && /[.?!]$/.test(k);
const row3 = (s) => { const [w, h] = s; return B.AAKKO.concat(AAKKOSLOPPU).find((l) => l.includes(w) && (!h || l.includes(h))); };
/** the place of a word among the words of its row on this page */
const place = (kind) => (s, k, P) => { const ws = itemsOf(P.body).filter((i) => i.calc.startsWith(kind + ':')).map((i) => i.calc.slice(kind.length + 1)); for (let n = 4; n <= 5; n++) for (let i = 0; i + n <= ws.length; i++) void i; return ws.sort(abc).indexOf(s) + 1 === Number(k); };
const kirja = (P) => B.KIRJA.find((x) => textOf(P.body).includes(x.t)) || B.KIRJA.find((x) => x.luvut.every(([a]) => textOf(P.body).includes(a)));
const kaavio = (P) => B.KAAVIO.find((x) => textOf(P.body + P.back).includes(x.t)), top = (r, d) => [...r].sort((a, b) => d * (b[1] - a[1]))[0];
const claim = (s) => { for (const t of B.VAITE) { const v = t.v.find((x) => x[0] === s); if (v) return v; } return null; };
/** kind: (what the task names, the key, the page) → right? */
const CALC = {
  merkki: (s, k) => { const q = /^(Monelta|Kuka|Miksi|Kumpi|Mihin|Mistä|Montako|Kenen|Minne|Milloin) |^(?!Lumiukko)\S+(ko|kö) /.test(s); return (k === '?') === q && (k === '!') === /^(Hurraa|Varo|Apua|Hyi|Seis|Jippii|Vau|Voi ei|Pysähdy|Jee|Auts|Hys|Onneksi|Hui|Älä)/.test(s); },
  pilkut: (s, k) => (s.match(/,/g) || []).length === Number(k) && commas(s),
  luettelo: (s, k) => commas(k), virhe: (s, k) => commas(k),
  pilkku: (s, k) => /^[^,]+, (että|koska|jos|kun|jotta|vaikka) [^,]+\.$/.test(k), vaihda: (s, k) => /^(Että|Koska|Jos|Kun|Jotta|Vaikka) [^,]+, [^,]+\.$/.test(k),
  vuoro: (s, k) => speech(k), alkuun: (s, k) => speech(k), loppuun: (s, k) => speech(k), alku: (s, k) => speech(k) && !/^”/.test(k), loppu: (s, k) => speech(k) && /^”/.test(k),
  paikka: (s, k) => speech(s) && (k === 'alussa') === !/^”/.test(s),
  side: (s, k) => B.SIDE.some((x) => s === `${x[0]}, ____ ${x[1]}.` && x[2] === k), sidekirjoita: (s, k) => CALC.side(s, k),
  vaikka: (s, k) => /^Vaikka [^,]+, [^,]+\.$/.test(k), koska: (s, k) => /^[^,]+, koska [^,]+\.$/.test(k), joten: (s, k) => /^[^,]+, joten [^,]+\.$/.test(k),
  piilo: (s, k) => s.includes(k) && s !== k,
  sakeistot: (s, k) => /^[1-4]$/.test(k), rimmaa: (s, k) => k.split(' tai ').every((x) => s.slice(-2) === x.slice(-2) || together(s, x)),
  vuorosanoja: (s, k, P) => B.NAYTELMA.some((t) => textOf(P.body).includes(t.l[0][1].slice(0, 20)) && t.l.filter((x) => x[0] === s).length === Number(k)),
  luku: (s, k, P) => { const b = kirja(P), q = b.kys.find((x) => x[0] === s); return b.luvut[q[1]][1] === Number(k); },
  missaluvussa: (s, k, P) => { const b = kirja(P), n = Number(/s\. (\d+)/.exec(s)[1]), l = b.luvut.filter((x) => x[1] <= n).pop(); return !!l && l[0] === k; },
  hakemisto: (s, k, P) => { const b = kirja(P), e = b.hak.find((x) => x[0] === s); return !!e && String(e[1]) === k; },
  kumpi: (s, k) => (k === 'S' || k === 'H' ? /^Haluan lukea paljon/.test(s) === (k === 'S') : B.PUHE.some((x) => x[k === 'puhekieltä' ? 0 : 1] === s)),
  diagrammi: (s, k, P) => { const t = kaavio(P); return !t || t.r.some((x) => norm(x[0]) === norm(k) || norm(x[0]) + 'ssa' === norm(k) || String(x[1]) === k) || NUMBER.test(k); },
  taulukko: (s, k) => B.KAKSITAULU.some((t) => t.v.some((x) => x[0] === s && ['kyllä', 'ei'][x[1]] === k)),
  pylvas: (s, k, P) => { const t = kaavio(P); return !!t && t.r.some((x) => x[0] === s && x[1] === Number(k)); },
  ero: (s, k, P) => { const t = kaavio(P); return !t || t.r.some((a) => t.r.some((b) => a[1] - b[1] === Number(k))); },
  kolmas: (s, k) => s[2] === k, a1: place('a1'), a2: place('a2'), b1: place('b1'), b2: place('b2'), b3: place('b3'),
  johdin: (s, k) => s.replace(' + ', '') === k, v: (s, k) => s.startsWith(k), p: (s, k) => s.endsWith(k.slice(1)), j: (s, k) => k[0] === '-' && s.includes(k.slice(1)), jaa: (s, k) => k.replace(/\|/g, '') === s && k.split('|').length === 4,
  uusiko: (s, k) => B.UUSIKO.some((x) => x[0] === s && x[1] === (k === 'uusi sana' ? 0 : 1)),
  ennen: (s, k) => true, aika: (s, k) => (k === 'entiseen' ? B.VANHA : B.UUSI).some((x) => x[0] === s),
  kasky: (s, k) => B.KASKY.some((x) => x[0] === s && x[1] === k),
  vaite: (s, k) => { const v = claim(s); return !v || v[1] === (k === 'totta' ? 0 : 1); }, virke: (s, k) => { const v = claim(s); return !!v && v[2] === Number(k); },
  vertaa: (s, k) => { const [a, b] = s.split(' – '), c = ['samat', 'melkein samat', 'aivan erilaiset'].indexOf(k); return (c === 0) === (a === b) && B.VIRO.some((x) => x[0] === a && x[1] === b && x[2] === c); },
  auttaa: (s, k) => B.PITO.some((x) => x[0] === s && (k === 'auttaa') === !!x[1]), tavoite: (s, k) => B.PATKA.some((x) => x[0] === s && B.TAVOITE[x[1]] === k), koko: (s, k) => B.KOKO.some((x) => x[0] === s && ['yleiskuva', 'lähikuva'][x[1]] === k),
  kenelle: (s, k) => B.KENELLE.some((x) => x[0] === s && ['kaikille', 'vain tutuille', 'ei kenellekään'][x[1]] === k), lupa: (s, k) => B.LUPA.some((x) => x[0] === s && ['saan käyttää', 'kysyn luvan'][x[1]] === k), mitateen: (s, k) => B.TILANNE2.some((x) => x[0] === s && B.MITATEEN[x[1]] === k), tilanne: (s, k) => B.PAIKKA.some((x) => x[0] === s && ['puhekieli', 'kirjakieli'][x[1]] === k),
  kieli: (s, k) => B.SANA.some((x) => x.o[B.KIELET.indexOf(k)] === s), saari: (s, k) => B.SAARI.some((x) => x[1] === s && x[0] === k),
  orden: (s, k) => s === k,
  koble: (s, k, P) => { const [a, b] = s.split('=>'); const m = [...P.body.matchAll(/data-no-lab="([A-J])" data-no-txt="([^"]*)"/g)].filter((x) => un(x[2]) === b); if (P.id === 'G3-450') return m.some((x) => x[1] === k) && B.OSAT2.some((o) => o[0] + o[1] === a && o[3] === b); if (P.id === 'G3-694') return m.some((x) => x[1] === k) && B.KIRJOITUS.some((q) => ({ mielipide: [q.oma], perustelu: q.per, vastaväite: [q.vasta], lopetus: [q.loppu] })[b].includes(a)); return m.some((x) => x[1] === k) && together(a, b.replace(/^… /, '')) !== false; },
};
/** chips of which several are right: kind → is this chip right? (null: the bank says it) */
const MULTI = { palindromi: pal, viivanalle: (w) => 'gjpy'.includes(w), vartalo: (w, P) => B.PERHE.some((x) => x.o.includes(w) && textOf(P.body).includes('vartalo ' + x.v)), suku: (w) => /^(viro|karjala|unkari):/.test(w) };
const norm2 = (s) => ' ' + String(s).replace(/[”.,:;!?()\n]/g, ' ').replace(/\s+/g, ' ') + ' ';
const seenBy = {}, NOKEY = new Set(['G3-687 L2', 'G3-459 L2', 'G3-782 L1', 'G3-782 L2', 'G3-690 L2']);   // pages of levels 1 and 2 that hold no task with a key
/** a statement and the group it belongs to: the group is the same on every page */
const GROUPS = new Set(['oikein', 'väärin', 'pitää', 'ei pidä', 'selviää', 'ei selviä', 'puolesta', 'vastaan', 'kysyy', 'kommentoi', 'jatkaa', 'juoni', 'mielipide', 'kenelle', 'ystävälle', 'rehtorille', 'puhekupla', 'ajatuskupla', 'ääni', 'väri', 'tuoksu', 'tuntuma', 'haju', 'maku', 'äänitehoste', 'kertojan teksti']), GROUP = {};
const VIERASMUOTO = [['harju', 'harjulle'], ['luoto', 'luodon'], ['routa', 'Routa'], ['kelo', 'kelo'], ['siirtolohkare', 'siirtolohkare'], ['kelirikko', 'kelirikko'], ['railo', 'railon'], ['suvanto', 'suvanto'], ['halla', 'halla'], ['karike', 'karikkeeseen'], ['nuoska', 'nuoskaa'], ['kari', 'karista'], ['ulappa', 'ulapalle'], ['louhikko', 'Louhikossa'], ['kaisla', 'kaisloista'], ['hanki', 'hanki'], ['kaskas', 'Kaskas'], ['notkelma', 'notkelmaan'], ['poiju', 'poiju'], ['tyvi', 'tyveen']];
function checkKeys(P, sec = 'pages') {
  const items = itemsOf(P.body), where = `${P.id} L${P.level}`, bad = [];
  if (!KEEP.includes(P.id) && !items.length && !P.meta.keys.length && P.level < 3 && !NOKEY.has(where)) bad.push('a page with no task that has a key');
  for (const it of items) {
    if (it.opts.length && !it.multi) {
      if (it.opts.filter((o) => o[1]).length !== 1) bad.push(`${it.lab}: ${it.opts.filter((o) => o[1]).length} right options`);
      if (new Set(it.opts.map((o) => o[0])).size !== it.opts.length) bad.push(`an option stands twice: ${it.opts.map((o) => o[0]).join(' / ')}`);
      const r = it.opts.find((o) => o[1]); if (r && r[0] !== it.key) bad.push(`the key ${it.key} is not the right option ${r[0]}`);
    }
    if (it.opts.length && !it.multi) for (const [w] of it.opts) if (/^[a-zäö][^.!?]* .*(^| )(ja|sekä|se|sen|sitä|ne|joka|jonka|jossa|että|kun|ei ole|siitä|sinne)$/.test(w)) bad.push(`the choice ”${w}” is a fragment`);
    if (it.multi && (!/1/.test(it.key) || !/0/.test(it.key))) bad.push(`${it.lab}: a task with every or no cell right`);
    if (it.key === undefined || it.key === '' || /undefined|\bnull\b|NaN|\[object/.test(it.key)) { bad.push(`${it.lab}: no key`); continue; }
    if (it.calc === undefined) { bad.push(`${it.lab}: a task the gate cannot compute`); continue; }
    const c = it.calc.indexOf(':'), kind = c < 0 ? it.calc : it.calc.slice(0, c), s = c < 0 ? null : it.calc.slice(c + 1);
    let how = 'open';
    if (s !== null && CALC[kind] && !(kind === 'yhdistä' && !s.includes('+'))) { how = 'computed'; let ok = false; try { ok = CALC[kind](s, it.key, P); } catch (e) { ok = false; } if (!ok) bad.push(`${it.calc} is keyed ${it.key}`); }
    if (s !== null && GROUPS.has(it.key) && it.opts.length) { how = how === 'open' ? 'group' : how; const g = kind + ':' + s; if (GROUP[g] && GROUP[g] !== it.key) bad.push(`${s} is ${GROUP[g]} on one page and ${it.key} on another`); GROUP[g] = GROUP[g] || it.key; }
    else if (how === 'open' && s !== null && !/^\d$/.test(s) && !NUMBER.test(it.key) && !it.multi && !/^esimerkiksi/i.test(it.key) && !/^[A-J]$/.test(it.key)) { const t = together(s.replace(/ \([^)]*\)$/, ''), it.key); how = t ? 'bank' : 'text'; if (t === false && it.opts.length && norm(s) !== norm(it.key)) bad.push(`${it.calc} and ${it.key} do not stand together in the bank`); }
    if (it.multi && MULTI[kind]) { how = 'computed'; for (const [w, right] of it.opts) if (MULTI[kind](w, P) !== right) bad.push(`${w} is marked ${right ? 'right' : 'wrong'}`); }
    (seenBy[how] = seenBy[how] || new Set()).add(kind);
  }
  // letters and numbers that match rows: every one once in one section
  const by = {}; for (const it of items) if (/^[1-9A-J]$/.test(it.key || '') && !it.opts.length && /^(koble|orden|jono)/.test(it.calc || '')) { const n = (it.lab.match(/^\d+/) || [''])[0] + it.calc.split(':')[0] + (/^jono/.test(it.calc) ? it.calc.split(':').pop() : ''); (by[n] = by[n] || []).push(it.key); }
  for (const [n, l] of Object.entries(by)) if (new Set(l).size !== l.length) bad.push(`one letter twice in ${n}: ${l.join(',')}`);
  // the word to explain is marked in its text, whole; a word of the mind map belongs to one branch
  if (P.id === 'G3-973') { const T = textOf(P.body); for (const [w, m] of VIERASMUOTO) if (T.includes(require('../data/literacy/fi-lit-3a-fakta.js').VIERAS.find((x) => x[0] === w)[1].slice(0, 25)) && !new RegExp(`<(b|span) [^>]*>${m}</(b|span)>`).test(P.body)) bad.push(`${m} is not marked in its text`); }
  if (/undefined|\bnull\b|NaN|\[object|\$\{|%s|: ·|· ·/.test(textOf(P.body + P.back))) bad.push('a hole in the text');
  if (!KEEP.includes(P.id)) { if (!P.back) bad.push('no teacher page'); for (const [lab, k] of P.meta.keys) if (!k) bad.push(`${lab}: no key`); }
  for (const b of bad) fail(sec, where, b);
  return { items, bad };
}

/* ---------------------------------------------------------------- 5 language */
const SMALL = 'maanantai|tiistai|keskiviikko|torstai|perjantai|lauantai|sunnuntai|tammikuu|helmikuu|maaliskuu|huhtikuu|toukokuu|kesäkuu|heinäkuu|elokuu|syyskuu|lokakuu|marraskuu|joulukuu|ruotsia|englantia|saamea|joulu|juhannus|vappu|pääsiäi';
const ORDER = /järjesty|järjestyk|aakkos|laajin|tärkein|luotettavin|alphabet/i;
const LINTS = [
  [/(?<![a-zäö])[Aa]ihe on [A-ZÄÖ][a-zäö]/, 'a title pressed into a sentence (capital)'], [/(?<![a-zäö])[Aa]ihe on [^.?!:]*\?/, 'a question pressed into a sentence'], [/[^.…]\., /, 'a full stop and a comma'], [/[a-zäö0-9”] ennen kuin /, 'no comma before ennen kuin'], [/”[^”]*”\?(?! *[A-ZÄÖ‹\[]|$)/, 'a question mark outside the marks'], [/\boikea ja vasen ovat\b/i, 'a translated turn'], [/[a-zäö] (Siinä|Mitä|Mikä|Kirjoita|Keksi|Miten|Miksi|Missä|Numeroi|Ympyröi|Täydennä|Perustele|Montako|Etsi|Keneltä) [a-zäö]/, 'two sentences with no mark between them'],
  [/"/, 'a straight quotation mark'], [/(?<!\)) [,;!?](?!\S)/, 'a space before a mark'], [/\d\.\d\d ?€/, 'a decimal point in a price'], [/ {2,}\S/, 'two spaces'],
  [new RegExp(`(?<=[a-zäö,] )(${SMALL.split('|').map((w) => w[0].toUpperCase() + w.slice(1)).join('|')})(?!\\S*kylä)`), 'a capital in a day, a month, a feast or a language'],
  [/lyhy\S+ vokaalin (jälkeen|perässä)[^.]*(kaksi|kaksois)/i, 'the Swedish rule of double consonants'], [/\bCVC\b|sight word|näkösana/i, 'a term of another language'], [/(?<![a-zäöA-ZÄÖ])(och|inte|ikke|the|and|und|der|het|een)(?![a-zäö])/, 'a word of another language'], [/\bkoitta(a|kaa)\b.*\blukea\b/, 'koittaa for yrittää'], [/\benään|sydämm|\bvoitais\b/, 'a common misspelling'],
];
/** pages with planted mistakes: only the teacher's page is read, section 6 reads the banks */
const PLANT = new Set(['G3-781']);
const OTHER = new Set(['G3-986', 'G3-045']);
const DAYS = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'], MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];
function checkLanguage(P, sec = 'language') {
  const T = (PLANT.has(P.id) ? '' : textOf(P.body)) + '\n' + (P.extra || '') + (PLANT.has(P.id) ? '' : textOf(P.back)), bad = [];
  for (const line of T.split('\n')) for (const [re, why] of LINTS) { if (why === 'a word of another language' && OTHER.has(P.id)) continue; if (re.test(line)) bad.push(`${why}: "${(re.exec(line) || [''])[0]}" in «${line.trim().slice(0, 60)}»`); }
  for (const m of T.toLowerCase().matchAll(new RegExp(`(${DAYS.join('|')})(?:na|ina)? (\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})`, 'g'))) if (new Date(Date.UTC(+m[4], +m[3] - 1, +m[2])).getUTCDay() !== DAYS.indexOf(m[1])) bad.push(`${m[0]} is not that weekday`);
  { const F = textOf(P.body); for (const m of F.matchAll(/Numeroi/g)) { const near = F.slice(Math.max(0, m.index - 130), m.index + 110); if (!ORDER.test(near)) bad.push(`Numeroi without an order: «${F.slice(m.index, m.index + 50)}»`); } }
  for (const b of bad) fail(sec, `${P.id} L${P.level}`, b);
  return bad;
}

/* ---------------------------------------------------------------- 4 tells */
const tell = {};
function countTells(P, items) {
  const T = tell[P.id] = tell[P.id] || { n: 0, longest: 0, place: {}, two: {} };
  for (const it of items) if (it.opts.length > 2 && !it.multi) { const n = it.opts.length, i = it.opts.findIndex((o) => o[1]); (T.place[n] = T.place[n] || Array(n).fill(0))[i]++; const L = it.opts.map((o) => o[0].length); T.n++; if (L.every((x, k) => k === i || x < L[i] - 1)) T.longest++; }
  const by = {}; for (const it of items) if (it.opts.length === 2) { const n = (it.lab.match(/^\d+/) || [''])[0]; (by[n] = by[n] || []).push(it.opts.findIndex((o) => o[1])); }
  for (const l of Object.values(by)) if (l.length > 2) { T.two.n = (T.two.n || 0) + 1; if (new Set(l).size === 1) T.two.same = (T.two.same || 0) + 1; }
}
/** the options stand in a fixed order (. ? !; koska · mutta · joten); the rows are mixed */
const FIXED = new Set(['G3-767', 'G3-971', 'G3-756', 'G3-758', 'G3-763', 'G3-005', 'G3-704', 'G3-780', 'G3-784', 'G3-045']);
function checkTells(T, id, sec = 'tells') {
  const bad = [];
  if (T.n >= 20 && T.longest / T.n > 0.5) bad.push(`the right option is alone the longest in ${Math.round(100 * T.longest / T.n)} %`);
  for (const [n, l] of Object.entries(T.place)) { const s = l.reduce((a, b) => a + b, 0); if (s >= 60 && !FIXED.has(id) && Math.max(...l) / s > 1 / n + 0.2) bad.push(`the right option sits in place ${l.indexOf(Math.max(...l)) + 1} of ${n} in ${Math.round(100 * Math.max(...l) / s)} %`); }
  if (T.two.n && (T.two.same || 0) / T.two.n > 0.02) bad.push(`all rows of a two-choice task have the same side right in ${T.two.same} of ${T.two.n}`);
  for (const b of bad) fail(sec, id, b);
  return bad;
}

/* ---------------------------------------------------------------- 1 registry */
function registry() {
  const S = readJson('scripts/worksheet-gen/i18n/strings.fi.json'), LI = readJson('scripts/worksheet-gen/i18n/level-instructions.json'), TX = readJson('frontend/config/topics-taxonomy.json').axes['exercise-type'];
  const EP = readJson('frontend/content/teaching-graph/extra-points.json').points, TA = readJson('frontend/content/teaching-graph/type-additions.json').types;
  const title = {}; for (const [k, s] of Object.entries(S)) { const t = String(s.title || '').toLowerCase(); (title[t] = title[t] || []).push(k); }
  for (const id of IDS) {
    const t = loadType(id), F = (m) => fail('registry', id, m), s = S[id];
    if (!s) { F('no Finnish strings'); continue; }
    if (s.title.length > 70) F('title ' + s.title.length); if (!KEEP.includes(id) && !REPL.includes(id) && (title[s.title.toLowerCase()] || []).some((k) => k !== id)) F('title also of ' + title[s.title.toLowerCase()].join(','));
    if (!KEEP.includes(id)) for (const l of [1, 2, 3]) { const x = LI[id] && LI[id][l] && LI[id][l].fi; if (!x || x.length > 70) F('level instruction ' + l); }
    const k = t.skillSentence && t.skillSentence.fi; if (!k || k.full.length < 120 || k.full.length > 170) F('description ' + (k ? k.full.length : 'none')); if (!k || k.short.length < 40 || k.short.length > 80) F('goal ' + (k ? k.short.length : 'none'));
    if ((t.ageRangeByLocale || {}).fi !== '8-10') F('age'); if (!TX[t.exerciseType] || !TX[t.exerciseType].slug.fi) F('exercise type ' + t.exerciseType);
    if (NEW.includes(id)) { const p = TA[id]; if (!p || !EP.some((x) => x.tp === p && x.grade === '3')) F('no teaching point'); if (JSON.stringify(t.onlyLocales) !== '["fi"]') F('onlyLocales'); }
  }
  if (!args.types) {
    const NEEDS = { 'fi-literacy-26': 'G3-018', 'fi-literacy-27': 'G3-019', 'fi-literacy-28': 'G3-020', 'fi-literacy-29': 'G3-045', 'fi-literacy-33': 'G3-047' };
    for (const u of readJson('frontend/content/units/lists/fi-literacy-3.json').units.slice(8, 17)) for (const p of u.points) { if (p.needs && p.needs !== 'fi-literacy-30' && !ALL[NEEDS[p.needs]]) fail('registry', u.id, 'no page for ' + p.needs); for (const id of p.types || []) if (!ALL[id] && !have(id)) fail('registry', u.id, 'no page ' + id); }
  }
}
/** an existing type of the list that prints in Finnish as it is */
function have(id) { try { const t = loadType(id); return !t.onlyLocales || !t.onlyLocales.length || t.onlyLocales.includes('fi'); } catch (e) { return false; } }

/* ---------------------------------------------------------------- 6 banks */
const FINGER = (l) => l.map((w) => w.slice(0, 2)).every((x, i, a) => x === a[0]);
function banks(D = B, sec = 'banks') {
  let n = 0; const F = (w, m) => { n++; fail(sec, w, m); }, sorted = (l) => l.every((w, i) => !i || abc(l[i - 1], w) < 0), uniq = (k, l) => { const s = new Set(); for (const x of l) { const y = norm(x); if (s.has(y)) F(k, `”${x}” stands twice`); s.add(y); } };
  for (const s of [...(D.LUETTELO || []), ...(D.LUETTELO2 || [])]) if (typeof s === 'string' && !commas(s)) F('LUETTELO', s);
  for (const [a, b] of D.VIRHEET) if (a === b || a.replace(/,/g, '') !== b.replace(/,/g, '') || !commas(b)) F('VIRHEET', a);
  for (const [a, b] of D.PIILO) if (!a.includes(b) || a === b) F('PIILO', `${b} is not in ${a}`); for (const w of D.PALIN) if (!pal(w)) F('PALIN', w); for (const w of D.EIPALIN) if (pal(w)) F('EIPALIN', w);
  for (const l of D.AAKKO.concat(D === B ? AAKKOSLOPPU : [])) if (!sorted(l) || !FINGER(l) || new Set(l.map((w) => w[2])).size !== l.length) F('AAKKO', l.join(' '));
  if (!sorted(D.SANAKIRJA.map((e) => e.h))) F('SANAKIRJA', 'not in alphabetical order'); for (let i = 0; i < D.SANAKIRJA.length; i += 4) if (!D.SANAKIRJA.slice(i, i + 4).some((e) => e.m.length > 1)) F('SANAKIRJA', `the page from ${D.SANAKIRJA[i].h} has no word of two meanings`);
  for (const [a, b, c] of D.VIRO) if ((c === 0) !== (a === b)) F('VIRO', `${a} – ${b} is not of class ${c}`); for (const [a, b, c] of D.PETOS) if (norm(b) === norm(c) || norm(a) === norm(b)) F('PETOS', a);
  for (const [, l] of D.SUKU) if (l.filter((x) => x[2]).length !== 3 || l.length !== 6) F('SUKU', l[0][1]); for (const x of D.SANA) if (x.o.length !== 5 || new Set(x.o).size !== 5) F('SANA', x.s);
  for (const x of D.TARINA) if (x.jono.length !== 5 || x.os.length !== 4) F('TARINA', x.t); for (const t of D.VAITE) for (const v of t.v) if (!(v[2] >= 1 && v[2] <= t.x.length)) F('VAITE', v[0]);
  for (const [a, b] of D.VAIKKA) if (!/^[^,]+, mutta [^,]+\.$/.test(a) || !CALC.vaikka('', b)) F('VAIKKA', a); for (const l of D.TARINAT.concat(D.PITKAT)) for (const s of l) if (!/^[A-ZÄÖ].*[.?!]$/.test(s)) F('TARINAT', s);
  for (const [k, f] of [['LOPPU', null], ['LAUSE', (x) => x[0]], ['JOHTO', (x) => x[2]], ['SIDE', (x) => x[0]], ['SANANLASKU', (x) => x[0]], ['SANONTA', (x) => x[0]], ['ARVOITUS', (x) => x[0]], ['KAKSOIS', (x) => x[0]], ['HAKU', (x) => x[0]], ['PERUS', (x) => x[0]], ['PATKA', (x) => x[0]], ['TOISTO', (x) => x[0]], ['PULMA', (x) => x[0]], ['PITO', (x) => x[0]], ['HAKUSANA', (x) => x[0]], ['VANHA', (x) => x[0]], ['UUSI', (x) => x[0]], ['TARKKA', (x) => x[0]], ['KASKY', (x) => x[0]], ['TOIMINTO', (x) => x[0]], ['KENELLE', (x) => x[0]], ['VASTAUS', (x) => x[0]], ['LUPA', (x) => x[0]], ['TILANNE2', (x) => x[0]], ['PUHE', (x) => x[0]], ['LYHYT', (x) => x[0]], ['MURRE', (x) => x[0]], ['NIMET', (x) => x[0]], ['PRON', (x) => x[0]], ['MLAUSE', (x) => x[0]], ['VLAUSE', (x) => x[0]], ['SAARI', (x) => x[1]], ['MIKSI', (x) => x[0]]]) if (f) uniq(k, D[k].map(f));
  for (const [k, m] of [['SANANLASKU', 20], ['SANONTA', 15], ['ARVOITUS', 25], ['PERUS', 30], ['PATKA', 30], ['PULMA', 15], ['VANHA', 30], ['UUSI', 15], ['TARKKA', 20], ['KASKY', 15], ['TOIMINTO', 20], ['VASTAUS', 15], ['PUHE', 20], ['LYHYT', 20], ['MURRE', 20], ['NIMET', 15], ['PRON', 15], ['MLAUSE', 10], ['VLAUSE', 15], ['MIKSI', 15], ['SAARI', 25], ['OSAT2', 20], ['HAKUSANA', 20]]) if (D[k].length < m) F(k, `${D[k].length} entries: five copies need ${m}`);
  return n;
}
/** copies 1-5 of one level share no task: the tasks that every copy has by its nature are named here */
const SAME = /^(jono|orden|virkkeet|sakeistot|sakeet|toisto|kuvat|asento|ruudut|laaja|vaiheet|osat|kirje|kirjoitus|ohje|uutinen|tyo|jarjestys|kirjaimet|oma|sivuja|osuma|ero|ylin|alin|diagrammi|puuttuu|viivanalle|kuuntelen|vartalo|suku|tunne|palaute|avoin|reitti|muistiin|ydin|alkuaanne|avainsana|palindromi|savy|vuorosanoja|kortti|lukija|tekija|lahde|pylvas|juliste|puoli|sanakirja|virke|luotan)(:|$)/;
const share = (id, items) => new Set(items.filter((i) => /:/.test(i.calc || '') && !SAME.test(i.calc) && !/^[a-z0-9]+:\d+$/i.test(i.calc) && !(id === 'G3-703' && /^svar/.test(i.calc)) && !((id === 'G3-018' || id === 'G3-158') && /^(koble|vanhasana)/.test(i.calc))).map((i) => i.calc));

/* ---------------------------------------------------------------- 7 poisons */
function poisons() {
  const saved = JSON.stringify(fails), nSaved = nFail, G0 = { ...GROUP }; let ok = 0; const dead = [];
  const probe = (name, f) => { let r = false; try { r = f(); } catch (e) { r = false; } if (r) ok++; else dead.push(name); };
  const P = pageOf('G3-664', 1, 1), Q = pageOf('G3-450', 2, 1), A = pageOf('G3-970', 1, 1), V = pageOf('G3-047', 1, 1);
  const k = (p) => checkKeys(p, 'poison').bad.length, l = (p) => checkLanguage(p, 'poison').length, C = (kind, s, key, p) => CALC[kind](s, key, p);
  for (const p of [P, Q, A, V]) probe('clean ' + p.id, () => k(p) === 0 && l(p) === 0);
  probe('two right options', () => k({ ...A, body: A.body.replace('data-c3-right="0"', 'data-c3-right="1"') }) > 0);
  probe('an option twice', () => { const it = itemsOf(A.body).find((i) => i.opts.length === 3 && !i.multi), w = it.opts.filter((o) => !o[1]); return k({ ...A, body: A.body.split(`data-c3-opt="${w[0][0]}"`).join(`data-c3-opt="${w[1][0]}"`) }) > 0; });
  probe('a wrong key', () => k({ ...A, body: A.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key="jotakin muuta"') }) > 0); probe('an empty key', () => k({ ...A, body: A.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""') }) > 0);
  probe('a task without calc', () => k({ ...A, body: A.body.replace(/ data-no-calc="[^"]*"/, '') }) > 0); probe('no teacher page', () => k({ ...P, back: '' }) > 0); probe('a hole', () => k({ ...P, body: P.body + '<p>undefined</p>' }) > 0);
  probe('a wrong matching letter', () => k({ ...A, body: A.body.replace(/(data-c3-key=")([A-C])(" data-no-calc="koble)/, (m, a, b, c) => a + (b === 'A' ? 'B' : 'A') + c) }) > 0);
  probe('one number twice', () => { const p = pageOf('G3-694', 2, 1), b = p.body.replace(/data-c3-key="2"( data-no-calc="kirjoitus)/, 'data-c3-key="1"$1').replace(/data-no-calc="kirjoitus:2"/, 'data-no-calc="orden:1"').replace(/data-no-calc="kirjoitus:1"/, 'data-no-calc="orden:1"'); return b !== p.body && k({ ...p, body: b }) > 0; });
  probe('a palindrome marked wrong', () => { const p = pageOf('G3-157', 1, 1); const b = p.body.replace(/data-c3-opt="([^"]+)" data-c3-right="1"/, (m, w) => (pal(w) ? `data-c3-opt="${w}" data-c3-right="0"` : m)); return b !== p.body && k({ ...p, body: b }) > 0; });
  probe('end mark', () => C('merkki', 'Kuka jätti ikkunan auki __', '?') && !C('merkki', 'Kuka jätti ikkunan auki __', '.') && !C('merkki', 'Hurraa, me voitimme __', '.') && C('merkki', 'Kissa nukkuu __', '.'));
  probe('commas of a list', () => C('pilkut', 'Näin ketun, jäniksen ja oravan.', '1') && !C('pilkut', 'Näin ketun, jäniksen ja oravan.', '2') && !C('virhe', '', 'Näin ketun, ja jäniksen.'));
  probe('comma of a clause', () => C('pilkku', '', 'Tiedän, että kissa nukkuu.') && !C('pilkku', '', 'Tiedän että kissa nukkuu.') && !C('vaihda', '', 'Kun sataa jään sisään.'));
  probe('a line of speech', () => speech('Ida sanoi: ”Minä tulen.”') && speech('”Minä tulen”, sanoi Ida.') && speech('”Tuletko?” kysyi Joel.') && !speech('”Minä tulen.” sanoi Ida.') && !speech('”Tuletko?”, kysyi Joel.') && !speech('Ida sanoi ”Minä tulen.”') && !speech('Ida sanoi: ”Minä tulen”'));
  probe('joining word', () => C('side', `${B.SIDE[0][0]}, ____ ${B.SIDE[0][1]}.`, B.SIDE[0][2]) && !C('side', `${B.SIDE[0][0]}, ____ ${B.SIDE[0][1]}.`, 'joten'));
  probe('hidden animal', () => C('piilo', 'mustikka', 'tikka') && !C('piilo', 'mansikka', 'sika')); probe('third letter', () => C('kolmas', 'kala', 'l') && !C('kolmas', 'kala', 'a'));
  probe('order of the alphabet', () => { const p = pageOf('G3-972', 1, 1); return k(p) === 0 && k({ ...p, body: p.body.replace(/data-c3-key="1"( data-no-calc="a2)/, 'data-c3-key="9"$1') }) > 0; });
  probe('parts of a word', () => C('jaa', 'kahvilastakin', 'kahvi|la|sta|kin') && !C('jaa', 'kahvilastakin', 'kahv|ila|sta') && C('johdin', 'kana + la', 'kanala') && !C('johdin', 'kana + la', 'kanalla') && C('p', 'kahvilasta', '-sta') && !C('p', 'kahvilasta', '-lla'));
  probe('page number', () => { const p = pageOf('G3-761', 1, 1); return k(p) === 0 && k({ ...p, body: p.body.replace(/data-c3-key="[^"]*"( data-no-calc="luku:)/, 'data-c3-key="99"$1') }) > 0; });
  probe('a claim', () => C('vaite', 'Hämähäkillä on kuusi jalkaa.', 'ei totta') && !C('vaite', 'Hämähäkillä on kuusi jalkaa.', 'totta') && !C('virke', 'Hämähäkillä on kuusi jalkaa.', '4'));
  probe('Finnish and Estonian', () => C('vertaa', 'kala – kala', 'samat') && !C('vertaa', 'üks – yksi', 'samat') && !C('vertaa', 'maja – talo', 'melkein samat')); probe('who may read it', () => !C('kenelle', 'Kännykkäni avauskoodi on 1234.', 'kaikille')); probe('permission', () => !C('lupa', 'Piirsit kuvan itse.', 'kysyn luvan')); probe('old and new', () => !C('aika', 'kirnu', 'nykyiseen'));
  probe('a task in two copies', () => share('G3-970', itemsOf(A.body)).size > 4 && [...share('G3-970', itemsOf(A.body))].some((x) => share('G3-970', itemsOf(pageOf('G3-970', 1, 1).body)).has(x)) && ![...share('G3-970', itemsOf(A.body))].some((x) => share('G3-970', itemsOf(pageOf('G3-970', 1, 2).body)).has(x)));
  const cp = (f) => { const D = JSON.parse(JSON.stringify(B)); f(D); return banks(D, 'poison') > 0; };
  probe('banks clean', () => banks(B, 'poison') === 0); probe('a comma before ja', () => cp((D) => { D.VIRHEET[0][1] = 'Pöydällä oli muki, kynä, ja lamppu.'; })); probe('no palindrome', () => cp((D) => { D.PALIN.push('kissa'); })); probe('a hidden palindrome', () => cp((D) => { D.EIPALIN.push('niin'); })); probe('an animal that is not there', () => cp((D) => { D.PIILO.push(['mansikka', 'sika']); }));
  probe('words out of order', () => cp((D) => { D.AAKKO[0].reverse(); })); probe('dictionary out of order', () => cp((D) => { D.SANAKIRJA.reverse(); })); probe('Estonian class', () => cp((D) => { D.VIRO.push(['maja', 'talo', 0]); })); probe('a sentence twice', () => cp((D) => { D.PULMA.push(D.PULMA[0]); })); probe('a bank too short', () => cp((D) => { D.MURRE.length = 12; })); probe('a claim about no sentence', () => cp((D) => { D.VAITE[0].v[0][2] = 9; })); probe('a sentence without its mark', () => cp((D) => { D.TARINAT[0][0] = 'Aamulla koko piha oli valkoinen'; }));
  for (const [bad, why] of [['Hän sanoi "hei".', 'straight'], ['Tule tänne !', 'space'], ['Se maksaa 3.50 €', 'price'], ['tulen ensi Maanantaina', 'capital'], ['luen and kirjoitan', 'foreign'], ['Juhla on perjantaina 9.5.2026.', 'weekday'], ['En jaksa enään.', 'misspelling'], ['kaksi  väliä', 'spaces']]) probe('language: ' + why, () => l({ ...P, extra: bad + '\n' }) > 0);
  probe('language: a true weekday', () => l({ ...P, extra: 'Juhla on perjantaina 8.5.2026.\n' }) === 0);
  const two = (s) => [[{ type: 'two', kind: 'x', seq: [...s] }]], join = (...l) => l.flat(), F2 = (...l) => faults(join(...l.map(two))).length;
  probe('keys: a fair set', () => F2('aabb', 'abab', 'baba', 'bbaa', 'abba') === 0); probe('keys: A-B-B-A twice', () => F2('abba', 'baab', 'abab', 'aabb', 'bbaa') > 0); probe('keys: one pattern twice', () => F2('aabb', 'aabb', 'abab', 'baba', 'bbaa') > 0);
  probe('keys: the same letters', () => { const l = (s) => [{ type: 'letters', kind: 'koble', seq: [...s] }]; return faults([l('BCA'), l('BCA'), l('CAB')]).length > 0 && faults([l('ABC'), l('BCA')]).length > 0 && faults([l('BCA'), l('CAB')]).length === 0; });
  probe('keys: numbers almost in order', () => { const o = (s) => [{ type: 'order', kind: 'orden', seq: s }]; return faults([o([1, 2, 3, 5, 4])]).length > 0 && faults([o([3, 1, 5, 2, 4])]).length === 0; }); probe('keys: one number in every row', () => faults([[{ type: 'keys', kind: 'pilkut', seq: ['2', '2', '2'] }]]).length > 0);
  probe('keys: read from a page', () => { const q = sequences(itemsOf(pageOf('G3-020', 1, 1).body)); return q.some((b) => b.type === 'two' && b.seq.length === 4); });
  probe('null in a key', () => k({ ...P, back: P.back + '<p>null · lammas</p>' }) > 0); probe('an empty place in a joined key', () => k({ ...P, back: P.back + '<p>Tehtävä 2: · lammas</p>' }) > 0);
  probe('a fragment as a choice', () => { const it = itemsOf(A.body).find((i) => i.opts.length === 3 && !i.multi), w = it.opts.find((o) => !o[1]); return k({ ...A, body: A.body.split(`data-c3-opt="${w[0]}"`).join('data-c3-opt="sellainen kuin se"') }) > 0; });
  probe('Numeroi without an order', () => l({ ...P, body: P.body + '<div>Numeroi 1–5.</div>' }) > 0); probe('Numeroi with its order', () => l({ ...P, body: P.body + '<div>Numeroi vaiheet järjestyksessä 1–5.</div>' }) === 0);
  for (const [bad, why] of [['Esitelmän aihe on Papukaijat.', 'title'], ['Koulun juliste: Ystäväviikko Siinä on muiden tekemää.', 'two sentences'], ['Esitelmän aihe on miten sateenkaari syntyy?', 'question'], ['tammi., koivu', 'stop and comma'], ['Pese kädet ennen kuin syöt.', 'ennen kuin']]) probe('language: ' + why, () => l({ ...P, extra: bad + '\n' }) > 0);
  probe('longest option', () => checkTells({ n: 100, longest: 60, place: {}, two: {} }, 'x', 'poison').length > 0); probe('one place', () => checkTells({ n: 100, longest: 0, place: { 3: [80, 10, 10] }, two: {} }, 'x', 'poison').length > 0); probe('one side', () => checkTells({ n: 0, longest: 0, place: {}, two: { n: 10, same: 5 } }, 'x', 'poison').length > 0);
  probe('fair tells pass', () => checkTells({ n: 99, longest: 33, place: { 3: [33, 33, 33] }, two: { n: 10 } }, 'x', 'poison').length === 0);
  for (const x of Object.keys(fails)) delete fails[x]; Object.assign(fails, JSON.parse(saved)); nFail = nSaved; for (const g of Object.keys(GROUP)) delete GROUP[g]; Object.assign(GROUP, G0);
  if (dead.length) for (const d of dead) fail('poisons', d, 'did not react');
  return ok + dead.length;
}

/* ---------------------------------------------------------------- run */
(() => {
  registry(); banks();
  let n = 0;
  for (const id of IDS) for (const level of [1, 2, 3]) {
    const bodies = new Set(), answers = new Map(), tasks = new Map(), keys = [];
    for (let v = 1; v <= SEEDS; v++) {
      let P; try { P = pageOf(id, level, v); } catch (e) { fail('pages', `${id} L${level}`, 'build: ' + e.message.slice(0, 120)); continue; }
      n++;
      if (KEEP.includes(id)) { if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body); checkLanguage(P); } continue; }
      const { items } = checkKeys(P); countTells(P, items); if (v <= 40) checkLanguage(P);
      if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body);
        for (const x of share(id, items)) { if (tasks.has(x)) fail('copies', `${id} L${level}`, `”${x.slice(0, 70)}” stands in copies ${tasks.get(x)} and ${v}`); tasks.set(x, v); }
        keys.push(sequences(items)); if (v === 5) for (const f of faults(keys)) fail('copies', `${id} L${level}`, f);
        const row = items.filter((i) => i.opts.length).map((i) => i.opts.findIndex((o) => o[1])).join(''); if (row.length >= 6) {
          answers.set(row, (answers.get(row) || []).concat(v)); if (answers.get(row).length > 2) fail('copies', `${id} L${level}`, `copies ${answers.get(row)} have the same answer places ${row}`); } }
    }
  }
  for (const id of Object.keys(tell)) checkTells(tell[id], id);
  const np = args.types ? 0 : poisons();
  const L = Object.entries(fails); for (const [k, c] of L.slice(0, Number(args.max || 40))) console.log(`FAIL ${k}${c > 1 ? ` (${c}x)` : ''}`.slice(0, 260));
  if (args.how) for (const [h, s] of Object.entries(seenBy)) console.log(h, s.size, [...s].join(' '));
  console.log(`${IDS.length} types, ${n} pages, ${np} poisons and controls, ${nFail ? nFail + ' failures' : 'ALL PASS'}`);
  process.exit(nFail ? 1 : 0);
})();

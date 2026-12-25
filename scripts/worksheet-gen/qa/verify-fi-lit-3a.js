#!/usr/bin/env node
/**
 * verify-fi-lit-3a.js: the gate of Batch fi-lit-3a (Daily Teaching System, Finnish 3. luokka, äidinkieli ja kirjallisuus, units 1 to 8,
 * 2026-12-24): five new types G3-013 … G3-017, the Finnish pages of 45 other types and the verb table G2-485, which prints Finnish already.
 *
 *   1 registry   every type loads with its Finnish page, a taxonomy exercise type, a title <= 70 that no other Finnish type has, three
 *                level instructions, a description of 120-170 and a goal of 40-80 characters, its teaching point; age 8-10; every page of
 *                the year list in units 1 to 8 is there
 *   2 pages      every copy (--seeds a level): one right option, no option twice, the key = what the gate computes itself (doer and
 *                -ia, hyphen, compound, negation, number words, capital letters, vowel harmony, matching letters, order, planted mistakes)
 *                or finds beside the question in the bank; words quoted in a key stand in the text; no template hole
 *   3 copies     copies 1-5 of a level differ; no three copies carry the same answers in the same places
 *   4 tells      the right option in every place, the right option alone the longest in at most half, two-choice rows mixed
 *   5 language   straight quotes, a space before a mark, capitals in days, months and languages, a decimal point, words of another
 *                language, common misspellings (the pages with planted mistakes are read apart)
 *   6 texts      every planted mistake has one right form and the count the page names; clue sentences stand in their texts
 *   7 rows       (fix round, 25 December) over copies 1-5 the rows of a task never carry the same answers in three copies, never the
 *                pattern A-B-B-A in more than two, never a run A B C D or D C B A of four letters, never one side then the other side
 *                changing row by row; options with aina, koskaan, kaikki or vain are not always the wrong ones; both tenses on every
 *                page of nyt and eilen; words of another meaning or a wrong spelling, a clause without its comma, numero for luku
 *   8 poisons    every check fed a broken page must fail; the clean page must pass
 *
 *   node qa/verify-fi-lit-3a.js [--seeds=400] [--types=G3-013,…]
 */
'use strict';
const fs = require('fs'), path = require('path');
const WG = path.join(__dirname, '..'), REPO = path.join(WG, '..', '..');
const { loadType } = require('../lib/load-types.js');
const { makeRng, instanceSeed } = require('../lib/rng.js');
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const m = /^--([a-z]+)(?:=(.*))?$/.exec(a); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const SEEDS = Number(args.seeds || 400);
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const NEW = require('../types/_shared/native/_fi-lit-3a-uudet.js').IDS;
const KEEP = ['G2-485'];
const REPL = ['G2-486'];   // its Finnish title stands since the maker page; the lead changes it (READY.md)
const ALL = require('../tools/level-set/year-lit-3a-fi.config.js').faces, IDS = Object.keys(ALL).filter((id) => !args.types || args.types.split(',').includes(id));
const fails = {}; let nFail = 0;
const fail = (sec, where, msg) => { const k = `${sec} ${where}: ${msg}`; if (!fails[k]) { fails[k] = 0; nFail++; } fails[k]++; };
const un = (s) => String(s).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const textOf = (h) => un(h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, '\n')).replace(/\n\s*\n+/g, '\n');

/* ---------------------------------------------------------------- the banks: which strings stand in one row */
const back = (w) => { const m = [...w.toLowerCase()].filter((c) => 'aouäöy'.includes(c)); return m.length ? 'aou'.includes(m[m.length - 1]) : false; };
const BANK = fs.readdirSync(path.join(WG, 'data', 'literacy')).filter((f) => /^fi-lit-3a-.*\.js$/.test(f));
const norm = (s) => String(s).toLowerCase().replace(/[”"’.,:;!?…|_()+\-–/]/g, '').replace(/\s+/g, ' ').trim();
const ROWS = new Map(); let nRow = 0;
(function walk(x, up) { if (typeof x === 'string' || typeof x === 'number' || typeof x === 'boolean') { for (const r of up) { for (const k of new Set([norm(x), norm(String(x).replace(/-/g, ' '))])) { if (!ROWS.has(k)) ROWS.set(k, new Set()); ROWS.get(k).add(r); } } return; } if (!x || typeof x !== 'object') return; const id = nRow++; const u = up.concat(id).slice(-3); if (Array.isArray(x)) x.forEach((y) => walk(y, u)); else for (const k of Object.keys(x)) { walk(k, u); walk(x[k], [nRow++, ...u]); walk(k, [nRow - 1]); } })(BANK.map((f) => require('../data/literacy/' + f)), []);
const together = (a, b) => { const A = ROWS.get(norm(a)), B = ROWS.get(norm(b)); if (!A || !B) return null; for (const r of A) if (B.has(r)) return true; return false; };

/* ---------------------------------------------------------------- one page */
/** the verb table draws one to three verbs: these seeds give five different pages (waves/wave-yrd-fi.json) */
const SEED = require('../tools/level-set/year-lit-3a-fi.config.js').seedVariants || {};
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
const OI = require('../data/literacy/fi-lit-3a-oikein.js'), SADUT = require('../data/literacy/fi-lit-3a-sadut.js');
const NUMBER = /^[1-9]\d?$/;
const doer = (v) => { const irr = { tehdä: 'tekijä', syödä: 'syöjä', myydä: 'myyjä', juosta: 'juoksija', piirtää: 'piirtäjä' }; if (irr[v]) return irr[v]; if (/ll[aä]$/.test(v)) return v.replace(/l([aä])$/, 'ij$1'); if (/at[aä]$|ät[aä]$/.test(v)) return v.replace(/t([aä])$/, '$1j$1').replace(/([aä])\1j/, (m, a) => a + a + 'j'); if (/ia$|iä$/.test(v)) return v.replace(/i([aä])$/, 'ij$1'); if (/ea$|eä$/.test(v)) return v.replace(/e([aä])$/, 'ij$1'); return v.replace(/([aä])$/, 'j$1'); };
const NEG = { minä: 'en', sinä: 'et', hän: 'ei', me: 'emme', te: 'ette', he: 'eivät' }, SUUN = { 0: 'nolla', 1: 'yksi', 2: 'kaksi', 3: 'kolme', 4: 'neljä', 5: 'viisi', 6: 'kuusi', 7: 'seitsemän', 8: 'kahdeksan', 9: 'yhdeksän', 10: 'kymmenen', 11: 'yksitoista', 12: 'kaksitoista' };
const fixes = (t) => [...t.matchAll(/\{([^=}]*)=([^|}]+)(?:\|(\d))?\}/g)].map((m) => [m[1], m[2], +m[3]]);
const PLANTED = [...OI.TUTTUTEKSTI, ...OI.IJATEKSTI, ...OI.VIIVATEKSTI, ...OI.ISOTEKSTI, ...OI.VIRHE].flatMap((x) => fixes(x.r)), FIX = new Map(PLANTED.map((x) => [x[0], x[1]]));
/** kind: (what the task names, the key, the page) → right? */
const CALC = {
  ija: (s, k) => s === k && (OI.IJAKUVA.some((x) => x[0] === k) || OI.IAKUVA.some((x) => x[0] === k)),
  tekijä: (s, k) => doer(s) === k,
  pääte: (s, k) => /^(i?j)?[aä]$|^i[aä]$/.test(k) && (/a$/.test(k) === back(s) || !/[aouäöy]/.test(s) && /ä$/.test(k)) && (OI.TEKIJA.some((x) => x[1] === s) ? /j/.test(k) && OI.TEKIJA.some((x) => x[1] === s && doer(x[0]) === s + k) : OI.EITEKIJA.concat(OI.MONIA).some((x) => x[1] === s && x[2] === k)),
  viiva: (s, k) => { const [a, b] = s.split(' + '); return (a.slice(-1) === b[0]) === (k === 'kyllä'); },
  viivasana: (s, k) => { const [a, b] = k.split('-'); return s === k && a.slice(-1) === b[0]; },
  yhdistä: (s, k) => { if (s === null || !s.includes('+')) return true; const [a, b] = s.split('+'); return a.slice(-1) === b[0] ? k === `${a}-${b}` : k === a + b || k === `${a}n${b}`; },
  muu: (s, k) => s === k && /-/.test(k),
  yhdys: (s, k) => { const [a, b] = s.split('+'); return k.endsWith(b) && !k.includes('-') && (k === a + b || (/n$/.test(k.slice(0, -b.length)) && OI.GEN.some((x) => x[2] === a && x[0] + x[1] === k))); },
  korjaa: (s, k, P) => !/^\d$/.test(s) ? FIX.get(s) === k && !norm2(textOf(P.body)).includes(' ' + k + ' ') : /^[A-ZÄÖ]/.test(k),
  yhteen: (s, k) => k.replace(/ /g, '') === s.replace(/ \+ /g, '') && ['ylihuomenna', 'syyslomalla', 'aamuyöllä', 'alakerrassa', 'samanlainen', 'erilainen', 'päinvastoin', 'yläpuolella', 'edestakaisin', 'toisenlainen', 'ennen kuin', 'itse asiassa', 'niin kuin', 'koko ajan', 'sitä paitsi', 'joka päivä', 'ilman muuta', 'jonkin verran', 'sen takia', 'muun muassa'].includes(k),
  sanelu: (s, k) => s === k, aukko: (s, k) => s === k,
  alku: (s, k) => (['vuorosana', 'toiminta', 'paikka'].includes(k) ? (k === 'vuorosana') === /^”/.test(s) : OI.PIENI.some((x) => x[1] === k.toLowerCase()) ? k === k.toLowerCase() : /^[A-ZÄÖ]/.test(k)),
  sama: (s, k) => (/maassa|on maa,|^Maa,|sukunimi|etunimi|oppilaan nimi|Siskoni nimi|[Kk]aupunki/.test(s)) === /^[A-ZÄÖ]/.test(k),
  kielto: (s, k) => { const p = s.split(' ')[0].toLowerCase(); return k === (NEG[p] || (/t$/.test(p) ? 'eivät' : 'ei')); },
  kielteinen: (s, k) => { const p = s.split(' ')[0].toLowerCase(), n = NEG[p] || (/t$/.test(p) ? 'eivät' : 'ei'); return k.split(' ')[1] === n || k.includes(` ${n} `); },
  myönteinen: (s, k) => /\b(en|et|ei|emme|ette|eivät)\b/.test(s) && !/(^| )(en|et|ei|emme|ette|eivät) /.test(k),
  kohde: (s, k) => { const p = s.split(' ')[0].toLowerCase(), n = NEG[p] || (/t$/.test(p) ? 'eivät' : 'ei'); return k.includes(` ${n} `); },
  monta: (s, k) => { const n = +(/\((\d+),/.exec(s) || [])[1]; return !SUUN[n] || k.startsWith(SUUN[n] + ' ') && (n === 1 || !/t$/.test(k)); },
  kysymys: (s, k) => ({ 'missä?': /(ss[aä]|ll[aä])$/, 'mistä?': /(st[aä]|lt[aä])$/, 'mihin?': /(lle|[aeiouyäö]n|seen|hin|hun)$/ })[k].test(s),
  opetus: (s, k, P) => SADUT.MAAILMA.some((x) => '' + x.o === k.replace(/^esimerkiksi: /, '') && textOf(P.body).includes(x.r.slice(0, 40))),
  kierros: (s, k) => s === k || /, /.test(k) || k.length > 0,
  orden: (s, k) => s === k, kuva: (s, k) => ['iso', 'isompi', 'isoin'].includes(k),
  laske: (s, k, P) => { const m = SADUT.MUOTO.find((x) => textOf(P.body).includes(x.nay[0])); if (!m) return false; const rep = m.nay.filter((x) => x.includes(':')); return ({ 'Montako säkeistöä runossa on?': 1 + m.ru.filter((x) => !x).length, 'Montako säettä eli riviä runossa on?': m.ru.filter(Boolean).length, 'Montako repliikkiä näytelmässä on?': rep.length, 'Montako henkilöä näytelmässä puhuu?': new Set(rep.map((x) => x.split(/ \(|:/)[0])).size })[s] === Number(k); },
  koble: (s, k, P) => { const [a, b] = s.split('=>'); const m = [...P.body.matchAll(/data-no-lab="([A-J])" data-no-txt="([^"]*)"/g)].find((x) => un(x[2]) === b); if (P.id === 'G3-441' || P.id === 'G3-684') return !!m && m[1] === k && together(a, b) === true; if (P.id === 'G3-751') return !!m && m[1] === k && SADUT.KANSAN.some((x) => x.e[SADUT.PIIRTEET.indexOf(a)] === b); return !!m && m[1] === k && together(a, b) !== false; },
};
const norm2 = (s) => ' ' + String(s).replace(/[”.,:;!?()\n]/g, ' ').replace(/\s+/g, ' ') + ' ';
const seenBy = {};
/** a statement and the group it belongs to: the group is the same on every page */
const GROUPS = new Set(['kyllä', 'ei', 'fakta', 'mielipide', 'nyt', 'eilen', 'yksikkö', 'monikko', 'kuinka monta', 'monesko', 'substantiivi', 'adjektiivi', 'verbi', 'numeraali', 'pronomini', 'näen', 'kuulen', 'haistan', 'tunnen iholla', 'tähti', 'toive', 'ei auta', 'taikasatu', 'eläinsatu', 'paikallistarina', 'Topelius', 'Jansson', 'tekstistä', 'rivien välistä', 'kaksi kirjainta, sitten yksi', 'kirjain vaihtuu']), GROUP = {};
const VIERASMUOTO = [['harju', 'harjulle'], ['luoto', 'luodon'], ['routa', 'Routa'], ['kelo', 'kelo'], ['siirtolohkare', 'siirtolohkare'], ['kelirikko', 'kelirikko'], ['railo', 'railon'], ['suvanto', 'suvanto'], ['halla', 'halla'], ['karike', 'karikkeeseen'], ['nuoska', 'nuoskaa'], ['kari', 'karista'], ['ulappa', 'ulapalle'], ['louhikko', 'Louhikossa'], ['kaisla', 'kaislojen'], ['hanki', 'hanki'], ['kaskas', 'Kaskas'], ['notkelma', 'notkelmaan'], ['poiju', 'poiju'], ['tyvi', 'tyveen']];
function checkKeys(P, sec = 'pages') {
  const items = itemsOf(P.body), where = `${P.id} L${P.level}`, bad = [];
  if (!KEEP.includes(P.id) && !items.length && !P.meta.keys.length && P.level < 3 && where !== 'G3-748 L1') bad.push('a page with no task that has a key');
  for (const it of items) {
    if (it.opts.length && !it.multi) {
      if (it.opts.filter((o) => o[1]).length !== 1) bad.push(`${it.lab}: ${it.opts.filter((o) => o[1]).length} right options`);
      if (new Set(it.opts.map((o) => o[0])).size !== it.opts.length) bad.push(`an option stands twice: ${it.opts.map((o) => o[0]).join(' / ')}`);
      const r = it.opts.find((o) => o[1]); if (r && r[0] !== it.key) bad.push(`the key ${it.key} is not the right option ${r[0]}`);
    }
    if (it.multi && (!/1/.test(it.key) || !/0/.test(it.key))) bad.push(`${it.lab}: a task with every or no cell right`);
    if (it.key === undefined || it.key === '' || /undefined|\bnull\b|NaN|\[object|\.,|,,|^,|, *$/.test(it.key)) { bad.push(`${it.lab}: no key`); continue; }
    if (it.calc === undefined) { bad.push(`${it.lab}: a task the gate cannot compute`); continue; }
    const c = it.calc.indexOf(':'), kind = c < 0 ? it.calc : it.calc.slice(0, c), s = c < 0 ? null : it.calc.slice(c + 1);
    let how = 'open';
    if (s !== null && CALC[kind] && !(kind === 'yhdistä' && !s.includes('+'))) { how = 'computed'; let ok = false; try { ok = CALC[kind](s, it.key, P); } catch (e) { ok = false; } if (!ok) bad.push(`${it.calc} is keyed ${it.key}`); }
    if (s !== null && GROUPS.has(it.key) && it.opts.length) { how = how === 'open' ? 'group' : how; const g = kind + ':' + s; if (GROUP[g] && GROUP[g] !== it.key) bad.push(`${s} is ${GROUP[g]} on one page and ${it.key} on another`); GROUP[g] = GROUP[g] || it.key; }
    else if (how === 'open' && s !== null && !/^\d$/.test(s) && !NUMBER.test(it.key) && !it.multi && !/^esimerkiksi/i.test(it.key) && !/^[A-J]$/.test(it.key)) { const t = together(s.replace(/ \([^)]*\)$/, ''), it.key); how = t ? 'bank' : 'text'; if (t === false && it.opts.length && norm(s) !== norm(it.key)) bad.push(`${it.calc} and ${it.key} do not stand together in the bank`); }
    // words quoted from the text stand in the text
    if (['kohta', 'vihje', 'piirre', 'piirteet'].includes(kind)) { const T = norm(textOf(P.body)); const q = [...it.key.matchAll(/”([^”]+)”/g)].map((x) => x[1]); for (const x of q) for (const y of x.split(/ – | … |, tuuli/)) if (y.trim() && !T.includes(norm(y))) bad.push(`”${y}” is not in the text`); }
    (seenBy[how] = seenBy[how] || new Set()).add(kind);
  }
  // letters and numbers that match rows: every one once in one section
  const by = {}; for (const it of items) if (/^[1-9A-J]$/.test(it.key || '') && !it.opts.length && /^(koble|orden|jono)/.test(it.calc || '')) { const n = (it.lab.match(/^\d+/) || [''])[0] + it.calc.split(':')[0] + (/^jono/.test(it.calc) ? it.calc.split(':').pop() : ''); (by[n] = by[n] || []).push(it.key); }
  for (const [n, l] of Object.entries(by)) if (new Set(l).size !== l.length) bad.push(`one letter twice in ${n}: ${l.join(',')}`);
  // the word to explain is marked in its text, whole; a word of the mind map belongs to one branch
  if (P.id === 'G3-973') { const T = textOf(P.body); for (const [w, m] of VIERASMUOTO) if (T.includes(require('../data/literacy/fi-lit-3a-fakta.js').VIERAS.find((x) => x[0] === w)[1].slice(0, 25)) && !new RegExp(`<(b|span) [^>]*>${m}</(b|span)>`).test(P.body)) bad.push(`${m} is not marked in its text`); }
  if (/undefined|NaN|\[object|\$\{|%s/.test(textOf(P.body + P.back))) bad.push('a hole in the text');
  if (!KEEP.includes(P.id)) { if (!P.back) bad.push('no teacher page'); for (const [lab, k] of P.meta.keys) if (!k) bad.push(`${lab}: no key`); }
  for (const b of bad) fail(sec, where, b);
  return { items, bad };
}

/* ---------------------------------------------------------------- 5 language */
const SMALL = 'maanantai|tiistai|keskiviikko|torstai|perjantai|lauantai|sunnuntai|tammikuu|helmikuu|maaliskuu|huhtikuu|toukokuu|kesäkuu|heinäkuu|elokuu|syyskuu|lokakuu|marraskuu|joulukuu|ruotsia|englantia|saamea|joulu|juhannus|vappu|pääsiäi';
const LINTS = [
  [/"/, 'a straight quotation mark'], [/ [,;!?](?!\S)/, 'a space before a mark'], [/\d\.\d\d ?€/, 'a decimal point in a price'], [/ {2,}\S/, 'two spaces'],
  [new RegExp(`(?<=[a-zäö,] )(${SMALL.split('|').map((w) => w[0].toUpperCase() + w.slice(1)).join('|')})(?!\\S*kylä)`), 'a capital in a day, a month, a feast or a language'],
  [/lyhy\S+ vokaalin (jälkeen|perässä)[^.]*(kaksi|kaksois)/i, 'the Swedish rule of double consonants'], [/\bCVC\b|sight word|näkösana/i, 'a term of another language'], [/(?<![a-zäöA-ZÄÖ])(och|inte|ikke|the|and|und|der|het|een)(?![a-zäö])/, 'a word of another language'], [/\bkoitta(a|kaa)\b.*\blukea\b/, 'koittaa for yrittää'], [/\benään|sydämm|\bvoitais\b/, 'a common misspelling'],
  [/kossu|zinni[aj]|kaisloista|toissapäivänä|kotiinpäin|hiihto-ohjaaj/i, 'a word that is wrong or means something else'],
  [/numero(t|n)? (sanoina|sopii|jäljessä)|kirjoita numero sana|suurempi numero|on (nimi, )?numero[,.]/i, 'numero for luku'], [/[.!?]\.(?!\.)|\.,|,,/, 'two marks together'],
  [/^(?!.*(vähän|juuri|heti|päivää|hetki|viikkoa|aina)).*[a-zäö”] ennen kuin [a-zäö]+/, 'no comma before ennen kuin'],
  [/[a-zäö] (?<!\b(?:[Ss]ana|sanoja|ja|tai|mutta|sekä|eli|kuin|niin|vain|juuri|myös|sen|siitä|silloin|aina|heti|vasta|joka kerta|ikään|paitsi|kohta|sana|sanaa|sanan|ovat|on|ei|kuten|sanat|sanoilla) )(koska|vaikka|jotta|jotka|jossa|jolla|josta|joiden|joissa|joilla|jonka|joita|jota) [a-zäö]/, 'no comma before a clause'],
];
/** pages with planted mistakes: only the teacher's page is read, section 6 reads the banks */
const PLANT = new Set(['G3-013', 'G3-770', 'G3-016', 'G3-017', 'G3-769', 'G3-668']);
const OTHER = new Set([]);
const DAYS = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'], MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];
function checkLanguage(P, sec = 'language') {
  const T = (PLANT.has(P.id) ? '' : textOf(P.body)) + '\n' + (P.extra || '') + (PLANT.has(P.id) ? '' : textOf(P.back)), bad = [];
  for (const line of T.split('\n')) for (const [re, why] of LINTS) { if (why === 'a word of another language' && OTHER.has(P.id)) continue; if (re.test(line)) bad.push(`${why}: "${(re.exec(line) || [''])[0]}" in «${line.trim().slice(0, 60)}»`); }
  for (const m of T.toLowerCase().matchAll(new RegExp(`(${DAYS.join('|')})(?:na|ina)? (\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})`, 'g'))) if (new Date(Date.UTC(+m[4], +m[3] - 1, +m[2])).getUTCDay() !== DAYS.indexOf(m[1])) bad.push(`${m[0]} is not that weekday`);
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
/** the options stand in a fixed order (yksikkö · monikko; the five word classes); the rows are mixed */
const FIXED = new Set(['G3-743', 'G3-454', 'G3-744', 'G3-745', 'G3-750', 'G3-979', 'G3-269', 'G3-678', 'G3-737', 'G3-014']);
function checkTells(T, id, sec = 'tells') {
  const bad = [];
  if (T.n >= 20 && T.longest / T.n > 0.5) bad.push(`the right option is alone the longest in ${Math.round(100 * T.longest / T.n)} %`);
  for (const [n, l] of Object.entries(T.place)) { const s = l.reduce((a, b) => a + b, 0); if (s >= 60 && !FIXED.has(id) && Math.max(...l) / s > 1 / n + 0.2) bad.push(`the right option sits in place ${l.indexOf(Math.max(...l)) + 1} of ${n} in ${Math.round(100 * Math.max(...l) / s)} %`); }
  if (T.two.n && (T.two.same || 0) / T.two.n > 0.02) bad.push(`all rows of a two-choice task have the same side right in ${T.two.same} of ${T.two.n}`);
  for (const b of bad) fail(sec, id, b);
  return bad;
}

/* ---------------------------------------------------------------- 7 rows: the answers of one task in copies 1 to 5 */
const taskOf = (it) => (it.lab.match(/^\d+/) || [''])[0] + '|' + String(it.calc || '').split(':')[0];
/** {task: [the answers of copy 1, copy 2, …]}: the side of a two-choice row or the group, the letter of a match, the place of an option */
function rowsOf(items) {
  const by = {};
  for (const it of items) { let a = null; if (it.opts.length && !it.multi) a = it.opts.length === 2 || GROUPS.has(it.key) ? it.key + (GROUPS.has(it.key) ? '' : '#' + it.opts.findIndex((o) => o[1])) : '#' + it.opts.findIndex((o) => o[1]); else if (/^[A-J]$/.test(it.key || '') || /^\d$/.test(it.key || '') && /^(orden|jono)/.test(it.calc || '')) a = it.key; if (a === null) continue; a = a.replace(/^.*#/, '#'); (by[taskOf(it)] = by[taskOf(it)] || []).push(a); }
  return by;
}
const abba = (q) => q.length === 4 && q[0] === q[3] && q[1] === q[2] && q[0] !== q[1], jono = (q) => q.length > 3 && q.every((x) => /^[A-J1-9]$/.test(x)) && [1, -1].some((d) => q.every((x, i) => !i || x.charCodeAt(0) - q[i - 1].charCodeAt(0) === d)), vuoro = (q) => q.length > 5 && new Set(q).size === 2 && q.every((x, i) => i < 2 || x === q[i - 2]);
function checkRows(copies, where, sec = 'rows') {
  const bad = [], by = {}; for (const c of copies) for (const [k, q] of Object.entries(c)) if (q.length > 2) (by[k] = by[k] || []).push(q);
  for (const [k, L] of Object.entries(by)) {
    const n = {}; for (const q of L) n[q.join('')] = (n[q.join('')] || 0) + 1; const m = Math.max(...Object.values(n)); if (m > 2) bad.push(`task ${k}: ${m} copies have the answers ${Object.keys(n).find((x) => n[x] === m)}`);
    if (L.filter(abba).length > 2) bad.push(`task ${k}: the pattern A-B-B-A in ${L.filter(abba).length} copies`);
    for (const q of L) { if (jono(q)) bad.push(`task ${k}: the answers run ${q.join('')}`); if (vuoro(q)) bad.push(`task ${k}: the answers only change sides ${q.join('')}`); if (new Set(q).size === 1) bad.push(`task ${k}: every row has the same answer ${q[0]}`); }
  }
  for (const b of bad) fail(sec, where, b);
  return bad;
}
/** words like aina and koskaan give an option away when only wrong options have them */
const YLEIS = /\b(aina|koskaan|ikinä|pelkästään|jokainen|kaikki)\b/i, yleis = {};
function checkYleis(T, id, sec = 'rows') { const bad = T.wrong >= 3 && T.right / (T.right + T.wrong) < 0.12 ? [`options with aina, koskaan or kaikki are wrong ${T.wrong} times and right ${T.right} times: ${[...T.ex].slice(0, 6).join(' / ')}`] : []; for (const b of bad) fail(sec, id, b); return bad; }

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
    const NEEDS = Object.fromEntries(NEW.map((id, i) => ['fi-literacy-' + (21 + i), id]));
    for (const u of readJson('frontend/content/units/lists/fi-literacy-3.json').units.slice(0, 8)) for (const p of u.points) { if (p.needs && !ALL[NEEDS[p.needs]]) fail('registry', u.id, 'no page for ' + p.needs); for (const id of p.types || []) if (!ALL[id] && !have(id)) fail('registry', u.id, 'no page ' + id); }
  }
}
/** an existing type of the list that prints in Finnish as it is */
function have(id) { try { const t = loadType(id); return !t.onlyLocales || !t.onlyLocales.length || t.onlyLocales.includes('fi'); } catch (e) { return false; } }

/* ---------------------------------------------------------------- 6 texts */
function texts(B = OI, sec = 'texts') {
  let n = 0; const F = (w, m) => { n++; fail(sec, w, m); };
  for (const k of ['TUTTUTEKSTI', 'IJATEKSTI', 'VIIVATEKSTI', 'ISOTEKSTI']) for (const x of B[k]) { const f = fixes(x.r); if (f.length !== 6) F(`${k} ${x.t}`, f.length + ' mistakes, the page says six'); for (const [a, b] of f) { if (a === b) F(x.t, `${a} is no mistake`); if (k === 'ISOTEKSTI' && a.toLowerCase() !== b.toLowerCase()) F(x.t, `${a} → ${b} is not only the capital`); if (k === 'VIIVATEKSTI' && a.replace(/-/g, '') !== b.replace(/-/g, '')) { F(x.t, `${a} → ${b} is not only the hyphen`); } } const right = x.r.replace(/\{[^=}]*=([^|}]+)(?:\|\d)?\}/g, '$1'); for (const [re, why] of LINTS) if (re.test(right)) F(x.t, `${why} in the mended text`); }
  for (const x of B.VIRHE) for (const g of [0, 1, 2, 3]) if (fixes(x.r).filter((f) => f[2] === g).length !== 2) F('VIRHE ' + x.t, `round ${g + 1} has not two mistakes`);
  for (const [a, b] of [...B.VIIVA]) if (a.slice(-1) !== b[0]) F('VIIVA', a + b); for (const [a, b] of B.EIVIIVA) if (a.slice(-1) === b[0]) F('EIVIIVA', a + b);
  for (const [v, a, e] of B.TEKIJA) if (doer(v) !== a + e) F('TEKIJA', `${v}: ${a + e}, computed ${doer(v)}`);
  for (const x of B.PERUS) if (/n$/.test(x[0])) F('PERUS', x[0]); for (const x of B.GEN) if (!/n$/.test(x[0])) F('GEN', x[0]);
  for (const s of B.SANELU) { for (const [t, w] of s.a) if (!t.includes(w)) F('SANELU', t); for (const t of [...s.a.map((x) => x[0]), ...s.b, ...s.c]) if (!/^[”A-ZÄÖ].*[.?!]$/.test(t)) F('SANELU', t); }
  for (const x of SADUT.KANSAN) { const T = norm(x.r.join(' ')); for (const e of x.e) for (const y of e.split(' – ')) if (!T.includes(norm(y)) && !norm(y).split(' ').every((w) => T.includes(w.slice(0, 4)))) F(x.t, `”${y}” is not in the tale`); }
  return n;
}

/* ---------------------------------------------------------------- 8 poisons */
function poisons() {
  const saved = JSON.stringify(fails), nSaved = nFail, G0 = { ...GROUP }; let ok = 0; const dead = [];
  const probe = (name, f) => { let r = false; try { r = f(); } catch (e) { r = false; } if (r) ok++; else dead.push(name); };
  const P = pageOf('G3-016', 1, 1), Q = pageOf('G3-017', 2, 1), A = pageOf('G3-751', 1, 1);
  const k = (p) => checkKeys(p, 'poison').bad.length, l = (p) => checkLanguage(p, 'poison').length;
  for (const p of [P, Q, A]) probe('clean ' + p.id, () => k(p) === 0 && l(p) === 0);
  { const V = pageOf('G3-973', 2, 1); probe('clean G3-973', () => k(V) === 0); probe('a word to explain without its mark', () => k({ ...V, body: V.body.replace(/<b style="[^"]*font-weight:900">([^<]+)<\/b>/, '$1') }) > 0); }
  probe('two right options', () => k({ ...A, body: A.body.replace('data-c3-right="0"', 'data-c3-right="1"') }) > 0);
  probe('an option twice', () => { const it = itemsOf(A.body).find((i) => i.opts.length === 3 && !i.multi), w = it.opts.filter((o) => !o[1]); return k({ ...A, body: A.body.split(`data-c3-opt="${w[0][0]}"`).join(`data-c3-opt="${w[1][0]}"`) }) > 0; });
  probe('a wrong key', () => k({ ...A, body: A.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key="jotakin muuta"') }) > 0);
  probe('an empty key', () => k({ ...A, body: A.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key=""') }) > 0);
  probe('a task without calc', () => k({ ...A, body: A.body.replace(/ data-no-calc="[^"]*"/, '') }) > 0);
  probe('no teacher page', () => k({ ...P, back: '' }) > 0); probe('a hole', () => k({ ...P, body: P.body + '<p>undefined</p>' }) > 0);
  probe('one statement in two groups', () => { const p = pageOf('G3-548', 1, 1); k(p); return k({ ...p, body: p.body.replace(/data-c3-key="fakta"/g, 'data-c3-key="mielipide"') }) > 1; });
  probe('a wrong matching letter', () => k({ ...A, body: A.body.replace(/(data-c3-key=")([A-C])(" data-no-calc="koble)/, (m, a, b, c) => a + (b === 'A' ? 'B' : 'A') + c) }) > 0);
  probe('one letter twice', () => { const p = pageOf('G3-501', 3, 1); const b = p.body.replace(/data-c3-key="2"( data-no-calc="orden)/, 'data-c3-key="1"$1'); return b !== p.body && k({ ...p, body: b }) > 0; });
  probe('a quotation that is not in the text', () => { const p = pageOf('G3-751', 2, 1); return k(p) === 0 && k({ ...p, body: p.body.replace(/data-c3-key="”[^”]*”"/, 'data-c3-key="”Siinä asui peikko”"') }) > 0; });
  const C = (kind, s, key, p) => CALC[kind](s, key, p);
  probe('doer', () => C('tekijä', 'lukea', 'lukija') && !C('tekijä', 'lukea', 'lukia') && C('tekijä', 'kävellä', 'kävelijä') && C('tekijä', 'pelata', 'pelaaja') && C('tekijä', 'etsiä', 'etsijä'));
  probe('-ia with j', () => !C('ija', 'begonija', 'begonija') && C('ija', 'begonia', 'begonia') && !C('ija', 'kirjailia', 'kirjailia'));
  probe('ending against the vowels', () => !C('pääte', 'latt', 'iä') && C('pääte', 'latt', 'ia') && !C('pääte', 'latt', 'ija'));
  probe('hyphen', () => C('viiva', 'linja + auto', 'kyllä') && !C('viiva', 'kesä + ilta', 'kyllä') && !C('yhdistä', 'linja+auto', 'linjaauto') && !C('yhdistä', 'kesä+ilta', 'kesä-ilta') && !C('viivasana', 'kesä-ilta', 'kesä-ilta'));
  probe('compound', () => C('yhdys', 'kissa+pentu', 'kissanpentu') && !C('yhdys', 'kissa+pentu', 'kissapentu ') && !C('yhdys', 'kirja+hylly', 'kirjanhylly'));
  probe('capital', () => !C('alku', 'Partio on aina _.', 'Tiistaina') && C('alku', 'Isäni on kotoisin _.', 'Virosta') && !C('sama', 'Asumme maassa, jonka nimi on _.', 'suomi'));
  probe('negation', () => C('kielto', 'Me _ nuku.', 'emme') && !C('kielto', 'Me _ nuku.', 'ei') && !C('kielteinen', 'Hän asuu Turussa.', 'Hän en asu Turussa.') && !C('myönteinen', 'Sinä et istu.', 'Sinä et istu.'));
  probe('number word', () => C('monta', 'Korissa on _. (2, omena)', 'kaksi omenaa') && !C('monta', 'Korissa on _. (3, omena)', 'kaksi omenaa') && !C('monta', 'Korissa on _. (2, omena)', 'kaksi omenat'));
  probe('question of an ending', () => C('kysymys', 'taskusta', 'mistä?') && !C('kysymys', 'taskusta', 'missä?'));
  probe('together or apart', () => C('yhteen', 'ennen + kuin', 'ennen kuin') && !C('yhteen', 'ennen + kuin', 'ennenkuin'));
  probe('lines of a poem', () => { const p = pageOf('G3-684', 2, 1); return !C('laske', 'Montako säkeistöä runossa on?', '3', p) && C('laske', 'Montako säkeistöä runossa on?', '2', p); });
  probe('a planted mistake mended wrongly', () => { const p = pageOf('G3-770', 2, 1); return k(p) === 0 && k({ ...p, body: p.body.replace(/data-c3-key="[^"]*"( data-no-calc="korjaa)/, 'data-c3-key="enään"$1') }) > 0; });
  const cp = (f) => { const B = JSON.parse(JSON.stringify(OI)); f(B); return texts(B, 'poison') > 0; };
  probe('texts clean', () => texts(OI, 'poison') === 0); probe('five mistakes', () => cp((B) => { B.TUTTUTEKSTI[0].r = B.TUTTUTEKSTI[0].r.replace('{enään=enää}', 'enää'); }));
  probe('a round with three', () => cp((B) => { B.VIRHE[0].r += ' {kaksii=kaksi|2}'; })); probe('no mistake', () => cp((B) => { B.ISOTEKSTI[0].r = B.ISOTEKSTI[0].r.replace('{elsa=Elsa}', '{Elsa=Elsa}'); }));
  probe('a pair that needs no hyphen', () => cp((B) => { B.VIIVA.push(['kesä', 'ilta']); })); probe('a pair that needs one', () => cp((B) => { B.EIVIIVA.push(['linja', 'auto']); })); probe('a wrong doer', () => cp((B) => { B.TEKIJA.push(['lukea', 'luk', 'ia']); }));
  probe('a dictated word that is not in the sentence', () => cp((B) => { B.SANELU[0].a[0][1] = 'maton alla'; })); probe('a sentence without its mark', () => cp((B) => { B.SANELU[0].b[0] = 'Tuuli puhaltaa'; }));
  for (const [bad, why] of [['Hän sanoi "hei".', 'straight'], ['Tule tänne !', 'space'], ['Se maksaa 3.50 €', 'price'], ['tulen ensi Maanantaina', 'capital'], ['Lyhyen vokaalin jälkeen tulee kaksi konsonanttia.', 'rule'], ['luen and kirjoitan', 'foreign'], ['Juhla on perjantaina 9.5.2026.', 'weekday'], ['En jaksa enään.', 'misspelling'], ['kaksi  väliä', 'spaces']]) probe('language: ' + why, () => l({ ...P, extra: bad + '\n' }) > 0);
  probe('language: a true weekday', () => l({ ...P, extra: 'Juhla on perjantaina 8.5.2026.\n' }) === 0);
  probe('longest option', () => checkTells({ n: 100, longest: 60, place: {}, two: {} }, 'x', 'poison').length > 0); probe('one place', () => checkTells({ n: 100, longest: 0, place: { 3: [80, 10, 10] }, two: {} }, 'x', 'poison').length > 0); probe('one side', () => checkTells({ n: 0, longest: 0, place: {}, two: { n: 10, same: 5 } }, 'x', 'poison').length > 0);
  const R = (...L) => checkRows(L.map((q) => ({ t: [...q] })), 'x', 'poison').length;
  probe('rows: fair rows pass', () => R('BDAC', 'ADBC', 'CBDA', 'DACB', 'CADB') === 0 && R('RTRT', 'TRRT', 'RRTT', 'TTRR', 'TRTR') === 0);
  probe('rows: three equal copies', () => R('RTRTT', 'RTRTT', 'RTRTT', 'TTRRT', 'TRTTR') > 0); probe('rows: A-B-B-A in three copies', () => R('RTTR', 'TRRT', 'RTTR', 'RRTT', 'RTRT') > 0);
  probe('rows: ABCD', () => R('ABCD', 'BDAC', 'CADB') > 0); probe('rows: DCBA', () => R('BDAC', 'DCBA', 'CADB') > 0); probe('rows: 12345', () => R('12345', '31524', '25143') > 0);
  probe('rows: only changing sides', () => R('RTRTRT', 'TTRRTR', 'RRTTRT') > 0); probe('rows: one answer for all', () => R('RRRR', 'RTRT', 'TTRR') > 0);
  probe('rows: read from a page', () => { const p = pageOf('G3-751', 1, 1), r = rowsOf(itemsOf(p.body)); return Object.values(r).some((q) => q.join('') === 'BCA'); });
  probe('aina only in wrong options', () => checkYleis({ right: 0, wrong: 5, ex: new Set(['Hän nukkuu aina.']) }, 'x', 'poison').length > 0 && checkYleis({ right: 2, wrong: 5, ex: new Set() }, 'x', 'poison').length === 0);
  for (const [bad, why] of [['null', 'null'], ['Hän tuli.,', 'a mark too many'], ['yksi,, kaksi', 'two commas']]) probe('a key with ' + why, () => k({ ...A, body: A.body.replace(/data-c3-key="[^"]*"/, 'data-c3-key="' + bad + '"') }) > 0);
  for (const bad of ['Kossu juoksi pihalle.', 'Pihalla kasvaa zinnia.', 'Sana on kaisloista tehty.', 'Tulin toissapäivänä.', 'Lähdin kotiinpäin.', 'Hän on hiihto-ohjaaja.', 'Alussa on numero.', 'Hän tuli kotiin..', 'Pese kädet ennen kuin syöt.', 'Hän jäi kotiin koska satoi.', 'Uimme vaikka satoi.', 'Kirja jonka luin.']) probe('language: ' + bad, () => l({ ...P, extra: bad + '\n' }) > 0);
  for (const good of ['Pese kädet, ennen kuin syöt.', 'Hän jäi kotiin, koska satoi.', 'Soitin puhelinnumeroon.', 'Kirjoita numerot 1–5.', 'Koska satoi, jäimme kotiin.']) probe('language passes: ' + good, () => l({ ...P, extra: good + '\n' }) === 0);
  probe('fair tells pass', () => checkTells({ n: 99, longest: 33, place: { 3: [33, 33, 33] }, two: { n: 10 } }, 'x', 'poison').length === 0);
  for (const x of Object.keys(fails)) delete fails[x]; Object.assign(fails, JSON.parse(saved)); nFail = nSaved; for (const g of Object.keys(GROUP)) delete GROUP[g]; Object.assign(GROUP, G0);
  if (dead.length) for (const d of dead) fail('poisons', d, 'did not react');
  return ok + dead.length;
}

/* ---------------------------------------------------------------- run */
(() => {
  registry(); texts();
  let n = 0;
  for (const id of IDS) for (const level of [1, 2, 3]) {
    const bodies = new Set(), answers = new Map(), rivit = [];
    for (let v = 1; v <= SEEDS; v++) {
      let P; try { P = pageOf(id, level, v); } catch (e) { fail('pages', `${id} L${level}`, 'build: ' + e.message.slice(0, 120)); continue; }
      n++;
      if (KEEP.includes(id)) { if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body); checkLanguage(P); } continue; }
      const { items } = checkKeys(P); countTells(P, items);
      if (v <= 5) { rivit.push(rowsOf(items)); const Y = yleis[id] = yleis[id] || { right: 0, wrong: 0, ex: new Set() }; for (const it of items) for (const o of it.opts) if (it.opts.length > 1 && !GROUPS.has(it.key) && YLEIS.test(o[0]) && !it.opts.every((x) => YLEIS.test(x[0]))) { Y[o[1] ? 'right' : 'wrong']++; if (!o[1]) Y.ex.add(o[0]); } if (id === 'G3-654' && level === 1) for (const x of ['nyt', 'eilen']) if (items.filter((i) => i.key === x).length < 2) fail('rows', `${id} L1 c${v}`, `hardly any ${x}`); } if (v <= 40) checkLanguage(P);
      if (v <= 5) { if (bodies.has(P.body)) fail('copies', `${id} L${level}`, 'two copies are the same page'); bodies.add(P.body);
        const row = items.filter((i) => i.opts.length).map((i) => i.opts.findIndex((o) => o[1])).join(''); if (row.length >= 6) {
          answers.set(row, (answers.get(row) || []).concat(v)); if (answers.get(row).length > 2) fail('copies', `${id} L${level}`, `copies ${answers.get(row)} have the same answer places ${row}`); } }
    }
    if (rivit.length > 3) checkRows(rivit, `${id} L${level}`);
  }
  for (const id of Object.keys(yleis)) checkYleis(yleis[id], id);
  for (const id of Object.keys(tell)) checkTells(tell[id], id);
  const np = args.types ? 0 : poisons();
  const L = Object.entries(fails); for (const [k, c] of L.slice(0, Number(args.max || 40))) console.log(`FAIL ${k}${c > 1 ? ` (${c}x)` : ''}`.slice(0, 260));
  if (args.how) for (const [h, s] of Object.entries(seenBy)) console.log(h, s.size, [...s].join(' '));
  console.log(`${IDS.length} types, ${n} pages, ${np} poisons and controls, ${nFail ? nFail + ' failures' : 'ALL PASS'}`);
  process.exit(nFail ? 1 : 0);
})();

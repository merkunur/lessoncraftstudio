#!/usr/bin/env node
/**
 * verify-nl-lit-k.js: the gate of batch nl-lit-k (Nederlandse taal, groep 2, Daily Teaching System, 2026-12-22): the 53 native
 * pages of types/_shared/native/nl.lit-k.js and the new types K-185 to K-199.
 *
 *   node qa/verify-nl-lit-k.js [--seeds=400] [--sweep=12] [--no-render] [--no-poison] [--only=K-903,...]
 *
 *   1  registry  every type loads and prints Dutch; the new ones refuse other languages; title <= 70 and used once in the
 *                Dutch strings; three level instructions of one line; skill sentence 120-170; the description of every copy
 *   2  pages     SEEDS seeds a level, read from the finished page and its teacher page: every row has the right answers it needs;
 *                the key says what the page marks; where a rule decides (sounds, rhyme, syllables, number of words, first letter,
 *                compounds, plurals, order of the tale, place of the cat) the answer is worked out again here from the words,
 *                never taken from the key; the line read aloud does not name the answer; copies 1-5 differ; a pair shares no
 *                order of answers; no picture is question and answer in one row
 *   3  tells     over the seeds: every place holds the answer in its share; the same place not three times running
 *   4  render    every type x level through the print pipeline (lints + the kit's verify), then SWEEP more seeds
 *   5  poisons   spoiled pages must fail with their own message, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW } = require(path.join(WG, 'types/_shared/native/_nl-lit-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 12)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)), READY = ['K-187', 'K-535', 'K-537'];
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s, unit: null })), variant, seedVariant: s, unit: null });

/* ---------------------------------------------------------------- Dutch, worked out here from the spelling */
const EXC = { robot: 'r oo b o t', thee: 't ee' };
const VOWS = 'a e i o u q aa ee oo uu ie oe eu ui ij ou'.split(' ');
/** the sounds of a word: letter pairs first, a single vowel before consonant + vowel is long, final d and b sound t and p */
function ph(w0) {
  const w = w0.toLowerCase().normalize('NFC').replace(/ë/g, 'e').replace(/ï/g, 'i').replace(/é/g, 'ee'); if (EXC[w]) return EXC[w].split(' ');
  const V = 'aeiouy', isV = (c) => !!c && V.includes(c), out = []; let i = 0; const M = { ch: ['g'], ng: ['ng'], nk: ['ng', 'k'], aai: ['aa', 'j'], ooi: ['oo', 'j'], oei: ['oe', 'j'], eeuw: ['ee', 'w'], ieuw: ['ie', 'w'], aa: ['aa'], ee: ['ee'], oo: ['oo'], uu: ['uu'], ie: ['ie'], oe: ['oe'], eu: ['eu'], ui: ['ui'], ij: ['ij'], ei: ['ij'], ou: ['ou'], au: ['ou'] };
  while (i < w.length) {
    const p = [4, 3, 2].map((n) => w.slice(i, i + n)).find((x) => M[x]); if (p) { out.push(...M[p]); i += p.length; continue; }
    const c = w[i];
    if (isV(c)) { const seen = out.some((x) => VOWS.includes(x)); if (i === w.length - 1) out.push(c === 'e' && seen ? 'q' : { a: 'aa', o: 'oo', u: 'uu', i: 'ie', e: 'ee', y: 'ie' }[c]); else if (c === 'e' && seen && /^e(r|l|n|m)?s?$/.test(w.slice(i))) out.push('q'); else if (!isV(w[i + 1]) && isV(w[i + 2])) out.push({ a: 'aa', o: 'oo', u: 'uu', i: 'ie', e: 'ee', y: 'ie' }[c]); else out.push(c === 'y' ? 'ie' : c); i++; continue; }
    if (c === w[i + 1]) { i++; continue; } if (i === w.length - 1 && (c === 'd' || c === 'b')) out.push(c === 'd' ? 't' : 'p'); else out.push(c); i++;
  }
  return out;
}
const snd = (s) => { const x = String(s).trim().toLowerCase().normalize('NFC'); return /^(.)\1\1$/.test(x) ? x[0] : { ei: 'ij', au: 'ou' }[x] || x; };
const syll = (w) => ph(w).filter((x) => VOWS.includes(x)).length, rime = (w) => { const p = ph(w.split(' ').pop()); let i = p.length - 1; while (i > 0 && !VOWS.includes(p[i])) i--; if (p[i] === 'q') { i--; while (i > 0 && !VOWS.includes(p[i])) i--; } return p.slice(i).join('.'); };
const NOART = /^(de |het |een |’t )/i, noun = (s) => String(s || '').toLowerCase().trim().replace(NOART, '');
const names = (txt, w) => { const n = noun(w); return n.length > 1 && new RegExp('(^|[^a-zà-ÿ])' + n.replace(/[.*+?^$()[\]{}|\\]/g, '\\$&') + '(en|s)?($|[^a-zà-ÿ])', 'i').test(txt.toLowerCase()); };
const words = (s) => s.replace(/[.!?…‘’“”,]/g, ' ').split(/\s+/).filter(Boolean);
const quo = (s) => (s.match(/‘([^’]*)’/) || ['', ''])[1];

function read(html, extra) {
  const $ = cheerio.load('<div id="c">' + html + '</div><div id="t">' + extra + '</div>'), root = $('#c [data-dk]'); $('style').remove();
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text().replace(/\u00a0/g, ' ') })).get();
  const part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text;
  const say = parts.filter((p) => !/^(Noem eerst|Antwoorden)/.test(p.label)).flatMap((p) => p.text.split(/\n(?=Rij \d+:|De rij met )/)).filter((l) => /^(Rij \d+:|De rij met )/.test(l)).map((l) => l.replace(/^(Rij \d+|De rij met [^:]*): /, ''));
  const facit = part(/^Antwoorden/), key = facit.split(/\n(?=\d+\. )/).filter((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, ''));
  const rows = root.find('[data-vk-row]').map((_, r) => { const o = $(r).find('[data-vk-opt]').map((__, x) => ({ w: ($(x).attr('data-vk-w') || '').replace(/\u00a0/g, ' '), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0), pic: $(x).find('img').first().attr('data-vk-pic') })).get(); return [{ need: Number($(r).attr('data-vk-need')), opts: o, lead: $(r).find('[data-vk-look] img').map((__, x) => $(x).attr('data-vk-pic')).get() }]; }).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-nl-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say, key, facit, part, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}

/* ---------------------------------------------------------------- one check a mode: (p, bad) */
const only = (r) => r.opts.filter((o) => o.right), right = (r) => (only(r)[0] || {}).w || '', wrong = (r) => r.opts.filter((o) => !o.right).map((o) => o.w), inOrder = (r) => only(r).slice().sort((a, b) => a.order - b.order).map((o) => o.w);
const each = (fn) => (p, bad) => p.rows.forEach((r, i) => fn(r, p.say[i] || '', p.key[i] || '', (m) => bad('row ' + (i + 1) + ': ' + m), p, i));
const both = (...f) => (p, bad) => f.forEach((g) => g(p, bad));
const secret = each((r, s, k, bad) => { if (right(r) !== 'bij' && names(s, right(r))) bad('the line read aloud names the answer: ' + right(r)); });
const norm = (s) => s.toLowerCase().replace(/\b(de|het|een)\b/g, '').replace(/[^a-zà-ÿ0-9]+/g, ' ').trim();
const keyed = each((r, s, k, bad) => { if (!norm(k).includes(norm(right(r)))) bad('the key says ' + k + ', the page ' + right(r)); wrong(r).forEach((w) => { if (norm(w).length > 3 && norm(k) === norm(w)) bad('the key names a wrong one: ' + w); }); });
/** three sentences read aloud, circle the number: the key gives the number and the sentence */
const numbers = each((r, s, k, bad) => { const n = right(r), m = k.match(/^nummer (\d): (.*)$/s); if (!m || m[1] !== n) return bad('the key ' + k + ', the page number ' + n); const l = [...s.matchAll(/(\d): ([^\n]*?)(?=\s{2,}\d: |$)/g)].map((x) => [x[1], x[2].trim()]); if (l.length !== r.opts.length) return bad(l.length + ' sentences for ' + r.opts.length + ' numbers'); const t = (l.find((x) => x[0] === n) || [])[1]; if (t !== m[2].trim()) bad('number ' + n + ' is not the sentence of the key: ' + t); if (new Set(l.map((x) => x[1])).size !== l.length) bad('two sentences are the same'); });
const yes = (re) => each((r, s, k, bad) => { if ((re.test(k) ? 'nee' : 'ja') !== right(r)) bad('yes or no: ' + k); });
const ids = (map) => each((r, s, k, bad) => { const w = map[right(r)]; if (!w || !w.test(k)) bad('the key ' + k + ', the page ' + right(r)); });
const by = (a, b, c) => (p, bad) => [a, b, c][p.lv - 1](p, bad), none = (p, bad) => { if (p.rows.length) bad('a row nobody checks'); if (!p.facit) bad('no word on what is right'); };
const twoSteps = each((r, s, k, bad) => { const o = inOrder(r); if (k !== `1: ${o[0]}, 2: ${o[1]}`) bad('the key ' + k); });
/** the sounds whose mouth looks like the one drawn */
const NEARM = { oo: ['oe', 'uu', 'eu', 'ui', 'o', 'u'], ie: ['i', 'ee', 'ij'], aa: ['a'], f: ['v', 'w'], s: ['z'], m: ['p', 'b'], l: ['n', 't', 'd'] };
const TALE = ['opweg', 'stro', 'takken', 'blazen', 'steen', 'wegrennen'], EVEN = { schaap: 'schapen', voet: 'voeten', boom: 'bomen', kip: 'kippen', boot: 'boten', ei: 'eieren' };
const joins = (a, w) => a.join('').toLowerCase() === w.toLowerCase() || ph(a.join('')).join() === ph(w).join();
const verse = (s) => { const w = s.split(/[,.!?]/).map((x) => words(x).pop()).filter(Boolean), z = w.pop(); return w.some((x) => x !== z && x.slice(-5) !== (z.length > 6 ? z.slice(-5) : 0) && rime(x) === rime(z)); };
const C = {
  naam: by(each((r, s, k, b) => { const n = s.match(/^([^.]+)\. Kies/); if (!n || n[1] !== right(r) || k !== right(r)) b('the name read is not the one marked: ' + s); }),
    each((r, s, k, b) => { const n = s.split('.')[0]; if (right(r)[0] !== n[0]) b(n + ' and ' + right(r)); if (wrong(r).some((w) => w[0] === n[0] || ph(w)[0] === ph(n)[0])) b('two names begin like ' + n); if (k !== n + ' en ' + right(r)) b('the key ' + k); }),
    each((r, s, k, b) => { const n = (s.match(/Dit is ([^.]+)\./) || [])[1] || ''; if (inOrder(r).join('') !== n) b('the letters do not make ' + n); if (!k.startsWith(n + ': ') || r.opts.some((o) => !k.includes(`${o.w} is ${o.order}`))) b('the key ' + k); })),
  begroeten: by(both(secret, keyed), numbers, numbers),
  kring: by(both(keyed), yes(/: nee$/), keyed), luisteren: by(both(secret, keyed), yes(/^helpt niet/), twoSteps),
  talen(p, bad) { const l = p.root.find('[data-nlk-taal]').map((_, e) => p.$(e).attr('data-nlk-taal')).get(); if (p.lv < 3 && (l.length < 3 || l.some((w) => !p.child.includes(w)))) bad('the words of the page: ' + l); if (/(Turks|Arabisch|Pools): /.test(p.child + p.teacher)) bad('a word in a language nobody checked'); },
  geluiden: by(both(secret, keyed), both(secret, keyed), both(twoSteps, each((r, s, k, b) => { if (inOrder(r).some((w) => names(s, w))) b('the noise names it'); }))),
  zelfdewoord: by(...[0, 1].map(() => each((r, s, k, b) => { const [x, y] = s.split(' – '); if ((x === y ? 'zelfde' : 'anders') !== right(r) || !k.endsWith(x === y ? ': hetzelfde' : ': anders')) b(s + ' / ' + k); if (x !== y && ph(x).join() === ph(y).join()) b(s + ' sound the same'); })), each((r, s, k, b) => { if (quo(s) !== right(r) || k !== right(r)) b(s + ' / ' + right(r)); })),
  versjes(p, bad) { if (p.lv === 2) each((r, s, k, b) => { const m = k.match(/^(.+) – (.+)$/); if (!m || m[2] !== right(r)) return b('the key ' + k); if (rime(m[1]) !== rime(m[2])) b(k + ' do not rhyme'); wrong(r).forEach((w) => { if (rime(w) === rime(m[1])) b(w + ' rhymes too'); }); })(p, bad); if (p.lv === 3) each((r, s, k, b) => { const j = r.opts.findIndex((o) => o.right); if (!k.includes(' ' + ['eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde', 'zevende'][j] + ' kind')) b('the key ' + k); })(p, bad); },
  boek: by(each((r, s, k, b) => { if (!names(s.replace(', met de titel', ''), right(r)) || k !== right(r)) b(s + ' / ' + right(r)); }), each((r, s, k, b) => { if (!names(s, right(r)) || k !== right(r)) b(s + ' / ' + right(r)); }), (p, bad) => { if (inOrder(p.rows[0]).join() !== 'de voorkant,de bladzijden,de achterkant') bad('the order of a book'); }),
  richting(p, bad) { if (p.lv < 3) { p.rows.forEach((r) => { if (right(r) !== (p.lv === 1 ? 'rechts' : 'goed')) bad('the way of reading'); }); p.root.find('[data-vk-opt]').each((_, e) => { if (p.$(e).find('[data-nlk-weg]').attr('data-nlk-weg') !== p.$(e).attr('data-vk-w')) bad('the arrow is not what it says'); }); each((r, s, k, b) => { if (k !== (r.opts[0].right ? 'het linkerplaatje' : 'het rechterplaatje')) b('the key ' + k); })(p, bad); return; }
    each((r, s, k, b) => { const z = s.split('. ')[0], j = r.opts.findIndex((o) => o.right); if (r.opts.map((o) => o.w).join(' ').replace(/\.$/, '') !== z) b('the words on the page'); if (/begin je te lezen/.test(s) && j !== 0) b('not the first word'); if (/tweede regel/.test(s) && (j === 0 || j === r.opts.length - 1 && r.opts.length > 3)) b('not a second line'); if (k !== right(r).replace(/\.$/, '')) b('the key ' + k); })(p, bad); },
  voorspellen: by(each((r, s, k, b) => { if (!names(k, right(r)) || !k.startsWith((s.match(/‘([^’]+)’/) || [])[1])) b(s + ' / ' + right(r)); }), numbers, numbers),
  verhaal: (p, bad) => { if (!p.parts.some((x) => x.text.length > 180)) bad('no story'); keyedAny(p, bad); if (p.rows.length > 1) p.rows.forEach((r, i) => { if (!/^\d$/.test(right(r))) p.say.forEach((q, j) => { if (names(q, right(r))) bad('question ' + (j + 1) + ' names the answer of question ' + (i + 1)); }); }); },
  tekenverhaal: (p, bad) => { if (p.rows.length) keyedAny(p, bad); if (!p.facit) bad('no word on what is right'); },
  nieuwwoord: by(both(secret, keyed), both(secret, keyed), yes(/^klopt niet/)),
  tweewoorden(p, bad) { if (p.lv === 1) each((r, s, k, b) => { const q = (s.match(/óók (\S+)\?/) || [])[1] || ''; if (!names(right(r), q) || !names(s.split('.')[0], q)) b(q + ' / ' + right(r)); if (wrong(r).some((w) => names(w, q))) b('two right for ' + q); if (!k.includes(right(r))) b('the key ' + k); })(p, bad); if (p.lv === 2) each((r, s, k, b) => { const q = s.split('.')[0]; if (only(r).length !== 2 || r.opts.some((o) => names(o.w, q) !== o.right)) b(q + ': ' + r.opts.map((o) => o.w)); only(r).forEach((o) => { if (!k.includes(o.w)) b('the key ' + k); }); })(p, bad); if (p.lv === 3) each((r, s, k, b) => { const q = k.split(':')[0]; if (!names(s, q) || !k.endsWith(': ' + right(r))) b('the key ' + k); })(p, bad); },
  beeldwoordenboek: each((r, s, k, b) => { const w = s.split('.')[0]; if (w[0] !== right(r) || wrong(r).includes(w[0])) b(w + ' on page ' + right(r)); const m = k.match(/^(\S+): de (.) van (\S+)$/); if (!m || m[1] !== w || m[2] !== right(r) || m[3][0] !== m[2]) b('the key ' + k); }),
  mijnwoorden: by(keyed, both(secret, keyed), none),
  overal: by(yes(/alleen een plaatje$/), both(secret, keyed), none),
  zinwoorden(p, bad) { if (p.lv === 2) { const n = p.root.find('[data-nlk-zin], .vk-row').length; if (!n) bad('no rows'); p.say.forEach((s, i) => { const c = words(s).length; if (!(p.key[i] || '').startsWith(c + ' rondjes: ') || p.key[i].split(': ')[1].split(' | ').join(' ') !== words(s).join(' ')) bad('row ' + (i + 1) + ': ' + c + ' words, the key ' + p.key[i]); }); return; }
    each((r, s, k, b) => { if (p.lv === 1) { const n = words(s).length; if (Number(right(r)) !== n || !k.startsWith(n + ' woorden: ')) b(n + ' words / ' + k); } else { if (wrong(r).some((w) => words(w).length >= words(right(r)).length)) b('not the longest'); if (!k.startsWith(right(r).replace(/\.$/, ''))) b('the key ' + k); } })(p, bad); },
  langkort: each((r, s, k, b, p) => { if (p.lv === 1) { if (wrong(r).some((w) => syll(w) >= syll(right(r)))) b('not the longest: ' + s); if (!k.startsWith(`${right(r)} (${syll(right(r))} `)) b('the key ' + k); } else if (p.lv === 2) { if (syll(s) !== Number(right(r)) || k.split(':')[0].split(' – ').length !== syll(s) || k.split(':')[0].split(' – ').join('') !== s) b(s + ' ' + syll(s) + ' / ' + k); } else { const n = inOrder(r).map(syll); if (n.join() !== '1,2,3' && n.some((x, i) => i && x <= n[i - 1])) b(inOrder(r) + ' ' + n); if (k.replace(/[-\d ]/g, '') !== inOrder(r).join(',')) b('the key ' + k); } }),
  samenstelling: each((r, s, k, b, p) => { if (p.lv === 1) { const m = s.match(/^(\S+) … (\S+?)\. Samen/); if (!m || !joins([m[1], m[2]], right(r))) b(s + ' / ' + right(r)); if (k !== right(r)) b('the key ' + k); } else if (p.lv === 2) { const w = s.split('.')[0], [x, y] = k.split(' en '); if (!only(r).every((o) => [x, y].includes(o.w)) || !joins([x, y], w)) b(w + ' / ' + k); } else less(r, s, k, b); }),
  klankgroepen: each((r, s, k, b, p) => { if (p.lv === 1) { const m = s.match(/^(\S+) … (\S+?)(?: … (\S+?))?\. Welk/); if (!m || !joins(m.slice(1).filter(Boolean), right(r))) b(s + ' / ' + right(r)); if (!k.endsWith(' is ' + right(r))) b('the key ' + k); } else if (p.lv === 2) less(r, s, k, b); else { const m = s.match(/^(\S+) … (\S+?)\. Draai/); if (!m || !joins([m[2], m[1]], right(r))) b(s + ' / ' + right(r)); if (!k.endsWith(' wordt ' + right(r))) b('the key ' + k); } }),
  soorten: both(ids({ verhaal: /^verhaal/, versje: /^versje/, weetjes: /^weetjes/ }), each((r, s, k, b) => { if (verse(s) !== (right(r) === 'versje')) b('a verse rhymes, the rest does not: ' + s.slice(0, 60)); if (right(r) === 'weetjes' && /(er was eens|op een dag|op een morgen|‘)/i.test(s)) b('a fact book does not tell'); })),
  sprookje: (p, bad) => { if (p.lv === 3) { secret(p, bad); keyed(p, bad); return; } ids({ sprookje: /^sprookje/, dieren: /^dierenverhaal/, versje: /^versje/ })(p, bad); each((r, s, k, b) => { if (verse(s) !== (right(r) === 'versje')) b('a verse rhymes: ' + s.slice(0, 60)); })(p, bad); },
  navertellen(p, bad) { const o = inOrder(p.rows[0]), ix = o.map((x) => TALE.indexOf(x)); if (ix.some((x, i) => x < 0 || (i && x <= ix[i - 1]))) bad('the order of the tale: ' + o); if (o.length !== [3, 4, 6][p.lv - 1]) bad('steps'); const W = { opweg: 'op weg', stro: 'stro', takken: 'takken', blazen: 'blaast', steen: 'steen', wegrennen: 'rent weg' }; o.forEach((x, i) => { if (!new RegExp(`(^|\\n)${i + 1}: [^\\n]*${W[x]}`).test(p.facit)) bad('the key at ' + (i + 1)); }); },
  probleem: by(both(secret, keyed), numbers, (p, bad) => { const o = inOrder(p.rows[0]); if (o.map((x) => noun(x)).join() !== 'opa,oma,noor,hond,kat,muis') bad('the order of the tale: ' + o); o.forEach((x, i) => { if (!p.facit.includes(`${i + 1}: ${x}`)) bad('the key at ' + (i + 1)); }); const t = p.part(/^De grote raap/).toLowerCase(), at = o.map((x) => t.search(new RegExp('\\b' + noun(x) + '\\b'))); if (at.some((x) => x < 0)) bad('one of them is not in the tale'); }),
  tweeverhalen(p, bad) { const st = p.parts.filter((x) => x.text.length > 120 && !/^(Zo gaat|Goed om|Voorlezen|Antw|Wat leert|Daarna)/.test(x.label)); if (st.length !== 2) return bad(st.length + ' stories'); each((r, s, k, b) => { const w = right(r), want = w === 'allebei' ? 'allebei' : st[w === 'een' ? 0 : 1].label; if (k !== want) b('the key ' + k + ', the page ' + want); })(p, bad); },
  poppenkast(p, bad) { if (p.lv < 3) { each((r, s, k, b) => { if (noun(k) !== right(r)) b('the key ' + k); })(p, bad); each((r, s, k, b) => { if (names(s, right(r))) b('the animal names itself: ' + s); })(p, bad); } else if (inOrder(p.rows[0]).join() !== 'ezel,hond,kat,haan') bad('the order in which they come: ' + inOrder(p.rows[0])); },
  robottaal: each((r, s, k, b) => { const m = s.match(/^(\S+) … (\S+)$/); if (!m) return b(s); const w = snd(m[1]) + m[2]; if (ph(w).join() !== ph(right(r)).join()) b(s + ' is not ' + right(r)); if (wrong(r).some((x) => ph(x).join() === ph(w).join())) b('two right'); if (k !== right(r)) b('the key ' + k); }),
  klankenplakken: each((r, s, k, b, p) => { if (p.lv === 1) { const a = s.split(' … ').map(snd); if (a.join() !== ph(right(r)).join()) b(a + ' is not ' + right(r)); if (k !== right(r)) b('the key ' + k); } else if (p.lv === 2) { const m = s.match(/de (\S+) in (\S+)\?/), q = ph(m[2]), x = snd(m[1]); if (q.filter((c) => c === x).length !== 1 || (q[0] === x ? 'begin' : q[q.length - 1] === x ? 'eind' : '?') !== right(r)) b(s); if (k !== m[2] + ': ' + (right(r) === 'begin' ? 'vooraan' : 'achteraan')) b('the key ' + k); } else { const m = s.match(/^Dit is (\S+)\. Haal de (\S+) weg en zet er de (\S+) voor/), q = ph(m[1]); if (q[0] !== snd(m[2]) || [snd(m[3])].concat(q.slice(1)).join() !== ph(right(r)).join()) b(s + ' / ' + right(r)); if (k !== m[1] + ' wordt ' + right(r)) b('the key ' + k); } }),
  letterofwoord: each((r, s, k, b, p) => { if (p.lv === 1) { const l = snd(s).length === 1; if ((l ? 'letter' : 'woord') !== right(r) || !k.endsWith(l ? ': één letter' : ': een woord')) b(s + ' / ' + k); } else if (p.lv === 2) { if (r.opts.some((o) => o.right !== o.w.length > 1)) b('words and letters: ' + r.opts.map((o) => o.w)); if (k !== only(r).map((o) => o.w).join(' en ')) b('the key ' + k); } else { if (s !== right(r) || k !== s) b(s + ' / ' + right(r)); const d = (x) => x.length; if (Math.abs(d(right(r)) - d(wrong(r)[0])) < 5) b('the two words are nearly as long'); } }),
  eersteletter(p, bad) { if (p.lv === 1) return each((r, s, k, b) => { const w = s.split('.')[0]; if (w[0] !== right(r) || ph(w)[0] !== right(r)) b(w + ' ' + right(r)); if (k !== w + ': ' + right(r)) b('the key ' + k); })(p, bad); p.key.forEach((k, i) => { if (p.lv === 2) { const [w, l] = k.split(': '); if (w[0] !== l || ph(w)[0] !== l) bad('row ' + (i + 1) + ': the key ' + k); } else { const w = (p.say[i] || '').split('.')[0]; if (k.split(' – ').join('') !== w || k.split(' – ').length !== ph(w).length) bad('row ' + (i + 1) + ': the key ' + k + ' of ' + w); } }); },
  vertelhand: by(keyed, none, none), raadsels: both(secret, (p, bad) => p.rows.forEach((r, i) => { if (noun(p.key[i]) !== noun(right(r))) bad('the key ' + p.key[i]); })),
  gevoel: by(both(secret, keyed), both(secret, keyed), both(secret, keyed)),
  kleurdictee(p, bad) { if (!p.key.length) bad('no key'); p.key.forEach((k) => { const c = k.split(', ').map((x) => x.split(': ')[1]); if (c.length < 3 || new Set(c).size !== c.length) bad('the colours ' + k); c.forEach((x) => { if (!p.teacher.split('Antwoorden')[0].includes(x)) bad(x + ' is not asked'); }); }); },
  doorvragen: numbers, stem: (p, bad) => { ids({ fluisteren: /^fluisteren/, praten: /^praten/, roepen: /^roepen/ })(p, bad); each((r, s, k, b) => { if (/(fluister|roept|roep |schreeuw)/i.test(s)) b('the line names the voice: ' + s); })(p, bad); },
  hulp: by(both(secret, keyed), numbers, ids({ zelf: /^zelf/, hulp: /^iemand halen/ })),
  meervoud: by(each((r, s, k, b) => { const pl = /(en|s)$/.test(s) && !/^(glas|huis|muis|bus|kuiken|varken|doos|roos|vis|mes|jas|tas|kaas|vos|das|fles|fiets|haas|neus|vaas|deken|kussen|gans|schoen|laars)$/.test(s); if ((pl ? 'meer' : 'een') !== right(r) || !k.endsWith(pl ? ': meer dan één' : ': één')) b(s + ' / ' + k); }), each((r, s, k, b) => { if (s !== right(r) || k !== s) b(s + ' / ' + right(r)); }), both(numbers, each((r, s, k, b) => { const w = (s.match(/^Eén (\S+?),/) || [])[1], x = k.split(': ')[1]; if (!w || !(EVEN[w] ? EVEN[w] === x : /(en|s)$/.test(x) && x.slice(0, 3) === w.slice(0, 3))) b(w + ' / ' + x); }))),
  bewegen: by(keyed, both(secret, keyed), (p, bad) => { twoSteps(p, bad); each((r, s, k, b) => { const o = inOrder(r), at = o.map((w) => s.toLowerCase().indexOf(w)); if (at[0] < 0 || at[1] <= at[0]) b(s + ' / ' + o); })(p, bad); }),
  langezin(p, bad) { if (p.lv === 1) each((r, s, k, b) => { if (!s.split('. ')[0].endsWith(right(r)) || k !== right(r)) b(s + ' / ' + right(r)); })(p, bad); else if (p.lv === 2) each((r, s, k, b) => { const [a, z] = s.split(' – '), t = z || '', w = /, omdat /.test(t) ? 'waarom' : /(’s morgens|’s nachts|vanavond|morgen|elke )/.test(t) ? 'wanneer' : / (door|op|onder|in) /.test(t.replace(a.replace(/\.$/, ''), ' ')) ? 'waar' : '?'; if (w !== right(r) || k !== w) b(s + ' ' + w); })(p, bad); else none(p, bad); },
  weetjes(p, bad) { const t = p.parts.find((x) => x.text.length > 200 && !/^(Zo gaat|Voorlezen|Vragen|Klopt|Welke)/.test(x.label)); if (!t) return bad('no text'); if (p.lv === 1) keyed(p, bad); else if (p.lv === 2) numbers(p, bad); else yes(/^klopt niet/)(p, bad); },
  uitlegplaatje(p, bad) { if (p.lv === 3) return none(p, bad); each((r, s, k, b) => { if (!k.startsWith(right(r) + ': ')) b('the key ' + k); if (p.lv === 1 && !names(s, k.split(': ')[1])) b(s + ' / ' + k); if (p.lv === 2 && names(s, k.split(': ')[1])) b('the line names the part'); })(p, bad); },
  stappen(p, bad) { const o = p.rows.flatMap(inOrder).map(Number); if (o.some((x, i) => i && x <= o[i - 1])) bad('the order of the steps ' + o); if (p.facit.split('\n').filter((l) => /^\d: /.test(l)).length !== o.length) bad('the key'); if (!p.parts.some((x) => x.text.length > 60 && /\./.test(x.text) && !/^(Zo|Goed|Daarna|Wat|Antw)/.test(x.label))) bad('nothing to read aloud'); },
  media: by(...[0, 1].map(() => ids({ boek: /^prentenboek/, scherm: /^scherm/, luister: /^luisterboek/ })), none),
  poster: by(keyed, numbers, none),
  onderzoek: by(...[0, 1].map(() => ids({ kijken: /zelf kijken$/, vragen: /iemand vragen$/, boek: /in een boek$/ })), none),
  kaart: none, dicteren: none, lievelingsboek: none, boekkiezen: none, meegemaakt: none, praatplaat: none, bericht: none, versier: none, mening: none, terugkijken: none,
  uitleg(p, bad) { const t = p.parts.map((x) => x.text).join(' ').toLowerCase(), r = p.rows[0]; only(r).forEach((o) => { if (!names(p.facit, o.w)) bad('the key misses ' + o.w); }); wrong(r).forEach((w) => { if (names(p.facit, w)) bad('the key names ' + w); }); if (!t) bad('no text'); if (p.lv === 2 && !names(p.facit.split('Het eerst')[1] || '', right(p.rows[1]))) bad('what comes first'); if (p.lv === 3) inOrder(p.rows[1]).forEach((w, i) => { if (!p.facit.includes(`${i + 1}: ${w}`)) bad('the key at ' + (i + 1)); }); },
  mond: each((r, s, k, b, p) => { if (p.lv < 3) { const x = snd(s.split('.')[0]), h = (w) => ph(w).includes(x); if (!h(right(r)) || wrong(r).some(h)) b(x + ': ' + r.opts.map((o) => o.w)); wrong(r).forEach((w) => { if ((NEARM[x] || []).some((z) => ph(w).includes(snd(z)))) b(w + ' is made with nearly the same mouth as ' + x); }); if (!k.endsWith(' hoor je in ' + right(r))) b('the key ' + k); } else { const q = ph(s); if (!q.includes(snd(right(r))) || wrong(r).some((w) => q.includes(snd(w)))) b(s + ' / ' + right(r)); if (snd(k.split(': ')[1]) !== snd(right(r)) || !k.startsWith(s + ': ')) b('the key ' + k); } }),
  lijstje(p, bad) { if (p.lv === 2) p.key.forEach((k) => { const [w, l] = k.split(': '); if (!w.startsWith(l) || l.length > 2) bad('the key ' + k); }); none({ ...p, rows: [] }, bad); },
  kanecht: ids({ echt: /kan echt$/, bedacht: /bedacht$/ }), eend: keyed,
  blijfbij: by(both(secret, keyed), (p, bad) => { const [y, n] = p.facit.split('Hoort er niet bij:'); only(p.rows[0]).forEach((o) => { if (!names(y, o.w)) bad('the key misses ' + o.w); }); wrong(p.rows[0]).forEach((w) => { if (!names(n || '', w)) bad('the key misses the one that does not belong: ' + w); }); }, none),
  luisteraars: by(keyed, ids({ harder: /^harder praten/, laten: /^iets laten zien/, uitleggen: /^het uitleggen/, doorgaan: /^doorgaan/ }), numbers),
  waarom: by(keyed, ids({ lachen: /lachen$/, uitleggen: /uitleggen$/, vragen: /vragen$/, goedmaken: /goedmaken$/ }), numbers),
  poes: by(...[0, 1].map(() => each((r, s, k, b) => { const m = s.replace(/\.$/, '').replace('De poes zit', 'de poes'); if (m !== right(r)) b(s + ' / ' + right(r)); if (k !== s.replace(/\.$/, '')) b('the key ' + k); })), yes(/^klopt niet/)),
};
function less(r, s, k, b) { const m = s.match(/^Zeg (\S+?)\. Zeg het nog eens, maar (?:nu zonder|laat) (\S+?)( weg)?\.$/); if (!m) return b('the question ' + s); const w = right(r), q = [w + m[2], m[2] + w]; if (!q.some((x) => ph(x).join() === ph(m[1]).join() || x === m[1])) b(m[1] + ' without ' + m[2] + ' is not ' + w); if (k !== `${m[1]} zonder ${m[2]} is ${w}`) b('the key ' + k); }
function keyedAny(p, bad) { p.rows.forEach((r) => { if (r.need > 1 && r.opts.some((o) => o.order)) inOrder(r).forEach((w, i) => { if (!p.facit.includes(`${i + 1}: ${w}`)) bad('the key at ' + (i + 1) + ' is not ' + w); }); }); each((r, s, k, b) => { if (/^nummer/.test(k)) { if (!k.startsWith('nummer ' + right(r) + ':')) b('the key ' + k); } else if (r.need === 1 && !norm(k).includes(norm(right(r)))) b('the key says ' + k + ', the page ' + right(r)); })(p, bad); }
/** a number of pages have more equal marks in one row on purpose */
const MANY = ['richting'], NOTPLACE = ['richting', 'langkort', 'versjes'];

function faults(html, extra) {
  const f = [], bad = (m) => f.push(m), p = read(html, extra), flat = (html + extra).replace(/src="[^"]*"/g, '');
  if (!p.root.length) bad('no page'); if (/undefined|NaN|\[object|\bnull\b/.test(p.child + p.teacher)) bad('a hole in the text');
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(p.child + p.teacher)) bad('a straight apostrophe'); if (/["“”]/.test(p.child + p.teacher)) bad('another kind of quotes'); if (/[\u{1F300}-\u{1FAFF}]/u.test(flat)) bad('an emoji'); if (/ [?!:;,.](\s|$)/.test(p.teacher.replace(/ …/g, ''))) bad('a space before a sign: ' + p.teacher.match(/.{0,20} [?!:;,.](\s|$)/)[0]);
  { const o = (p.teacher.match(/‘/g) || []).length, c = (p.teacher.match(/’/g) || []).length; if (o > c) bad('a quote that is not closed'); }
  if (p.parts.length < 3 || p.parts.some((x) => !x.label || x.text.trim().length < 2)) bad('a part of the teacher page is empty');
  p.rows.forEach((r, i) => { const n = only(r).length; if (n !== r.need) bad('row ' + (i + 1) + ': ' + n + ' right for ' + r.need); const o = only(r).map((x) => x.order).filter(Boolean).sort((a, b) => a - b); if (o.length && r.opts.length && p.mode !== 'stappen' && o.join() !== o.map((_, j) => j + 1).join()) bad('the numbers are not 1, 2, 3'); if (!MANY.includes(p.mode) && new Set(r.opts.map((x) => x.w)).size !== r.opts.length) bad('an answer twice in a row'); if (r.lead.length && r.opts.some((x) => x.pic && r.lead.includes(x.pic))) bad('row ' + (i + 1) + ': the question picture is an answer'); });
  const vis = p.$('#c [data-vk-opt] img, #c [data-vk-look] img').filter((_, e) => !p.$(e).attr('data-svk-again') && !p.$(e).closest('[data-svk-panel]').length).map((_, e) => p.$(e).attr('data-vk-pic')).get(), dup = vis.find((x, i) => vis.indexOf(x) !== i); if (dup) bad('a picture twice: ' + dup);
  if (C[p.mode]) try { C[p.mode](p, bad); } catch (e) { bad('the page cannot be read: ' + e.message); } else bad('no check for ' + p.mode);
  return { f, p };
}

/** the description a published copy carries: 120 to 170 characters, or publishing refuses the copy */
const descBad = (t) => [...t].length < 120 || [...t].length > 170;
function describe(list) {
  const { buildManifest } = require(path.join(WG, 'emit', 'manifest.js')), { buildDeckHtml } = require(path.join(WG, 'emit', 'deck-html.js')), out = [];
  for (const id of list) { const t = loadType(id); for (const [d, v0] of [[2, 1], [1, 6], [3, 11]]) { const s = withLevelInstruction(resolveStrings(id, 'nl', t), id, d, 'nl');
    for (let v = v0; v < v0 + 5; v++) { const m = buildManifest({ spec: t, cacheTheme: null, difficulty: d, locale: 'nl', variant: v, unit: null, deckId: 'x', generatedAt: 'x', strings: s, imagesUsed: [], indexable: false, interactive: null }), h = buildDeckHtml({ manifest: m, spec: t, strings: s, locale: 'nl', preview: { dataUri: 'data:,', width: 10, height: 10 } }), $ = cheerio.load(h); out.push([`${id} L${d} copy ${v}`, $('meta[name="description"]').attr('content') || '', $('title').text()]); } } }
  return out;
}
const pattern = (p) => p.rows.map((r) => r.opts.map((o) => o.order || (o.right ? 'R' : '.')).join('')).join('/');
(async () => {
  const t0 = Date.now(), types = {}, nl = require(path.join(WG, 'i18n/strings.nl.json')), titles = {};
  for (const x of Object.values(nl.types || nl)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, id + ' does not load: ' + e.message); continue; } types[id] = t;
    const S = resolveStrings(id, 'nl', t), own = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'nl')), sk = t.skillSentence && t.skillSentence.nl;
    ok(titles[S.title] === 1, id + ' title used ' + titles[S.title] + ' times: ' + S.title); ok(new Set(own.map((x) => x.instruction)).size === 3, id + ' level instructions'); ok(own.every((x) => x.instruction && x.instruction.length <= 92), id + ' instruction too long: ' + own.map((x) => x.instruction.length));
    own.forEach((o, l) => ok(o.title.length <= 70 && !/\{|undefined/.test(o.title), id + ' L' + (l + 1) + ' title ' + o.title)); ok(own[1].instruction === [].concat(REG[id].lv[1]).pop(), id + ' the strings file has another instruction than the registry');
    ok(sk && sk.full.length >= 120 && sk.full.length <= 170, id + ' skill sentence ' + (sk && sk.full.length));
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng(1) }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'nl', id + ' prints another language'); }
  }
  { const D = describe(ONLY.length ? IDS : IDS.concat(READY)); for (const [n, t, ti] of D) { ok(!descBad(t), `${n}: a description of ${[...t].length} characters: ${t}`); ok(ti && [...ti].length <= 100, `${n}: a title of ${[...ti].length} characters`); } console.log('descriptions: ' + D.length + ' copies, ' + Math.min(...D.map((x) => [...x[1]].length)) + ' to ' + Math.max(...D.map((x) => [...x[1]].length)) + ' characters'); if (process.env.SHOW_DESC) D.filter((x) => / copy (1|6|11)$/.test(x[0])).forEach((x) => console.log([...x[1]].length, x[0], '|', x[2], '|', x[1])); }
  let pages = 0; const clean = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const nm = id + ' L' + lv, seen = {}, pos = {}, sigs = []; let last = null, three = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5); if (w.bodyHtml !== b.bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[nm] = b;
      if (s < 6) sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + p.teacher);
      const at = p.rows.filter((r) => r.need === 1).map((r) => { const j = r.opts.findIndex((o) => o.right), k = r.opts.length; if (!NOTPLACE.includes(p.mode) || (p.mode === 'richting' && lv < 3)) (pos[k] = pos[k] || Array(k).fill(0))[j]++; return j; }), pt = pattern(p);
      if (s % 2 === 0 && s <= 6 && last && pt && pt === last) seen['the pair has one order of answers ' + pt.slice(0, 40)] = s; last = pt;
      if (!(p.mode === 'richting' && lv === 3) && at.some((x, i) => i > 1 && x === at[i - 1] && x === at[i - 2])) three++;
    }
    ok(!Object.keys(seen).length, nm + ': ' + Object.entries(seen).slice(0, 4).map(([m, s]) => m + ' (seed ' + s + ')').join(' | '));
    ok(new Set(sigs).size === 5, nm + ': the five copies are not five pages');
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), nm + ' places ' + a.map((x) => (x / n).toFixed(2))); }
    ok(three / SEEDS < 0.03, nm + ': the same place three times running on ' + three + ' pages');
  }
  console.log('pages: ' + pages + ' built and read (' + SEEDS + ' seeds a level)');
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, 'POISON ' + n + ' survived'); };
  if (!args.includes('--no-poison')) {
    const F = (h, x) => faults(h, x).f;
    for (const [nm, b] of Object.entries(clean)) {
      const H = b.bodyHtml, X = b.extraPages[0].bodyHtml; ok(!F(H, X).length, 'CONTROL ' + nm + ' is not clean');
      judge(nm + ' a hole in the text of the teacher', F(H, X.replace('</div></div>', ' undefined</div></div>')).length > 0); if (/[a-zà-ÿ]’[a-zà-ÿ]/i.test(X)) judge(nm + ' a straight apostrophe', F(H, X.replace(/([a-zà-ÿ])’([a-zà-ÿ])/i, "$1'$2")).length > 0);
      const rs = read(H, X).rows; if (!rs.length) continue;
      if (rs.some((r) => only(r).length)) judge(nm + ' the right answer taken away', F(H.replace(' data-vk-right="1"', ''), X).length > 0);
      const $ = cheerio.load(H, null, false), row = $('[data-vk-row]').filter((_, r) => $(r).attr('data-vk-need') === '1' && $(r).find('[data-vk-opt]').length > 1).first();
      if (row.length) { const o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')); o.eq(j).removeAttr('data-vk-right'); o.eq((j + 1) % o.length).attr('data-vk-right', '1'); judge(nm + ' another answer marked', F($.html(), X).length > 0); }
      const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { const q = r2.closest('[data-vk-row]').find('[data-vk-order="2"]'); if (q.length) { r2.attr('data-vk-order', '2'); q.attr('data-vk-order', '1'); judge(nm + ' two numbers changed over', F($2.html(), X).length > 0); } }
    }
    const one = (nm, n, fn) => { const b = clean[nm]; if (!b) return; const [h, x] = fn(b.bodyHtml, b.extraPages[0].bodyHtml); judge(nm + ' ' + n, (h !== b.bodyHtml || x !== b.extraPages[0].bodyHtml) && F(h, x).length > 0); }, chx = (a, c) => (h, x) => [h, x.replace(a, c)], sp = '[ \\u00a0]', S = (re) => new RegExp(re.replace(/ /g, sp));
    one('K-911 L1', 'a word too many in the sentence', chx(S('De (\\S+) (schijnt|zwemt|slaapt|zoemt)'), 'De kleine $1 $2')); one('K-908 L1', 'another first sound', chx(S(': (mmm|nnn|zzz|sss|vvv|rrr|lll|fff) …'), ': k …')); one('K-916 L1', 'another sound', chx(S(' … '), ' … oe … ')); one('K-916 L2', 'a word without the sound', chx(S('in (\\S+)\\?'), 'in boom?'));
    one('K-910 L2', 'a pair that does not rhyme', (h, x) => { const w = right(read(h, x).rows[0]); return [h, x.replace(new RegExp('1\\.(.)(\\S+)(.–.)' + w), '1.$1tafel$3' + w)]; }); one('K-904 L1', 'a short word called long', (h, x) => [h.replace(/(data-vk-w=")[^"]*("[^>]*data-vk-right)/, '$1ui$2'), x]);
    one('K-913 L1', 'a word of another page', chx(S('1: \\S+\\. Op'), '1: tafel. Op')); one('K-912 L1', 'another first part', chx(S('(ster|bal|blad|hart|maan|wolk): (\\S+) …'), '$1: ka …')); one('K-915 L1', 'another first word', chx(S('Rij 1: (\\S+) …'), 'Rij 1: huis …')); one('K-914 L2', 'two words that are the same', (h, x) => { const p = read(h, x), i = p.rows.findIndex((r) => right(r) === 'anders'), [a, c] = p.say[i].split(' – '); return [h, x.replace(new RegExp(`${a}(.–.)${c}`), `${a}$1${a}`)]; });
    one('K-883 L1', 'another word to listen to', chx(S('Rij 1: \\S+\\. Wat'), 'Rij 1: aap. Wat')); one('K-875 L1', 'a plural read for one thing', (h, x) => { const p = read(h, x), i = p.rows.findIndex((r) => right(r) === 'een'), w = p.say[i]; return [h, x.split(w).join(w + 'en')]; }); one('K-938 L2', 'a verse that does not rhyme', (h, x) => { const p = read(h, x), i = p.rows.findIndex((r) => right(r) === 'versje'), w = words(p.say[i]).pop(); return [h, x.replace(new RegExp(w + '(?=[.!?])'), 'schoorsteen')]; });
    one('K-928 L1', 'the riddle names the thing', (h, x) => [h, x.replace(S('Wat ben ik'), 'Ik ben een ' + right(read(h, x).rows[0]) + '. Wat ben ik')]); one('K-199 L1', 'another place of the cat', chx(/(De.poes.zit.)(op|onder|naast|in|achter)/, '$1boven')); one('K-186 L1', 'a word with nearly the same mouth', (h, x) => { const p = read(h, x), i = p.say.findIndex((q) => /^oo\./.test(q)); return [h.split(wrong(p.rows[i])[0]).join('voet'), x]; }); one('K-186 L1', 'another sound asked', chx(S('Rij 1: [a-z]{1,3}\\.'), 'Rij 1: eu.')); one('K-921 L1', 'another name read', chx(S('Rij 1: [^.]+\\.'), 'Rij 1: Bo.')); one('K-941 L1', 'the key in another order', chx(/2:/, '9:')); one('K-937 L2', 'a line that tells something else', (h, x) => { const p = read(h, x), i = p.rows.findIndex((r) => right(r) === 'waarom'); return [h, x.replace(', omdat', ' elke dag')]; });
    one('K-944 L1', 'the animal says who it is', (h, x) => { const p = read(h, x); return [h, x.replace(p.say[0].slice(0, 8), 'Ik ben de ' + right(p.rows[0]) + '. ' + p.say[0].slice(0, 8))]; }); one('K-906 L1', 'a space before a sign', chx(/\?/, ' ?'));
    judge('a description of 119 characters', descBad('x'.repeat(119))); judge('a description of 171 characters', descBad('x'.repeat(171)));
    ok(syll('paddenstoel') === 3 && syll('olifant') === 3 && syll('ei') === 1 && syll('dinosaurus') === 4 && rime('maan') === rime('haan') && rime('hoed') === rime('voet') && rime('kat') !== rime('kaas') && ph('huis').join(' ') === 'h ui s' && ph('hond').join(' ') === 'h o n t', 'the sound rules');
  }
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'nl-lit-k-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'nl', t), id, lv, 'nl'), nm = id + ' L' + lv;
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'nl', unit: null, strings: { title: s.title, instruction: s.instruction, source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, nm + ' render: ' + e.message); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, nm + ' render: ' + f.slice(0, 3).join(' | '));
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push('copy ' + v + ': ' + x); } ok(!bad.length, nm + ' layout: ' + bad.slice(0, 3).join(' | '));
        if (id === 'K-928' && lv === 1 && !args.includes('--no-poison')) {
          const b = build(t, lv, 1), P = async (n, fn, re) => { await put(b.bodyHtml, b.extraPages[0].bodyHtml); await page.evaluate(fn); const g = await t.verify(page); judge('render: ' + n, g.some((x) => re.test(x))); };
          await put(b.bodyHtml, b.extraPages[0].bodyHtml); ok(!(await t.verify(page)).length, 'CONTROL render is not clean');
          await P('a picture of 30 px', () => { const i = document.querySelector('[data-vk-opt] img'); i.style.width = i.style.height = '30px'; }, /a picture 30 px/);
          await P('a cell pushed over the next', () => { document.querySelector('[data-vk-opt]').style.left = '160px'; }, /./);
          await P('a picture twice', () => { const a = document.querySelectorAll('[data-vk-opt] img'); a[1].dataset.vkPic = a[0].dataset.vkPic; }, /a picture twice/);
          await P('small print for the teacher', () => { document.querySelector('[data-lcs-extra-page] [data-vk-adult]').style.fontSize = '11px'; }, /11 pt/);
          await P('a right answer gone', () => document.querySelector('[data-vk-right]').removeAttribute('data-vk-right'), /0 right answers/);
        }
      }
    } finally { await browser.close(); fs.rmSync(OUT, { recursive: true, force: true }); }
    console.log('render: ' + ren + ' pages through the print pipeline, ' + swept + ' more copies measured');
  }
  console.log('poisons killed: ' + kill + ' of ' + pois);
  console.log((fails.length ? 'FAIL' : 'PASS') + ': ' + pass + ' assertions passed, ' + fails.length + ' failed (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
  fails.slice(0, Number(process.env.GATE_SHOW || 40)).forEach((x) => console.log('  x ' + x.slice(0, 330)));
  process.exit(fails.length ? 1 : 0);
})();

#!/usr/bin/env node
/**
 * verify-fr-lit-k.js: the gate of batch fr-lit-k (French grande section, Daily Teaching System, 2026-12-22): the 34 native
 * pages of types/_shared/native/fr.lit-k.js and the new types K-111 to K-125.
 *
 *   node qa/verify-fr-lit-k.js [--seeds=400] [--sweep=12] [--no-render] [--no-poison] [--only=K-903,...]
 *
 *   1  registry  every type loads and prints French; the new ones refuse other languages; title <= 70 and used once in the
 *                French strings (a type with units: one title a unit); three level instructions; skill sentence 120-170
 *   2  pages     SEEDS seeds a level and unit, read from the finished page and its teacher page: every row has the right answers
 *                it needs, and the answer is worked out again here (sounds from the spelling by rule, syllables, number of
 *                words, tense, he or she, order of first mention in the tale, letters), never taken from the key; the line read
 *                aloud does not name the answer; the text is whole; copies 1-5 build and differ; the copies of a pair
 *                (1 and 2, 3 and 4, 5 and 6) share no order of answers, and no picture is question and answer in one row
 *   3  tells     over the seeds: every place holds the answer in its share; the same place not three times running
 *   4  render    every type x level x unit through the print pipeline (lints + the kit's verify), then SWEEP more seeds
 *   5  poisons   spoiled pages must fail with their own message, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { NATIVE, NEW, UNITS } = require(path.join(WG, 'types/_shared/native/_fr-lit-k-pages.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 12)), ONLY = opt('only', '').split(',').filter(Boolean);
const REG = { ...NATIVE, ...NEW }, IDS = Object.keys(REG).filter((x) => !ONLY.length || ONLY.includes(x)), UN = (id) => (UNITS[id] ? Object.keys(UNITS[id]) : [undefined]);
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, unit, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'fr', unit }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s })), variant, seedVariant: s, unit });

/* ---------------------------------------------------------------- French, worked out here */
/** the spelling to sounds, by rule: vowels a o é è e i u ou eu oi an on in; the words that no rule reads stand in EXC */
const EXC = { pied: 'p i é', paon: 'p an', nez: 'n é', cerf: 's è r', ours: 'ou r s', bus: 'b u s', 'maïs': 'm a i s', tournevis: 't ou r n e v i s', fouet: 'f ou è', 'œil': 'eu y', chien: 'ch i in', orque: 'o r k', xylophone: 'k s i l o f o n', oignon: 'o gn on', femme: 'f a m', saxophone: 's a k s o f o n', béquilles: 'b é k i y', cuillère: 'k u i y è r', doigt: 'd oi', coquillage: 'k o k i y a j', jonquille: 'j on k i y', banc: 'b an', 'rhinocéros': 'r i n o s é r o s', clé: 'k l é', automne: 'o t o n' };
function ph(w0) {
  let w = w0.toLowerCase().normalize('NFC'); if (/[ -]/.test(w)) return w.split(/[ -]/).flatMap(ph); if (EXC[w]) return EXC[w].split(' ');
  const out = [], V = 'aeiouyàâéèêëîïôöùûüœ', isV = (c) => !!c && V.includes(c); let i = 0;
  const at = (s) => w.startsWith(s, i), nasalOk = (n) => { const c = w[i + n]; return !c || (!isV(c) && c !== 'n' && c !== 'm' && c !== 'h'); };
  while (i < w.length) {
    const c = w[i], end = (n) => i + n >= w.length, put = (s, n) => { s.split(' ').filter(Boolean).forEach((x) => out.push(x)); i += n; };
    if (at('eau')) { put('o', 3); continue; } if (at('au')) { put('o', 2); continue; }
    if (at('œu')) { put('eu', 2); continue; } if (at('ouill')) { put('ou y', 5); continue; } if (at('ou')) { put('ou', 2); continue; } if (at('oo')) { put('ou', 2); continue; }
    if (at('oin') && nasalOk(3)) { put('o in', 3); continue; } if (at('oi') || at('oî')) { put('oi', 2); continue; }
    if (at('euill') || at('ueill')) { put('eu y', 5); continue; } if (at('euil') || at('ueil')) { put('eu y', 4); continue; } if (at('eu')) { put('eu', 2); continue; }
    if (at('aill')) { put('a y', 4); continue; } if (at('ail') && end(3)) { put('a y', 3); continue; } if (at('eill')) { put('è y', 4); continue; } if (at('eil') && end(3)) { put('è y', 3); continue; }
    if ((at('ain') || at('ein') || at('aim')) && nasalOk(3)) { put('in', 3); continue; } if (at('ien') && end(3)) { put('i in', 3); continue; }
    if (at('ai') || at('aî') || at('ei')) { put('è', 2); continue; }
    if ((at('an') || at('am') || at('en') || at('em')) && nasalOk(2)) { put('an', 2); continue; } if ((at('on') || at('om')) && nasalOk(2)) { put('on', 2); continue; } if ((at('in') || at('im')) && nasalOk(2)) { put('in', 2); continue; } if (at('un') && nasalOk(2)) { put('in', 2); continue; }
    if (at('ill') && i > 0 && !isV(w[i - 1]) && !['ville', 'mille'].includes(w)) { put('i y', 3); continue; }
    if (at('ay') && isV(w[i + 2]) && w[0] === 'c') { put('è y', 2); continue; } if (at('ay')) { put('a y', 2); continue; } if (at('uy')) { put('u i y', 2); continue; }
    if (at('ch')) { put('ch', 2); continue; } if (at('ph')) { put('f', 2); continue; } if (at('th')) { put('t', 2); continue; } if (at('gn')) { put('gn', 2); continue; } if (at('qu')) { put('k', 2); continue; } if (at('gu') && isV(w[i + 2])) { put('g', 2); continue; } if (at('gg')) { i++; continue; } if (at('ge') && isV(w[i + 2]) && 'aou'.includes(w[i + 2])) { put('j', 2); continue; } if (at('cc') && !'eiéè'.includes(w[i + 2] || '-')) { i++; continue; } if (at('sc') && 'ei'.includes(w[i + 2] || '-')) { put('s', 2); continue; } if (at('cc') && 'ei'.includes(w[i + 2] || '-')) { put('k s', 2); continue; } if (at('w')) { put('ou', 1); continue; }
    if (at('er') && end(2) && w.length > 4 && !w.endsWith('ver')) { put('é', 2); continue; } if (at('et') && end(2)) { put('è', 2); continue; } if (at('ez') && end(2)) { put('é', 2); continue; } if (at('es') && end(2)) { put('', 2); continue; }
    if (c === 'e') { if (end(1)) { if (!out.some((x) => 'a e i o u é è ou eu oi an on in'.split(' ').includes(x))) put('e', 1); else i++; continue; } if (w[i + 1] === w[i + 2] || w[i + 1] === 'x' || (!isV(w[i + 1]) && w[i + 2] && !isV(w[i + 2]) && !/^(ch|ph|gn|[bcdfgpt][lr])/.test(w.slice(i + 1))) || (end(2) && !isV(w[i + 1]))) put('è', 1); else put('e', 1); continue; }
    if (isV(c)) { put({ à: 'a', â: 'a', ê: 'è', ë: 'è', î: 'i', ï: 'i', ô: 'o', ù: 'u', û: 'u', y: 'i' }[c] || c, 1); continue; }
    if (c === 'h') { i++; continue; } if (c === 'c') { put('eiéèy'.includes(w[i + 1] || '-') ? 's' : 'k', 1); continue; } if (c === 'ç') { put('s', 1); continue; } if (c === 'g') { put('eiéèy'.includes(w[i + 1] || '-') ? 'j' : 'g', 1); continue; } if (c === 'x') { put(end(1) ? '' : 'k s', 1); continue; }
    if (c === w[i + 1]) { i++; continue; } if (/^[tdspxz]+$/.test(w.slice(i)) || (/^[td]s?$/.test(w.slice(i)))) { i = w.length; continue; }
    if (c === 's' && isV(w[i - 1]) && isV(w[i + 1])) { put('z', 1); continue; } if (c === 'n' || c === 'm') { put(c, 1); continue; } if (c === 'q') { put('k', 1); continue; }
    put(c, 1);
  }
  return out;
}

const VOW = 'a o é è e i u ou eu oi an on in'.split(' ');
const NOART = /^(l[’']|la |le |les |un |une |des |du |de la |son |sa |ses |au |à )/i, noun = (s) => { let x = String(s || '').toLowerCase().trim(), y; while ((y = x.replace(NOART, '')) !== x) x = y; return x; };
/** the word stands in the text: whole word, singular or plural */
const names = (txt, w) => { const n = noun(w); return n.length > 2 && new RegExp('(^|[^a-zà-ÿœ])' + n.replace(/[.*+?^$()[\]{}|\\]/g, '\\$&') + '(s|x)?($|[^a-zà-ÿœ])', 'i').test(txt.toLowerCase()); };
/** heard syllables: runs of vowels in the sounds, i before a vowel glides, but not after two consonants */
const syll = (w) => { const p = ph(w); let n = 0; p.forEach((x, i) => { if (!VOW.includes(x)) return; const nx = p[i + 1], ui = x === 'u' && nx === 'i', glide = ui || (x === 'i' || x === 'u' || x === 'ou') && VOW.includes(nx) && !(p[i - 1] === 'l' && ['b', 'c', 'k', 'g', 'p'].includes(p[i - 2])) && !(p[i - 1] === 'r' && p[i - 2] && !VOW.includes(p[i - 2])); if (glide || (x === 'e' && i === p.length - 1 && p.length > 2)) return; n++; }); return n; };
const rime = (w) => { const p = ph(w.split(' ').pop()); let i = p.length - 1; while (i > 0 && !VOW.includes(p[i])) i--; return p.slice(i).join('.'); };
const wordsOf = (s) => s.replace(/[.!?…»«]/g, ' ').replace(/([’'])/g, '$1 ').split(/\s+/).filter(Boolean);
const guil = (s) => (s.match(/« ([^»]*) »/) || ['', ''])[1];
const seq = (a, b) => a.length >= b.length && b.every((x, i) => a[i] === x), seqEnd = (a, b) => a.length >= b.length && b.every((x, i) => a[a.length - b.length + i] === x);

function read(html, extra) {
  const $ = cheerio.load('<div id="c">' + html + '</div><div id="t">' + extra + '</div>'), root = $('#c [data-dk]'); $('style').remove();
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: $(e).children().eq(0).text(), text: $(e).children().eq(1).text().replace(/\u00a0/g, ' ') })).get();
  const part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text;
  const say = part(/^(À lire|Les répliques|Les (titres|mots) en .*ligne par ligne)/).split(/\n(?=Lignes? )/).map((l) => l.replace(/^Ligne [^:]*: /, ''));
  const key = part(/^Corrigé/).split(/\n(?=\d+\. )/).filter((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, ''));
  const rows = root.find('[data-vk-row]').map((_, r) => { const o = $(r).find('[data-vk-opt]').map((__, x) => ({ w: ($(x).attr('data-vk-w') || '').replace(/\u00a0/g, ' '), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0), pic: $(x).find('img').first().attr('data-vk-pic') })).get(); return [{ need: Number($(r).attr('data-vk-need')), opts: o, lead: $(r).find('[data-vk-look] img').map((__, x) => $(x).attr('data-vk-pic')).get() }]; }).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-fr-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say, key, facit: part(/^Corrigé/), part, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: root.text() };
}
/* ---------------------------------------------------------------- one check a mode: (p, bad) */
const only = (r) => r.opts.filter((o) => o.right), right = (r) => (only(r)[0] || {}).w || '', wrong = (r) => r.opts.filter((o) => !o.right).map((o) => o.w), inOrder = (r) => only(r).slice().sort((a, b) => a.order - b.order).map((o) => o.w);
const each = (fn) => (p, bad) => p.rows.forEach((r, i) => fn(r, p.say[i] || '', p.key[i] || '', (m) => bad('row ' + (i + 1) + ': ' + m), p, i));
/** the line read aloud names neither the answer nor (when strict) only a wrong one */
const secret = each((r, s, k, bad) => { if (names(s, right(r))) bad('the line read aloud names the answer: ' + right(r)); });
const keyed = each((r, s, k, bad) => { if (!k.toLowerCase().includes(noun(right(r)).toLowerCase())) bad('the key says ' + k + ', the page ' + right(r)); });
const both = (...f) => (p, bad) => f.forEach((g) => g(p, bad));
const letters = each((r, s, k, bad, p, i) => { const m = k.match(/^(\S+) : (\d) fois$/); if (!m || only(r).length !== Number(m[2]) || r.opts.some((o) => o.right !== (o.w === m[1]))) bad('the letters do not fit ' + k); });
const quoteIs = each((r, s, k, bad) => { const q = guil(s); if (!q || !only(r).every((o) => o.w === q) || r.opts.some((o) => o.w === q && !o.right)) bad('the word said is not the right one: ' + q + ' / ' + right(r)); });
const SOUND = { ch: 'ch', j: 'j', s: 's', z: 'z', f: 'f', v: 'v', p: 'p', b: 'b', a: 'a', an: 'an', o: 'o', on: 'on', 'é': 'é', in: 'in', br: 'b r', cr: 'k r', bl: 'b l', pl: 'p l', t: 't', d: 'd', k: 'k', g: 'g' };
const has = (w, s) => (' ' + ph(w).join(' ') + ' ').includes(' ' + (SOUND[s] || s) + ' ');
const heard = (t) => ({ fff: 'f', sss: 's', zzz: 'z', jjj: 'j', vvv: 'v', lll: 'l', mmm: 'm', nnn: 'n', rrr: 'r', chchch: 'ch' }[t] || t);
const C = {
  prenom(p, bad) { if (p.lv < 3) return each((r, s, k, b) => { const n = (s.match(/il est écrit « ([^»]+) »/) || [])[1] || ''; if (n.toUpperCase() !== right(r) || k !== right(r)) b('the first name is ' + n); })(p, bad);
    each((r, s, k, b) => { const n = (s.match(/prénom « (\S+) »/) || [])[1] || ''; if (inOrder(r).join('') !== n.toUpperCase()) b('the letters do not make ' + n); })(p, bad); },
  salutations(p, bad) { if (p.lv === 1) return keyed(p, bad); if (p.lv === 2) return each((r, s, k, b) => { if ((/de la classe/.test(s) ? 'tu' : 'vous') !== right(r)) b('tu or vous'); if (/maîtresse/.test(s)) b('the teacher is not a question of tu or vous'); })(p, bad);
    each((r, s, k, b) => { const n = Number(right(r)), t = (s.match(new RegExp(n + ' : ([^\\n]*?)(?=   \\d : |$)')) || [])[1] || ''; if (k !== 'numéro ' + n + ', ' + t.trim()) b('the number in the key: ' + k + ' / ' + t); })(p, bad); },
  parole: (p, bad) => { if (p.lv === 1) each((r, s, k, b) => { const st = s.toLowerCase().split(/[^a-zà-ÿ]+/).filter((x) => x.length > 4).map((x) => x.slice(0, 4)), n = (w) => st.filter((x) => w.toLowerCase().includes(x)).length; if (wrong(r).some((w) => n(w) >= n(right(r)))) b('the rule does not point at one picture'); })(p, bad); if (p.lv === 2) each((r, s, k, b) => { if ((/^Pouce levé/.test(k) ? 'oui' : 'non') !== right(r) || /(tourne le dos|crie|coupe|joue)/.test(k) !== (right(r) === 'non')) b('good or not: ' + k); })(p, bad); if (p.lv === 3) keyed(p, bad); },
  bruits: (p, bad) => (p.lv < 3 ? both(secret, keyed)(p, bad) : each((r, s, k, b) => { const o = inOrder(r); if (k !== '1 : ' + o[0] + ', 2 : ' + o[1]) b('the key ' + k); if (o.some((w) => names(s, w))) b('the noise names it'); })(p, bad)),
  voix: both(each((r, s, k, b) => { if (names(s, right(r)) || /(chuchot|crie|chant)/.test(s)) b('the line names the voice'); }), keyed),
  assis: (p, bad) => { if (p.lv === 2) each((r, s, k, b) => { if (!k.startsWith(right(r) + ',')) b(k); if (/(vide|poing|glisse|tout rond)/.test(k) !== (right(r) === 'non')) b('good or not: ' + k); })(p, bad); else keyed(p, bad); },
  jetons: each((r, s, k, b) => { const w = wordsOf(s); if (w.length !== only(r).length || r.opts.some((o, i) => o.right !== i < w.length)) b(w.length + ' words, ' + only(r).length + ' counters'); if (Number(k.split(' ')[0]) !== w.length || k.split(' : ')[1].split(' | ').join(' ') !== w.join(' ')) b('the key ' + k); }),
  longueur: each((r, s, k, b, p) => { if (p.lv < 3) { if (wrong(r).some((w) => syll(w) >= syll(right(r)))) b(r.opts.map((o) => o.w + ' ' + syll(o.w)).join(', ')); if (!k.startsWith(right(r) + ' (') || (k.match(/-/g) || []).length + 1 !== syll(right(r))) b('the key ' + k); } else { const n = inOrder(r).map(syll); if (n.some((x, i) => i && x <= n[i - 1])) b(inOrder(r).join(', ') + ' ' + n); } }),
  syllabes: each((r, s, k, b, p) => { const [base, part, joined] = [...s.matchAll(/« ([^»]*) »/g)].map((m) => m[1]).concat(''), P = (x) => ph(x).join(' '); if (/Enlève/.test(s)) { const st = / au début/.test(s), rest = P(base).split(' '), q = P(part).split(' '); if (st ? !seq(rest, q) : !seqEnd(rest, q)) b(base + ' has no ' + part); const left = (st ? rest.slice(q.length) : rest.slice(0, rest.length - q.length)).join(' '); if (left !== P(right(r)).replace(/ e$/, '')) b(base + ' without ' + part + ' is ' + left + ', not ' + right(r)); } else if (/Ajoute/.test(s)) { const j = /devant/.test(s) ? P(part) + ' ' + P(base) : P(base) + ' ' + P(part); if (j !== P(right(r))) b(j + ' is not ' + right(r)); } else { const bits = s.match(/([a-zà-ÿ]+) … ([a-zà-ÿ]+)(?: … ([a-zà-ÿ]+))?/i); if (!bits || bits.slice(1).filter(Boolean).reverse().map((x) => P(x.toLowerCase()).replace(/ e$/, '')).join(' ') !== P(right(r))) b((bits || [s])[0] + ' is not ' + right(r)); } if (wrong(r).some((w) => P(w) === P(right(r)))) b('two right'); }),
  verbes: (p, bad) => (p.lv < 3 ? both(secret, keyed)(p, bad) : each((r, s, k, b) => { const o = inOrder(r); if (o.some((w, i) => !k.includes(i + 1 + ' : ' + w))) b('the key ' + k); })(p, bad)),
  livre(p, bad) { if (p.lv === 1) each((r, s, k, b) => { if (!names(s, right(r)) || wrong(r).some((w) => names(s.replace('quatrième de couverture', right(r) === 'la quatrième de couverture' ? '' : 'x'), w))) b('the part asked is not ' + right(r)); })(p, bad); else if (p.lv === 2) each((r, s, k, b) => { const w = /a écrit/.test(s) ? 'auteur' : /titre/.test(s) ? 'titre' : 'illustration'; if (!right(r).includes(w)) b('asked ' + w); })(p, bad); else if (inOrder(p.rows[0]).join() !== 'couverture,pages,quatrieme') bad('the order of a book'); },
  sens(p, bad) { if (p.lv < 3) { p.rows.forEach((r) => { if (right(r) !== (p.lv === 1 ? 'droite' : 'ligne')) bad('the way of reading'); }); p.root.find('[data-vk-opt]').each((_, e) => { if (p.$(e).find('[data-flk-way]').attr('data-flk-way') !== p.$(e).attr('data-vk-w')) bad('the arrow is not what it says'); }); return; }
    each((r, s, k, b) => { const w = wordsOf(s.split('.')[0]), o = r.opts.map((x) => noun('x ' + x.w).slice(2)), j = r.opts.findIndex((x) => x.right), strip = (x) => x.replace(/\.$/, ''); if (r.opts.map((x) => strip(x.w)).join(' ') !== s.split('.')[0]) b('the words on the page'); if (/dernier mot de la phrase/.test(s) && j !== w.length - 1) b('not the last word'); if (/premier mot de la phrase/.test(s) && j !== 0) b('not the first word'); if (/première ligne|deuxième ligne/.test(s) && (j === 0 || j === w.length - 1)) b('the line is not the sentence'); if (!k.includes(strip(right(r)))) b('the key ' + k); })(p, bad); },
  histoire: (p, bad) => { const t = p.part(/^L’histoire à lire/); if (t.length < 200) bad('no story'); keyed(p, bad); const ti = (p.parts.find((x) => /^L’histoire à lire/.test(x.label)) || { label: '' }).label + ' ' + p.child; p.rows.forEach((r, i) => { p.say.forEach((q, j) => { if (names(q, right(r))) bad('question ' + (j + 1) + ' names the answer of question ' + (i + 1) + ': ' + right(r)); }); if (names(ti, right(r))) bad('the title names the answer: ' + right(r)); }); if (p.lv < 3 && !p.rows.some((r) => t.includes(right(r)))) bad('the story names no answer'); },
  comptines: each((r, s, k, b) => { const m = k.match(/^(.+) rime avec (.+)$/); if (!m || m[1] !== right(r)) return b('the key ' + k); const other = m[2]; if (rime(other) !== rime(right(r))) b(other + ' ' + rime(other) + ' / ' + right(r) + ' ' + rime(right(r))); if (!names(s, other)) b('the verse does not say ' + other); if (names(s, right(r))) b('the verse says the answer'); wrong(r).forEach((w) => { if (rime(w) === rime(other)) b(w + ' rhymes too'); }); }),
  pareil: each((r, s, k, b, p) => { if (p.lv < 3) { const [x, y] = s.split(', '); if ((x === y ? 'pareil' : 'pas') !== right(r)) b(s); if (x !== y && p.lv === 2 && ph(x).length === ph(y).length && ph(x).filter((c, i) => c !== ph(y)[i]).length > 1) b(s + ' differ in more than one sound'); if (x !== y && ph(x).join() === ph(y).join()) b(s + ' sound the same'); } else if ((s.match(/Écoute : (.+)\./) || [])[1] !== right(r)) b(s); }),
  bdpq(p, bad) { const $ = p.$; p.root.find('[data-vk-row]').each((i, e) => { const m = $(e).find('[data-flk-model]').attr('data-flk-model') || '', r = p.rows[i]; if (!'bdpq'.includes(m) || !m || r.opts.some((o) => o.right !== (o.w === m))) bad('row ' + (i + 1) + ': the letter ' + m); if (new Set(r.opts.map((o) => o.w)).size !== 4) bad('not the four letters'); if (!(p.key[i] || '').startsWith(m + ' : ')) bad('the key'); }); },
  sons: each((r, s, k, b, p) => { if (p.lv === 1) { const t = s.split(' … ').slice(0, -1).concat((s.split(' … ').pop() || '').split(' …')[0]).filter((x) => !/Quel/.test(x)).map(heard); if (t.join(' ') !== ph(right(r)).join(' ')) b(t.join(' ') + ' is not ' + right(r)); } else if (p.lv === 2) { const m = s.match(/Dis (.+)\. Où entends-tu (.+) \?/), w = ph(m[1]), x = heard(m[2]); if (w.filter((c) => c === x).length !== 1 || (w[0] === x ? 'debut' : w.at(-1) === x ? 'fin' : '?') !== right(r)) b(m[1] + ': ' + x); } else { const w = (s.match(/Dis (.+), très/) || [])[1]; if (ph(w).length !== only(r).length) b(w + ' has ' + ph(w).length + ' sounds, ' + only(r).length + ' counters'); if (r.opts.some((o, i) => o.right !== i < only(r).length)) b('the counters'); } }),
  recit(p, bad) { if (p.lv < 3) { const t = p.parts.filter((x) => /^Le récit/.test(x.label)); if (t.length !== p.lv) bad(t.length + ' stories'); keyed(p, bad); if (t.some((x) => !/\b(je|j’)/i.test(x.text))) bad('the child does not say I'); } else if (!p.part(/questions des doigts/)) bad('no questions'); },
  devinettes: both(secret, keyed),
  allonger: each((r, s, k, b) => { const v = (w) => /^[aeiouhéèêœ]/i.test(w), n = r.opts.filter((o) => v(o.w)).length; if (/’ …$/.test(s) && n !== r.opts.length) b('qu’ before ' + r.opts.map((o) => o.w).join(', ')); if (/que …$/.test(s) && n) b('que before a vowel'); if (!k.endsWith(right(r))) b('the key ' + k); if (/(parce que|quand|pour|qui) …$|qu’ …$/.test(s) === false) b('no beginning: ' + s); }),
  prevoir: both(each((r, s, k, b) => { if (!/^à /.test(right(r)) && names(s, right(r))) b('the line read aloud names the answer: ' + right(r)); }), each((r, s, k, b) => { if (!noun(k).startsWith(noun(right(r)) + ' (indice : ')) b('the key ' + k); })),
  raconter(p, bad) { const o = inOrder(p.rows[0]), all = ['depart', 'paille', 'bois', 'souffle', 'briques', 'fuite'], ix = o.map((x) => all.indexOf(x)); if (ix.some((x, i) => x < 0 || (i && x <= ix[i - 1]))) bad('the order of the tale: ' + o); if (o.length !== [3, 4, 6][p.lv - 1]) bad('steps'); },
  marionnettes: each((r, s, k, b, p) => { const w = right(r); if (w === 'loup' ? k !== 'le loup' : !k.includes('maison de ' + w)) b('the key ' + k); if (/loup/i.test(s) && w === 'loup') b('the wolf names himself'); const mat = ['paille', 'bois', 'brique'].filter((m) => new RegExp('(^|[^a-zà-ÿ])' + m, 'i').test(s)); if (mat.length && (p.lv > 1 || (w !== 'loup' && !mat.some((m) => w.startsWith(m))))) b('the line names the house: ' + mat); }),
  deuxcontes(p, bad) { const A = p.part(/^Le Petit Chaperon/), B = p.part(/^Le Loup et/); if (A.length < 200 || B.length < 200) bad('the two tales'); each((r, s, k, b) => { const w = noun(s.split(' : ')[0]).split(' ').filter((x) => x.length > 3), st = (x) => x.replace(/(es|s|x|e)$/, ''), inn = (t) => w.every((x) => new RegExp('(^|[^a-zà-ÿœ])' + st(x), 'i').test(t)); if (['voix déguisée', 'porte', 'ruse'].some((x) => s.toLowerCase().includes(x)) && right(r) === 'deux') return; const a = inn(A), c = inn(B), q = a && c ? 'deux' : a ? 'chaperon' : c ? 'chevreaux' : '?'; if (q !== '?' && q !== right(r)) b(s + ' ' + q + ', page ' + right(r)); if (q === '?') b(s + ': in neither tale'); })(p, bad); },
  rappelle(p, bad) { if (!p.part(/^L’histoire/) || !p.part(/^Ce que disent/)) bad('the texts'); each((r, s, k, b) => { const w = right(r); if ({ oui: 'cela ressemble à l’histoire', non: 'cela n’a rien à voir', vie: 'sa vie', livre: 'un livre' }[w] !== k) b('the key ' + k); })(p, bad); const n = p.rows.map(right); if (new Set(n).size < 2) bad('only one answer on the page'); const said = p.part(/^Ce que disent/).split('\n').filter(Boolean); if (said.length !== p.rows.length) bad(said.length + ' children, ' + p.rows.length + ' rows'); },
  ecrits: both(secret, keyed),
  genres: each((r, s, k, b) => { const w = right(r), verse = / \/ /.test(s); if (verse !== (w === 'poesie')) b('a poem has verses: ' + s.slice(0, 40)); if (k !== { album: 'une histoire', documentaire: 'un documentaire', poesie: 'une poésie' }[w]) b('the key'); if (w === 'documentaire' && /(il était une fois|un jour|chagrin|château)/i.test(s)) b('a documentary tells'); }),
  recettes(p, bad) { p.rows.forEach((r, i) => { const ix = inOrder(r).map((x) => Number(x.slice(-1))); if (ix.some((x, j) => j && x <= ix[j - 1])) bad('the order of the steps ' + ix); if (p.lv === 3 && !(p.key[i] || '').endsWith(r.opts.map((o) => o.order).join(', '))) bad('the key ' + p.key[i]); }); if (!p.parts.some((x) => /^Pour /.test(x.label) && x.text.length > 60)) bad('no recipe to read'); },
  aquijecris: both(each((r, s, k, b) => { if (new RegExp({ carte: 'carte', message: 'message', affiche: 'affiche', liste: 'liste' }[right(r)], 'i').test(s)) b('the line names it'); if (!k.includes(right(r))) b('the key ' + k); })),
  dictee(p, bad) { if (!p.root.find('.vk-draw, [data-dk-box]').length) bad('no place to draw'); },
  motecrit: each((r, s, k, b) => { const m = s.match(/^(.*?)\. Où est écrit « (.*) » \?$/); if (!m) return b('the question'); if (r.opts.map((o) => o.w.replace(/\.$/, '')).join(' ').replace(/’ /g, '’') !== m[1]) b('the sentence on the page'); if (right(r).replace(/\.$/, '') !== m[2]) b(m[2] + ' / ' + right(r)); const n = r.opts.filter((o) => o.w.toLowerCase().replace(/\.$/, '') === m[2].toLowerCase()).length; if (n !== 1) b(m[2] + ' stands ' + n + ' times'); const j = r.opts.findIndex((o) => o.right) + 1; if (!k.endsWith(j === 1 ? ' : 1er mot' : ' : ' + j + 'e mot')) b('the key ' + k); }),
  memoriser(p, bad) { const ws = p.root.find('[data-flk-word]').map((_, e) => p.$(e).attr('data-flk-word')).get(), t = p.part(/^Les lettres de chaque mot/); if (ws.length !== p.say.length) bad('words'); ws.forEach((w) => { if (!t.includes(w)) bad(w + ' is not on the teacher page'); }); [...t.matchAll(/(\d+) lettres/g)].forEach((m, i) => { if (ws[i] && Number(m[1]) !== ws[i].length) bad(ws[i] + ' has not ' + m[1] + ' letters'); }); },
  maphrase(p, bad) { if (!p.part(/^À dire/)) bad('nothing to say'); },
  livreprefere: both(secret, keyed),
  memesyllabe: each((r, s, k, b, p) => { if (p.lv < 3) { const a = (s.match(/^Dis (.+)\. Quel/) || [])[1], m = k.match(/^(.+) \((.+)\), comme (.+)$/); if (!m || m[1] !== right(r) || m[3] !== a) return b('the key ' + k); const sy = ph(m[2] === 'son' || m[2].length === 1 ? m[2] : m[2]).filter((x, i, l) => !(x === 'e' && l.length > 2)), t = p.lv === 1 ? seq : seqEnd; if (!t(ph(a), sy) || !t(ph(right(r)), sy)) b(a + ', ' + right(r) + ': ' + sy); wrong(r).forEach((w) => { if (t(ph(w), sy)) b(w + ' has the syllable too'); }); } else { const m = s.match(/^(.+), (.+)\. Où/), sy = (k.match(/ : (.+), (au début|à la fin)$/) || []), q = ph(sy[1] || '?'), d = seq(ph(m[1]), q) && seq(ph(m[2]), q), f = seqEnd(ph(m[1]), q) && seqEnd(ph(m[2]), q); if (d === f || (d ? 'debut' : 'fin') !== right(r)) b(s + ' ' + q + ' ' + d + f); } }),
  randonnee(p, bad) { const tale = p.parts.find((x) => x.text.length > 250 && !/^(Ce que|Comment|À |Dites|Corrig)/.test(x.label)), t = tale ? tale.text.toLowerCase() : ''; if (!t) return bad('no tale'); const l = (p.key[0] || '').split(', ').map((x) => [noun(x.replace(/ \d$/, '')), Number(x.slice(-1))]), at = l.map(([n]) => t.indexOf(n)); if (l.length !== p.rows[0].opts.length || at.some((x, i) => x < 0 || (i && x <= at[i - 1])) || l.some((x, i) => x[1] !== i + 1)) bad('the order in the tale: ' + p.key[0]); const EN = { renard: 'fox', souris: 'mouse', 'chèvre': 'goat', mouton: 'sheep', 'écureuil': 'squirrel', 'hérisson': 'hedgehog', lapin: 'rabbit', ours: 'bear', cochon: 'pig', grenouille: 'frog' }; if (inOrder(p.rows[0]).some((w, i) => !w.includes(EN[(l[i] || [])[0]] || '??'))) bad('the numbers on the pictures: ' + inOrder(p.rows[0])); if (p.lv === 3) p.rows.slice(1).forEach((r, i) => { const q = noun((p.say[i] || '').match(/juste après (.+) \?/)[1]), j = l.findIndex((x) => x[0] === q); if (noun(right(r)) !== (l[j + 1] || [])[0]) bad('after ' + q + ' comes not ' + right(r)); }); },
  ressentir: (p, bad) => (p.lv < 3 ? both(each((r, s, k, b) => { if (/(joie|joyeu|content|heureu|trist|colère|fâch|peur|surpris)/i.test(s)) b('the line names the feeling: ' + s); }), each((r, s, k, b) => { if (!k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(noun(right(r)).normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) b('the key ' + k); }))(p, bad) : keyed(p, bad)),
  sonsproches: each((r, s, k, b, p) => { if (p.lv < 3) { const m = s.match(/^(.+)\. Est-ce comme (.+) ou comme (.+) \?/), t = r.opts.map((o) => o.w), n = t.filter((x) => has(m[1], x)); if (n.length !== 1 || n[0] !== right(r)) b(m[1] + ' has ' + n); if (!has(m[2], t[0]) || has(m[2], t[1]) || !has(m[3], t[1]) || has(m[3], t[0])) b('the head words ' + m[2] + ', ' + m[3]); if ([m[2], m[3]].includes(m[1])) b('the head word is the question'); } else { const m = s.match(/« (.+) », comme dans (.+) \?/); if (!has(m[2], m[1]) || !has(right(r), m[1]) || wrong(r).some((w) => has(w, m[1]))) b(m[1] + ': ' + r.opts.map((o) => o.w)); } }),
  ecritures: quoteIs,
  lettrescursives: (p, bad) => (p.lv < 3 ? letters(p, bad) : each((r, s, k, b) => { const m = s.match(/la lettre (.) dans « (.+) »/); if ([...m[2]].filter((c) => c === m[1]).length !== Number(right(r))) b(s); })(p, bad)),
  attacher: (p, bad) => { if (p.lv === 1 && p.rows.length) letters(p, bad); else if (p.lv > 1) quoteIs(p, bad); },
  avantapres(p, bad) { if (p.lv < 3) return each((r, s, k, b) => { const w = /« Je vais /.test(s) ? 'avant' : /« J’ai /.test(s) ? 'après' : /« Je? ?[a-zà-ÿ’]+/.test(s) ? 'pendant' : '?'; if (w !== right(r) || !k.startsWith(w)) b(s + ' ' + w); })(p, bad); each((r, s, k, b) => { const m = [...s.matchAll(/(\d) : ([^\n]*?)(?=   \d : |$)/g)].map((x) => x[2].trim()); if (m.length !== 3 || m.filter((x) => /^Je vais /.test(x)).length !== 1 || m.filter((x) => /^J’ai /.test(x)).length !== 1) b('three times of the verb'); if (k !== 'numéro ' + right(r) + ', ' + m[Number(right(r)) - 1]) b('the key ' + k); })(p, bad); },
  temps: each((r, s, k, b, p) => { const v = s.replace(/^(Il|Elle) /, ''), t = /^(a|est) [a-zà-ÿ]+(é|i|u|is|it|t|s|e)( |\.)/.test(v) ? 'hier' : /^va /.test(v) || /^[a-zà-ÿ]+ra( |\.)/.test(v) ? 'demain' : 'aujourdhui'; if (t !== right(r)) b(s + ' ' + t); if (/(hier|demain|aujourd)/i.test(s)) b('the line says when'); }),
  quifait: each((r, s, k, b, p) => { if (p.lv < 3) { const w = s.split(' ')[0].toLowerCase(), v = s.split(' ')[1]; if (right(r).split(' ')[0] !== w || s.toLowerCase().replace(/\.$/, '') !== right(r)) b(s); if (/s$/.test(w) !== (/(ent|ont)$/.test(v.replace('.', '')) && !/tient/.test(v))) b('the verb ' + s); if (p.lv === 2 && ph(v).join() === '') b('?'); } else { const m = guil(s).toLowerCase().replace('.', '').split(' '), e = { tu: /s$/, nous: /ons$/, vous: /ez$/, je: /(e|s)$/ }[m[0]]; if (m[0] !== right(r) || !e.test(m[1])) b(s); } }),
  portraits: (p, bad) => { if (p.lv < 3) both(secret, each((r, s, k, b) => { if (!k.startsWith(right(r))) b('the key ' + k); }))(p, bad); else each((r, s, k, b) => { if (!k.includes(right(r) === 'conte' ? 'comme dans les contes' : 'une surprise')) b('the key ' + k); })(p, bad); },
  deuxlangues: (p, bad) => { if (p.lv === 2) each((r, s, k, b) => { if (k !== guil(s) + ' = ' + right(r)) b('the key ' + k); })(p, bad); else if (p.lv === 1) keyed(p, bad); else each((r, s, k, b) => { if (!k.startsWith(s) || (/différent$/.test(k) ? 'non' : 'oui') !== right(r)) b(k); })(p, bad); if (p.lv === 1) { const ws = [...p.part(/^Mots à donner/).matchAll(/([^\s:·=]+) = /g)].map((m) => m[1].toLowerCase()); p.say.forEach((t) => { if (!ws.some((w) => t.toLowerCase().includes(w))) bad('no word of this title was taught before: ' + t); }); } if (!p.part(/^Qui peut lire/)) bad('who reads the other language'); },
  outils: (p, bad) => { both(secret, keyed)(p, bad); p.root.find('[data-flk-copie]').each((_, e) => { const w = p.$(e).attr('data-flk-copie'); if (p.$(e).find('.vk-box').length !== [...w].length) bad('boxes for ' + w); }); },
  miseenpage: (p, bad) => (p.lv < 3 ? both(secret, keyed)(p, bad) : keyed(p, bad)),
  lettresmobiles(p, bad) { p.root.find('[data-flk-word]').each((i, e) => { const $ = p.$, w = $(e).attr('data-flk-word').toUpperCase(), sl = $(e).find('[data-flk-slot]').map((_, x) => $(x).attr('data-flk-slot')).get(), given = $(e).find('[data-flk-slot]').map((_, x) => $(x).text().trim()).get(), tiles = $(e).find('[data-flk-tiles]').attr('data-flk-tiles'), k = p.key[i] || '', mute = (k.match(/\+ (.) muet/) || ['', ''])[1].toUpperCase(); if (sl.join('') + mute !== w || !k.startsWith(w + ' : ')) bad(w + ' is ' + sl.join('') + mute); given.forEach((g, j) => { if (g && g !== sl[j]) bad('a wrong letter given'); }); const open = sl.filter((_, j) => !given[j]); if (p.lv < 3 && [...(tiles || '')].sort().join() !== open.slice().sort().join()) bad(w + ': the tiles ' + tiles); if (p.lv === 2 && tiles === open.join('')) bad('the tiles stand in order'); if (p.lv === 3 && (tiles || given.some(Boolean))) bad('level 3 helps'); if (mute && ph(w.toLowerCase()).length !== sl.length) bad(w + ': the letters are not its sounds'); }); },
};
const MANY = ['jetons', 'lettrescursives', 'attacher', 'bdpq', 'ecritures', 'sons', 'sens', 'motecrit'];
const NOSAY = ['parole', 'assis', 'rappelle', 'recettes', 'raconter', 'randonnee', 'lettresmobiles', 'memoriser', 'livre', 'lettrescursives', 'attacher', 'longueur', 'bdpq', 'deuxcontes'];
/** de, que, le… before a vowel or a mute h: « d’Awa », « qu’il », « l’herbe ». The h that keeps the article stands in HASP; the
 *  names of letters and sounds, « oui », « onze » and « yaourt » keep it too; « entoure-le aussi » is a pronoun after its verb */
const HASP = /^(hibou|hérisson|haricot|haut|hache|hutte|hamster|héros|huit|homard|hanche|hamac|hockey|harpe|hasard|hors|hall|halte|handball|hauteur|hyène)/i;
const ELIDE = /(^|[^a-zà-ÿœ’-])(de|que|le|la|je|me|te|se|ne|ce|jusque|lorsque|puisque|quoique) ([aeiouyàâäéèêëîïôöùûüœh][a-zà-ÿœ]*)/gi, FREE = /^(oui|onze|onzième|un|une|yaourt|yaourts|yoyo|yo-yo|y|[a-zé]|ou|et|è|on|an|in|en|eu|oi|au|ai|ch)$/i;
const elide = (t) => { const o = []; for (const m of t.replace(/\u00a0/g, ' ').matchAll(ELIDE)) if (!HASP.test(m[3]) && !(FREE.test(m[3]) && !/^(on|en|un|une|y)$/i.test(m[3]) ) && !(/^(un|une)$/i.test(m[3]) && /^(le|la)$/i.test(m[2]))) o.push(m[0].trim()); return o; };
/** the long hair that was drawn under the chin and read as a beard; the pages draw it behind the body now */
const BEARD = /M-([\d.]+),-([\d.]+) Q-([\d.]+),([\d.]+) -([\d.]+),([\d.]+) L[\d.]+,\6 Q[\d.]+,\4 [\d.]+,-\2 Z/;
function faults(html, extra) {
  const f = [], bad = (m) => f.push(m), p = read(html, extra), flat = (html + extra).replace(/src="[^"]*"/g, '');
  if (!p.root.length) bad('no page'); if (/undefined|NaN|\[object|\bnull\b/.test(p.child + p.teacher)) bad('a hole in the text');
  { const own = p.mode === 'deuxlangues' ? p.parts.filter((x) => !/(ligne par ligne|^Corrigé|^Les mots pour|^Mots à|^Selon)/.test(x.label)).map((x) => x.text).join(' ¶ ') : p.teacher; const cells = []; p.$('#c [data-dk] *').each((_, e) => { const t = p.$(e).contents().filter((__, n) => n.type === 'text').text(); if (t.trim()) cells.push(t); }); const el = elide(own + ' ¶ ' + cells.join(' ¶ ')); if (el.length) bad('no elision: ' + el[0]); }
  if (BEARD.test(html)) bad('the old hair under the chin');
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(p.child + p.teacher)) bad('a straight apostrophe'); if (/[\u{1F300}-\u{1FAFF}]/u.test(flat)) bad('an emoji'); if (/ {2,}[?!:;»]|[a-zà-ÿ][?!;]/i.test(p.teacher.replace(/\u00a0/g, ' '))) bad('the space before a sign: ' + (p.teacher.match(/.{12}([a-zà-ÿ][?!;])/i) || [''])[0]);
  if (p.parts.length < 3 || p.parts.some((x) => !x.label || x.text.trim().length < 2)) bad('a part of the teacher page is empty');
  p.rows.forEach((r, i) => { const n = only(r).length; if (n !== r.need) bad('row ' + (i + 1) + ': ' + n + ' right for ' + r.need); const o = only(r).map((x) => x.order).filter(Boolean).sort((a, b) => a - b); if (o.length && o.join() !== o.map((_, j) => j + 1).join()) bad('the numbers are not 1, 2, 3'); if (!MANY.includes(p.mode) && new Set(r.opts.map((x) => x.w)).size !== r.opts.length) bad('an answer twice in a row'); if (r.lead.length && r.opts.some((x) => x.pic && r.lead.includes(x.pic))) bad('row ' + (i + 1) + ': the question picture is an answer'); });
  const vis = p.$('#c [data-vk-opt] img, #c [data-vk-look] img').filter((_, e) => !p.$(e).attr('data-svk-again') && !p.$(e).closest('[data-svk-panel]').length).map((_, e) => p.$(e).attr('data-vk-pic')).get(), dup = vis.find((x, i) => vis.indexOf(x) !== i); if (dup) bad('a picture twice: ' + dup);
  if (p.key.length && p.rows.length && p.key.length !== p.rows.length) bad(p.key.length + ' keys for ' + p.rows.length + ' rows');
  if (p.rows.length > 1 && !NOSAY.includes(p.mode) && p.say.length !== p.rows.length && !(p.mode === 'randonnee')) bad(p.say.length + ' lines read for ' + p.rows.length + ' rows');
  if (C[p.mode]) try { C[p.mode](p, bad); } catch (e) { bad('the page cannot be read: ' + e.message); } else bad('no check for ' + p.mode);
  return { f, p };
}

/** the description a published copy carries (the head as the emitter writes it): 120 to 170 characters, or publishing refuses the copy */
const READY = ['K-535', 'K-537'], descBad = (t) => [...t].length < 120 || [...t].length > 170;
function describe(ids) {
  const { buildManifest } = require(path.join(WG, 'emit', 'manifest.js')), { buildDeckHtml } = require(path.join(WG, 'emit', 'deck-html.js')), { resolveUnitTokens } = require(path.join(WG, 'lib', 'unit-axis.js')), out = [];
  for (const id of ids) { const t = loadType(id); for (const u of (t.unitAxis && t.unitAxis.applicable ? t.unitAxis.units('fr') : [null])) for (const [d, v0] of [[2, 1], [1, 6], [3, 11]]) { const s = resolveUnitTokens(withLevelInstruction(resolveStrings(id, 'fr', t), id, d, 'fr'), t, u, 'fr');
    for (let v = v0; v < v0 + 5; v++) { const m = buildManifest({ spec: t, cacheTheme: null, difficulty: d, locale: 'fr', variant: v, unit: u, deckId: 'x', generatedAt: 'x', strings: s, imagesUsed: [], indexable: false, interactive: null }), h = buildDeckHtml({ manifest: m, spec: t, strings: s, locale: 'fr', preview: { dataUri: 'data:,', width: 10, height: 10 } }), $ = cheerio.load(h); out.push([`${id}${u ? '~' + u : ''} L${d} copy ${v}`, $('meta[name="description"]').attr('content') || '', $('title').text()]); } } }
  return out;
}
/** what a pair may not share: the same order of answers */
const pattern = (p) => p.rows.map((r) => r.opts.map((o) => o.order || (o.right ? 'R' : '.')).join('')).join('/');
const tag = (id, u) => id + (u ? ' ' + u : '');
(async () => {
  const t0 = Date.now(), types = {}, fr = require(path.join(WG, 'i18n/strings.fr.json')), titles = {};
  for (const x of Object.values(fr.types || fr)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, id + ' does not load: ' + e.message); continue; } types[id] = t;
    const S = resolveStrings(id, 'fr', t), own = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'fr')), sk = t.skillSentence && t.skillSentence.fr;
    ok(titles[S.title] === 1, id + ' title used ' + titles[S.title] + ' times: ' + S.title); ok(new Set(own.map((x) => x.instruction)).size === 3, id + ' level instructions'); ok(!elide([S.title, sk && sk.full].concat(own.flatMap((x) => [x.title, x.instruction])).join(' ¶ ').replace(/<[^>]*>/g, ' ')).length, id + ' no elision in the title, an instruction or the skill sentence'); ok(own.every((x) => x.instruction && x.instruction.length <= 82), id + ' instruction too long for one line');
    for (const u of UN(id)) own.forEach((o, l) => { const x = o.title.replace('{UNIT}', u ? UNITS[id][u] : '?'); ok(x.length <= 70 && !/\{|undefined|\?\?/.test(x) && !/(UNIT)/.test(x), id + ' L' + (l + 1) + ' title ' + x); });
    ok(sk && sk.full.length >= 120 && sk.full.length <= 170, id + ' skill sentence ' + (sk && sk.full.length));
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng(1) }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'fr', id + ' prints another language'); }
  }
  { const D = describe(ONLY.length ? IDS : IDS.concat(READY)); for (const [n, t, ti] of D) { ok(!descBad(t), `${n}: a description of ${[...t].length} characters: ${t}`); ok(ti && [...ti].length <= 100, `${n}: a title of ${[...ti].length} characters`); } console.log('descriptions: ' + D.length + ' copies, ' + Math.min(...D.map((x) => [...x[1]].length)) + ' to ' + Math.max(...D.map((x) => [...x[1]].length)) + ' characters'); if (process.env.SHOW_DESC) D.filter((x) => / copy (1|6|11)$/.test(x[0])).forEach((x) => console.log([...x[1]].length, x[0], '|', x[2], '|', x[1])); }
  /* pages and tells */
  let pages = 0; const clean = {};
  for (const id of IDS) for (const u of UN(id)) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const nm = tag(id, u) + ' L' + lv, seen = {}, pos = {}, sigs = []; let last = null, three = 0, mode = '';
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s, u); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, u, s + 5); if (w.bodyHtml !== b.bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); mode = p.mode; f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[nm] = b;
      sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + p.teacher);
      const at = p.rows.filter((r) => r.need === 1).map((r) => { const j = r.opts.findIndex((o) => o.right), k = r.opts.length; if (!['sens', 'motecrit', 'lettrescursives'].includes(p.mode)) (pos[k] = pos[k] || Array(k).fill(0))[j]++; return j; }), pt = pattern(p);
      if (s % 2 === 0 && s <= 6 && last && pt && pt === last && p.mode !== 'lettrescursives') seen['the pair has one order of answers ' + pt.slice(0, 40)] = s; last = pt;
      if (!['sens', 'motecrit'].includes(p.mode) && at.some((x, i) => i > 1 && x === at[i - 1] && x === at[i - 2])) three++;
    }
    ok(!Object.keys(seen).length, nm + ': ' + Object.entries(seen).slice(0, 4).map(([m, s]) => m + ' (seed ' + s + ')').join(' | '));
    ok(new Set(sigs.slice(0, 5)).size === 5, nm + ': the five copies are not five pages');
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), nm + ' places ' + a.map((x) => (x / n).toFixed(2))); }
    ok(three / SEEDS < 0.03, nm + ': the same place three times running on ' + three + ' pages');
  }
  console.log('pages: ' + pages + ' built and read (' + SEEDS + ' seeds a level and unit)');
  /* poisons on the page side */
  let kill = 0, pois = 0; const judge = (n, hit) => { pois++; if (hit) kill++; ok(hit, 'POISON ' + n + ' survived'); };
  if (!args.includes('--no-poison')) {
    const F = (h, x) => faults(h, x).f;
    for (const [nm, b] of Object.entries(clean)) {
      const H = b.bodyHtml, X = b.extraPages[0].bodyHtml; ok(!F(H, X).length, 'CONTROL ' + nm + ' is not clean');
      judge(nm + ' a hole in the text of the teacher', F(H, X.replace('</div></div>', ' undefined</div></div>')).length > 0); judge(nm + ' a straight apostrophe', F(H, X.replace('’', "'")).length > 0);
      const rs = read(H, X).rows; if (!rs.length) continue;
      if (rs.some((r) => only(r).length)) judge(nm + ' the right answer taken away', F(H.replace(' data-vk-right="1"', ''), X).length > 0);
      const $ = cheerio.load(H, null, false), row = $('[data-vk-row]').filter((_, r) => $(r).attr('data-vk-need') === '1' && $(r).find('[data-vk-opt]').length > 1).first();
      if (row.length) { const o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')); o.eq(j).removeAttr('data-vk-right'); o.eq((j + 1) % o.length).attr('data-vk-right', '1'); judge(nm + ' another answer marked', F($.html(), X).length > 0); }
      const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { const q = r2.closest('[data-vk-row]').find('[data-vk-order="2"]'); r2.attr('data-vk-order', '2'); q.attr('data-vk-order', '1'); judge(nm + ' two numbers changed over', F($2.html(), X).length > 0); }
    }
    const one = (nm, n, fn) => { const b = clean[nm]; if (!b) return; const [h, x] = fn(b.bodyHtml, b.extraPages[0].bodyHtml); judge(nm + ' ' + n, (h !== b.bodyHtml || x !== b.extraPages[0].bodyHtml) && F(h, x).length > 0); }, chx = (a, c) => (h, x) => [h, x.replace(a, c)], ch = (a, c) => (h, x) => [h.replace(a, c), x];
    const SAY = '(ligne par ligne</[a-z]+><[a-z]+[^>]*>)';
    one('K-911 L1', 'a word too many in the sentence', chx(/La\s?vache broute/, 'La vache blanche broute')); one('K-916 L3', 'a longer word', chx(/Dis [^,]+, très/, 'Dis pantalon, très')); one('K-916 L1', 'another sound', chx(/Quel est le mot/, 'zzz … Quel est le mot'));
    one('K-119 L1', 'another tense', chx(/Il va écrire/, 'Il écrit')); one('K-118 L1', 'another tense', chx(/J’ai fait un/, 'Je vais faire un')); one('K-120 L2', 'another pronoun', chx(/Elle sort de/, 'Il sort de')); one('K-122 L2', 'another word in the key', chx(/= /, '= un '));
    one('K-125 L1', 'a letter given wrong', ch(/data-flk-slot="[^"]"/, 'data-flk-slot="Z"')); one('K-125 L2', 'a tile too many', ch(/data-flk-tiles="/, 'data-flk-tiles="X')); one('K-910 L1', 'a verse that does not rhyme', chx(/citrouille/g, 'carotte')); one('K-912 L1', 'another syllable', chx(/Enlève «[^»]+»/, 'Enlève « ma »'));
    one('K-111 L1', 'another word asked', chx(/Dis [a-zà-ÿ]+\./, 'Dis girafe.')); one('K-112 L1', 'the tale in another order', (h, x) => { const m = x.match(/1\. l(?:e |a |’)([a-zà-ÿ]+)\s1/); return [h, x.replace(new RegExp(m[1], 'g'), (w, i) => (x.lastIndexOf(m[1]) === i ? w : 'éléphant'))]; }); one('K-928 L1', 'the riddle names the thing', chx(/Que suis-je/, 'Je suis un vélo, un hérisson, un parapluie, un escargot. Que suis-je'));
    one('K-114 consonnes-proches L1', 'a word with neither sound', chx(/: [a-zà-ÿ]+\. Est-ce/, ': tapis. Est-ce')); one('K-918 L1', 'a word that stands twice', chx(/Où est écrit «\s[a-zà-ÿ]+\s»/, 'Où est écrit « loup »')); one('K-116 les-boucles-e-l L3', 'another word to count in', chx(/dans «\s[a-z]+\s»/, 'dans « mimi »')); one('K-904 L1', 'a short word called long', chx(/^/, '') && ((h, x) => [h.replace(/(data-vk-w=")[^"]*("[^>]*data-vk-right)/, '$1lit$2'), x]));
    judge('a description of 119 characters', descBad('x'.repeat(119))); judge('a description of 171 characters', descBad('x'.repeat(171)));
    for (const [n, t] of [['de Awa', 'Le récit de Awa.'], ['que il', 'Dis ce que il fait.'], ['le herbe', 'Regarde le herbe.'], ['la île', 'Où est la île ?']]) { judge('elision: ' + n, elide(t).length > 0); }
    for (const t of ['Le récit d’Awa', 'le hérisson et le hibou', 'la lettre a, le e muet', 'Entoure-le aussi', 'que oui', 'le yaourt', 'il parle à Awa']) ok(!elide(t).length, 'elision: a clean text is refused: ' + t);
    for (const nm of ['K-927 L2', 'K-742 L1', 'K-943 L1']) one(nm, 'a text with « de Awa »', chx(/\. /, '. Le récit de Awa. '));
    one('K-944 L2', 'a line that names the material', (h, x) => [h, x.replace(/(\nLigne d[^:]{3,30}:\s)/, '$1Mes planches de bois. ')]); one('K-742 L1', 'a question that names the answer of another', (h, x) => { const w = right(read(h, x).rows[1]); return [h, x.replace(/(\nLigne d[^:]{3,30}:\s)/, '$1' + w + ' ')]; });
    one('K-122 L1', 'the words to teach first are gone', chx(/ = /g, ' ')); one('K-120 L1', 'the old hair under the chin', (h, x) => [h.replace(/<svg/, '<svg data-p="M-10.8,-2 Q-12,15 -9,17.5 L9,17.5 Q12,15 10.8,-2 Z"'), x]);
    ok(ph('écureuil').join(' ') === 'é k u r eu y' && ph('champignon').join(' ') === 'ch an p i gn on' && syll('parapluie') === 3 && syll('camion') === 2 && syll('télévision') === 4 && rime('citrouille') === rime('grenouille') && rime('chat') !== rime('loup'), 'the sound rules');
  }
  /* render */
  let ren = 0, swept = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'fr-lit-k-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    const put = (h, x) => page.evaluate(async (a, b) => { document.querySelector('main.ws-body').innerHTML = a; if (b !== null) document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]').outerHTML = b; await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); }, h, x);
    try {
      for (const id of IDS) for (const u of UN(id)) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'fr', t), id, lv, 'fr'), nm = tag(id, u) + ' L' + lv;
        let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'fr', unit: u, strings: { title: s.title.replace('{UNIT}', u ? UNITS[id][u] : ''), instruction: s.instruction, source: 'locale' }, variant: 1, page, outDir: OUT, baseName: 'x' }); } catch (e) { ok(false, nm + ' render: ' + e.message); continue; }
        ren++; const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, nm + ' render: ' + f.slice(0, 3).join(' | '));
        const bad = []; for (let v = 2; v <= SWEEP; v++) { const b = build(t, lv, v, u); await put(b.bodyHtml, b.extraPages[0].bodyHtml); swept++; for (const x of await t.verify(page)) bad.push('copy ' + v + ': ' + x); } ok(!bad.length, nm + ' layout: ' + bad.slice(0, 3).join(' | '));
        if (id === 'K-928' && lv === 2 && !args.includes('--no-poison')) {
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

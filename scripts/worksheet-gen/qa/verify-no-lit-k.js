#!/usr/bin/env node
/**
 * verify-no-lit-k.js: the gate of batch no-lit-k (norsk for førskolebarn, Daily Teaching System, 2026-12-22): the 65 native pages
 * of types/_shared/native/no.lit-k.js and the new types K-855, K-856 and K-857.
 *
 *   node qa/verify-no-lit-k.js [--seeds=400] [--sweep=2] [--no-render] [--no-poison] [--only=K-903,...]
 *
 *   1  registry  every type loads and prints Norwegian; the new ones refuse other languages; title <= 70 and used once in the
 *                Norwegian strings; level instructions of one line, the same as in the page files; skill sentence 120-170, short 40-80
 *   2  pages     SEEDS seeds a level, read from the finished page and the page for the adult: every row has the right answers it
 *                needs, the key says what the page marks, the line read aloud does not name the answer; where a rule decides
 *                (rhyme, sounds, syllables, number of words, compounds, plurals, before and after, order of a tale, place of the
 *                cat, dialect word, secret message) the answer is worked out again here from the words; copies 1-5 differ; no picture twice
 *   3  tells     every place holds the answer in its share; the same place seldom three times running; a pair of copies
 *                never shares its order of answers
 *   4  render    every type x level x SWEEP copies through the print pipeline (lints + the verify of the kit)
 *   5  poisons   spoiled pages must fail with the message of their own rule, beside a clean control
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const { ALL, NEW } = require(path.join(WG, 'types/_shared/native/_no-lit-k-sider.js'));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400)), SWEEP = Number(opt('sweep', 2)), ONLY = opt('only', '').split(',').filter(Boolean);
const IDS = Object.keys(ALL).filter((x) => !ONLY.length || ONLY.includes(x));
let pass = 0; const fails = []; const ok = (c, m) => { if (c) pass++; else fails.push(m); return c; };
const build = (t, lv, s, variant = s) => t.build({ theme: null, difficulty: lv, locale: 'no', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: s, unit: null })), variant, seedVariant: s, unit: null });

/* ---------------------------------------------------------------- Norwegian, worked out here from the spelling */
const DIPH = ['au', 'ei', 'øy', 'ai', 'oi'], isV = (c) => !!c && 'aeiouyæøåéô'.includes(c);
/** one vowel or diphthong is one clap; two vowels at a joint of a compound do not make a diphthong */
const syll = (w0) => { const w = w0.toLowerCase(); let n = 0; for (let i = 0; i < w.length; i++) if (isV(w[i])) { n++; if (DIPH.includes(w.slice(i, i + 2))) i++; } return n; };
/** sounds: letter pairs first, a double consonant is one sound, the silent letters that the words of these pages have */
/** tog is said with å */
const SILENT = { tog: 't å g', hund: 'h u n', hånd: 'h å n', brød: 'b r ø', ild: 'i l', vind: 'v i n', and: 'a n', tann: 't a n' };
function ph(w0) {
  const w = w0.toLowerCase(); if (SILENT[w]) return SILENT[w].split(' '); const out = []; let i = 0;
  while (i < w.length) {
    const three = w.slice(i, i + 3), two = w.slice(i, i + 2);
    if (three === 'skj') { out.push('sj'); i += 3; continue; } if (['sj', 'kj', 'ng'].includes(two)) { out.push(two); i += 2; continue; }
    if (two === 'nk') { out.push('ng', 'k'); i += 2; continue; } if (two === 'hj' || two === 'gj') { out.push('j'); i += 2; continue; } if (two === 'hv') { out.push('v'); i += 2; continue; }
    if (DIPH.includes(two)) { out.push(two); i += 2; continue; } if (!isV(w[i]) && w[i] === w[i + 1]) { out.push(w[i]); i += 2; continue; } out.push(w[i]); i++;
  }
  return out;
}
const VOW = (x) => isV(x[0]);
/** rhyme: from the last stressed vowel to the end; an unstressed last e, a, en, er, el goes with the vowel before it */
const rime = (w0) => { const p = ph(w0.split(/[ -]/).pop()); let i = p.length - 1; while (i > 0 && !VOW(p[i])) i--; if (['e', 'a', 'o', 'i'].includes(p[i]) && p.slice(0, i).some(VOW) && /(e|a|en|er|el|et|ete|o|i)$/.test(w0.toLowerCase())) { let j = i - 1; while (j > 0 && !VOW(p[j])) j--; if (VOW(p[j])) i = j; } return p.slice(i).map((x) => (x === 'ei' ? 'ei' : x)).join('.'); };
const TEL = ['null', 'én', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti'];
const words = (s) => s.replace(/[.!?…«»“”,–:]/g, ' ').split(/\s+/).filter(Boolean);
const noun = (s) => String(s || '').toLowerCase().trim().replace(/^(en |et |ei |én |den |det )/, '');
const esc = (s) => s.replace(/[.*+?^$()[\]{}|\\]/g, '\\$&');
const names = (txt, w) => { const n = noun(w); return n.length > 1 && new RegExp('(^|[^a-zæøåé])' + esc(n) + '(en|et|a|er|ene|n|r|ne)?($|[^a-zæøåé])', 'i').test(txt.toLowerCase()); };
const quotes = (s) => [...s.matchAll(/«([^»]*)»/g)].map((m) => m[1]);
const sp = (s) => String(s).replace(/\u00a0/g, ' ');

function read(html, extra) {
  const $ = cheerio.load('<div id="c">' + html + '</div><div id="t">' + extra + '</div>'), root = $('#c [data-dk]'); $('style').remove();
  const parts = $('#t [data-svk-part]').map((_, e) => ({ label: sp($(e).children().eq(0).text()), text: sp($(e).children().eq(1).text()) })).get();
  const part = (re) => (parts.find((p) => re.test(p.label)) || { text: '' }).text;
  const aloud = parts.filter((p) => /^Les høyt/.test(p.label)).map((p) => p.text).join('\n'), facit = part(/^Fasit/);
  const say = aloud.split(/\n(?=Rad \d+:|Raden med )/).map((l) => l.replace(/^(Rad \d+|Raden med [a-zæøå]+): /, '')), key = facit.split(/\n(?=\d+\. )/).filter((l) => /^\d+\. /.test(l)).map((l) => l.replace(/^\d+\. /, ''));
  const rows = root.find('[data-vk-row]').map((_, r) => [{ need: Number($(r).attr('data-vk-need')), opts: $(r).find('[data-vk-opt]').map((__, x) => ({ w: sp($(x).attr('data-vk-w') || ''), right: $(x).attr('data-vk-right') === '1', order: Number($(x).attr('data-vk-order') || 0), pic: $(x).find('img').first().attr('data-vk-pic') })).get(), lead: $(r).find('[data-vk-look] img').map((__, x) => $(x).attr('data-vk-pic')).get(), sign: $(r).find('[data-svk-sign]').attr('data-svk-sign') }]).get();
  return { $, root, mode: String(root.attr('data-dk') || '').replace('svk-no-', ''), lv: Number(root.attr('data-vk-level')), rows, parts, say, key, facit, aloud, part, teacher: parts.map((x) => x.label + ' ¶ ' + x.text).join(' ¶ '), child: sp(root.text()), story: parts.filter((x) => !/^(Hva øver|Navngi|Slik gjør|Les høyt|Fasit|Godt å vite|Etterpå)/.test(x.label)) };
}

/* ---------------------------------------------------------------- the checks every row gets */
const only = (r) => r.opts.filter((o) => o.right), right = (r) => (only(r)[0] || {}).w || '', wrong = (r) => r.opts.filter((o) => !o.right).map((o) => o.w), inOrder = (r) => only(r).slice().sort((a, b) => a.order - b.order).map((o) => o.w);
const norm = (s) => s.toLowerCase().replace(/[^a-zæøåé0-9]+/g, ' ').trim();
const each = (fn) => (p, bad) => p.rows.forEach((r, i) => fn(r, p.say[i] || '', p.key[i] || '', (m) => bad('row ' + (i + 1) + ': ' + m), p, i));
const sentences = (s) => [...s.matchAll(/(\d): ([^\n]*?)(?=\s{2,}\d: |$)/g)].map((x) => [x[1], x[2].trim()]);
/** the lines where the word of the answer has to be heard: the task is to find what is named */
const NAMED = { likt: 1, liktulikt: 1, langkort: 1, sammensatt: 1, bort: 1, plass: 1, leseretning: 1, treeventyr: 1, flertall: 1, dobbeltord: 1, forside: 1, lyttoggjor: 1, robot: 1, kloss: 1, mangesprak: 1, minner: 1, nyttord: 1, forklarbilde: 1, opplevd: 1, totonmal: 1, toeventyr: 1, sjanger: 1, sorterord: 1, takkekort: 1, lydfortelling: 1, lytte: 2, fortellerhand: 1, hvemhvorhva: 1 };
function rowsRight(p, bad) {
  if (!p.facit.trim()) bad('no word on what is right');
  p.rows.forEach((r, i) => {
    const b = (m) => bad('row ' + (i + 1) + ': ' + m), k = p.rows.length === 1 && r.need > 1 ? p.facit : p.key[i] || '', s = p.say[i] || '', R = only(r);
    if (R.length !== r.need) b(R.length + ' right for ' + r.need);
    if (!r.need) return;
    const o = R.map((x) => x.order).filter(Boolean).sort((x, y) => x - y); if (o.length && o.join() !== o.map((_, j) => j + 1).join()) b('the numbers are not 1, 2, 3');
    if (new Set(r.opts.map((x) => x.w)).size !== r.opts.length) b('an answer twice in the row');
    if (r.lead.length && r.opts.some((x) => x.pic && r.lead.includes(x.pic))) b('the question picture is an answer');
    if (o.length) { inOrder(r).forEach((w, j) => { if (p.mode !== 'film' && !k.includes(`${j + 1}: ${w}`)) b('the key at ' + (j + 1) + ' is not ' + w); }); return; }
    if (/^tall \d:/.test(k) && r.need === 1) {
      const m = k.match(/^tall (\d): (.*)$/s), n = right(r); if (m[1] !== n) return b('the key ' + k + ', the page number ' + n);
      if (p.mode === 'forklarbilde') return; const l = sentences(s); if (l.length !== r.opts.length) return b(l.length + ' sentences for ' + r.opts.length + ' numbers');
      const t = (l.find((x) => x[0] === n) || [])[1]; if (t !== m[2].trim()) b('number ' + n + ' is not the sentence of the key: ' + t); if (new Set(l.map((x) => x[1])).size !== l.length) b('two sentences are the same'); return;
    }
    if (r.need > 1 && !/^\d+$/.test(right(r))) { const l = norm(k); R.forEach((x) => { if (!l.includes(norm(x.w))) b('the key misses ' + x.w); }); wrong(r).forEach((w) => { if ((' ' + l + ' ').includes(' ' + norm(w) + ' ')) b('the key names a wrong one: ' + w); }); return; }
    if (r.need > 1 || (/^\d+$/.test(right(r)) && ['antallord', 'ordrute', 'regler', 'kloss', 'totonmal'].includes(p.mode)) || (p.mode === 'langkort' && p.lv === 2)) { const n = r.need > 1 ? r.need : Number(right(r)); if (r.need > 1 && r.opts.some((x, j) => x.right !== j < r.need)) b('the boxes are not coloured from the left'); if (!new RegExp('(^|[^a-zæøå])' + (p.mode === 'langkort' && n === 1 ? 'ett' : TEL[n]) + '(?![a-zæøå])', 'i').test(k)) b('the key ' + k + ' is not ' + TEL[n]); return; }
    if (p.mode === 'totonmal' && p.lv === 2) return;
    if (!norm(k).includes(norm(right(r))) && !norm(right(r)).endsWith(norm(k))) b('the key says ' + k + ', the page ' + right(r)); wrong(r).forEach((w) => { if (norm(k) === norm(w)) b('the key names a wrong one: ' + w); });
    if (!NAMED[p.mode] && !/^(ja|nei|\d+)$/.test(right(r)) && names(s, right(r))) b('the line read aloud names the answer: ' + right(r));
  });
}

/* ---------------------------------------------------------------- the rules of single pages: [level 1, level 2, level 3] */
const strip = (s) => s.replace(/[.!?…]+$/, '');
const joins = (a, w) => { const j = a.join('').toLowerCase(), x = w.toLowerCase(); return j === x || a.join('e') === x || a.join('s') === x || j.replace(/(.)\1\1/g, '$1$1') === x; };
const cnt = (re, l) => each((r, s, k, b) => { const w = strip(quotes(s)[0] || s), n = words(w).length, m = r.need > 1 ? r.need : Number(right(r)); if (n !== m) b(w + ': ' + n + ' words, the page ' + m); if (l && n > l) b('too long for the level: ' + w); });
const rhymes = each((r, s, k, b) => { const w = quotes(s)[0]; if (rime(w) !== rime(right(r))) b(w + ' and ' + right(r) + ' do not rhyme'); wrong(r).forEach((x) => { if (rime(x) === rime(w)) b(x + ' rhymes too on ' + w); }); });
/** a verse: a word of the lines before the gap gives the rhyme */
const verseEnd = (s) => words(quotes(s)[0] || '').filter((x) => x.length > 1 && !/^(så|på|en|ei|et|og|den|det|som|sa|hun|han|hei|hadde)$/i.test(x));
const verse = each((r, s, k, b) => { const e = verseEnd(s), w = right(r); if (!e.some((x) => rime(x) === rime(w))) b(w + ' rhymes on nothing in ' + s); wrong(r).forEach((x) => { if (e.some((y) => rime(y) === rime(x))) b(x + ' rhymes too'); }); });
const same = each((r, s, k, b) => { const w = quotes(s)[0].split(' – '), eq = w[0] === w[1]; if ((eq ? 'likt' : 'ulikt') !== right(r)) b(s + ' / ' + right(r)); if (!eq && ph(w[0]).join() === ph(w[1]).join()) b(s + ' sound the same'); });
const nearly = each((r, s, k, b) => { const w = quotes(s)[0].split(' – '); if (w[0] === w[1]) return; const x = ph(w[0]), y = ph(w[1]); if (x.length !== y.length || x.filter((q, i) => q !== y[i]).length !== 1) b(s + ' differ in more than one sound'); });
const BODY = 'hodet|øret|nesa|munnen|armen|beinet|foten|tærne|hånda|magen|kneet|håret';
const doing = each((r, s, k, b, p) => { const q = quotes(s)[0], at = (re) => { const m = q.match(re); return m ? m.slice(1) : null; }; const B = '(' + BODY + ')'; let o = p.lv === 1 ? at(new RegExp(`^Ta på ${B}\\. Så tar du på ${B}\\.$`)) : p.lv === 2 ? at(new RegExp(`^Ta først på ${B}, så på ${B} og til slutt på ${B}\\.$`)) : null; if (p.lv === 3) { let m = at(new RegExp(`^Ta på ${B} etter at du har tatt på ${B}\\. Avslutt med ${B}\\.$`)); if (m) o = [m[1], m[0], m[2]]; m = at(new RegExp(`^Før du tar på ${B}, skal du ta på ${B}\\. Helt til slutt tar du på ${B}\\.$`)); if (m) o = [m[1], m[0], m[2]]; } if (!o || o.join() !== inOrder(r).join()) b(q + ' / ' + inOrder(r)); });
/** strong plurals and the neuter words without an ending; everything else gets -er or -r */
const PLUR = { gås: 'gjess', and: 'ender', tann: 'tenner', hånd: 'hender', fot: 'føtter', bok: 'bøker', tre: 'trær', mus: 'mus', hus: 'hus', egg: 'egg', ski: 'ski', sko: 'sko', øye: 'øyne', mann: 'menn', kne: 'knær', natt: 'netter', ku: 'kyr', ball: 'baller', bil: 'biler', eple: 'epler', bjørn: 'bjørner', rot: 'røtter', sau: 'sauer', får: 'får', dyr: 'dyr', lam: 'lam', fly: 'fly', tog: 'tog', bær: 'bær', blad: 'blader' };
/** only facts with a source in SOURCES.md stand under "fakta" */
const FAKTA = [/^Piggsvinet sover hele vinteren/, /^Edderkoppen har åtte bein/, /^Haren kan få hvit pels om vinteren/, /^Bjørnen sover i hi om vinteren/, /^Ugla jakter mest når det er mørkt/, /^Elgen er det største dyret i skogene våre/, /^Frosken legger egg i vann/, /^Ekornet spiser frø fra kongler/, /^Hvalen må opp til overflaten for å puste/];
const DIAL = { Nora: /(?<![a-zæøå])jæi(?![a-zæøå])/i, Jonas: /(?<![a-zæøå])eg(?![a-zæøå])/i, Sara: /(?<![a-zæøå])æ(?![a-zæøå])/i };
const C = {
  lyder: [], hilse: [], lytte: [], samtaleregler: [], stemme: [null, each((r, s, k, b) => { if (/hvisk|rop|snakk/i.test(s)) b('the line names the voice: ' + s); })],
  fargelytt: [0, 0, 0].map(() => (p, bad) => { if (p.key.length < 4) bad('less than four things to colour'); const c = p.key.map((k) => k.split(': ')[1]); if (c.some((x) => !x)) bad('a thing without a colour'); if (p.lv < 3) p.key.forEach((k) => { const [t, x] = k.split(': '); if (!p.aloud.toLowerCase().includes(t.split(' ')[0]) || !p.aloud.includes(x)) bad(k + ' is not asked'); }); }),
  navn: [null, each((r, s, k, b) => { if (syll(s) !== Number(right(r)) || k !== s + ': ' + right(r)) b(s + ' has ' + syll(s) + ' claps / ' + k); })],
  rimferdig: [verse, verse, null], regler: [rhymes, each((r, s, k, b) => { const n = words(quotes(s)[0]).reduce((x, w) => x + syll(w), 0); if (n !== r.need) b(s + ': ' + n + ' claps, the page ' + r.need); }), null],
  liktulikt: [same, (p, bad) => { same(p, bad); nearly(p, bad); }, each((r, s, k, b) => { const w = quotes(s)[0].split(' – '), i = w.findIndex((x) => w.filter((y) => y === x).length === 1); if (w.length !== 3 || new Set(w).size !== 2 || String(i + 1) !== right(r) || !k.endsWith(': ' + w[i])) b(s + ' / ' + k); })],
  langkort: [each((r, s, k, b) => { const w = quotes(s), a = right(r), z = wrong(r)[0]; if (!w.includes(a) || syll(a) <= syll(z)) b(a + ' is not longer than ' + z); if (!k.includes(`${a}: ${KLAPP(syll(a))}`) || !k.includes(`${z}: ${KLAPP(syll(z))}`)) b('the key ' + k); }), each((r, s, k, b) => { if (syll(s) !== Number(right(r))) b(s + ' has ' + syll(s) + ' claps, the page ' + right(r)); }), each((r, s, k, b) => { const n = inOrder(r).map(syll); if (n.some((x, i) => i && x <= n[i - 1])) b(inOrder(r) + ' ' + n); })],
  sammensatt: [0, 0].map(() => each((r, s, k, b) => { const w = quotes(s); if (!joins(w, right(r))) b(w + ' is not ' + right(r)); wrong(r).forEach((x) => { if (joins(w, x)) b('two right'); }); })),
  bort: [0, 0, 0].map(() => each((r, s, k, b) => { const [w, x] = quotes(s), a = right(r); if (!w || !x || ![w.replace(x, ''), w.replace(x, '').replace(/^[es]/, ''), w.replace(x, '').replace(/[es]$/, '')].some((y) => ph(y).join() === ph(a).join())) b(w + ' without ' + x + ' is not ' + a); })),
  antallord: [cnt(0, 3), cnt(0, 4), cnt(0, 5)], ordrute: [cnt(0, 5), cnt(0, 6), cnt(0, 7)],
  robot: [0, 0, 0].map(() => each((r, s, k, b) => { const w = quotes(s)[0].split(' – ').map((x) => (/^(.)\1+$/.test(x) ? x[0] : x)).join('').replace(/(.)\1\1+/g, '$1'), q = (x) => ph(x).join(); if (q(w) !== q(right(r))) b(s + ' is not ' + right(r)); if (wrong(r).some((x) => q(x) === q(w))) b('two right'); })),
  kloss: [0, 0, 0].map(() => each((r, s, k, b) => { if (ph(s).length !== r.need) b(s + ' has ' + ph(s) + ', the page ' + r.need); })),
  skilt: [], leseretning: [null, each((r, s, k, b) => { const l = (s.match(/på (\S+)\./) || [])[1], w = ['arabisk', 'hebraisk', 'urdu', 'persisk'].includes(l) ? 'fra høyre' : 'fra venstre'; if (w !== right(r) || k !== l + ': ' + w) b(l + ' ' + k); })],
  treeventyr: [each((r, s, k, b) => { const m = s.match(/den (minste|mellomste|største) bjørnen/); if (!m || !right(r).includes(m[1])) b(s + ' / ' + right(r)); }), (p, bad) => { if (inOrder(p.rows[0]).length !== 6) bad('six steps'); }],
  gjettvidere: [], fortelligjen: [0, 0].map(() => (p, bad) => { const T = ['kona steker', 'hopper ut', 'hanen', 'anda', 'grisetrynet', 'spist'], ix = inOrder(p.rows[0]).map((w) => T.findIndex((t) => w.includes(t))); if (ix.some((x, i) => x < 0 || (i && x <= ix[i - 1]))) bad('the order of the tale: ' + inOrder(p.rows[0])); }),
  dukketeater: [], toeventyr: [], sjanger: [], forside: [each((r, s, k, b) => { const w = right(r).split(' ')[2]; if (!s.toLowerCase().includes(w.slice(0, 4))) b(s + ' / ' + right(r)); wrong(r).forEach((x) => { if (s.toLowerCase().includes(x.split(' ')[2].slice(0, 4))) b('two right'); }); })],
  hvemhvorhva: [], nyttord: [each((r, s, k, b) => { const w = (s.match(/Hva er (?:en|ei|et) ([^?]+)\?/) || [])[1]; if (w && !names(right(r), w) && !names(w, right(r))) b(w + ' / ' + right(r)); })], problem: [], minner: [],
  fakta: [0, 0].map(() => each((r, s, k, b) => { if ((right(r) === 'fakta') !== FAKTA.some((f) => f.test(s))) b('no confirmed fact, or a fact called a tale: ' + s); })),
  yndling: [null, each((r, s, k, b) => { sentences(s).forEach(([n, t]) => { if ((/ fordi /.test(t)) !== (n === right(r))) b('a reason has fordi: ' + t); }); })],
  bibliotek: [], plass: [...[0, 1].map(() => each((r, s, k, b) => { if (strip(s).replace(/^Katten er /, '') !== right(r)) b(s + ' / ' + right(r)); })), null],
  dobbeltord: [each((r, s, k, b) => { const w = quotes(s)[0]; if (wrong(r).some((x) => names(x, w))) b('two right for ' + w); }), each((r, s, k, b) => { const w = s.split('.')[0]; if (!r.opts.some((o) => !o.right && o.w !== right(r))) b('no other ' + w); })],
  sorterord: [], bevegelsesord: [],
  flertall: [each((r, s, k, b) => { const one = /^(en|ei|et) /.test(quotes(s)[0]); if (one !== /^(én|ett|ei) /.test(right(r))) b(s + ' / ' + right(r)); }), each((r, s, k, b) => { const w = (s.match(/^(?:Én|Ett|Ei) ([^,]+), mange/) || [])[1], x = quotes(k)[0]; if (PLUR[w] !== x) b(w + ' / ' + x); })],
  mangesprak: [0, 0].map(() => (q0, bad0) => { if (!q0.say.some((s) => /på (arabisk|persisk|somali|tyrkisk|ukrainsk)/.test(s))) bad0('no home language from outside western Europe'); each((r, s, k, b) => { const l = [...s.matchAll(/på (\S+?)[,.]/g)].map((m) => m[1]); if (new Set(l).size !== l.length || l.some((x) => !['engelsk', 'spansk', 'polsk', 'svensk', 'dansk', 'tysk', 'fransk', 'finsk', 'italiensk', 'tyrkisk', 'nederlandsk', 'arabisk', 'persisk', 'somali', 'ukrainsk'].includes(x))) b('the languages ' + l); if (l.length !== quotes(s).length) b('a word without its language'); [...s.matchAll(/«([^»]+)» på tysk/g)].forEach((m) => { if (!/^[A-ZÄÖÜ]/.test(m[1])) b('a German noun has a capital: ' + m[1]); }); })(q0, bad0); }),
  varmeord: [], sporvidere: [], fortellerhand: [], gater: [], simer: [each((r, s, k, b) => { const l = sentences(s), n = l.map((x) => words(x[1]).length); if (n[Number(right(r)) - 1] !== Math.max(...n) || n[0] === n[1]) b('not the longest sentence'); })],
  lyttoggjor: [doing, doing, doing], fordi: [null, each((r, s, k, b) => { if (!/ fordi …/.test(s)) b('no fordi'); })],
  hjelp: [0, 1, 2].map(() => (p, bad) => { if (!/110 for brann, 112 for politi og 113/.test(p.teacher)) bad('the numbers 110, 112 and 113 are not on the page of the adult'); }),
  opplevd: [null, (p, bad) => { const t = p.story.map((x) => x.text).join(' ').toLowerCase(), at = inOrder(p.rows[0]).map((w) => t.search(new RegExp(STEM[w] || esc(noun(w))))); if (at.some((x, i) => x < 0 || (i && x <= at[i - 1]))) bad('the order of the story: ' + inOrder(p.rows[0]) + ' ' + at); }],
  lydfortelling: [null, (p, bad) => { const t = p.story.map((x) => x.text).join(' ').toLowerCase(), at = inOrder(p.rows[0]).map((w) => t.search(new RegExp(STEM[w] || esc(noun(w))))); if (at.some((x, i) => x < 0 || (i && x <= at[i - 1]))) bad('the order of the story: ' + inOrder(p.rows[0]) + ' ' + at); }],
  lappogliste: [], merkelapper: [], sendebeskjed: [null, each((r, s, k, b) => { if (!/Hilsen /.test(k) && /Hilsen/.test(s)) b('another note is signed'); })], takkekort: [], fakta2: [], forklarbilde: [], bildeoppskrift: [], medier: [], plakat: [], visefram: [], bildesamtale: [], bildebokkino: [], larbort: [], dikter: [null, each((r, s, k, b) => { const w = quotes(s)[0], x = quotes(k)[0]; if (w !== x) b('not the words of the child: ' + x); })], visbok: [],
  film: [0, 0].map(() => (p, bad) => { const o = inOrder(p.rows[0]).map(Number); if (o.some((x, i) => i && x <= o[i - 1])) bad('the pictures of the film ' + o); const cells = p.rows[0].opts.map((x) => x.order), told = (p.facit.match(/\d+/g) || []).map(Number); if (cells.join() !== told.join() || !/^Øverst: /.test(p.facit)) bad('the key does not give the numbers row by row: ' + p.facit + ' for ' + cells); }),
  totonmal: [(p, bad) => p.key.forEach((k, i) => { const w = k.split(':')[0].replace('fikk fisken', 'fisken fikk'), m = p.aloud.match(new RegExp('(én|to|tre) til ' + w, 'i')); if (!m || TEL.indexOf(m[1].toLowerCase()) !== p.rows[i].need) bad(w + ' gets ' + (m && m[1])); }), each((r, s, k, b) => { const w = quotes(s)[0].split(' – '); if ((w[0] === w[1] ? 'likt' : 'ulikt') !== right(r)) b(s + ' / ' + right(r)); })],
  matersnakke: [0, 0, 0].map(() => each((r, s, k, b) => { r.opts.forEach((o) => { if (DIAL[o.w].test(quotes(s)[0]) !== o.right) b(s + ' / ' + o.w); }); })),
};
/** the secret message: decode every row with the key as a child does */
const kode = (p, bad) => {
  const $ = p.$, key = {}, signs = p.root.find('[data-nok-nokkel] [data-nok-tegn]').map((_, e) => [[$(e).attr('data-nok-tegn'), $(e).text().trim(), $(e).attr('data-nok-bokstav'), $(e).find('img').attr('data-vk-pic')]]).get();
  for (const [t, b, a] of signs) { if (key[t]) bad('two letters for ' + t); if (b !== a || !/^[A-ZÆØÅ]$/.test(b)) bad('the key prints ' + b); key[t] = b; } if (new Set(Object.values(key)).size !== signs.length) bad('two pictures for one letter');
  const pic = Object.fromEntries(signs.map((x) => [x[0], x[3]])), rows = p.root.find('[data-nok-ord]').map((_, r) => $(r).find('[data-nok-kode]').map((__, e) => { const w = $(e).attr('data-nok-kode'); if ($(e).text().trim()) bad('a letter is given in the message'); if ($(e).find('img').attr('data-vk-pic') !== pic[w]) bad('the message shows another picture than the key for ' + w); return key[w] || '?'; }).get().join('')).get();
  const want = p.lv < 3 ? [...p.facit.matchAll(/^\d+\. ([A-ZÆØÅ]+)$/gm)].map((m) => m[1]) : p.facit.replace(/[.!]/g, '').split(/\s+/).filter((w) => /^[A-ZÆØÅ]+$/.test(w));
  if (rows.length !== (p.lv === 1 ? 2 : 3) || rows.join() !== want.join()) bad('the code says ' + rows + ', the key ' + want); if (new Set(rows.join('')).size !== signs.length) bad('a picture of the key is not used');
  if (rows.some((w) => new RegExp('(^|[^A-ZÆØÅ])' + w + '($|[^A-ZÆØÅ])').test(p.child))) bad('the answer is printed on the page');
};
C.kode = [kode, kode, kode];
const STEM = { sjø: 'bølge|sjøen', høne: 'høna', klokke: 'klokka', tromme: 'tromm', sel: 'sel(en)? ', dør: 'dør', gummistøvler: 'støvlene', matboks: 'matboks', skog: 'skogen', is: ' is ', due: ' due ', hund: 'hunden', bil: ' bil ', buss: 'bussen' };

/* ---------------------------------------------------------------- the classes of the reviews of the sister batches */
const SIGNRE = { stjarna: /\bstjerne/i, moln: /\bsky(a|en|er)?\b/i, hjarta: /\bhjerte/i, boll: /(^|[^a-zæøå])(fot)?ball(en)?\b/i, lov: /(^|[^a-zæøå])blad(et)?($|[^a-zæøå])/i, mane: /\bmåne/i, draape: /dråpe/i, trekant: /trekant/i };
const SAID = [[/\bpung(en)?\b/i, 'the word pung'], [/\bsamisk(?!e språk, norsk tegnspråk)/i, 'a Sami page'], [/\b(kilt|kart)\b/i, 'a kj word that sounds different'], [/(^|[^0-9.–-])\b[2-9] (ord|klapp|barn|bilder|ting|ruter|prikker|lyder)\b/, 'a small number in digits'], [/[.!?]»[.!?]/, 'two end marks'], [/[.!?][.!?](?![.!?])/, 'two end marks'], [/ [?!:;,.](\s|$)/, 'a space before a sign'], [/[a-zæøå]'[a-zæøå]/i, 'a straight apostrophe'], [/["“”‘]/, 'another kind of quotes'], [/(?<![a-zæøåé…-])(?!det|den)([a-zæøå]+) \1(?![a-zæøåé])(?!»)/i, 'a word twice']];
const TWICEOK = /«[^»]*»/g;
const NOPIC = new Set('skilt nyttord leseretning ordrute samtaleregler hilse forside plass nyttordja fakta stemme treeventyr fortelligjen toeventyr sjanger bildeoppskrift larbort film dobbeltord dukketeater totonmal matersnakke medier plakat visefram bildesamtale opplevd lydfortelling hvemhvorhva fortellerhand flertall forklarbilde bibliotek yndling varmeord fordi langkort kloss navn regler antallord liktulikt merkelapper sendebeskjed bildebokkino'.split(' '));
function review(p, bad) {
  const all = p.child + ' ¶ ' + p.teacher;
  for (const [re, m] of SAID) { const x = (m === 'a word twice' ? all.replace(TWICEOK, '') : all).match(re); if (x) bad(m + ': ' + all.slice(Math.max(0, x.index - 15), x.index + 30)); }
  const o = (all.match(/«/g) || []).length, c = (all.match(/»/g) || []).length; if (o !== c) bad('a quote that is not closed');
  p.rows.forEach((r, i) => { if (!r.sign) return; const x = p.rows.flatMap((q) => q.opts.map((z) => z.w)).find((w) => SIGNRE[r.sign].test(w)); if (x) bad('the row sign ' + r.sign + ' is also an answer: ' + x); });
  const sg = p.rows.map((r) => r.sign).filter(Boolean); if (new Set(sg).size !== sg.length) bad('two rows have one sign');
  if (!NOPIC.has(p.mode) && p.root.find('[data-vk-opt] img, [data-vk-opt] [data-svk-drawn]').length && !p.part(/^Navngi bildene/)) bad('nobody names the pictures first');
  if (['hvemhvorhva', 'fortellerhand'].includes(p.mode)) p.rows.forEach((r, i) => p.say.forEach((q, j) => { if (j !== i && right(r).length > 2 && names(q, right(r))) bad('question ' + (j + 1) + ' gives the answer of question ' + (i + 1)); }));
}
/* ---------------------------------------------------------------- the native review of 2026-12-22, round 2: one rule for each class */
/** klapp is neuter */
const KLAPP = (n) => (n === 1 ? 'ett' : TEL[n]) + ' klapp';
/** words and sentences the native reader took out, and why */
const OUTWORD = [[/[a-zæøå]=[a-z]|\bd:[a-z]|undefined|NaN/, 'the name of a drawing in the text'], [/\b(én|en) klapp\b/i, 'klapp is neuter'], [/\bravna\b/i, 'not bokmål'], [/landdyr/i, 'false: the polar bear'], [/\bgras\b/, 'gress in all pages'], [/\brop(et)? (øverst|på plakaten)|Her står ropet/i, 'ropet'], [/må aldri vise|Ingen må(?![a-zæøå])/, 'reads as a ban'], [/til kort,/, 'means something else'], [/orker ikke/, 'sour'], [/bilfører/, 'paper language'], [/slått på med/, 'stiff passive'], [/på grunt/, 'not said so'], [/hvite, sterke/, 'teeth need not be white'], [/leirbål/, 'one picture, two names'], [/snakker annerledes/, 'makes one way the odd one'], [/Klokka slo/, 'the clock on the picture says something else'], [/høyt smell/, 'can wake memories of war'], [/bade i sola/, 'unclear'], [/en hånd når/, 'mistaken for raising a hand'], [/kusina på skjermen|bestefar fortelle på skjermen/, 'the screen shows a grandmother'], [/leker gjemsel mellom/, 'who hides is quiet'], [/Himmelen er mørk, og/, 'fits the moon too'], [/Noen er sultne/, 'not said in Bukkene Bruse'], [/hvis bildene rimer/i, 'words rhyme, pictures do not'], [/«(huske|musikk)»\. Ta bort/, 'the vowel changes'], [/En stemme leser for oss|Vi kan lukke øynene|Vi må tenke ut selv hvordan trollet ser ut\./, 'true when somebody reads aloud too'], [/Løver liker å bo i nett|Rever kan fly|Druer vokser under|Mus er farlige|Snøen er god å spise|Geiter er glade i å svømme|Skilpadder er dumme/, 'a nonsense moral gives the answer away']];
/** answers that are only a joke: one in a row is fun, two leave nothing to think about */
const TULL = /spiser opp|Spise (refleksen|bamsen)|Stå på hodet|Bade med klærne|Tårnet begynner å synge|Kjøpe ei tann|snø inne|lese avisa|blir til en sommerfugl|Tørke hendene i håret|Tegne på eplet|venter til sommeren|Male dunken|Gjemme seg i mørket/g;
/** pictures that show something else than the word, by the path */
const NOTPIC = [[/camping\/rock\b/, 'a cliff for a stone'], [/summer\/beach\b/, 'a palm on the beach'], [/body parts\/toe\b/, 'a toe like a thumb'], [/around the house\/pen\b/, 'a pen like a pencil'], [/classroom\/shelf\b/, 'bookshelf for a shelf'], [/breakfast\/pancake\b/, 'thick American pancakes'], [/breakfast\/bread\b.*breakfast\/toast\b/, 'two breads']];
const THING = { 'Spille fotball': 'ball', 'Hoppe tau': 'tau', 'Dra tau': 'tau', 'Kaste på blink': 'ertepose', 'Tegne en bane': 'kritt' };
function round2(p, html, bad) {
  const all = p.child + ' ¶ ' + p.teacher, src = decodeURIComponent(html.replace(/%(?![0-9a-f]{2})/gi, '%25')).replace(/_/g, ' ').replace(/@3x|\.webp|\.png/g, ' ');
  for (const [re, m] of OUTWORD) { const x = all.match(re); if (x) bad('taken out by the native reader (' + m + '): ' + x[0]); }
  if (p.mode === 'sjanger' && /snipp,? snapp/i.test(all)) bad('taken out by the native reader (a rhyme passed off as a tale)');
  if (/[Kk]lipp(er)? (ut|dem|langs)/.test(p.teacher) && !/Hjelp til med saksa/.test(p.teacher)) bad('scissors without a word on help');
  p.say.concat(p.rows.map((r) => r.opts.map((o) => o.w).join(' | '))).forEach((s, i) => { const t = s.match(TULL); if (t && t.length > 1) bad('two joke answers in a row: ' + t.join(', ')); void i; });
  for (const [re, m] of NOTPIC) if (re.test(src)) bad('a picture that shows something else: ' + m);
  if (/data-vk-w="hoppetau/.test(html) && /camping\/rope/.test(src)) bad('a picture that shows something else: a coil for a skipping rope');
  const names = {}; p.rows.forEach((r) => r.opts.forEach((o) => { if (o.pic) (names[o.pic] = names[o.pic] || new Set()).add(o.w); })); for (const [k, v] of Object.entries(names)) if (v.size > 1 && !['flertall', 'totonmal', 'dobbeltord'].includes(p.mode)) bad('one picture with two names: ' + [...v].join(', ') + ' ' + k);
  const snow = p.$('#c [data-svk-panel], #c > svg').map((_, e) => p.$.html(e)).get().filter((x) => /<rect width="300" height="[\d.]+" fill="#DCEBF4"/.test(x)); if (snow.some((x) => !/data-nok-varm/.test(x))) bad('a child in the snow without jacket and hat'); if (/data-nok-bilde="vinter/.test(html) && (html.match(/data-nok-varm/g) || []).length < 2) bad('a child in the snow without jacket and hat');
  if (p.mode === 'larbort' && p.lv === 2) p.$('#c [data-vk-row]').each((i, e) => { for (const [w, t] of Object.entries(THING)) if ((p.say[i] || '').includes(w) && !p.$(e).find('[data-nok-ting="' + t + '"]').length) bad('the game ' + w + ' without its thing: ' + t); });
  if (/suser ned/.test(p.mode === 'bildebokkino' ? p.facit : p.say.join(' ')) && /data-svk-panel/.test(html) && !/data-nok-ting="kjelke-ned"/.test(html)) bad('she races down, the picture has her standing');
  p.$('#c [data-nok-plate] circle').each((_, e) => { const q = p.$(e), r = Number(q.attr('r')), y = Number(q.attr('cy')); if (r === 10 && (y < 10 || y > 91)) bad('a ring cut at the edge of the picture: ' + y); });
  if (p.mode === 'rimferdig' && p.lv === 3) p.key.forEach((k, i) => { const v = (p.facit && p.teacher.split(' ¶ ').find((x) => /^Vers 1: /.test(x) || /\nVers 1: /.test(x)) ? [p.teacher.split(' ¶ ').find((x) => /Vers 1: /.test(x))] : null || [''])[0].split(/Vers \d: /)[i + 1] || ''; if (/for eksempel/.test(k)) { if (!/tulleord/.test(k)) bad('the key does not allow made-up words: ' + k); k.replace(/for eksempel /, '').split(', ').filter((w) => !/tulleord/.test(w)).forEach((w) => { if (new RegExp('(^|[^a-zæøå])' + w + '(?![a-zæøå])', 'i').test(v)) bad('the key offers a word of the verse: ' + w); }); } });
  if (p.mode === 'liktulikt' && p.lv === 3) p.say.forEach((s) => { const w = (quotes(s)[0] || '').split(' – '); if (w.length === 3 && new Set(w.map((x) => ph(x)[0])).size > 1) bad('the first sound changes, the page says middle or end: ' + w); });
}
const sameTale = (a, b) => a === b;
function faults(html, extra) {
  const f = [], bad = (m) => f.push(m), p = read(html, extra);
  if (!p.root.length) bad('no page'); if (/undefined|NaN|\[object|\bnull\b(?! ord)/.test(p.child + p.teacher)) bad('a hole in the text'); if (/[\u{1F300}-\u{1FAFF}]/u.test(p.child + p.teacher)) bad('an emoji');
  if (p.parts.length < 3 || p.parts.some((x) => !x.label || x.text.trim().length < 2)) bad('a part of the page for the adult is empty');
  for (const l of ['Hva øver barnet på?', 'Slik gjør dere', 'Fasit', 'Etterpå']) if (!p.parts.some((x) => x.label === l)) bad('the part ' + l + ' is missing');
  const vis = p.$('#c [data-vk-opt] img, #c [data-vk-look] img').filter((_, e) => !p.$(e).attr('data-svk-again') && !p.$(e).closest('[data-svk-panel]').length).map((_, e) => p.$(e).attr('data-vk-pic')).get(), dup = vis.find((x, i) => vis.indexOf(x) !== i); if (dup && !['flertall', 'totonmal'].includes(p.mode)) bad('a picture twice: ' + dup);
  try { rowsRight(p, bad); if (!C[p.mode]) bad('no check for ' + p.mode); else if (C[p.mode][p.lv - 1]) C[p.mode][p.lv - 1](p, bad); review(p, bad); round2(p, html, bad); } catch (e) { bad('the page cannot be read: ' + e.message); }
  return { f, p };
}
const pattern = (p) => p.rows.map((r) => (r.need ? r.opts.map((o) => o.order || (o.right ? 'R' : '.')).join('') : '')).filter(Boolean).join('/');
/** the answer is a number of claps, words or sounds, a yes or a name of a column: its place is the answer itself */
const colMode = (p) => p.root.find('[data-svk-col]').length > 0 || p.rows.every((r) => r.need > 1);

(async () => {
  const t0 = Date.now(), types = {}, no = require(path.join(WG, 'i18n/strings.no.json')), titles = {};
  for (const x of Object.values(no.types || no)) if (x && x.title) titles[x.title] = (titles[x.title] || 0) + 1;
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, id + ' does not load: ' + e.message); continue; } types[id] = t;
    const S = resolveStrings(id, 'no', t), own = [1, 2, 3].map((l) => withLevelInstruction(S, id, l, 'no')), sk = t.skillSentence && t.skillSentence.no, X = ALL[id], fl = (s) => sp(s).replace(/['’]/g, '’');
    ok(titles[S.title] === 1, id + ' title used ' + titles[S.title] + ' times: ' + S.title); ok(new Set(own.map((x) => x.instruction)).size === 3, id + ' level instructions');
    own.forEach((o, l) => { ok(o.instruction && o.instruction.length <= 92, `${id} L${l + 1} instruction ${o.instruction && o.instruction.length}`); ok(fl(o.instruction) === fl(X.l[l].i), `${id} L${l + 1} the strings have another instruction than the page file`); ok(o.title.length <= 70 && !/\{|undefined/.test(o.title), `${id} L${l + 1} title ${o.title}`); ok(fl(o.title) === fl(X.l[l].t || X.title), `${id} L${l + 1} the strings have another title: ${o.title}`); });
    ok(sk && sk.full.length >= 120 && sk.full.length <= 170, id + ' skill sentence ' + (sk && sk.full.length)); ok(sk && sk.short.length >= 40 && sk.short.length <= 80, id + ' short skill ' + (sk && sk.short.length)); ok(t.ageRangeByLocale && t.ageRangeByLocale.no === '5-7', id + ' the ages');
    if (NEW[id]) { let threw = false; try { t.build({ difficulty: 1, locale: 'de' }, { rng: makeRng(1) }); } catch (e) { threw = true; } ok(threw && t.onlyLocales.join() === 'no', id + ' prints another language'); }
  }
  let pages = 0; const clean = {}, tale = {};
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    if (!types[id]) continue; const nm = id + ' L' + lv, seen = {}, pos = {}, sigs = []; let last = null, three = 0, choose = 0;
    for (let s = 1; s <= SEEDS; s++) {
      let b; try { b = build(types[id], lv, s); } catch (e) { seen['throws: ' + e.message] = s; continue; }
      if (s < 6) { const w = build(types[id], lv, s, s + 5); if (w.bodyHtml !== b.bodyHtml) seen['the wave numbers its copies through the levels and gets another page'] = s; }
      pages++; const { f, p } = faults(b.bodyHtml, b.extraPages[0].bodyHtml); f.forEach((x) => { seen[x] = seen[x] || s; }); if (s === 1) clean[nm] = b; if (s < 6 && lv < 3 && ['K-742', 'K-737', 'K-945', 'K-085', 'K-084'].includes(id)) { const n = p.story.map((x) => x.label + x.text).join() || p.child; if (lv === 1) (tale[id] = tale[id] || {})[s] = n; else if (sameTale(tale[id][s], n)) seen['the same copy of level 1 has this tale'] = s; }
      if (s < 6) sigs.push(b.bodyHtml.replace(/src="[^"]*"/g, '') + p.teacher);
      const pt = pattern(p); if (s % 2 === 0 && s <= 6 && pt.length > 5 && pt === last) seen['the pair has one order of answers ' + pt.slice(0, 40)] = s; last = pt;
      if (!colMode(p) && p.mode !== 'totonmal') { choose++; const at = p.rows.filter((r) => r.need === 1).map((r) => { const j = r.opts.findIndex((o) => o.right), k = r.opts.length; (pos[k] = pos[k] || Array(k).fill(0))[j]++; return j + '/' + k; }); if (at.some((x, i) => i > 1 && x === at[i - 1] && x === at[i - 2])) three++; }
    }
    ok(!Object.keys(seen).length, nm + ': ' + Object.entries(seen).slice(0, 4).map(([m, s]) => m + ' (seed ' + s + ')').join(' | '));
    ok(new Set(sigs).size === 5, nm + ': the five copies are not five pages');
    for (const [k, a] of Object.entries(pos)) { const n = a.reduce((x, y) => x + y, 0); if (n > 300) ok(a.every((x) => x / n > 0.55 / k && x / n < 1.45 / k), nm + ' places ' + a.map((x) => (x / n).toFixed(2))); }
    if (choose) ok(three / choose < 0.08, nm + ': the same place three times running on ' + three + ' of ' + choose + ' pages');
  }
  console.log('pages: ' + pages + ' built and read (' + SEEDS + ' seeds a level)');

  let kill = 0, pois = 0; const lived = []; const judge = (n, hit) => { pois++; if (hit) kill++; else lived.push(n); ok(hit, 'POISON ' + n + ' survived'); };
  if (!args.includes('--no-poison')) {
    const F = (h, x) => faults(h, x).f;
    for (const [nm, b] of Object.entries(clean)) {
      const H = b.bodyHtml, X = b.extraPages[0].bodyHtml; ok(!F(H, X).length, 'CONTROL ' + nm + ' is not clean');
      judge(nm + ' a hole in the text', F(H, X.replace('</div></div>', ' undefined</div></div>')).length > 0);
      const rs = read(H, X).rows.filter((r) => r.need); if (!rs.length) continue;
      judge(nm + ' the right answer taken away', F(H.replace(' data-vk-right="1"', ''), X).length > 0);
      const $ = cheerio.load(H, null, false), row = $('[data-vk-row]').filter((_, r) => $(r).attr('data-vk-need') === '1' && $(r).find('[data-vk-opt]').length > 1).first();
      if (row.length) { const o = row.find('[data-vk-opt]'), j = o.toArray().findIndex((e) => $(e).attr('data-vk-right')); o.eq(j).removeAttr('data-vk-right'); o.eq((j + 1) % o.length).attr('data-vk-right', '1'); judge(nm + ' another answer marked', F($.html(), X).length > 0); }
      const $2 = cheerio.load(H, null, false), r2 = $2('[data-vk-order="1"]').first(); if (r2.length) { r2.attr('data-vk-order', '2'); r2.closest('[data-vk-row]').find('[data-vk-order="2"]').not(r2).first().attr('data-vk-order', '1'); judge(nm + ' two numbers changed over', F($2.html(), X).length > 0); }
    }
    /* every rule has its own poison: the page and its key are spoiled together, so that only the rule can see it */
    const cls = (nm, n, re, fn) => { const b = clean[nm]; if (!b) return; const r = fn(b.bodyHtml, sp(b.extraPages[0].bodyHtml), read(b.bodyHtml, b.extraPages[0].bodyHtml)), g = r ? F(...r) : []; judge(nm + ' ' + n + (r ? '' : ' (nothing to spoil)'), g.some((x) => re.test(x))); };
    const x1 = (a, c) => (h, x) => (x.replace(a, c) === x ? null : [h, x.replace(a, c)]), w1 = (h, a, c) => h.split(`data-vk-w="${a}"`).join(`data-vk-w="${c}"`), all = (x, a, c) => x.split(a).join(c);
    const word = (nm, n, re, to, at = 0) => cls(nm, n, re, (h, x, p) => [w1(h, right(p.rows[at]), to), all(x, right(p.rows[at]), to)]);
    cls('K-736 L2', 'another name', /claps/, (h, x, p) => [h, all(x, p.say[0], 'Pernille-Marie')]);
    cls('K-187 L1', 'a verse that does not rhyme', /rhymes on nothing/, (h, x, p) => [w1(h, right(p.rows[0]), 'elefant'), all(x, right(p.rows[0]), 'elefant')]); cls('K-187 L2', 'a second rhyme', /rhymes too/, (h, x, p) => [w1(h, wrong(p.rows[0])[0], right(p.rows[0]) === 'sopp' ? 'kopp' : 'tr' + right(p.rows[0])), x]);
    cls('K-910 L1', 'a pair that does not rhyme', /do not rhyme/, (h, x, p) => [h, x.replace('«' + quotes(p.say[0])[0] + '»', '«elefant»')]); cls('K-910 L1', 'two that rhyme', /rhymes too/, (h, x, p) => [w1(h, wrong(p.rows[0])[0], quotes(p.say[0])[0]), x]); cls('K-910 L2', 'a word more', /claps, the page/, (h, x, p) => [h, all(x, '«' + quotes(p.say[0])[0], '«Hei ' + quotes(p.say[0])[0])]);
    cls('K-914 L1', 'two equal words', /\/ ulikt/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'ulikt'), q = quotes(p.say[i])[0], a = q.split(' – ')[0]; return [h, all(x, q, a + ' – ' + a)]; }); cls('K-914 L2', 'two words far apart', /more than one sound/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'ulikt'); return [h, all(x, quotes(p.say[i])[0], 'katt – tromme')]; }); cls('K-914 L3', 'another odd one', /\/ ord/, (h, x, p) => { const w = quotes(p.say[0])[0].split(' – '); return [h, x.replace(w.join(' – '), [w[2], w[1], w[0]].join(' – ') === w.join(' – ') ? [w[1], w[0], w[0]].join(' – ') : [w[2], w[1], w[0]].join(' – '))]; });
    cls('K-904 L1', 'a short word called long', /not longer than/, (h, x, p) => [w1(h, right(p.rows[0]), 'is'), all(x, right(p.rows[0]), 'is')]); cls('K-904 L2', 'a longer word', /claps, the page/, (h, x, p) => [h, x.replace('Rad 1: ' + p.say[0], 'Rad 1: dinosaurus')]); cls('K-904 L3', 'the same length twice', /\d,\d/, (h, x, p) => { const [a, , c] = inOrder(p.rows[0]); return [w1(h, c, 'mus'), all(x, c, 'mus')]; });
    cls('K-915 L1', 'another first word', /is not /, (h, x, p) => [h, x.replace('«', '«kjempe')]); cls('K-912 L1', 'something else taken away', /without/, (h, x, p) => [h, x.replace('Ta bort «', 'Ta bort «små')]); cls('K-912 L3', 'another rest', /without/, (h, x, p) => [h, x.replace('Si «', 'Si «tru')]);
    for (const l of [1, 2, 3]) { cls('K-911 L' + l, 'a word more', /words, the page/, (h, x, p) => [h, x.replace('«' + quotes(p.say[0])[0], '«Nå ' + quotes(p.say[0])[0])]); cls('K-738 L' + l, 'a word more', /words, the page/, (h, x, p) => [h, x.replace('«' + quotes(p.say[0])[0], '«Nå ' + quotes(p.say[0])[0])]); cls('K-908 L' + l, 'another first sound', /is not/, (h, x, p) => [h, x.replace(/«(sj|kj|.)/, '«v')]); cls('K-916 L' + l, 'a word with a sound more', /has/, (h, x, p) => [h, x.replace('Rad 1: ' + p.say[0], 'Rad 1: ' + p.say[0] + 'o')]); }
    cls('K-917 L2', 'the wrong way of reading', /fra/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'fra høyre'), l = p.key[i].split(':')[0]; return [h, all(x, l, 'dansk')]; }); cls('K-743 L1', 'another bear', /bjørnen/, x1(/den (minste|mellomste|største) bjørnen/g, 'den søte bjørnen'));
    cls('K-941 L2', 'the tale the wrong way round', /order of the tale/, (h, x, p) => { const [a, b] = inOrder(p.rows[0]); return [w1(w1(w1(h, a, 'Q'), b, a), 'Q', b), all(all(all(x, a, 'Q'), b, a), 'Q', b)]; }); cls('K-741 L1', 'another title', /boka med/, (h, x, p) => [h, x.replace(quotes(p.say[0])[0], 'Den store reisen')]);
    cls('K-744 L1', 'a fact nobody confirmed', /no confirmed fact/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'fakta'); return [h, x.replace(p.say[i], 'Elgen kan bli hundre år.')]; }); cls('K-744 L2', 'a fact called a tale', /no confirmed fact/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'fortelling'); return [h, x.replace(p.say[i], 'Bjørnen sover i hi om vinteren.')]; });
    cls('K-919 L2', 'a second reason', /fordi/, (h, x, p) => { const w = sentences(p.say[0]).find((q) => q[0] !== right(p.rows[0]))[1]; return [h, x.replace(w, '«Jeg liker den fordi den er rar.»')]; }); cls('K-199 L1', 'another place of the cat', /Katten er/, x1(/Katten er [^.]+\./, 'Katten er oppå taket.')); cls('K-909 L1', 'two with one name', /two right/, (h, x, p) => [w1(h, wrong(p.rows[0])[0], quotes(p.say[0])[0]), x]);
    cls('K-875 L1', 'many read as one', /\/ (én|mange)/, (h, x, p) => { const i = p.rows.findIndex((r) => /^mange/.test(right(r))); return [h, x.replace('«' + quotes(p.say[i])[0] + '»', '«en ting»')]; }); cls('K-875 L2', 'a plural that nobody says', / \/ /, (h, x, p) => [h, all(x, quotes(p.key[0])[0], 'gåsser')]); cls('K-906 L1', 'a language nobody checked', /languages/, x1(/på (engelsk|tysk|spansk|fransk)/, 'på hindi')); cls('K-906 L2', 'a German noun without its capital', /capital/, (h, x, p) => { const m = x.match(/«([A-Z][^»]*)» på tysk/); return m && [h, x.replace(m[0], `«${m[1].toLowerCase()}» på tysk`)]; });
    cls('K-937 L1', 'two sentences of one length', /longest/, (h, x, p) => { const l = sentences(p.say[0]), a = l.find((q) => q[0] === right(p.rows[0]))[1], z = l.find((q) => q[0] !== right(p.rows[0]))[1]; return [h, x.replace(z, a.replace('»', ' her og nå»'))]; });
    for (const l of [1, 2, 3]) { const nm = 'K-857 L' + l;
      cls(nm, 'another letter in the key', /the code says/, (h, x) => { const b = [...h.matchAll(/data-nok-bokstav="(.)"/g)].map((m) => m[1]), at = (s, a, c) => s.replace(new RegExp('(data-nok-bokstav=")' + a + '("[\\s\\S]*?>)' + a + '(<)'), '$1' + c + '$2' + c + '$3'); return [at(at(at(h, b[0], '#'), b[1], b[0]), '#', b[1]), x]; });
      cls(nm, 'another picture above a box', /another picture than the key|the code says/, (h, x) => { const s = [...h.matchAll(/data-nok-tegn="([^"]*)"/g)].map((m) => m[1]); return [h.replace('data-nok-kode="' + s[0] + '"', 'data-nok-kode="' + s[1] + '"'), x]; });
      cls(nm, 'a letter for two pictures', /two pictures for one letter/, (h, x) => { const b = [...h.matchAll(/data-nok-bokstav="(.)"/g)].map((m) => m[1]); return [h.replace(new RegExp('(data-nok-bokstav=")' + b[0] + '("[\\s\\S]*?>)' + b[0] + '(<)'), '$1' + b[1] + '$2' + b[1] + '$3'), x]; });
      cls(nm, 'the answer on the page', /printed on the page/, (h, x, p) => [h.replace(/<\/div>\s*$/, ' ' + (p.facit.match(/[A-ZÆØÅ]{2,}/) || [])[0] + ' </div>'), x]); }
    for (const l of [1, 2, 3]) { cls('K-934 L' + l, 'another order asked', / \/ /, (h, x, p) => { const o = inOrder(p.rows[0]), q = quotes(p.say[0])[0], t = q.replace(o[0], 'Q').replace(o[1], o[0]).replace('Q', o[1]); return [h, x.replace(q, t)]; }); cls('K-932 L' + l, 'no emergency number', /110/, x1(/113/, '')); cls('K-856 L' + l, 'another word for I', / \/ /, (h, x, p) => [h, x.replace(/«[^»]*»/g, '«Det er ho!»')]); }
    cls('K-920 L2', 'the story the other way', /order of the story/, (h, x, p) => { const [a, b] = inOrder(p.rows[0]); return [w1(w1(w1(h, a, 'Q'), b, a), 'Q', b), x.replace('1: ' + a, '1: ' + b).replace('2: ' + b, '2: ' + a)]; }); cls('K-084 L2', 'the sounds the other way', /order of the story/, (h, x, p) => { const [a, b] = inOrder(p.rows[0]); return [w1(w1(w1(h, a, 'Q'), b, a), 'Q', b), x.replace('1: ' + a, '1: ' + b).replace('2: ' + b, '2: ' + a)]; });
    cls('K-907 L2', 'words the child did not say', /words of the child/, (h, x, p) => { const q = quotes(p.say[0])[0]; return [h, x.replace('«' + q + '»', '«Noe helt annet.»')]; }); cls('K-855 L1', 'three for father', /gets/, (h, x, p) => [h.replace(/data-vk-need="1"/, 'data-vk-need="2"').replace(/(data-vk-w="2")/, '$1 data-vk-right="1"'), x.replace(/(1\. [^:]+: )én/, '$1to')]); cls('K-855 L2', 'two words called the same', /\/ (likt|ulikt)/, (h, x, p) => { const i = p.rows.findIndex((r) => right(r) === 'likt'), q = quotes(p.say[i])[0], a = q.split(' – ')[0]; return [h, x.replace('«' + q + '»', `«${a} – andre»`)]; });
    cls('K-930 L2', 'the line names the voice', /names the voice/, (h, x, p) => [h, x.replace(p.say[0], p.say[0].replace(/\.$/, ' og hvisker.'))]); cls('K-926 L1', 'another word', / \/ /, x1(/Hva er (en|ei|et) [^?]+\?/, 'Hva er en propell?')); cls('K-933 L1', 'a thing without its colour', /is not asked/, (h, x, p) => { const [t, c] = p.key[0].split(': '); return [h, x.replace(t + ': ' + c, t + ': lilla')]; });
    cls('K-085 L2', 'a film the wrong way', /film|key/, (h, x, p) => { const [a, b] = inOrder(p.rows[0]); return [w1(w1(w1(h, a, 'Q'), b, a), 'Q', b), x]; }); cls('K-739 L2', 'a note nobody signed', /signed/, (h, x, p) => { const k = quotes(p.key[0])[0], i = p.key.findIndex((q) => /Hilsen/.test(q)); const q = quotes(p.key[i])[0]; void k; const o = sentences(p.say[i]).find((z) => z[0] !== right(p.rows[i]))[1]; return [h, all(x, q, q.replace(/ Hilsen.*$/, '')).replace(o, '«Her er det. Hilsen Per»')]; });
    /* the classes of the reviews */
    cls('K-928 L1', 'the riddle names the thing', /names the answer/, (h, x, p) => [h, x.replace(p.say[0], 'Jeg er en ' + right(p.rows[0]) + '. ' + p.say[0])]); cls('K-928 L1', 'a row sign that is an answer', /is also an answer/, (h, x, p) => { const w = { stjarna: 'stjerne', moln: 'sky', hjarta: 'hjerte', boll: 'ball', lov: 'blad', mane: 'måne', draape: 'dråpe', trekant: 'trekant' }[p.rows[0].sign]; return [w1(h, wrong(p.rows[1])[0], w), x]; }); cls('K-928 L1', 'one sign for two rows', /one sign/, (h, x, p) => [h.replace(`data-svk-sign="${p.rows[1].sign}"`, `data-svk-sign="${p.rows[0].sign}"`), x]);
    for (const nm of ['K-903 L1', 'K-908 L2', 'K-928 L1', 'K-932 L1']) cls(nm, 'pictures nobody names', /names the pictures first/, x1('Navngi bildene først', 'Bildene'));
    for (const [n, re, to] of [['the word pung', /pung/, 'Ha penger i pungen.'], ['a Sami page', /Sami/, 'Lær et samisk ord.'], ['a kj word', /kj word/, 'Se på et kart.'], ['a number in digits', /in digits/, 'Lag 3 ord.'], ['two end marks', /two end marks/, 'Si «Hei!».'], ['two full stops', /two end marks/, 'Si det..'], ['a space before a sign', /space before/, 'Hva er det ?'], ['a word twice', /word twice/, 'Se på på bildet.'], ['an open quote', /not closed/, 'Si «hei.'], ['an emoji', /emoji/, '\u{1F600}'], ['other quotes', /kind of quotes/, 'Si “hei”.']]) cls('K-928 L2', n, re, (h, x) => [h, x.replace('</div></div>', ' ' + to + '</div></div>')]);
    cls('K-928 L2', 'no answers', /Fasit is missing/, x1('>Fasit<', '>Svar<')); cls('K-742 L1', 'a question that gives another answer', /gives the answer of question/, (h, x, p) => [h, x.replace(p.say[1], 'Hvor er ' + right(p.rows[0]) + 'en?')]); cls('K-737 L1', 'a question that gives another answer', /gives the answer of question/, (h, x, p) => [h, x.replace(p.say[1], 'Hvor er ' + right(p.rows[0]) + '?')]);
    /* the classes of the native review, round 2 */
    const add = (t) => (h, x) => [h, x.replace('</div></div>', ' ' + t + '</div></div>')], into = (t) => (h, x) => [h.replace('</div>', t + '</div>'), x];
    cls('K-904 L1', 'én klapp', /klapp is neuter|the key/, x1(/ett klapp/, 'én klapp'));
    cls('K-939 L1', 'snipp snapp snute', /taken out by the native reader/, add('Snipp, snapp, snute!'));
    for (const t of ['En snakkestein=d:stein-1 går rundt.', 'Ravna sang.', 'Elgen er det største landdyret.', 'Den spiser gras.', 'Her står ropet.', 'Du må aldri vise det.', 'Ingen må rope.', 'Kommer du til kort, spør.', 'Vi orker ikke mer.', 'Da ser bilføreren deg.', 'Den blir slått på med hendene.', 'Han gikk på grunt.', 'Vi vil ha hvite, sterke tenner.', 'Se på leirbål.', 'En som snakker annerledes.', 'Klokka slo tolv.', 'Du hører et høyt smell.', 'Vi kan bade i sola.', 'Vi rekker noen en hånd når det trengs.', 'Vi ser kusina på skjermen.', 'Barna leker gjemsel mellom trærne.', 'Himmelen er mørk, og det regner.', 'Noen er sultne.', 'Behold dem hvis bildene rimer.', 'Si «huske». Ta bort «ke».', 'En stemme leser for oss.', 'Druer vokser under jorda.']) cls('K-928 L2', 'the sentence ' + t, /taken out by the native reader/, add(t));
    cls('K-883 L3', 'scissors without help', /scissors/, x1(/Hjelp til med saksa der det trengs\./, '')); cls('K-944 L3', 'scissors without help', /scissors/, x1(/Hjelp til med saksa der det trengs\./, ''));
    cls('K-940 L2', 'two joke answers', /two joke answers/, (h, x, p) => { const w = sentences(p.say[0]).filter((q) => q[0] !== right(p.rows[0])).map((q) => q[1]); return [h, x.replace(w[0], 'De spiser opp bamsen.').replace(w[1], 'Tårnet begynner å synge.')]; });
    for (const t of ['camping/rock', 'summer/beach', 'body parts/toe', 'around the house/pen', 'classroom/shelf', 'breakfast/pancake']) cls('K-928 L2', 'the picture ' + t, /shows something else/, into('<img src="file:///c/' + t + '@3x.webp">')); cls('K-928 L2', 'a coil for a skipping rope', /skipping rope/, into('<span data-vk-w="hoppetau"></span><img src="file:///c/camping/rope@3x.webp">'));
    cls('K-940 L1', 'one picture with two names', /two names/, (h, x, p) => { const a = p.rows[0].opts[0], b = p.rows[1].opts[0]; return [h.replace('data-vk-pic="' + b.pic + '"', 'data-vk-pic="' + a.pic + '"'), x]; });
    cls('K-931 L3', 'a child in the snow without a jacket', /without jacket/, (h, x) => [h.replace('</div>', '<div data-svk-panel="1"><svg><rect width="300" height="160" fill="#DCEBF4"/></svg></div></div>'), x]); cls('K-083 L1', 'the winter picture without jackets', /without jacket/, (h, x) => [h.split('data-nok-varm').join('data-x'), x]);
    cls('K-086 L2', 'a game without its thing', /without its thing/, (h, x) => [h.replace(/data-nok-ting="(ball|tau|ertepose|kritt)"/g, 'data-x="1"'), x]); cls('G1-696 L1', 'she stands with the sledge', /has her standing/, (h, x) => [h.replace(/data-nok-ting="kjelke-ned"/g, 'data-x="1"').replace('</div>', '<i data-svk-panel="1"></i></div>'), x.replace(/(tall \d: «)[^»]*/, '$1Sara suser ned bakken.')]);
    cls('K-946 L1', 'a ring cut at the foot', /ring cut/, (h, x) => { const m = h.match(/<circle cx="(-26|126)" cy="([\d.]+)" r="10"/); return m && [h.replace(m[0], m[0].replace(m[2], '97')), x]; });
    cls('K-187 L3', 'no made-up words', /made-up words/, x1(/, eller et tulleord/, '')); cls('K-187 L3', 'a word of the verse', /word of the verse/, (h, x) => [h, x.replace('for eksempel ', 'for eksempel ' + (x.match(/Vers 1: «([^ ]+)/) || [])[1] + ', ')]);
    cls('K-914 L3', 'another first sound', /first sound changes/, (h, x, p) => [h, all(x, quotes(p.say[0])[0], 'is – is – ås')]);
    cls('K-906 L1', 'only European languages', /home language/, (h, x) => [h, x.replace(/på (arabisk|persisk|somali|tyrkisk|ukrainsk)/g, 'på dansk')]);
    cls('K-085 L1', 'a key that says nothing', /row by row/, (h, x) => [h, x.replace(/Øverst: \d, \d\. Nederst: \d, \d\./, '1: bilde 1, 2: bilde 2')]); cls('K-085 L2', 'a key with two numbers changed', /row by row/, (h, x) => [h, x.replace(/Øverst: (\d), (\d)/, 'Øverst: $2, $1')]);
    judge('the same tale on two levels', sameTale('Reven på ferga', 'Reven på ferga') && !sameTale('Reven på ferga', 'Bjørnen på biblioteket'));
    cls('K-903 L1', 'a picture twice', /a picture twice/, (h, x) => { const m = [...h.matchAll(/data-vk-pic="([^"]+)"/g)].map((q) => q[1]); return [h.replace(m[2], m[0]), x]; });
    ok(syll('paraply') === 3 && syll('edderkopp') === 3 && syll('øyne') === 2 && syll('Aleksander') === 4 && rime('katt') === rime('hatt') && rime('stein') === rime('bein') && rime('tromme') === rime('plomme') && rime('katt') !== rime('kart') && ph('hest').length === 4 && ph('hatt').length === 3 && ph('ring').join(' ') === 'r i ng', 'the sound rules');
  }
  /* three types that printed Norwegian already: their page for the adult, and no pair that does not rhyme */
  const KP = require(path.join(WG, 'types/_shared/native/_no-lit-k-kort.js')), CUT = { 'K-535': [1, 2, 3], 'K-537': [1], 'K-538': [1] };
  const kort = (id, r) => { const f = [], x = r.extraPages && r.extraPages[0]; if (!x) return ['no page for the adult']; const t = sp(cheerio.load(x.bodyHtml).root().text()), words = id === 'K-538' ? r.meta.rows.flatMap((q) => q.split(/\/| \+ /)) : r.meta.pairs.flatMap((q) => q.replace(/ (same|different)$/, '').split('/')), names = (t.match(/Navngi bildene først([\s\S]*?)Slik gjør dere/) || [])[1] || '';
    words.forEach((w) => { if (!new RegExp('(^|[^a-zæøå])' + w + '(?![a-zæøå])').test(names)) f.push('the adult does not get the name ' + w); });
    if (/around the house\/pen@|around%20the%20house\/pen@|around_the_house\/pen[@.]/.test(r.bodyHtml)) f.push('the pen that looks like a pencil'); if (id === 'K-537' && !/Hjelp til med saksa/.test(t)) f.push('scissors without help'); if (words.includes('rake') && id !== 'K-535' && !/rive/.test(t)) f.push('rake without rive');
    if (id !== 'K-535') { const W2 = words.join(' '); (id === 'K-537' ? r.meta.pairs : r.meta.rows.map((q) => q.split(' + ')[0])).forEach((q) => { if (/kort/.test(q) && /port|bort/.test(q)) f.push('kort and port do not rhyme'); if (/ost/.test(q) && /post|frost/.test(q)) f.push('ost and post do not rhyme'); }); void W2; }
    if (id === 'K-535') { const same = r.meta.pairs.map((q, i) => (/ same$/.test(q) ? i + 1 : 0)).filter(Boolean).join(', '); if (!t.includes('Samme lyd først (haken): ' + same + '.')) f.push('the key is not ' + same); }
    if (/(nisse|jakke|peis|dukke|kål|gås|mopp|hane|hjort|pose) \(noen sier/i.test(t)) f.push('the name of another thing is called right');
    for (const [re, m] of OUTWORD) if (re.test(t)) f.push('taken out: ' + m); return f; };
  if (!ONLY.length) for (const [id, lvs] of Object.entries(CUT)) for (const lv of lvs) {
    const t = loadType(id), seen = {}; let one = null; for (let s = 1; s <= SEEDS; s++) { const r = build(t, lv, s); pages++; one = one || r; kort(id, r).forEach((m) => { seen[m] = seen[m] || s; }); }
    ok(!Object.keys(seen).length, id + ' L' + lv + ': ' + Object.entries(seen).slice(0, 4).map(([m, s]) => m + ' (seed ' + s + ')').join(' | '));
    const de = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng('7'), variant: 1, seedVariant: 1 }); ok(!de.extraPages, id + ' L' + lv + ' changed a German page'); const mk = t.build({ theme: null, difficulty: lv, locale: 'no', unit: null }, { rng: makeRng('7'), variant: 1, seedVariant: 1, slotsOut: {} }); ok(!mk.extraPages, id + ' L' + lv + ' changed a page of the maker');
    const X = (g) => ({ ...one, extraPages: [{ ...one.extraPages[0], bodyHtml: g(one.extraPages[0].bodyHtml) }] }), w1st = (id === 'K-538' ? one.meta.rows : one.meta.pairs)[0].split('/')[0];
    judge(id + ' L' + lv + ' no page for the adult', kort(id, { ...one, extraPages: null }).length > 0); judge(id + ' L' + lv + ' elk for deer', kort(id, X((h) => h.replace('Slik gjør dere', 'Hjort (noen sier elg). Slik gjør dere'))).some((m) => /another thing/.test(m))); judge(id + ' L' + lv + ' a name left out', kort(id, X((h) => h.split(w1st).join('ting'))).some((m) => /does not get the name/.test(m)));
    if (id === 'K-535') { judge(id + ' L' + lv + ' another key', kort(id, X((h) => h.replace(/\(haken\): \d/, '(haken): 0'))).some((m) => /the key/.test(m))); judge(id + ' L' + lv + ' the old pen', kort(id, { ...one, bodyHtml: one.bodyHtml + 'around the house/pen@3x' }).some((m) => /pencil/.test(m))); }
    if (id === 'K-537') { judge(id + ' scissors', kort(id, X((h) => h.replace('Hjelp til med saksa', ''))).some((m) => /scissors/.test(m))); judge(id + ' kort and port', kort(id, { ...one, meta: { pairs: one.meta.pairs.concat('kort/port') } }).some((m) => /kort and port/.test(m))); judge(id + ' rake alone', kort(id, { ...one, meta: { pairs: one.meta.pairs.concat('kake/rake') }, extraPages: X((h) => h.replace(/rive/g, '')).extraPages }).some((m) => /rake without/.test(m))); }
  }
  if (!args.includes('--no-poison')) console.log('poisons: ' + kill + ' of ' + pois + ' caught');
  let ren = 0;
  if (!args.includes('--no-render')) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] })), { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'no-lit-k-')), browser = await puppeteer.launch({ headless: 'new' }), page = await browser.newPage();
    try {
      for (const id of IDS) for (const lv of [1, 2, 3]) {
        const t = types[id]; if (!t) continue; const s = withLevelInstruction(resolveStrings(id, 'no', t), id, lv, 'no');
        for (let v = 1; v <= SWEEP; v++) { ren++; try { const r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'no', unit: null, strings: s, variant: v, seedVariant: v, page, outDir: OUT, baseName: 'x' }); const f = [].concat(r.qa.lints || [], r.qa.verify || []); ok(!f.length, `${id} L${lv} copy ${v} rendered: ${JSON.stringify(f).slice(0, 300)}`); } catch (e) { ok(false, `${id} L${lv} copy ${v} does not render: ${e.message.slice(0, 200)}`); } }
      }
      /* a poison for the render check: a page that runs over the foot */
      if (types['K-903'] && ren) { const t = types['K-903'], K = require(path.join(WG, 'types/_shared/native/_no-lit-k-kit.js')); await page.evaluate(() => { const R = document.querySelector('[data-dk]'); R.style.zoom = '1.6'; }); ok((await K.verify(page)).length > 0, 'POISON a page that is too high survived the render check'); void t; }
    } finally { await browser.close(); }
    console.log('renders: ' + ren);
  }
  console.log(`${pass} checks passed, ${fails.length} failed, ${Math.round((Date.now() - t0) / 1000)} s`);
  fails.slice(0, 60).forEach((x) => console.log('FAIL ' + x.slice(0, 420)));
  process.exit(fails.length ? 1 : 0);
})();

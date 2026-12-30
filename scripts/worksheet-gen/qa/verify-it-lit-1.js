#!/usr/bin/env node
/**
 * verify-it-lit-1.js: the gate of Batch it-lit-1 (Daily Teaching System, Italian classe prima literacy, 2026-12-30): the Italian pages of
 * existing types (types/_shared/native/it.lit-1.js) and the new type G1-186 (c'e, ci sono).
 *
 *   1 registry   every page loads, title <= 70 and unique, three level instructions, description line 40-80, strings of the shared file
 *   2 reading    every word a child reads or writes alone is readable at the stage of the page (data/literacy/it-lit-1-parole.js)
 *   3 pages      every copy: at least two options, one right option, no option twice, key = the value the gate finds itself (sounds, first
 *                letters, counts, order, plural, accents ...) or finds in the banks under the question; a picture carries the word it shows
 *   4 tells      the place of the right option, the right option the only longest one, one slot with the same answer in all five copies,
 *                answers that repeat a pattern, the answer to a write-the-word item printed elsewhere on the page
 *   5 language   straight quotes, straight apostrophes, long dash, double punctuation, wrong accents (perche', piu', perchè), article before
 *                vowel, z, s + consonant, names of the held list
 *   6 review     what the review of 2026-12-30 found, for every copy: first syllable of the word, "sillaba" only for a syllable, squares for the longest
 *                sentence, a word or letter that could be counted twice, a second place for the full stop, doubles and J K W X Y before their tappa,
 *                small letters on a page in STAMPATO MAIUSCOLO, names of people with a small letter in the key
 *   7 poisons    every check fed a broken page must fail; the clean pages must pass
 *
 *   node scripts/worksheet-gen/qa/verify-it-lit-1.js [--seeds=400] [--only=G1-710,K-116:i-u-t-r-s] [--no-poison]
 */
'use strict';
const path = require('path'), WG = path.join(__dirname, '..');
if (!process.env.WSG_MINE) process.env.WSG_MINE = 'it.lit-1';
const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js')), { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const B = require(path.join(WG, 'data', 'literacy', 'it-lit-1-parole.js')), F = require(path.join(WG, 'data', 'literacy', 'it-lit-1-figure.js')), N = path.join(WG, 'types', '_shared', 'native');
const { HOME, TIT } = require(path.join(N, 'it.lit-1.js'))._, M = Object.fromEntries('lettere suoni dettati storie corsivo prime frasi parlo'.split(' ').map((m) => [m, require(path.join(N, `_it-lit-1-${m}.js`))]));
const args = process.argv.slice(2), opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', '400')), ONLY = opt('only', '').split(',').filter(Boolean), ALL = Object.keys(HOME), IDS = ALL.filter((k) => !ONLY.length || ONLY.includes(k));
const TID = (k) => k.split(':')[0], UN = (k) => k.split(':')[1] || null;
const MAXF = Number(opt('show', '70')); let fails = 0, pass = 0, sink = null; const seen = new Map();
const ok = (c, msg) => { if (c) { pass++; return true; } if (sink) { sink.push(msg); return false; } fails++; const k = msg.replace(/copy \d+/, 'copy *'), n = (seen.get(k) || 0) + 1; seen.set(k, n); if (n === 1 && seen.size < MAXF) console.log('FAIL ' + msg.slice(0, 300)); return false; };
const low = (s) => String(s === undefined ? '' : s).toLocaleLowerCase('it').replace(/\s+/g, ' ').trim(), up = (s) => String(s).toLocaleUpperCase('it');
const words = (s) => String(s).split(/[^\p{L}’']+/u).filter((q) => /\p{L}/u.test(q)), V = /[aeiouàèéìòù]/, plain = (s) => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ALF = 'abcdefghijklmnopqrstuvwxyz', DB = /([bcdfglmnprstvz])\1/, letters = (s) => low(s).replace(/[^\p{L}]/gu, '');

/* ---------------------------------------------------------------- the banks: question -> right answers */
const BANK = new Map(), put = (q, a) => { const k = low(q); if (!BANK.has(k)) BANK.set(k, new Set()); BANK.get(k).add(low(a)); };
(function go(x, d = 0) { if (d > 8 || !x) return; if (Array.isArray(x)) { if (typeof x[0] === 'string' && x.length > 1 && /^(string|number|boolean)$/.test(typeof x[1])) put(x[0], x[1]); if (x.length > 2 && [0, 1, 2].every((i) => typeof x[i] === 'string')) put(x[0] + '_' + x[2], x[1]); x.forEach((y) => go(y, d + 1)); } else if (typeof x === 'object') Object.values(x).forEach((y) => go(y, d + 1)); })([M.suoni.U, M.dettati.D, M.storie.S, M.prime.SEN, M.prime.LG, M.frasi.FS, M.frasi.BAD, M.frasi.EE, M.frasi.ACC, M.frasi.AG, M.parlo.TESTI, M.prime.GAPS5]);
const bank = (q, a) => { const s = BANK.get(low(q)), t = { vero: 'true', falso: 'false', 'sì': 'true', no: 'false' }[low(a)]; return !!s && (s.has(low(a)) || (!!t && s.has(t))); };

/* ---------------------------------------------------------------- sounds: what a unit of G1-051 / G1-053 is about */
const SND = {
  'ca-co-cu-chi-che': /c(?![eic])|c(?=c[^ei])/, 'ga-go-gu-ghi-ghe': /g(?![eing])(?!li)/, 'ci-ce-cia-cio-ciu': /(?<!s)c(?=[ei])/, 'gi-ge-gia-gio-giu': /g(?=[ei])/,
  gn: /gn/, gli: /gli/, sc: /sc(?=[ei])/, qu: /qu/, 'cu-cqu': /cqu/, h: /h/, doppie: DB,
};
/** the open or closed syllable: sil-la-be of the word bank */
const syl = (w) => { const s = B.syl(low(w)); return Array.isArray(s) ? s : String(s || '').split('-'); };
const pronto = (w) => low(w).replace(/^(?:il|lo|la|i|gli|le|un|uno|una) |^(?:l|un)’/, '');
/** every sentence that names a number of things counts its words: an apostrophe ends a word */
const nWords = (s) => words(String(s).replace(/’/g, '’ ')).length;
const plurals = { mucca: 'mucche', oca: 'oche', amica: 'amiche', barca: 'barche', riga: 'righe', tartaruga: 'tartarughe' };

let EXT = '', PG = null; const scene = () => low(PG('[data-it-scena]').attr('data-dump')).replace(/; nessuna? .*$/, '');
function calc(key, unit, c, k, $e, w, $) {
  const i = c.indexOf(':'), p = i < 0 ? c : c.slice(0, i), a = i < 0 ? '' : c.slice(i + 1), opts = $e.find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get();
  const is = (v) => ok(low(v) === low(k), `${w}: ${c}: key ${k}, the gate finds ${v}`), each = (f) => opts.every((x, j) => { const v = f(low(x), j); return v === null || ok(v === (k[j] === '1'), `${w}: ${c}: «${x}» is marked ${k[j]}`); });
  const inBank = () => ok(bank(a, k), `${w}: ${c}: key ${k} is not in the bank (${[...(BANK.get(low(a)) || [])].join(' / ') || 'no such question'})`), only = (f) => ok(opts.filter(f).length === 1 && f(k), `${w}: ${c}: not exactly one of ${opts.join(' / ')} fits`);
  switch (p) {
    case 'figura': return only((o) => low(a).startsWith(low(o)));
    case 'iniziale': case 'lettera': return is(low(a)[0]);
    case 'finisce': return is(a.slice(-1));
    case 'inizia': if (k.length === opts.length && /^[01]+$/.test(k)) return each((x) => low(pronto(x)).startsWith(low(a))); if (!opts.length) return is(low(a)[0]); return only((o) => low(a).startsWith(low(o)));
    case 'uguali': { const [x, y] = a.split(',').map(low); return is(key === 'G1-710' ? (x.slice(-1) === y.slice(-1) ? 'SÌ' : 'NO') : (x[0] === y[0] ? 'SÌ' : 'NO')); }
    case 'come': if (key === 'G1-582') return ok({ felice: 1, triste: 1, arrabbiato: 1, spaventato: 1, stanco: 1, sorpreso: 1 }[k] && low(a) === low(k), `${w}: ${c}: ${k}`); return only((o) => low(o)[0] === low(a)[0]);
    case 'leggi': if (a.includes('’') && !a.includes(' ')) return is(a.split('’').pop()); if (a.includes(' ')) return ok(words(low(a)).some((q) => low(k).startsWith(q) && q.length > 2) && opts.every((o) => low(o) === low(k) || !words(low(a)).includes(low(o))), `${w}: ${c}: ${k}`);
    // falls through
    case 'nome': case 'sillabe': if (p === 'sillabe' && /^\d$/.test(k)) return is(syl(a).length); if (/^[msc]$/.test(a)) return is({ m: 'stampato maiuscolo', s: 'stampato minuscolo', c: 'corsivo' }[a]); if (k.length === 1) return is(a[0]);
    // falls through
    case 'intera': case 'scrivi': case 'unisci': case 'scheletro': case 'doppia': return is(a) && (!opts.length || only((o) => low(o) === low(a)));
    case 'sillaba': { const s = low(k), at = low(a).indexOf(s); return ok(at >= 0 && opts.filter((o) => low(a).startsWith(low(o))).length <= 1, `${w}: ${c}: ${k}`) && only((o) => (low(a).startsWith(s) ? low(a).startsWith(low(o)) : low(a).includes(low(o)))); }
    case 'contiene': case 'buco': return ok(low(a).includes(low(k)), `${w}: ${c}: no ${k} in it`) && opts.every((o) => low(o) === low(k) || ok(p === 'buco' ? true : !low(a).includes(low(o)), `${w}: ${c}: ${o} fits too`)) && (p !== 'buco' || opts.every((o) => { const x = low(a).replace(low(k), low(o)); return low(o) === low(k) || ok(!B.LEX[x] || ($e.closest('.l2-card').find('img').length > 0 && x.replace(/[aeiou]+$/, '') !== low(a).replace(/[aeiou]+$/, '')), `${w}: ${c}: ${o} makes the word «${x}»`); }));
    case 'alfabeto': return ok(/^\d+$/.test(k) && +k >= 1 && +k <= 26, `${w}: ${c}: ${k}`);
    case 'dueconsonanti': return each((x) => !V.test(x[0]) && !V.test(x[1]));
    case 'corpo': return is(a) && ok(opts.length === 3 && M.parlo.SEGNI.some((q) => q[1] === a && opts.every((o) => q.slice(1).includes(o))), `${w}: ${c}: ${opts.join('/')}`);
    case 'dopo': return is(ALF[ALF.indexOf(low(a)) + 1]);
    case 'prima': return is(ALF[ALF.indexOf(low(a)) - 1]);
    case 'fila': if (a) { const s = letters(k); return ok(s === [...s].sort().join('') && opts.filter((o) => { const q = letters(o); return q === [...q].sort().join(''); }).length === 1, `${w}: ${c}: ${k}`); } return undefined;
    case 'primo': return is(a.split('-').sort((x, y) => x.localeCompare(y, 'it'))[0]);
    case 'posto': { const [n, l] = a.split(':'); return is(l.split('-').sort((x, y) => x.localeCompare(y, 'it')).indexOf(n) + 1); }
    case 'vagone': return is(a);
    case 'ascolta': return ok(low(EXT).split(/[^\p{L}’]+/u).includes(low(k)) || low(EXT).includes(low(k)), `${w}: ${c}: «${k}» is not read aloud`);
    case 'dettato': case 'numeri': case 'ordine': return ok(low(EXT).includes(p === 'numeri' ? String([...k].findIndex((q) => q === '1') + 1) : low(k)), `${w}: ${c}: «${k}» is not on the teacher page`);
    case 'conta': if (/^\d+:/.test(a)) { const [n, l] = a.split(':'), q = l.split('-'); return is(q[(n - 1) % q.length]); } if (key === 'K-533') return is([...low(a)].filter((x) => V.test(x)).length); if (unit === 'apostrofo') return is((a.match(/’/g) || []).length); return is(nWords(a));
    case 'separa': return is(a.replace(/[.!?]$/, '').split(' ').join(' | ') + a.slice(-1));
    case 'frase': if (M.prime.VISTA[key]) { const g = M.prime.VISTA[key].gaps.find((q) => `${q[0]}_${q[2]}` === a); return ok(!!g && opts.every((o) => g.slice(3).concat(g[1]).includes(o)), `${w}: ${c}: not in the bank`) && is(g[1]); } if (key === 'G1-186') { const [, q] = a.split('_'), n = q.replace(/^(?:una|uno|un) |\.$/g, ''); return is(/^(?:due|tre|quattro)/.test(q) ? 'ci sono' : scene().includes(n) || scene().includes(n.replace(/o$/, 'i')) ? 'c’è' : 'non c’è'); } if (key === 'G1-057') return only((o) => { const s = a.replace('_', ` ${low(o)} `).replace(/\s+/g, ' ').trim(), t = low(s).replace(/[.]/g, '').split(' '); const v = t.findIndex((q) => /^(?:è|sono|ha|hanno|dorme|dormono|corre|corrono|canta|cantano|vola|volano)$/.test(q)), many = /^(?:sono|hanno|\p{L}+no)$/u.test(t[v]); const art = t[0], noun = t[1], adj = t[v + 1]; if (many !== /^(?:i|le|gli)$/.test(art)) return false; if (/^(?:il|i)$/.test(art) === /^(?:volp|cas|port|luc|mel|ros)/.test(noun)) return false; return !/^(?:è|sono)$/.test(t[v]) || accord([art, noun, adj], null); }); if (CHI[a.replace(/^activities\//, '')]) return is(CHI[a.replace(/^activities\//, '')] + ' ' + FA[a.replace(/^activities\//, '')]); { const s = a.replace(/_.*$/, ''); return ok(low(a).includes(low(k)) || inBank(), `${w}: ${c}: ${k}`) && opts.every((o) => low(o) === low(k) || ok(!words(low(s)).includes(low(o)), `${w}: ${c}: ${o} is in the sentence too`)); }
    case 'volte': { const all = PG.root().text(), tx = M.prime.VISTA[key].testi.find((l) => l.every((s) => all.includes(s))); return ok(!!tx, `${w}: ${c}: the text is not on the page`) && is(tx.join(' ').split(/[\s.,!?]+/).filter((q) => q === a).length); }
    case 'parole': if (a) return is(nWords(a)); return each((x) => ({ 'ca-co-cu-chi-che': /ch/, 'ga-go-gu-ghi-ghe': /gh/ }[unit] || SND[unit]).test(x));
    case 'suona': return each((x) => SND[unit].test(x));
    case 'sentoi': return is(/[cg]i(?=[aeou])/.test(low(a)) ? 'no' : 'sì');
    case 'suono': return suono(a, k, unit, w, c, opts);
    case 'plurale': { const s = low(a).split(' ').pop(); return ok(/[cg][ao]$/.test(s) && low(k) === s.slice(-2, -1) + (/a$/.test(s) ? 'he' : 'hi'), `${w}: ${c}: ${k}`); }
    case 'famiglia': return is(/cqu/.test(low(a)) ? 'cqu' : /qu/.test(low(a)) ? 'qu' : 'cu');
    case 'chiude': { const s = syl(a).find((q) => !V.test(q.slice(-1))); return ok(!!s && low(k) === s.slice(-1), `${w}: ${c}: ${k}, closed syllable ${s}`); }
    case 'doppie': return is(words(a).filter((q) => DB.test(low(q))).length);
    case 'raddoppia': return ok(low(k).length === a.length + 1 && DB.test(low(k)) && low(k).replace(DB, '$1') === low(a) && !!B.LEX[low(k)], `${w}: ${c}: ${k}`);
    case 'gruppo': return ok(low(a).startsWith(low(k)) && k.length > 1 && !V.test(low(k)) && V.test(low(a)[k.length]), `${w}: ${c}: ${k}`);
    case 'bdp': return is((low(a).match(/[bdp]/g) || []).length);
    case 'vocali': return each((x) => V.test(x));
    case 'uno-tanti': return ok(low(k).endsWith('× ' + low(a)), `${w}: ${c}: ${k}`);
    case 'caduta': return ok(/^l’[aeiou]/.test(low(a)), `${w}: ${c}: ${k}`) && is(/^l’(?:uva|ape|oca|acqua|isola|erba|altalena|arancia|insalata|onda|ora|aquila|amica|estate|unghia)$/.test(low(a)) ? 'a' : 'o');
    case 'manca': return inBank0(a, k, w, c);
    case 'zona': return is('bdfhklt'.includes(low(a)) ? 'cielo' : 'gpqyj'.includes(low(a)) ? 'terra' : 'erba');
    case 'salgono': return is([...low(a)].filter((x) => 'bdfhklt'.includes(x)).length);
    case 'scende': return each((x) => /[gpqyj]/.test(x));
    case 'copia': case 'bene': case 'spazi': { const t = k.replace(/^corsivo /, ''); return ok(t === a, `${w}: ${c}: ${k}`) && ok(opts.filter((o) => o.replace(/^corsivo /, '') === a).length === 1, `${w}: ${c}: the right line stands twice`); }
    case 'stessa': return ok(low(k).replace(/^corsivo /, '') === low(a), `${w}: ${c}: ${k}`);
    case 'errore': return ok(!a.includes(k) && words(a).some((q) => { const x = [...low(q)].sort().join(''), y = [...low(k)].sort().join(''); return x === y || (y.length - x.length === 1 && [...y].some((z, j) => y.slice(0, j) + y.slice(j + 1) === x)); }), `${w}: ${c}: ${k}`);
    case 'punto': if (key === 'G1-718') return is(words(a).pop()) && ok(opts[opts.map(low).lastIndexOf(low(k))] !== undefined, w); return ok(+k >= 1 && +k < 4, `${w}: ${c}: ${k}`);
    case 'fine': case 'segno': { const q = /^(?:chi|dove|che|quando|quanti|quanto|come|perché|puoi|vuoi|hai|vieni|quale|cosa)(?![\p{L}])/iu.test(a); return is(/^(?:che (?:caldo|luce)|viva)/i.test(a) ? '!' : q ? '?' : /[_]/.test(a) ? k : opts.length ? '.' : k); }
    case 'riscrivi': return ok(/^[A-ZÈ].*[.?]$/.test(k) && low(k) === low(a), `${w}: ${c}: ${k}`);
    case 'maiuscole': { const t = PG('[data-no-text]').length ? PG('[data-no-text]').first().text() : ''; const n = (k.match(/…/g) || []).length; return ok(n > 1 && (!t || (t.match(/[.?]/g) || []).length === n), `${w}: ${c}: ${n} sentences`); }
    case 'frasi': { const n = [...PG.root().find('[data-no-calc="maiuscole"]').attr('data-c3-key').matchAll(/…/g)].length; return is(n); }
    case 'due': if (opts.length) { const q = M.parlo && DOPPI().find((x) => x[0] === low(a)); return ok(!!q, `${w}: ${c}: not in the bank`) && each((x) => q[1].includes(x)); } return is(a + '.');
    case 'completa': return ok(M.frasi.PAGES['G1-501'] && opts.filter((o) => /(?:^|\s)(?:rosso|sotto|con|e|dentro|nel|bianca|di|sopra|sul|al)(?![\p{L}])/u.test(low(o)) && !VERB.test(low(o))).length === opts.length - 1 && VERB.test(low(k)), `${w}: ${c}: ${opts.join(' / ')}`);
    case 'chi': return is(CHI[a.replace(/^activities\//, '')] || '?');
    case 'fa': return is((FA[a.replace(/^activities\//, '')] || '?'));
    case 'accordo': { const l = low(k).split(' '), n = low(a); return ok(accord(l, n) && opts.filter((o) => accord(low(o).split(' '), n)).length === 1, `${w}: ${c}: ${k}`); }
    case 'quanti': return is(/^(?:il|lo|la|l’|un|una|uno)/.test(low(a)) && !/^(?:le|i|gli) /.test(low(a)) ? 'uno' : 'più');
    case 'trasforma': return ok(/^(?:il|la|lo|l’)/.test(low(a)) !== /^(?:il|la|lo|l’)/.test(low(k)) && low(a).split(' ')[1].slice(0, 2) === low(k).split(' ')[1].slice(0, 2), `${w}: ${c}: ${k}`);
    case 'correggi': return ok(low(a) !== low(k) && (/c’è|ci sono/i.test(a) ? cesono(k) && !cesono(a) : accord(low(k).split(' '), null) && !accord(low(a).split(' '), null)), `${w}: ${c}: ${k}`);
    case 'e': return is(EE().get(low(a)) === 'è' ? 'dice com’è' : 'unisce');
    case 'eè': return is(EE().get(low(a)));
    case 'accento': if (!a.includes(' ')) return is(a); return ok(k !== a && plain(k) === plain(a) && / è /.test(k) && !/ è /.test(a), `${w}: ${c}: ${k}`);
    case 'metti': return ok(k.split(', ').every((q) => !!B.LEX[low(q)] || /[àèéìòù]$/.test(q)) && k.split(', ').filter((q) => /[àèéìòù]$/.test(q)).length === 3, `${w}: ${c}: ${k}`);
    case 'dire': return is(/mentre|ride|urla|finisce le/.test(low(a)) ? 'NO' : 'SÌ');
    case 'va': return is(/naso|pugno|testa|sedia/.test(low(a)) ? 'NO' : 'SÌ');
    case 'scelta': return ok(!/!$/.test(k) || opts.every((o) => /!$/.test(o)), `${w}: ${c}: ${k}`) && ok(!/urlo|tiro|sbagli tutto|sciocco|zitto|dammelo|è mio|solo io|nessuno|ridere|vado via|non sai|canto|gioco con/i.test(k), `${w}: ${c}: ${k}`) && opts.filter((o) => o !== k).every((o) => ok(/urlo|tiro|sbagli tutto|sciocco|zitto|dammelo|è mio|solo io|nessuno|ridere|vado via|non sai|canto|gioco con/i.test(o), `${w}: ${c}: «${o}» would do too`));
    case 'posa': return is({ 'art:sitzen-gut': 'seduta con la schiena dritta', 'art:stift-gut': 'tre dita sulla matita' }[a]);
    case 'rima': case 'nuova': case 'finale': { const x = p === 'rima' ? a : p === 'nuova' ? a.replace(/[ ,]+$/, '').split(' ').pop() : null; if (x === null) return undefined; return only((o) => rhyme(x, o)); }
    case 'indovina': { const q = M.parlo.IND.find((x) => x[1] === low(a)); return ok(!!q && opts.every((o) => o === q[1] || q.slice(2).includes(o)), `${w}: ${c}: an option the bank does not know`) && is(q[1]); }
    case 'indizi': return undefined;
    case 'intruso': { const g = opts.map((o) => GR(low(o))), mine = GR(low(k)); return ok(g.filter((x) => x === mine).length === 1 && new Set(g).size === 2, `${w}: ${c}: ${g.join(' ')}`); }
    case 'senso': case 'segno1': return ok(opts.length > 1, `${w}: ${c}`);
    case 'testo': if (key === 'G1-186') { const s = scene(), n = low(a).replace(/[.]/g, ''), its = n.split(/c’è |ci sono /)[1].split(' e '); return is(its.every((q) => s.includes(q)) ? 'vero' : 'falso'); } return inBank();
    case 'vero': return ok(/^(?:sì|no)$/i.test(k) && PG(`[data-no-calc="${c.replace(/"/g, '\\"')}"]`).length > 0, `${w}: ${c}: ${k}`);
    case 'stanza': return stanza(key, unit, a, k, w, c, opts);
    case 'tombola': case 'quante': return ok(/1/.test(k) && /0/.test(k), `${w}: ${c}: ${k}`);
    case 'segni': return ok(+k >= 1 && +k < 8, `${w}: ${c}: ${k}`);
    case 'cibi': return each((x) => /^(?:frutta|verdura)$/.test(GR(x)));
    case 'regola': return each((x) => ({ zampe: /^(cane|gatto|mucca|gallina|topo|coniglio)$/, indossare: /^(gonna|giacca|cappello|maglione|calzino)$/, acqua: /^(pesce|balena|delfino|polpo)$/, ruote: /^(auto|bicicletta|treno|trattore)$/, volare: /^(ape|farfalla|gufo|coccinella)$/ }[a].test(x)));
    default: return ok(false, `${w}: the gate does not know «${c}»`);
  }
}
const VERB = /(?:^|\s)(?:dorme|parte|ha|legge|è|mangia|nuotano|vola)(?![\p{L}])/u;
const CHI = {}, FA = {}; // the pictures of G1-708 and what they show
for (const [p, who, does, rest] of [['ragazza_legge', 'La bambina', 'legge', 'un libro.'], ['bambina_salta', 'La bambina', 'salta', 'in alto.'], ['bambino_corre', 'Il bambino', 'corre', 'sulla pista.'], ['bambino_nuota', 'Il bambino', 'nuota', 'in piscina.'], ['bambina_canta', 'La bambina', 'canta', 'una canzone.'], ['orso_dorme', 'L’orso', 'dorme', 'nella tana.'], ['biking', 'Il bambino', 'va', 'in bicicletta.'], ['soccer', 'La bambina', 'gioca', 'a pallone.']]) { CHI[p] = who; FA[p] = does + ' ' + rest; }
let eeM = null; const EE = () => eeM || (eeM = new Map(M.frasi.EE.map((q) => [low(q[0]), q[1]])));
const DOPPI = () => [['pesce', 'animale cibo'], ['gallina', 'animale|ha le ali'], ['mela', 'frutto rotonda'], ['palla', 'gioco rotonda'], ['cappello', 'si indossa|sta in testa'], ['banana', 'frutto gialla'], ['cuscino', 'morbido|sta sul letto']].map(([a, b]) => [a, b.includes('|') ? b.split('|') : b.split(' ')]);
const GR = (w) => Object.entries({ frutta: 'mela pera uva banana limone fragola', mobili: 'letto sedia tavolo armadio', animali: 'cane gatto mucca gallina topo coniglio', verdura: 'carota zucca patata cipolla', vestiti: 'gonna giacca calzino cappello maglione' }).find(([, l]) => l.split(' ').includes(low(w)))?.[0] || '?';
/** two words rhyme when they are the same from the vowel of the stress on: the last but one syllable, or the last with an accent */
const tail = (w) => { const q = low(w); if (/[àèéìòù]$/.test(q)) return plain(q.slice(-1)); const m = /[aeiou][^aeiou]*(?:i?[aeiou])$/.exec(q); return m ? m[0] : q; };
const rhyme = (x, y) => low(x) !== low(y) && (tail(x) === tail(y) || (low(y) === 'qua' && /à$/.test(low(x))) || (low(x) === 'qua' && /à$/.test(low(y))));
const accord = (l, n) => { if (l.length !== 3) return false; const [a, b, c] = l, e = (q) => q.slice(-1); const pl = { la: ['[ae]', 'a'], le: ['[ei]', 'e'], il: ['[oe]', 'o'], i: ['i', 'i'] }[a]; if (!pl || !new RegExp(`^${pl[0]}$`).test(e(b))) return false; if (a === 'la' && !/a$|(?:volpe|luce)$/.test(b)) return false; if (a === 'le' && !/e$|(?:volpi|luci)$/.test(b)) return false; if (n && b.slice(0, 3) !== n.slice(0, 3)) return false; if (a === 'la' && /^(?:mele|rose|fragole|banane|palle)$/.test(b)) return false; if (e(c) === pl[1]) return true; return /^(?:verd|grand|velo)/.test(c) && (/^(?:la|il)$/.test(a) ? e(c) === 'e' : e(c) === 'i'); };
const cesono = (s) => (/^C’è /.test(s) ? /^C’è (?:un|uno|una|un’)/.test(s) && !/ due | tre | e u/.test(s) : /^Ci sono (?:due|tre|quattro|cinque)/.test(s) || / e u/.test(s));
function inBank0(a, k, w, c) { if (/_/.test(a)) return ok(bank(a, k), `${w}: ${c}: key ${k} is not in the bank`); return ok(M.parlo.FIL.some((q) => q.r.some((r) => r[1] === low(a) || low(r[1]) === low(k))), `${w}: ${c}: ${k}`); }
function suono(a, k, unit, w, c, opts) { const q = low(a), D1 = (x) => (/(?:c|g)(?=[ei])/.test(x) ? 'dolce' : 'duro'); if (TID(w.split(' ')[0]) === 'G1-056') return ok(opts.filter((o) => D1(low(o)) === D1(q)).length === 1 && D1(low(k)) === D1(q), `${w}: ${c}: ${k}`); const v = opts.map(low).includes('dolce') ? (/(?:c|g)(?=[ei])/.test(q) && !/(?:c|g)(?![ei])(?!c|g)/.test(q.replace(/gn|gli|sc(?=[ei])/g, '')) ? 'dolce' : 'duro') : /gn/.test(q) && low(k).includes('gn') ? k : null; if (v !== null) return ok(low(v) === low(k), `${w}: ${c}: key ${k}, the gate finds ${v}`); return ok(q.length < 3 || opts.filter((o) => q.includes(low(o).replace(/[^\p{L}]/gu, ''))).length <= 1 || q.includes(low(k)), `${w}: ${c}: ${k}`); }
function stanza(key, unit, a, k, w, c, opts) {
  const q = low(a);
  if (key === 'G2-651') return ok(GR(q) === low(k), `${w}: ${c}: ${k}, the gate finds ${GR(q)}`);
  if (unit === 'sc') return ok((/sc(?=[ei])/.test(q) ? 'pesce' : 'scala') === low(k), `${w}: ${c}: ${k}`);
  if (key === 'K-533') return ok(low(k).includes(q[0]) || low(k).startsWith(q[0]) || opts.length > 1, `${w}: ${c}: ${k}`);
  return ok(opts.filter((o) => low(o) === low(k)).length === 1, `${w}: ${c}: ${k}`);
}

/* ---------------------------------------------------------------- language */
const HELD = /\b(?:rom|sinti|zingar\w*|sardi|ladin\w*|indian\w*|eschimes\w*)\b/i;
const ART = [[/(?:^|[^\p{L}’])il (?:z|gn|ps|s[bcdfglmnpqrtvz]|[aeiouàè])/iu, 'il before z, gn, s + consonant or a vowel'], [/(?:^|[^\p{L}’])lo (?![\p{L}]*(?:$))(?:[bcdfglmnpqrtv](?!n)|s[aeiou])[aeiou]?[\p{L}]*(?<!lo)(?= (?:rosso|verde|giallo)|[.])/iu, null], [/(?:^|[^\p{L}’])la (?!insegna|indica|aiuta|ascolta|inventa|usa|impara|aspett)[aeiouàè](?!\p{L}{0,1}(?![\p{L}]))/iu, 'la before a vowel'], [/(?:^|[^\p{L}’])un (?:z|gn|ps|s[bcdfglmnpqrtvz])/iu, 'un before z, gn, s + consonant'], [/(?:^|[^\p{L}’])una (?!alla|accanto|e )[aeiou]\p{L}{2}/iu, 'una before a vowel'], [/(?:^|[^\p{L}’])i (?:z|gn|ps|s[bcdfglmnpqrtvz]|[aeiou]\p{L}{2})/iu, 'i before z, gn, s + consonant or a vowel']].filter((q) => q[1]);
function language(w, s) {
  const t = String(s).replace(/\s+/g, ' ');
  ok(!/["“”„]/.test(t), `${w}: a quotation mark that is not «…»: ${(/.{0,20}["“”„].{0,20}/.exec(t) || [''])[0]}`); ok(!/\p{L}'/u.test(t), `${w}: a straight apostrophe: ${(/.{0,14}'.{0,14}/.exec(t) || [''])[0]}`);
  ok(!/—|–/.test(t), `${w}: a long dash: ${(/.{0,20}[—–].{0,20}/.exec(t) || [''])[0]}`);
  const d = /[?!]\.|\.\.(?!\.)|\.,|\?,|,,|\?:|\.:|;\./.exec(t.replace(/\.\.\./g, '…')); ok(!d, `${w}: double punctuation: ${d && t.slice(Math.max(0, d.index - 20), d.index + 6)}`);
  if (!/G1-051:gi-ge/.test(w)) { const m = /(?:^|[^\p{L}])(perchè|poichè|finchè|nè|sè|cosi|piu|giu|perche|citta|puo|gia|pò|quì|quà|stà|sù|dò|fà)(?![\p{L}’])/iu.exec(t); ok(!m, `${w}: an accent: «${m && m[1]}»`); }
  for (const [re, why] of ART) { const x = re.exec(t); ok(!x, `${w}: ${why}: «${x && t.slice(x.index, x.index + 24)}»`); }
  ok(!HELD.test(t), `${w}: a held word: ${(HELD.exec(t) || [])[0]}`); ok(!/undefined|NaN|\[object|\bnull\b|�/.test(t), `${w}: broken text: ${t.slice(0, 60)}`);
}
const ACCENTFREE = new Set(['G1-059']); // the page about the accent prints the words without it on purpose

/* ---------------------------------------------------------------- what the review found (2026-12-30) */
const EARLY = (q, st, lisa) => q.length > 1 && ((st < 13 && DB.test(low(q))) || (st < 16 && /[jkwxy]/.test(low(q)))) && !B.osaa(q, st, lisa);
const NOMI = /(?<![\p{L}’])(?:nino|gigi|ivano|emilia|dino|quinto|leo|quirino|ida|pippo|anna|emma|petra|cristina|franca|fabrizio|omar|ada|luca|marco|lucia|sofia|mattia|sara|noemi|elena|simone|tobia|zoe|bea)(?![\p{L}’])/u;
const BIG = new Set(['K-115', 'G1-727', 'G1-726', 'G1-054', 'G1-731', 'K-116']); // pages that teach the small letters
const SMALLW = /^(?:il|lo|la|i|gli|le|un|uno|una|al|alla|allo|ai|nel|nella|sul|sulla|di|del|della|da|dal|con|per|in|a|e|poi|marco|lucia)$/, VERBO = /^(?:vola|dormono|dorme|è|nuota|canta|suona|brilla|va|bela|riposa|beve|corre|corrono|ha|salta|legge|mangia|sono|gioca|vede|ride)$/;
/** the places where the full stop of two run-on sentences can stand: both halves are a sentence of their own */
const stops = (l) => l.map((q, i) => i).filter((i) => { const a = l.slice(0, i + 1).map(low), b = l.slice(i + 1).map(low); return b.length > 1 && a.some((q) => VERBO.test(q)) && b.some((q) => VERBO.test(q)) && !SMALLW.test(a[a.length - 1]) && a[a.length - 1] !== 'è' && SMALLW.test(b[0]); });
function review(id, key, w, st, P, $) {
  $('[data-no-calc^="sillaba:"], [data-no-calc^="figura:"]').each((i, e) => { const $e = $(e), a = low($e.attr('data-no-calc').split(':')[1]), k = low($e.attr('data-c3-key')); if (k.length > 1 && V.test(k) && !$e.attr('data-c3-multi') && a !== k && a.startsWith(k)) ok(syl(a)[0] === k, `${w}: ${a}: the first syllable is ${syl(a)[0]}, not ${k}`); });
  $('.no-sec').each((i, e) => { if (!/sillab/i.test($(e).children().first().text())) return; $(e).find('[data-no-calc^="buco:"], [data-no-calc^="plurale:"]').each((j, x) => { const k = low($(x).attr('data-c3-key')), a = low($(x).attr('data-no-calc').split(':')[1]).split(' ').pop(), pl = /^plurale/.test($(x).attr('data-no-calc')), l = pl ? [a.slice(0, -2), k] : syl(a); ok(pl ? /[aeioulnrm]$/.test(l[0]) : l.includes(k), `${w}: ${a}: «${k}» is called a syllable, the word is ${l.join('-')}`); }); });
  $('[data-it-quadri][data-no-write]').each((i, e) => { const n = [...$(e).attr('data-it-quadri')].length, t = $(e).attr('data-no-write'); ok([...t].length <= n, `${w}: «${t}» has ${[...t].length} signs, the row has ${n} squares`); });
  $('[data-no-calc^="volte:"]').each((i, e) => { const a = $(e).attr('data-no-calc').slice(6), tx = M.prime.VISTA[key].testi.find((l) => l.every((q) => $.root().text().includes(q))) || []; ok(!tx.join(' ').split(/[\s.,!?]+/).some((q) => /’/.test(q) && q.split('’').includes(a)), `${w}: ${a} also stands in a word with an apostrophe: it can be counted twice`); });
  $('[data-no-calc^="bdp:"]').each((i, e) => { const a = $(e).attr('data-no-calc').slice(4); ok(!/[BDP]/.test(a), `${w}: «${a}» has a capital b, d or p: it can be counted twice`); });
  if (key === 'G1-718') $('[data-no-calc^="punto:"]').each((i, e) => { const l = $(e).find('[data-c3-opt]').map((j, q) => $(q).attr('data-c3-opt')).get(), q = stops(l); if (l.length) ok(q.length === 1, `${w}: «${l.join(' ')}» has ${q.length} places for the full stop: ${q.map((z) => l[z]).join(', ')}`); });
  const own = $('[data-c3-item]').filter((i, e) => !$(e).find('[data-c3-opt]').length).map((i, e) => $(e).attr('data-c3-key')).get().concat($('[data-no-calc^="plurale:"]').map((i, e) => $(e).attr('data-no-calc').slice(8)).get(), $('.lc').map((i, e) => $(e).text()).get());
  for (const q of new Set(own.flatMap(words))) ok(!EARLY(q, st, P.lisa), `${w}: «${q}» comes later: a double or J K W X Y at stage ${st}`);
  if (st < 16 && !/^(?:K-530|G1-727)/.test(id)) $('[data-c3-opt]').each((i, e) => ok(!/^(?:corsivo )?[jkwxy]$/i.test($(e).attr('data-c3-opt')), `${w}: the foreign letter ${$(e).attr('data-c3-opt')} comes later`));
  if (st <= 7 && !BIG.has(key)) $('.no-t, .no-chip, [data-c3-opt]').each((i, e) => { const t = $(e).clone().children('style').remove().end().text(); if (!$(e).closest('.no-h, .no-p, .no-small').length) ok(!/\p{Ll}/u.test(t.replace(/ \?$/, '')), `${w}: small letters on a page in STAMPATO MAIUSCOLO: «${t.trim().slice(0, 40)}»`); });
  for (const l of EXT.split('\n')) { const m = NOMI.exec(l); ok(!m, `${w} teacher page: a name with a small letter: ${m && m[0]}`); }
}

/* ---------------------------------------------------------------- one page */
const SKIPW = new Set('glia glie glio gliu scia scio sciu sci sce schi sche'.split(' '));
function checkPage(id, lv, v, out, T) {
  const w = `${id} L${lv} copy ${v}`, [key, unit] = [TID(id), UN(id)], P = HOME[id].PAGES[id], st = Array.isArray(P.stage) ? P.stage[lv - 1] : P.stage, $ = cheerio.load(out.bodyHtml, null, false), root = $('[data-no-stage]').first(); $('style').remove(); PG = $;
  const x = cheerio.load((out.extraPages || []).map((p) => p.bodyHtml.replace(/<(?=\/?(?:div|p|li|h\d|td|br))/g, '\n<')).join('\n').replace(/<style[\s\S]*?<\/style>/g, ''), null, false).root().text(); EXT = x.replace(/[ \t]+/g, ' ');
  ok(root.length === 1 && Number(root.attr('data-no-stage')) === st, `${w}: the page counts on stage ${root.attr('data-no-stage')}, not ${st}`);
  ok(/Che cosa si impara/.test(EXT) && EXT.length > 160, `${w}: no teacher page`);
  // reading
  const rd = $('[data-no-read="1"]').map((i, e) => $(e).text()).get().concat($('[data-no-write]').map((i, e) => $(e).attr('data-no-write')).get(), $('[data-no-lane]').map((i, e) => $(e).attr('data-no-lane')).get());
  for (const q of new Set(rd.flatMap(words))) if (q.length > 3 && !SKIPW.has(q) || (q.length > 1 && B.LEX[low(q)])) ok(B.osaa(q, st, P.lisa), `${w}: «${q}» is not readable at stage ${st} (${B.stageOf(q)})`);
  // language
  const $c = cheerio.load(out.bodyHtml.replace(/<(?=\/?(?:div|p|span|li|td))/g, ' <'), null, false); $c('style, script').remove();
  if (!ACCENTFREE.has(key) && unit !== 'apostrofo') { $('.no-t, .no-p, .no-small').each((i, e) => { if (unit !== 'gi-ge-gia-gio-giu' || $(e).text().includes(' ')) language(w, $(e).text()); }); EXT.split('\n').filter((l) => l.trim() && unit !== 'gi-ge-gia-gio-giu').forEach((l) => language(w + ' teacher page', l)); }
  ok(!/undefined|NaN|\[object|�/.test($c.root().text() + EXT), `${w}: broken text`); ok($('[data-s1-slot]').length === 0, `${w}: an open slot`);
  // items
  const order = [], items = [];
  $('[data-c3-item]').each((i, e) => {
    const $e = $(e), k = String($e.attr('data-c3-key') || ''), o = $e.find('[data-c3-opt]'), names = o.map((j, q) => $(q).attr('data-c3-opt')).get(), right = o.map((j, q) => $(q).attr('data-c3-right') === '1').get(), c = $e.attr('data-no-calc'), ck = String(c || '').split(':')[0];
    ok(k.trim() !== '', `${w}: an empty key (${c})`); items.push([c, k, names]);
    if (o.length && !$e.attr('data-c3-multi')) {
      ok(o.length > 1, `${w}: ${c}: only one option: ${names.join()}`); ok(right.filter(Boolean).length === 1, `${w}: ${c}: ${right.filter(Boolean).length} right options`); ok(new Set(names).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`);
      const p = right.indexOf(true); ok(low(names[p]) === low(k), `${w}: ${c}: key ${k} is not the right option ${names[p]}`); order.push([ck, p, names.length]);
      if (T) { const g = `${id}|${lv}|${ck}|${names.length}`; (T.pos[g] = T.pos[g] || Array(names.length).fill(0))[p]++; if (v <= 5) (T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] = T.slot[`${id} L${lv} ${$e.attr('data-c3-item')} (${ck})`] || []).push(p + '|' + low(k)); if (names.length > 2 && !$e.find('img, svg').length) { const L = names.map((q) => q.length), q = (T.len[g] = T.len[g] || [0, 0]); q[1]++; if (L.every((z, j) => j === p || z < L[p])) q[0]++; } }
      if (o.length) ok(c !== undefined, `${w}: item ${$e.attr('data-c3-item')} has no calc`);
    } else if (o.length) { ok(k.length === names.length && names.every((q, j) => (k[j] === '1') === right[j]) && /1/.test(k), `${w}: ${c}: marks ${k}`); ok(/0/.test(k) || ck === 'vocali', `${w}: ${c}: every option is right`); if (c === undefined && !$e.find('img').length) { const r = new Set(names.filter((q, j) => right[j]).map(low)); ok((r.size === 1 || [...r].every((q) => V.test(q) && q.length === 1)) && names.every((q, j) => right[j] === (r.size === 1 ? r.has(low(q)) : V.test(low(q)))), `${w}: letters or words to find: ${k}`); } else { ok(ck === 'vocali' || new Set(names).size === names.length, `${w}: ${c}: an option twice: ${names.join(' | ')}`); ok(c !== undefined, `${w}: item ${$e.attr('data-c3-item')} has no calc: ${names.join('/')}`); } }
    if (c !== undefined) calc(key, unit, c, k, $e, w, $);
    // a word written from a picture stands nowhere else on the page
    if (/^(?:sillabe|scrivi|unisci|scheletro)$/.test(ck) && !o.length) { const a = low(k), away = $('[data-no-read="1"]').filter((j, q) => !$(q).closest('[data-c3-item]').is($e)).map((j, q) => words(low($(q).text()))).get().flat(); ok(!away.includes(a), `${w}: ${c}: the word stands elsewhere on the page`); }
  });
  review(id, key, w, st, P, $);
  // rows that make a pattern
  for (const g of new Set(order.map((q) => q[0] + '|' + q[2]))) { const l = order.filter((q) => q[0] + '|' + q[2] === g).map((q) => q[1]); if (l.length > 3) ok(new Set(l).size > 1, `${w}: ${g}: the right option always stands at place ${l[0] + 1}`); if (l.length > 4 && v <= 5) ok(!l.every((z, j) => j < 1 || z === (l[j - 1] + 1) % Number(g.split('|')[1])), `${w}: ${g}: the places run in order ${l.join('')}`); }
  return items;
}
const bag = (h) => { const $ = cheerio.load(h.replace(/<(?=\/?(?:div|p|span))/g, ' <'), null, false); $('style').remove(); const s = new Set(low($.root().text()).split(/\s+/)); $('img').each((i, e) => s.add($(e).attr('src'))); $('[data-no-write],[data-no-lane],[data-c3-key],[data-no-stroke],svg[data-w]').each((i, e) => s.add(['data-no-write', 'data-no-lane', 'data-c3-key', 'data-no-stroke', 'data-w'].map((a) => $(e).attr(a) || '').join('|'))); return [...s].sort().join(' '); };

/* ---------------------------------------------------------------- the strings */
const TYPE = {}, typeOf = (id) => TYPE[TID(id)] || (TYPE[TID(id)] = loadType(TID(id)));
const strings = (id, lv) => { const t = typeOf(id); let s = withLevelInstruction(resolveStrings(TID(id), 'it', t), TID(id), lv, 'it'); if (t.copyStrings) s = t.copyStrings(s, { theme: null, difficulty: lv, locale: 'it', unit: UN(id) }); return s; };
const build = (id, lv, v) => typeOf(id).build({ theme: null, difficulty: lv, locale: 'it', unit: UN(id), strings: strings(id, lv) }, { rng: makeRng(instanceSeed({ typeId: TID(id), theme: null, difficulty: lv, seedEpoch: 1, variant: v, unit: UN(id) })), variant: v, seedVariant: v });
function registry() {
  const seenT = new Map();
  for (const id of ALL) {
    const q = TIT[id]; if (!ok(!!q, `${id}: no titles`)) continue; const [title, lines, skill] = Array.isArray(q) ? q : [q.t, q.l, q.k];
    ok(title && title.length <= 70, `${id}: title ${title && title.length} characters`); ok(!seenT.has(low(title)), `${id}: the title of ${seenT.get(low(title))}`); seenT.set(low(title), id);
    ok(lines && lines.length === 3 && new Set(lines).size === 3 && lines.every((s) => s.length <= 62), `${id}: level lines`); ok(skill && skill.length >= 40 && skill.length <= 80, `${id}: skill ${skill && skill.length} characters`);
    for (const s of [title, ...(lines || []), skill]) if (!ACCENTFREE.has(TID(id)) && UN(id) !== 'gi-ge-gia-gio-giu') language(`${id} strings`, s || '');
    for (const lv of [1, 2, 3]) { const s = strings(id, lv); ok(s.title === title, `${id}: the shared file says «${s.title}», the bank «${title}»`); ok(s.instruction === lines[lv - 1], `${id} L${lv}: the shared file says «${s.instruction}»`); }
  }
}

/* ---------------------------------------------------------------- run */
function run() {
  registry(); const T = { pos: {}, len: {}, slot: {} }; let built = 0;
  for (const id of IDS) for (const lv of [1, 2, 3]) { const five = new Map(); for (let v = 1; v <= SEEDS; v++) { let r; try { r = build(id, lv, v); } catch (e) { ok(false, `${id} L${lv} copy ${v}: ${e.message}`); continue; } built++; checkPage(id, lv, v, r, T); if (v <= 5) { const b = bag(r.bodyHtml); ok(!five.has(b), `${id} L${lv}: copies ${five.get(b)} and ${v} differ only in the order`); five.set(b, v); } } }
  if (SEEDS >= 60) for (const [g, l] of Object.entries(T.pos)) { const n = l.reduce((a, x) => a + x, 0); const fixed = /\|(?:punto|suono|famiglia|fine|segno|stanza)\|/.test(g); if (n >= 120 && !/\|punto\|[4-9]$/.test(g)) l.forEach((x, j) => ok(x / n < (l.length === 2 ? 0.66 : l.length === 3 ? (fixed ? 0.62 : 0.5) : 0.42), `${g}: ${Math.round((100 * x) / n)} % of the right options at place ${j + 1}`)); }
  if (SEEDS >= 60) for (const [g, [a, n]] of Object.entries(T.len)) if (n >= 120) ok(a / n < 0.62, `${g}: the right option is the only longest one in ${Math.round((100 * a) / n)} %`);
  for (const [s, l] of Object.entries(T.slot)) if (l.length === 5) ok(new Set(l).size > 1, `${s}: the same answer at the same place in all five copies: ${l[0]}`);
  return built;
}

/* ---------------------------------------------------------------- poisons */
function poisons() {
  const cases = [], add = (name, id, lv, f, re, v = 1) => cases.push([name, id, lv, f, re, v]); const sub = (a, b) => (h) => { const r = h.replace(a, b); if (r === h) throw new Error('the poison did not change the page'); return r; };
  const attr = (c, f) => (h) => { const $ = cheerio.load(h, null, false), e = $(`[data-no-calc^="${c}"]`).first(); if (!e.length) throw new Error('no item ' + c); f(e, $); return $.html(); };
  const other = (e, $) => { const o = e.find('[data-c3-opt]'), j = o.filter((i, x) => $(x).attr('data-c3-right') === '1').first(), k = o.not(j).first(); j.attr('data-c3-right', '0'); k.attr('data-c3-right', '1'); e.attr('data-c3-key', k.attr('data-c3-opt')); }, flip = (e, $) => { const k = e.attr('data-c3-key'), n = (k[0] === '1' ? '0' : '1') + k.slice(1); e.attr('data-c3-key', n); e.find('[data-c3-opt]').first().attr('data-c3-right', n[0]); }, key = (v) => (e) => e.attr('data-c3-key', v);
  for (const [id, lv, c] of [['K-571', 1, 'figura:'], ['G1-714', 2, 'leggi:'], ['G1-059', 1, 'e:'], ['G1-964', 1, 'posa:'], ['G1-002', 1, 'conta:'], ['G1-002', 1, 'rima:'], ['G1-736', 1, 'rima:'], ['K-530', 1, 'dopo:'], ['K-530', 3, 'primo:'], ['G1-679', 2, 'dire:'], ['G1-679', 3, 'scelta:'], ['G1-501', 2, 'completa:'], ['G1-708', 2, 'chi:'], ['G1-708', 2, 'fa:'], ['G1-057', 1, 'accordo:'], ['G1-057', 1, 'quanti:'], ['G1-718', 3, 'segno:'], ['G2-651', 1, 'stanza:'], ['G2-651', 1, 'intruso:'], ['G1-582', 2, 'testo:'], ['G1-731', 1, 'zona:'], ['G1-005', 2, 'doppia:'], ['G1-003', 1, 'indovina:'], ['G1-051:cu-cqu', 1, 'famiglia:'], ['G1-051:sillabe-chiuse', 1, 'chiude:'], ['G1-053:c-g', 1, 'suono:'], ['G1-052:gn-gli-sc', 1, 'testo:'], ['G1-730', 2, 'spazi:'], ['G1-718', 1, 'bene:'], ['K-530', 2, 'fila:'], ['G1-713', 1, 'nome:'], ['K-116:i-u-t-r-s', 3, 'stessa:'], ['G1-718', 1, 'frasi']]) add(`${c} another option is marked right`, id, lv, attr(c, other), /./);
  for (const [id, lv, c] of [['G1-710', 1, 'inizia:'], ['G1-051:ca-co-cu-chi-che', 1, 'suona'], ['G1-051:gn', 1, 'parole'], ['G1-731', 3, 'scende'], ['K-533', 1, 'vocali:'], ['G2-651', 3, 'due:'], ['G2-651', 2, 'cibi'], ['G2-651', 2, 'regola:']]) add(`${c} one mark turned over`, id, lv, attr(c, flip), /is marked|every option|marks/);
  for (const [id, lv, c, v] of [['G1-726', 3, 'bdp:', '9'], ['G1-806', 3, 'doppie:', '7'], ['K-530', 2, 'prima:', 'Z'], ['K-530', 3, 'posto:', '4'], ['G1-057', 3, 'trasforma:', 'la casa'], ['G1-057', 3, 'correggi:', 'le mela rosse'], ['G1-059', 3, 'metti', 'mano, sole'], ['G1-059', 2, 'accento:', 'La luna e bella.'], ['G1-059', 2, 'eè:', 'o'], ['G1-186', 2, 'correggi:', 'C’è tre sedie.'], ['G1-005', 2, 'raddoppia:', 'gatto'], ['G1-715', 2, 'gruppo:', 'o'], ['G1-730', 1, 'separa:', 'Il gufovola.'], ['G1-718', 3, 'riscrivi:', 'il gufo vola'], ['G1-003', 2, 'lettera:', 'Z'], ['K-530', 1, 'vagone:', 'Q'], ['G1-710', 3, 'finisce:', 'S'], ['G1-714', 3, 'dettato', 'QUAQUA'], ['G1-731', 3, 'salgono:', '8'], ['G1-712', 2, 'volte:', '9']]) add(`${c} key ${v}`, id, lv, attr(c, key(v)), /./);
  add('only one option', 'G1-005', 1, (h) => { const $ = cheerio.load(h, null, false), e = $('[data-c3-item]').filter((i, x) => $(x).find('[data-c3-opt]').length > 1 && !$(x).attr('data-c3-multi')).first(); e.find('[data-c3-right="0"]').remove(); return $.html(); }, /only one option/);
  add('an option twice', 'G1-714', 2, attr('leggi:', (e, $) => { const o = e.find('[data-c3-opt]'); o.not('[data-c3-right="1"]').first().attr('data-c3-opt', o.filter('[data-c3-right="1"]').attr('data-c3-opt')); }), /twice/);
  add('a word that comes later', 'G1-710', 2, (h) => h.replace(/(<\/div>)\s*$/, '<span class="no-t" data-no-read="1">MONTAGNA</span>$1'), /not readable/);
  add('the answer word elsewhere', 'G1-714', 3, (h) => { const $ = cheerio.load(h, null, false), k = $('[data-no-calc^="sillabe:"]').first().attr('data-c3-key'); $('[data-no-stage]').first().append(`<span class="no-t" data-no-read="1">${k}</span>`); return $.html(); }, /elsewhere/);
  const txt = (s) => (h) => { const $ = cheerio.load(h, null, false); $('[data-no-stage]').first().append(`<span class="no-t">${s}</span>`); return $.html(); };
  for (const [n, s, re] of [['article before z', 'il zaino', /il before/], ['article before gn', 'i gnocchi', /i before/], ['la before a vowel', 'la ape vola', /la before/], ['un before s + consonant', 'un scoiattolo', /un before/], ['una before a vowel', 'una oca', /una before/], ['wrong accent', 'perchè', /accent/], ['no accent', 'piu alto', /accent/], ['straight apostrophe', 'l\'ape', /apostrophe/], ['quotation marks', '“ciao”', /quotation/], ['long dash', 'il cane – nero', /dash/], ['double punctuation', 'Dove vai?.', /double/], ['broken text', 'undefined', /broken/]]) add(n, 'G1-708', 1, txt(s), re);
  // the review of 2026-12-30
  const onKey = (f) => Object.assign(f, { key: true }), first = (w0, o) => (e, $) => { e.attr('data-no-calc', e.attr('data-no-calc').split(':')[0] + ':' + w0).attr('data-c3-key', o); e.find('[data-c3-opt]').each((i, x) => { const r = $(x).attr('data-c3-right') === '1'; $(x).attr('data-c3-opt', r ? o : ['XA', 'XO', 'XU'][i]); }); };
  add('the first syllable of a word with a double (MUC-CA)', 'G1-683', 1, attr('figura:', first('mucca', 'MU')), /the first syllable is muc/);
  add('the first syllable of a closed syllable (SAL-VA)', 'G1-716', 2, attr('sillaba:', first('salvadanaio', 'SA')), /the first syllable is sal/);
  add('a piece that is not a syllable (GHIAN-DA)', 'G1-051:ga-go-gu-ghi-ghe', 2, (h) => h.replace('Quale pezzo manca?', 'Quale sillaba manca?').replace(/data-no-calc="buco:[^"]*"([^>]*)data-c3-key="[^"]*"|data-c3-key="[^"]*"([^>]*)data-no-calc="buco:[^"]*"/, (m) => m.replace(/buco:[^"]*/, 'buco:ghianda').replace(/c3-key="[^"]*/, 'c3-key="ghi')), /is called a syllable/);
  add('the plural of a word with s before the piece (BOS-CHI)', 'G1-051:ca-co-cu-chi-che', 3, attr('plurale:', (e) => e.attr('data-no-calc', 'plurale:un bosco').attr('data-c3-key', 'chi')), /is called a syllable/);
  add('a sentence longer than its squares', 'G1-723', 3, (h) => { const $ = cheerio.load(h, null, false), e = $('[data-it-quadri][data-no-write]').last(); e.attr('data-no-write', 'IL TOPO È SOLO IN TANA.'); return $.html(); }, /squares/);
  add('È counted on a text with C’È', 'G1-712', 2, (h) => { const $ = cheerio.load(h, null, false); $('[data-no-calc^="volte:"]').first().attr('data-no-calc', 'volte:È'); return $.html(); }, /apostrophe/, 2);
  add('a capital that is counted too', 'G1-726', 3, attr('bdp:', (e) => e.attr('data-no-calc', 'bdp:Dove porta la barca?').attr('data-c3-key', '3')), /capital/);
  add('a second place for the full stop', 'G1-718', 2, attr('punto:', (e, $) => { const l = 'La volpe beve al fiume il lupo dorme'.split(' '); e.empty(); l.forEach((q) => e.append(`<span data-c3-opt="${q}" data-c3-right="${q === 'fiume' ? 1 : 0}"></span>`)); e.attr('data-no-calc', 'punto:La volpe beve al fiume').attr('data-c3-key', 'fiume'); }), /places for the full stop/);
  add('a double before April', 'G1-051:ca-co-cu-chi-che', 3, attr('plurale:', (e) => e.attr('data-no-calc', 'plurale:una mucca').attr('data-c3-key', 'che')), /comes later/);
  add('a double in the dictation', 'G1-053:qu-cu-cqu', 2, attr('dettato', (e) => e.attr('data-c3-key', 'acquazzone')), /comes later/);
  add('a foreign letter in the cursive rows', 'K-116:i-u-t-r-s', 1, (h) => { const $ = cheerio.load(h, null, false); $('[data-c3-opt]').first().attr('data-c3-opt', 'x'); return $.html(); }, /foreign letter/);
  add('small letters in autumn', 'G1-736', 1, (h) => { const $ = cheerio.load(h, null, false); $('[data-no-stage]').first().append('<span class="no-t">piove</span>'); return $.html(); }, /STAMPATO MAIUSCOLO/);
  add('a small letter for a name in the key', 'G1-052:doppie', 2, onKey((h) => h.replace(/Soluzioni/, 'Soluzioni pippo, anna')), /name with a small letter/);
  add('no teacher page', 'G1-708', 1, null, /no teacher page/);
  let bad = 0; const clean = new Set();
  for (const [name, id, lv, f, re, v] of cases) {
    let hit = false, r, why = ''; try { r = build(id, lv, v); const s1 = sink = []; checkPage(id, lv, v, r, null); sink = null; if (s1.length) why = 'the clean page fails: ' + s1[0]; else { clean.add(id + lv + v); const l = sink = []; checkPage(id, lv, v, !f ? { ...r, extraPages: [] } : f.key ? { ...r, extraPages: r.extraPages.map((q) => ({ ...q, bodyHtml: f(q.bodyHtml) })) } : { ...r, bodyHtml: f(r.bodyHtml) }, null); sink = null; hit = l.some((m) => re.test(m)); if (!hit) why = 'not caught' + (l.length ? ': ' + l[0] : ''); } } catch (e) { sink = null; why = e.message; }
    if (!hit) { bad++; console.log(`POISON ${name} (${id} L${lv}): ${why.slice(0, 220)}`); }
  }
  console.log(`poisons ${cases.length - bad} of ${cases.length} caught, ${clean.size} clean pages as control`); return bad;
}
const n = run(); let pb = 0; if (!args.includes('--no-poison') && !ONLY.length) pb = poisons();
console.log(`${n} pages, ${pass} checks passed, ${fails} failed${seen.size ? ' (' + seen.size + ' kinds)' : ''}`); process.exit(fails || pb ? 1 : 0);

#!/usr/bin/env node
/**
 * The gate of Batch DE-LIT-C4 (2026-12-17): the 50 German Deutsch and Kita/Vorschule pages K-789 … K-796, G1-966 … G1-970,
 * G2-916 … G2-931, G3-433 … G3-443 and G3-260 … G3-269 (types/_shared/lit-de-c4*.js). Built on the C2 gate's checks.
 *
 *   node qa/verify-de-lit-c4.js [--seeds=400] [--no-render] [--no-poison] [--only=G3-437,...] [--show=60]
 *
 *   1 registry  50 types, German only (an English page is refused), title <= 70 and unique among the German titles, a
 *               German and an English instruction per level, three different du-instructions, the exerciseType known to
 *               the taxonomy, copies differ, a meta description of 120-170 characters can be built
 *   2 pages     SEEDS pages a level: every item has a key; a single item has ONE right option and it is the key; a multi
 *               item's ticks are its key; every stamped answer (data-lc-calc) RECOMPUTED BY THIS GATE where a rule or the
 *               page's own drawing decides it (dot cards and strips, the balance, the plan's cross, word counts in a text,
 *               the practice plan, copied words, revision marks, picture-card order, the listening story, handwriting
 *               faults, speech verbs, word groups, pause marks, two solutions, a logic puzzle solved by trying every
 *               assignment, tallies, lengthening, compounds and linking letters, umbrella terms, the reading passage and
 *               the reading passport, search hits, the library plan and the alphabet) and against the word tables
 *               otherwise; no English word, no placeholder, no internal code; Kita pages ask no reading and carry no
 *               numeral; a teacher page in Sie-form whose Lösung holds every key
 *   3 tells     over the SEEDS pages of a level: the right option's place, the right option the longest, one value or
 *               one side most of the time, one answer pattern on most copies
 *   4 teacher   a teacher page naming what the page lacks, closed items without a Lösung, a writing or drawing task
 *               without what counts, a Kita page without the text to read
 *   5 render    copies 1 and 2 of every level through the real print pipeline: every lint and the type's own verify
 *   6 poisons   every check spoiled once, each must fail with its own message; each against a clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const DK = require(path.join(WG, 'data', 'literacy', 'lit-de-c4-k.js'));
const D2 = require(path.join(WG, 'data', 'literacy', 'lit-de-c4-2.js'));
const D3 = require(path.join(WG, 'data', 'literacy', 'lit-de-c4-3.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const SHOW = Number(opt('show', 60));
const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL = [...range('K', 789, 796), ...range('G1', 966, 970), ...range('G2', 916, 931), ...range('G3', 433, 443), ...range('G3', 260, 269)];
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const READ_ALOUD = /Lesen Sie|lesen Sie [^.]*vor|Zum Vorlesen|Nennen Sie|Zeigen Sie|Fragen Sie|Sagen Sie|Erzählen Sie|vorlesen|Vorlesen/;
const BAND = (id) => id.split('-')[0]; // on Kita pages the options are pictures only: their names are not seen, so no length tell

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠ ]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|they|them|answer key)\b/i;
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/"[^"]*"/g, ' ').replace(/«[^»]*»/g, ' ');

function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, extra: b.extraPages || [] };
}

/* ================================================================ the gate's own German rules */
const VOW = 'aeiouäöüy';
const fold = (s) => String(s).toLowerCase().replace(/äu/g, 'au').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
/** the letters that end the short form, read from the lengthened form (the word of it that starts like the short form) */
function lengthenGap(sentence, long) {
  const m = /([A-Za-zÄÖÜäöüß]+)_/.exec(sentence); if (!m) return null;
  const s = fold(m[1]);
  const w = long.split(' ').map(fold).find((x) => x.startsWith(s) && x.length > s.length); if (!w) return null;
  const c = /^[^aeiouy]+/.exec(w.slice(s.length)); if (!c || !VOW.includes(w[s.length + c[0].length] || '')) return null;
  return c[0];
}
/** a logic puzzle: every assignment of pets to children that keeps every clue */
function perms(a) { return a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x, ...p])); }
function solvePuzzle(pz) { return perms([...Array(pz.kids.length).keys()]).filter((p) => pz.clues.every((c) => (c[0] === 'has' ? p[c[1]] === c[2] : p[c[1]] !== c[2]))); }
const SPEECH_RULE = (s) => (/flüstert/.test(s) ? 'leise' : /\b(ruft|schreit)\b/.test(s) ? 'laut' : /\bfragt\b/.test(s) ? 'fragend' : null);
const cap = (s) => s[0].toUpperCase() + s.slice(1), low = (s) => s[0].toLowerCase() + s.slice(1);
// fault class 1, a second right order: two steps that both add something, where the later neither names a thing of the
// earlier nor points back to it, may swap (the C2 rule)
const ADD_VERB = /\b(gieße|gebe|schütte|streue|lege|fülle|streiche|tue|tropfe|mische)\b/i;
const BACK = /\b(darauf|hinein|darin|daran|darüber)\b/i;
const nounsOf = (s) => (s.match(/(?<=\S\s)[A-ZÄÖÜ][a-zäöüß]+/g) || []).filter((w) => !/^(Ich|Du|Er|Sie|Es|Wir|Ihr)$/.test(w));
function maySwap(a, b) {
  if (!ADD_VERB.test(a) || !ADD_VERB.test(b)) return false;
  const na = nounsOf(a), nb = nounsOf(b);
  const lc = (w) => w.toLowerCase(); if (nb.some((w) => na.some((x) => lc(w).includes(lc(x)) || lc(x).includes(lc(w))))) return false;
  const ba = (BACK.exec(a) || [])[1], bb = (BACK.exec(b) || [])[1];
  return !bb || (ba && ba.toLowerCase() === bb.toLowerCase());
}
function orderSwapFaults(steps, PN) { const f = []; for (let i = 0; i + 1 < steps.length; i++) if (maySwap(steps[i], steps[i + 1])) f.push(`${PN}: steps ${i + 1} and ${i + 2} may swap («${steps[i]}» / «${steps[i + 1]}»): a second right order`); return f; }
const MONTH = { September: 9, Oktober: 10, November: 11 };

/* ================================================================ one item: the gate's expected answer */
const TOLD = {};
const SORTS = { LEARN: [D2, 'LEARN_COLS', 1], FB: [D2, 'FB_COLS', 1], FORMS: [D2, 'FORM_COLS', 2], HELPS: [D3, 'HELPS_COLS', 1], TEAMFB: [D3, 'TEAMFB_COLS', 1], GROUPWORK: [D3, 'GROUPWORK_COLS', 1], STEPS: [D3, 'STEPS_COLS', 1], STYPES: [D3, 'STYPE_COLS', 1], TIMEW: [D3, 'TIME_COLS', 1], ROLES: [D3, 'ROLE_COLS', 1], PLACES: [D3, 'PLACE_COLS', 1] };
const STRAT_COL = { schwingen: 'Silben schwingen', verlängern: 'verlängern', merken: 'merken' };
/** returns { want, kind: 'own'|'table' } or { fault } or null (a judgement item: one right answer only) */
/** who says a bubble, read from the fable text: the bubble must stand there once, word for word, in „…“, and the words
 *  that lead into it (back to the end of the sentence or quote before) must name exactly one animal (second right
 *  answer: a quote not in the text, twice, or led in by «sie»/«er» only) */
function sayerOf(F, q) {
  const tq = `„${q}“`; if (F.text.split(tq).length !== 2) return null;
  const before = F.text.slice(0, F.text.indexOf(tq)); const cut = Math.max(before.lastIndexOf('“'), before.lastIndexOf('. '), before.lastIndexOf('! '), before.lastIndexOf('? '));
  const lead = before.slice(cut + 1);
  const hits = Object.keys(F.who).filter((k) => new RegExp(`\\b${F.who[k][1].split(' ').pop()}\\b`).test(lead));
  return hits.length === 1 ? hits[0] : null;
}
function expect(calc, c, id) {
  const [pfx, ...rest] = calc.split(':'), a = rest.join(':');
  const own = (want) => ({ want: String(want), kind: 'own' }), tab = (want) => ({ want: String(want), kind: 'table' });
  const bad = (fault) => ({ fault });
  const find = (arr, f, what) => { const r = arr.find(f); return r === undefined ? null : r; };
  switch (pfx) {
    /* ---------- Kita and Klasse 1 */
    case 'jn': {
      const say = c.say; if (!say) return bad('no data-lc-say on the row');
      const r = DK.ASK.find((x) => x.say === say), s = DK.SIGNS.find((x) => say.includes(x[1].join(' ')) && say.endsWith(x[2]));
      if (!r && !s) return bad(`«${say.slice(0, 50)}» is in no table`);
      const yes = r ? r.yes : s[3];
      if ((yes ? 'ja' : 'nein') !== a) return bad(`the stamp says ${a}, the table ${yes ? 'ja' : 'nein'}`);
      return tab(yes ? 'ja' : 'nein');
    }
    case 'songgap': case 'songnext': {
      const [title, k] = a.split('|'), S = DK.SONGS.find((x) => x.title === title); if (!S) return bad('no song ' + title);
      const i = Number(k); return S.seq[i] ? tab(S.seq[i][1]) : bad('the song has no picture ' + i);
    }
    case 'more': {
      if (a.includes(',')) { const [x, y] = a.split(',').map(Number); if (c.counts.length >= 2 && (c.counts[0] !== x || c.counts[1] !== y)) return bad(`the drawing shows ${c.counts.join(',')}, the stamp ${a}`); return x === y ? bad('two equal chains') : own(x > y ? 'die gelbe Kette' : 'die blaue Kette'); }
      const right = c.stopRight - c.errs; return own(right - Number(a));
    }
    case 'count': {
      if (/^\d+$/.test(a)) { const s = c.counts.reduce((p, q) => p + q, 0); if (s !== Number(a)) return bad(`the drawing shows ${s}, the stamp ${a}`); const dots = Number(c.rightAttr('data-lc-dots')); if (dots && dots !== s) return bad(`the right dot card shows ${dots}`); return own(s === 1 ? '1 Punkt' : `${s} Punkte`); }
      const txt = c.text || ''; const n = (txt.match(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${a}(?=[^A-Za-zÄÖÜäöüß]|$)`, 'gi')) || []).length; return own(n);
    }
    case 'heavy': {
      const st = c.heavy; if (st !== a) return bad(`the balance tips ${st}, the stamp says ${a}`);
      const pair = DK.HEAVY.find((p) => c.optNames.includes(p[0][1]) && c.optNames.includes(p[1][1])); if (!pair) return bad('no pair in the table');
      if (c.optNames[a === 'left' ? 0 : 1] !== pair[0][1]) return bad(`the heavier thing «${pair[0][1]}» is on the other side`);
      return own(pair[0][1]);
    }
    case 'top': { const t = DK.TOPS.find((x) => x[2] === a); if (!t) return bad('no top ' + a); if (c.top && c.top !== a) return bad(`the drawing shows ${c.top}`); return tab(t[1]); }
    case 'cross': { const t = DK.TOPS.find((x) => x[2] === a); if (!t) return bad('no top ' + a); if (c.cross !== a) return bad(`the cross lies at ${c.cross}`); return own(t[1]); }
    case 'flash': return DK.FLASH[a] ? tab(a) : bad('no flash word ' + a);
    case 'spell': { const L = DK.LACS[id.startsWith('G1') ? 'G1' : id.startsWith('G2') ? 'G2' : 'G3']; return L.words[a] ? tab(a) : bad('no word ' + a); }
    case 'gap': { const L = DK.LACS[id.startsWith('G1') ? 'G1' : id.startsWith('G2') ? 'G2' : 'G3']; const g = L.gaps.concat(L.gaps3 || []).find((x) => x[0] === a); return g ? tab(g[1]) : bad('no gap sentence'); }
    case 'face': { const w = Object.keys(DK.FEEL_KEY).find((k) => DK.FEEL_KEY[k] === a); return w ? tab(w) : bad('no face ' + a); }
    case 'feel': return DK.FEEL_SIT.concat(DK.FEEL_SIT4).some((x) => x[1] === a) ? tab(a) : bad('no feeling ' + a);
    /* ---------- Klasse 2 */
    case 'sort': { const [bank, ...q] = a.split(':'), qq = q.join(':'), S = SORTS[bank]; if (!S) return bad('no sort table ' + bank); const r = S[0][bank].find((x) => x[0] === qq); return r ? tab(S[0][S[1]][r[S[2]]]) : bad(`«${qq.slice(0, 40)}» is not in ${bank}`); }
    case 'bank': { const [bank, ...q] = a.split(':'), r = (D2[bank] || []).find((x) => x[0] === q.join(':')); return r ? tab(r[1]) : bad('not in ' + bank); }
    case 'way': { const r = D2.WAYS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no way'); }
    case 'plangoal': return c.plan ? own(c.plan) : bad('no plan on the page');
    case 'plandays': return own(c.planDays);
    case 'planrest': return own(10 - c.planRes);
    case 'goalway': { const r = D2.GOALS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no goal'); }
    case 'errs': if (a) return own(c.weekErr[a]); return own(c.errs);
    case 'fewer': return c.weekErr[1] === c.weekErr[2] ? bad('both weeks have as many mistakes') : own(c.weekErr[1] < c.weekErr[2] ? 'Woche 1' : 'Woche 2');
    case 'story': {
      const S = D2.STORIES.find((x) => x.titel === c.story); if (!S) return bad('no story');
      const has = { wo: c.storyText.includes(S.wo), ende: c.storyText.includes(S.ende), rede: c.storyText.includes(S.rede[0]) };
      if (Object.values(has).filter((x) => !x).length !== 1) return bad('the story does not lack exactly one part');
      return own(has[a] ? 'ja' : 'nein');
    }
    case 'tip': { const S = D2.STORIES.find((x) => x.titel === c.story); const miss = ['wo', 'ende', 'rede'].find((k) => !c.storyText.includes(k === 'rede' ? S.rede[0] : S[k])); return own(D2.STORY_TIP[miss]); }
    case 'fair': { const m = c.marked; if (!m) return bad('no marked sentence'); return own(m.replace(/\{([^|}]*)\|([^}]*)\}/g, '$2').replace(/\[([^\]]*)\]/g, '$1').replace(/\s+/g, ' ').trim()); }
    case 'copy': case 'breath': case 'letter': case 'diary': {
      const k = Number(a); const list = { copy: D2.COPY_STEPS, breath: D3.BREATH }[pfx];
      if (list && norm(c.cardText) !== norm(list[k])) return bad(`card ${k} reads «${c.cardText.slice(0, 40)}»`);
      return own(k + 1);
    }
    case 'copyw': return own(a);
    case 'strat': { const col = Object.keys(D2.STRAT).find((k) => D2.STRAT[k].includes(a)); return col ? tab(STRAT_COL[col]) : bad('no strategy for ' + a); }
    case 'mist': return D2.MISTAKES.some((x) => x[1] === a) ? tab(a) : bad('no mistake word');
    case 'gq': { const [h, i] = a.split('|'), g = D2.GUESS.find((x) => x.h === h); const q = g && [g.q, g.q2][Number(i)]; if (q && !norm(g.text).includes(q[1].split(' ').pop())) return bad(`«${q[1]}» is not in the text`); return q ? tab(q[1]) : bad('no guess question'); }
    case 'quiet': return tab('in der Leseecke');
    case 'unclear': {
      const [t, w] = a.split('|'), u = D2.UNCLEAR.find((x) => x.t === t); if (!u) return bad('no text ' + t);
      const ci = u.pic[1] === w ? 1 : u.ex && u.ex[w] && u.s.includes(u.ex[w]) ? 0 : 2; const tc = (u.words.find((x) => x[0] === w) || [])[1];
      if (tc !== ci) return bad(`the table says column ${tc}, the text and picture say ${ci}`);
      return own(D2.UNCLEAR_COLS[ci]);
    }
    case 'mean': { const u = D2.UNCLEAR.find((x) => x.t === a); return u ? tab(u.mean[1]) : bad('no text'); }
    case 'new': { const [t, f] = a.split('|'); if (!c.known.length) return bad('no list of what Tom knows'); return own(c.known.includes(f) ? 'wusste Tom schon' : 'neu für Tom'); }
    case 'intext': { const [t, f] = a.split('|'); const F = D2.FACTS.find((x) => x.t === t); if (!F) return bad('no text'); const inText = c.sents.includes(norm(f)); if (inText !== F.s.includes(f)) return bad('the table and the text disagree'); return own(inText ? 'steht im Text' : 'steht nicht im Text'); }
    case 'src': { const r = D2.SOURCE_Q.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no question'); }
    case 'srcans': { const s = D2.SOURCES.find((x) => x.kind === a); if (!s) return bad('no source'); const core = s.r.replace(/^(um|von|im|am|ab) /, '').replace(/ Uhr$/, ''); if (!norm(s.lines.join(' ')).includes(core)) return bad(`«${core}» is not in the source`); return own(s.r); }
    case 'school': { const r = D2.PAIRS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no pair'); }
    case 'precise': { const r = D2.PRECISE.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no sentence'); }
    case 'spoken': return D2.SPOKEN[Number(a)] ? tab(D2.SPOKEN[Number(a)][1]) : bad('no spoken text');
    case 'howto': { const [t, k] = a.split('|'); const ks = c.howtoKs; if (!ks) return bad('no card set'); return own(ks.indexOf(Number(k)) + 1); }
    case 'listen': {
      const [kid, w] = a.split('|'); if (!c.listen) return bad('no story stamp');
      const day = c.listen.days.find((d) => d.w === w), j = c.listen.kids.indexOf(kid); if (!day || j < 0) return bad('kid or weather not in the story');
      const act = D2.DOES[w][day.a[j]]; if (!c.teach.includes(`${kid} ${act[0]}.`)) return bad(`the story read aloud lacks «${kid} ${act[0]}»`);
      return own(act[1]);
    }
    case 'tool': { const r = D2.TOOLS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no task'); }
    case 'hw': if (c.hw !== a) return bad(`the sample shows ${c.hw}, the stamp ${a}`); return own(D2.HW_FAULT[a]);
    case 'sound': { const P = D2.POEMS.find((x) => x.t === a); return P ? own(c.optNames.map((w) => (P.sound.includes(w) ? '1' : '0')).join('')) : bad('no poem'); }
    case 'stress': { const r = D2.STRESS.find((x) => x[0] === a); return r ? tab(a.split('-')[r[1]]) : bad('no word'); }
    case 'mark': { const r = D2.SPEECH.find((x) => x[0] === a); const rule = SPEECH_RULE(a); if (!r) return bad('no sentence'); if (rule !== r[1]) return bad(`the speech verb says ${rule}, the table ${r[1]}`); return own(rule); }
    case 'cut': { const g = D2.GROUPS.find((x) => x[0] === a); return g ? own(`${[g[0], g[1], ...g[2]].join(' | ')}.`) : bad('no sentence'); }
    case 'move': {
      const g = D2.GROUPS.find((x) => x[0] === a); if (!g) return bad('no sentence');
      const ok1 = `${cap(g[2][0])} ${g[1]} ${low(g[0])} ${g[2][1]}.`, ok2 = `${cap(g[2][1])} ${g[1]} ${low(g[0])} ${g[2][0]}.`;
      const right = c.optNames.filter((o) => o === ok1 || o === ok2); if (right.length !== 1) return bad(`${right.length} options keep the word groups whole`);
      return own(right[0]);
    }
    /* ---------- Klasse 3 */
    case 'media': { const r = D3.MEDIA.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no situation'); }
    case 'cue': { const s = D3.CUES.find((x) => x[0] === a); return s ? own(s.map((x) => `${x}.`).join(' / ')) : bad('no cue card'); }
    case 'sol': {
      if (!c.nouns) return bad('no solutions on the page');
      if (a === 'miss') { const m = c.nouns.filter((n) => !c.solA.includes(n)); return m.length === 1 ? own(m[0]) : bad(`${m.length} nouns missing`); }
      const x = c.solB.filter((n) => !c.nouns.includes(n)); return x.length === 1 ? own(x[0]) : bad(`${x.length} extra words`);
    }
    case 'tips': { const t = D3.TALKS.find((x) => x.who === a); return t ? own(c.optNames.map((o) => (t.tips.includes(o) ? '1' : '0')).join('')) : bad('no talk'); }
    case 'gm': { const r = D3.GOALMETH.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no goal'); }
    case 'puz': {
      if (!c.puzzle) return bad('no puzzle stamp');
      const sols = solvePuzzle(c.puzzle); if (sols.length !== 1) return bad(`the puzzle has ${sols.length} solutions`);
      const j = c.puzzle.pets.indexOf(a); return own(c.puzzle.kids[sols[0].indexOf(j)]);
    }
    case 'bio': { const [n, f] = a.split('|'), b = D3.BIOS.find((x) => x.name === n); if (!b) return bad('no bio'); if (!b.text.includes(b[f]) && !b.text.toLowerCase().includes(b[f].toLowerCase())) return bad(`«${b[f]}» is not in the biography`); return own(b[f]); }
    case 'score': { const [t, i] = a.split('|'), s = D3.SCENES.find((x) => x.t === t); return s ? tab(s.lines[Number(i)][1]) : bad('no scene'); }
    case 'most': { const s = c.survey; const mx = Math.max(...s.map((x) => x[1])); const top = s.filter((x) => x[1] === mx); return top.length === 1 ? own(top[0][0]) : bad('a tie at the top'); }
    case 'cnt': { const r = c.survey.find((x) => x[0] === a); return r ? own(r[1]) : bad('no row ' + a); }
    case 'diff': {
      if (!a) return tab(D3.COMIC_DIFF[0]);
      const [x, y] = a.split('|'), rx = c.survey.find((r) => r[0] === x), ry = c.survey.find((r) => r[0] === y); if (!rx || !ry) return bad('no row'); return own(rx[1] - ry[1]);
    }
    case 'sum': return own(c.survey.reduce((s, x) => s + x[1], 0));
    case 'tipgenre': { const t = D3.TIPS.find((x) => x.kid === a); return t ? tab(t.genre) : bad('no tip'); }
    case 'len': { const r = D3.LENGTHEN.find((x) => x[0] === a); if (!r) return bad('no sentence'); const g = lengthenGap(a, r[3]); if (g !== r[1]) return bad(`lengthening «${r[3]}» gives «${g}», the table «${r[1]}»`); return own(g); }
    case 'dbl': { const r = D3.DOUBLE.find((x) => x[0] === a); if (!r) return bad('no sentence'); const dbl = r[1].length === 2 && r[1][0] === r[1][1]; if (dbl !== (r[3] === 'kurz')) return bad('the vowel length and the letters disagree'); return tab(r[1]); }
    case 'why': { const l = D3.LENGTHEN.find((x) => x[0] === a), d = D3.DOUBLE.find((x) => x[0] === a); return l ? own(D3.REASONS.len) : d ? own(D3.REASONS[d[3]]) : bad('no sentence'); }
    case 'comp': case 'art': case 'fuge': case 'cls': {
      const r = D3.COMP.find((x) => x[5] === a); if (!r) return bad('no compound');
      if (!a.toLowerCase().endsWith(r[2].toLowerCase())) return bad('the compound does not end in its head word');
      if (pfx === 'comp') return own(a);
      if (pfx === 'art') return own(r[3]);
      if (pfx === 'cls') return tab(r[1]);
      const first = r[0].replace(/^(der|die|das) /, '').toLowerCase(), al = a.toLowerCase(); let p = 0; while (p < first.length && al[p] === first[p]) p++;
      if (p < Math.min(first.length, 3)) return bad('the compound does not start with its first word');
      const fuge = a.slice(p, a.length - r[2].length);
      return own(fuge || '—');
    }
    case 'sup': { const ms = a.split(','), hits = D3.SUPERS.filter((s) => ms.every((m) => s[1].includes(m))); return hits.length === 1 ? own(hits[0][0]) : bad(`${hits.length} umbrella terms fit`); }
    case 'odd': { const ws = a.split(','); const sup = D3.SUPERS.find((s) => ws.filter((w) => s[1].includes(w)).length === ws.length - 1); if (!sup) return bad('no group of all but one'); return own(ws.find((w) => !sup[1].includes(w))); }
    case 'punct': { const r = D3.STYPES.find((x) => x[0] === a); return r ? tab(r[2]) : bad('no sentence'); }
    case 'eff': { const r = D3.STYPES.find((x) => x[0] === a); return r ? tab(D3.EFFECT[r[1]]) : bad('no sentence'); }
    case 'wc': case 'sign': { const s = D3.QUATSCH.find((q) => q.includes(`:${a}}`)); if (!s) return bad('no nonsense word ' + a); const t = new RegExp(`\\{([NVA]):${a}\\}`).exec(s)[1]; return tab(pfx === 'wc' ? D3.WCLASS[t] : D3.SIGN[t]); }
    case 'vf': { const r = D3.VFORMS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no sentence'); }
    case 'timew': return own(c.optNames.map((o) => (D3.TIMEW.some((t) => t[0] === o) ? '1' : '0')).join(''));
    case 'var': { const r = D3.VARIETY.find((t) => t.includes(a)); return r ? tab(D3.VAR_COLS[r.indexOf(a)]) : bad('no word'); }
    case 'dia': { const r = D3.DIALECT.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no dialect word'); }
    case 'meant': case 'clar': { const m = D3.MISS.find((x) => x.s === a); return m ? tab(pfx === 'meant' ? m.meant : m.clar) : bad('no scene'); }
    case 'words': case 'info': { const s = D3.SEARCH.find((x) => x.q === a); return s ? tab(pfx === 'words' ? s.words[0] : s.info[0]) : bad('no question'); }
    case 'hit': { const L = c.hits.right; if (!L) return bad('no right hit on the page'); if (!c.adBadge) return bad('the advert carries no «Anzeige»'); return own(L); }
    case 'greet': return tab(D3.GREET[0]);
    case 'bye': return tab(D3.BYE[0]);
    case 'reason': { const r = D3.ASKS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no request'); }
    case 'panel': return own(Number(a.split('|')[1]) + 1);
    case 'say': { const [t, k] = a.split('|'), F = D3.FABLES.find((x) => x.t === t); if (!F) return bad('no fable'); const p = F.panels[Number(k)], who = sayerOf(F, p[2]); if (who !== p[1]) return bad(`the text gives «${p[2].slice(0, 30)}» to ${who || 'nobody'}, the panel to ${p[1]}`); return tab(F.who[p[1]][1]); }
    case 'wpm': return own(c.stopWords);
    case 'right': return own(c.stopRight - c.errs);
    case 'max': { const v = c.columns; const mx = Math.max(...v); return v.filter((x) => x === mx).length === 1 ? own(`Woche ${v.indexOf(mx) + 1}`) : bad('a tie'); }
    case 'val': return own(c.columns[Number(a) - 1]);
    case 'gain': return own(c.columns[3] - c.columns[0]);
    case 'method': { const r = D3.METHODS.find((x) => x[0] === a); return r ? tab(r[1]) : bad('no method'); }
    case 'shelf': { const l = c.letters[a]; return l ? own(l) : bad(`no shelf ${a} on the plan`); }
    case 'alpha': return own(a.split(',').slice().sort((x, y) => x.localeCompare(y, 'de'))[0]);
    case 'between': { const [ins, row] = a.split('|'), r = row.split(','); const i = r.findIndex((x) => x.localeCompare(ins, 'de') > 0); if (i <= 0) return bad('the name does not go between two'); return own(`${r[i - 1]} und ${r[i]}`); }
    default: return null;
  }
}
function itemCtx($, it, built) {
  const card = it.closest('.l2-card').length ? it.closest('.l2-card') : it.parent().parent();
  const opts = it.find('[data-c3-opt]');
  const right = opts.filter((j, o) => $(o).attr('data-c3-right') === '1').first();
  const teach = norm(built.extra.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' '));
  const optCell = (o) => $(o).parent();
  const hits = {}; let adBadge = false; $('[data-lc-hit]').each((j, e) => { hits[$(e).attr('data-lc-hit')] = 'ABCD'[j]; if ($(e).attr('data-lc-hit') === 'ad') adBadge = /Anzeige/.test($(e).text()); });
  const survey = $('[data-lc-genre]').map((j, e) => [[$(e).attr('data-lc-genre'), Number($(e).find('[data-lc-tally]').first().attr('data-lc-tally'))]]).get();
  const js = (sel, attr) => { const e = $(sel).first(); if (!e.length) return null; try { return JSON.parse(e.attr(attr)); } catch (x) { return null; } };
  const listenEl = $('[data-lc-listen]').first();
  const weekErr = {}; $('[data-lc-week]').each((j, e) => { weekErr[$(e).attr('data-lc-week')] = $(e).find('[data-lc-copy]').filter((k, s) => { const [o, cp] = $(s).attr('data-lc-copy').split('|'); return o !== cp; }).length; });
  const stop = $('[data-lc-stop]').first();
  const letters = {}; (($('[data-lc-letters]').attr('data-lc-letters') || '').split(',').filter(Boolean)).forEach((x) => { const [k, v] = x.split(':'); letters[k] = v; });
  const howto = it.closest('[data-lc-howto]');
  const prevAttr = (a) => { let last; $(`[${a}],[data-c3-item]`).each((j, e) => { if (e === it[0]) return false; if ($(e).attr(a) !== undefined) last = $(e).attr(a); }); return last; };
  const solsA = $('[data-lc-sola]').attr('data-lc-sola'), solsB = $('[data-lc-solb]').attr('data-lc-solb'), nouns = $('[data-lc-nouns]').attr('data-lc-nouns');
  return {
    key: it.attr('data-c3-key'), teach, hits, adBadge, survey,
    say: it.closest('[data-lc-say]').attr('data-lc-say'),
    counts: card.find('[data-lc-count]').map((j, e) => Number($(e).attr('data-lc-count'))).get(),
    heavy: card.find('[data-lc-heavy]').first().attr('data-lc-heavy'),
    top: card.find('[data-lc-top]').first().attr('data-lc-top'),
    cross: (card.find('[data-lc-cross]').filter((j, e) => $(e).attr('data-lc-cross') === '1').first().attr('data-lc-plan-thing')) || card.find('[data-lc-cross]').first().attr('data-lc-cross'),
    text: norm($('[data-lc-text]').text()),
    hw: prevAttr('data-lc-hw'),
    sents: $('[data-lc-sent]').map((j, e) => norm($(e).text()).replace(/^\d+\s*/, '')).get(),
    optNames: opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get(),
    rightAttr: (a) => optCell(right[0]).find(`[${a}]`).first().attr(a),
    plan: $('[data-lc-plan]').attr('data-lc-plan'), planRes: Number($('[data-lc-plan]').attr('data-lc-res')), planDays: $('[data-lc-day="1"]').length,
    weekErr,
    story: $('[data-lc-story]').attr('data-lc-story'), storyText: norm($('[data-lc-story]').text()),
    marked: card.find('[data-lc-marked]').attr('data-lc-marked') || it.parent().parent().find('[data-lc-marked]').attr('data-lc-marked'),
    cardText: norm(it.parent().text()),
    known: (($('[data-lc-known]').attr('data-lc-known')) || '').split('|').filter(Boolean),
    howtoKs: howto.length ? howto.attr('data-lc-ks').split(',').map(Number) : null,
    listen: listenEl.length ? { days: JSON.parse(listenEl.attr('data-lc-listen')), kids: listenEl.attr('data-lc-kids').split(',') } : null,
    nouns: nouns ? nouns.split(',') : null, solA: solsA ? solsA.split(',') : [], solB: solsB ? solsB.split(',') : [],
    puzzle: js('[data-lc-puzzle]', 'data-lc-puzzle'),
    stopWords: stop.length ? Number(stop.attr('data-lc-stop')) : null, stopRight: stop.length ? Number(stop.attr('data-lc-stop')) : null,
    errs: $('[data-lc-err]').length,
    columns: ($('[data-lc-columns]').attr('data-lc-columns') || '').split(',').filter(Boolean).map(Number),
    letters,
  };
}
function pageFaults(id, lv, built, T) {
  const f = [], $ = cheerio.load(built.html, null, false), PN = `${id} L${lv}`;
  const $t = cheerio.load(built.html.replace(/></g, '> <'), null, false); $t('style,script').remove(); const $k = cheerio.load(built.html.replace(/></g, '> <'), null, false); $k('style,script,.c3-num').remove(); const kidText = norm($k.root().text()); const text = norm($t.root().text());
  if (ENGLISH.test(unquoted(text).replace(/\b(Bus|Start|Ziel|Computer|Tablet|Taxi|Baby|Pizza|Sofa|Hut|Comics?|Krimis?)\b/g, ''))) f.push(`${PN}: an English word on the page («${(ENGLISH.exec(unquoted(text)) || [''])[0]}»)`);
  if (/\{|\}|undefined|NaN|\[object/.test(text)) f.push(`${PN}: a placeholder on the page`);
  $('[data-s1-slot]').each((i, e) => f.push(`${PN}: a drawing slot «${$(e).attr('data-s1-slot')}» is left on the page`));
  { const tt = norm(built.extra.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' ')); for (const [where, s] of [['child page', text], ['teacher page', tt]]) { const m = /[«»"]/.exec(s); if (m) f.push(`${PN}: another quotation mark «${m[0]}» on the ${where}`); } }
  if (BAND(id) === 'K' && /[+−=×·]|\d/.test(kidText)) f.push(`${PN}: a numeral or calculation sign on a Vorschule page («${(/[+−=×·]|\d+/.exec(kidText) || [''])[0]}»)`);
  if (BAND(id) === 'K') $('[data-c3-opt]').each((i, o) => { const t = norm($(o).text()); if (/[A-Za-zÄÖÜäöüß]/.test(t)) f.push(`${PN}: a word option «${t}» on a Kita page (reading demanded)`); });
  const orderGroups = {}, orderTexts = {};
  $('[data-c3-item]').each((i, el) => {
    const it = $(el), name = it.attr('data-c3-item'), key = it.attr('data-c3-key');
    if (key === undefined || key === '') { f.push(`${PN} ${name}: no key`); return; }
    const opts = it.find('[data-c3-opt]'), multi = it.attr('data-c3-multi') !== undefined;
    const rights = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? j : -1)).get().filter((x) => x >= 0);
    const texts = opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get();
    if (opts.length && !multi) {
      if (rights.length !== 1) f.push(`${PN} ${name}: ${rights.length} right options`);
      else if (texts[rights[0]] !== norm(key)) f.push(`${PN} ${name}: the right option «${texts[rights[0]]}» is not the key «${key}»`);
      if (new Set(texts).size !== texts.length) f.push(`${PN} ${name}: two options read the same`);
      if (rights.length === 1 && T) {
        const g = `${name.replace(/\d+$/, '').replace(/[a-z]+$/, '')}|${opts.length}`;
        (T.pos[g] = T.pos[g] || []).push(rights[0]); (T.sets[g] = T.sets[g] || new Set()).add(texts.join('|'));
        const lens = texts.map((x) => x.length); if (BAND(id) !== 'K' && new Set(lens).size > 1) (T.len[g] = T.len[g] || []).push(lens[rights[0]] === Math.max(...lens) && lens.filter((x) => x === Math.max(...lens)).length === 1 ? 1 : 0);
        if (texts.every((x) => /^\d+( Punkte?)?$/.test(x)) && opts.length >= 3) { const vs = texts.map((x) => parseInt(x, 10)), r = vs[rights[0]]; (T.vals[g] = T.vals[g] || []).push(r); (T.side[g] = T.side[g] || []).push(r === Math.min(...vs) ? 'min' : r === Math.max(...vs) ? 'max' : 'mid'); }
      }
    }
    if (multi) { const bits = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? '1' : '0')).get().join(''); if (bits !== key) f.push(`${PN} ${name}: the ticks ${bits} are not the key ${key}`); if (!/0/.test(bits) || !/1/.test(bits)) f.push(`${PN} ${name}: every option or none is right`); }
    const calc = it.attr('data-lc-calc') || it.find('[data-lc-calc]').first().attr('data-lc-calc');
    if (!calc) { (TOLD['(judgement)'] = TOLD['(judgement)'] || { own: 0, table: 0, none: 0 }).none++; return; }
    const pfx = calc.split(':')[0];
    if (/^(howto|copy|breath|letter|diary|panel)$/.test(pfx)) { const grp = it.parent().parent(); const gk = pfx + '#' + (grp.index ? grp.index() : 0); (orderGroups[gk] = orderGroups[gk] || []).push(Number(key)); (orderTexts[gk] = orderTexts[gk] || []).push([Number(key), norm(it.parent().text())]); }
    const tc = (TOLD[pfx] = TOLD[pfx] || { own: 0, table: 0, none: 0 });
    let e; try { e = expect(calc, itemCtx($, it, built), id); } catch (x) { e = { fault: 'the gate could not read the item (' + x.message.slice(0, 60) + ')' }; }
    if (!e) { tc.none++; f.push(`${PN} ${name}: the stamp «${calc.slice(0, 30)}» has no rule in the gate`); return; }
    if (e.fault) { f.push(`${PN} ${name}: ${calc.slice(0, 80)} — ${e.fault}`); return; }
    tc[e.kind]++;
    if (norm(e.want) !== norm(key)) f.push(`${PN} ${name}: ${calc.slice(0, 90)} — the gate computes «${e.want}», the key is «${key}»`);
  });
  for (const [g, ks] of Object.entries(orderGroups)) { if (ks.length >= 3) { const sorted = ks.slice().sort((a, b) => a - b); if (sorted.join(',') !== ks.map((x, i) => i + 1).join(',')) f.push(`${PN}: the cards of ${g.split('#')[0]} are not numbered 1-${ks.length}`); if (ks.every((x, i) => x === i + 1)) f.push(`${PN}: the cards of ${g.split('#')[0]} already stand in order`); } }
  for (const [g, ts] of Object.entries(orderTexts)) f.push(...orderSwapFaults(ts.slice().sort((a, b) => a[0] - b[0]).map((x) => x[1]), `${PN} ${g.split('#')[0]}`));
  // a diary in date order: the dates of the cards in their right order rise
  $('[data-lc-calc^="diary:"]').length && (() => { const ds = $('[data-lc-calc^="diary:"]').map((i, e) => [[Number($(e).attr('data-c3-key')), norm($(e).parent().text())]]).get().sort((a, b) => a[0] - b[0]).map((x) => { const m = /(\d+)\. (\w+)/.exec(x[1]); return m ? MONTH[m[2]] * 100 + Number(m[1]) : NaN; }); if (ds.some((d, i) => i && !(d > ds[i - 1]))) f.push(`${PN}: the diary dates do not rise in the right order`); })();
  $('[data-lc-calc]').each((i, el) => { if (!$(el).closest('[data-c3-item]').length && !$(el).is('[data-c3-item]')) f.push(`${PN}: a stamped answer outside an item (${$(el).attr('data-lc-calc').slice(0, 40)})`); });
  const tp = built.extra.filter((x) => /data-c3-teacherpage|Lehrkraft/.test((x.bodyHtml || '') + (x.title || '')));
  const ttext = norm(tp.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' '));
  let tsie = norm(tp.map((x) => { const q = cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false); q('[data-c3-read]').remove(); return q.root().text(); }).join(' '));
  $('[data-c3-item]').map((i, el) => norm($(el).attr('data-c3-key') || '')).get().sort((x, y) => y.length - x.length).forEach((k) => { if (k.length > 2) tsie = tsie.split(k).join(' '); });
  if ($('[data-c3-item]').length) {
    if (!tp.length) f.push(`${PN}: no teacher page`);
    else $('[data-c3-item]').each((i, el) => { const k = norm($(el).attr('data-c3-key') || ''); if (k && !ttext.includes(k) && !/^[01]+$/.test(k)) f.push(`${PN}: the Lösung lacks «${k}»`); });
  }
  const labs = {}; $('[data-c3-item]').each((i, el) => { const m = /^(\d+)([a-z])$/.exec($(el).attr('data-c3-item') || ''); if (m) (labs[m[1]] = labs[m[1]] || []).push(m[2]); });
  for (const [p, ls] of Object.entries(labs)) {
    const want = ls.map((x, i) => 'abcdefghijklmnopqrstuvwxyz'[i]).join('');
    if (ls.slice().sort().join('') !== want) f.push(`${PN}: the items of part ${p} are lettered ${ls.join('')}, not ${want}`);
    const seg = new RegExp('Aufgabe ' + p + ': (a\\) (?:(?!Aufgabe \\d).)*)').exec(ttext);
    if (seg) { const n = (seg[1].match(/(?:^|· )[a-z]\) /g) || []).length; if (n !== ls.length) f.push(`${PN}: the Lösung of part ${p} lists ${n} items, the page ${ls.length}`); }
  }
  if (DU.test(unquoted(tsie))) f.push(`${PN}: the teacher page says «du» in «${(/[^.:]*\b(du|dich|dir|dein\w*)\b[^.]*/i.exec(unquoted(tsie)) || [''])[0].trim().slice(0, 90)}»`);
  if (BAND(id) === 'K' && $('[data-c3-item]').length && !READ_ALOUD.test(ttext)) f.push(`${PN}: a Kita page whose teacher page says nothing to read aloud`);
  f.push(...wholePageFaults(id, lv, built, PN, text, ttext));
  return f;
}
/* ================================================================ the fault classes of the C4 review (2026-12-17) */
/** pictures confirmed to show ONE thing (a counting row or a balance pan counts what it shows: never a carton of three eggs) */
const ONE_THING = new Set(['bakery/egg', 'kitchen tools/spoon', 'At the Supermarket/butter', 'At the Supermarket/milk', 'kitchen tools/pan', 'fruits/apple', 'kitchen tools/bowl']);
const picOf = (src) => { const m = /themes-512\/(.+?)\.(png|webp)/.exec(decodeURIComponent(src || '')); return m ? m[1].replace(/@\dx$/, '') : null; };
/** a sort of a bank with signal words: from three rows on, one row of a signalled column without its signal word */
function signalFault(bank, qs) {
  const S = (D2.SIGNALS || {})[bank] || (D3.SIGNALS || {})[bank]; if (!S || qs.length < 3) return '';
  const rows = (D2[bank] || D3[bank]).filter((r) => qs.includes(r[0]));
  return rows.some((r) => S.cols.includes(r[1]) && !S.re.test(r[0])) ? '' : 'every row carries its signal word (' + bank + ')';
}
/** answers all in one block, three alike in a row, or far more of one answer than of the other */
function blockFault(bits, what, balance = false) {
  if (bits.length >= 4 && /^(1+0+|0+1+)$/.test(bits)) return what + ' answers all in one block (' + bits + ')';
  if (balance && /111|000/.test(bits)) return what + ' answers three alike in a row (' + bits + ')';
  const one = (bits.match(/1/g) || []).length; if (balance && Math.abs(one - (bits.length - one)) > 1) return what + ' answers unbalanced (' + one + ' «ja» of ' + bits.length + ')';
  return '';
}
function c4FixFaults(id, lv, built, PN, child, teach) {
  const f = [], $ = cheerio.load(built.html, null, false);
  // yes/no shown as faces (a face reads as a feeling); «ja»/«nein» balanced and mixed
  const jn = $('[data-lc-calc^="jn:"]');
  if (jn.find('[data-c3-icon^="face-"]').length) f.push(PN + ': a yes/no answer shown as a face');
  if (jn.length) { const w = blockFault(jn.map((i, e) => ($(e).attr('data-c3-key') === 'ja' ? '1' : '0')).get().join(''), 'yes/no', true); if (w) f.push(PN + ': ' + w); }
  $('[data-c3-multi]').each((i, e) => { const k = $(e).attr('data-c3-key') || ''; if (/^[01]{5,}$/.test(k)) { const w = blockFault(k, 'tick-all'); if (w) f.push(PN + ': ' + w); } });
  // a counting picture or a balance pan whose picture shows more than one thing
  $('[data-lc-count] img, [data-lc-calc^="heavy:"] img').each((i, e) => { const p = picOf($(e).attr('src')); if (p && !ONE_THING.has(p)) f.push(PN + ': the counting picture «' + p + '» is not known to show one thing'); });
  // signal words that give the sort away
  for (const bank of ['LEARN', 'STEPS']) { const qs = $('[data-lc-calc^="sort:' + bank + ':"]').map((i, e) => $(e).attr('data-lc-calc').slice(bank.length + 6)).get(); const w = signalFault(bank, qs); if (w) f.push(PN + ': ' + w); }
  // a class survey larger than a class
  const tal = $('[data-lc-genre] [data-lc-tally]').map((i, e) => Number($(e).attr('data-lc-tally'))).get(); if (tal.length) { const sum = tal.reduce((a, b) => a + b, 0); if (sum > 28) f.push(PN + ': the class survey counts ' + sum + ' children (a class has at most 28)'); }
  // a full stop after a quote that ends in . ! or ?
  const dbl = /[.!?]“\./.exec(child + ' ' + teach); if (dbl) f.push(PN + ': a full stop after a closed quote («' + dbl[0] + '»)');
  // a school-free day in the diary
  const hol = /\b(3\. Oktober|1\. November)\b/.exec(child); if (hol) f.push(PN + ': a diary entry on a school-free day (' + hol[0] + ')');
  return f;
}
/** the banks: a second right answer (ambiguous time word, a statement that reads as a question, a bubble the text does
 *  not give to one speaker), signal words in more than 60 % of a column, explanations only after a colon, counting
 *  pictures of more than one thing */
function bankFixFaults(K, B2, B3) {
  const f = [];
  for (const [w] of B3.TIMEW) if (/\b(gerade|eben)\b/i.test(w)) f.push('an ambiguous time word in TIMEW («' + w + '»: also «just now», past)');
  for (const [v] of B3.VFORMS) if (/\b(gerade|eben)\b/i.test(v)) f.push('an ambiguous time word in VFORMS («' + v + '»)');
  for (const [t, c] of B3.STYPES) if (c !== 1 && /^(Oh|Ach|Au|Na|Hurra|Igitt|Juhu|Wow|Mensch),\s+(ist|sind|war|hat|haben|kann|wird|bist|seid)\b/.test(t)) f.push('a statement or exclamation that reads as a question («' + t + '»)');
  for (const F of B3.FABLES) F.panels.forEach((p, k) => { const w = sayerOf(F, p[2]); if (w !== p[1]) f.push('the speaker of «' + p[2] + '» in «' + F.t + '» is not read from the text (' + (w || 'none') + ')'); });
  for (const [bank, S] of Object.entries(Object.assign({}, B2.SIGNALS, B3.SIGNALS))) { const rows = B2[bank] || B3[bank]; for (const c of S.cols) { const col = rows.filter((r) => r[1] === c); const sh = col.filter((r) => S.re.test(r[0])).length / Math.max(1, col.length); if (sh > 0.6) f.push(bank + ' column ' + c + ': ' + Math.round(sh * 100) + ' % of the rows carry the signal word'); } }
  for (const u of B2.UNCLEAR) { if (/:/.test(u.s)) f.push('«' + u.t + '» explains a word after a colon'); for (const [w, c] of u.words) if (c === 0 && !(u.ex && u.ex[w] && u.s.includes(u.ex[w]))) f.push('«' + u.t + '»: «' + w + '» is «aus dem Satz» but the text does not explain it'); const ways = u.words.map((x) => x[1]); if (!ways.some((x, i) => ways.indexOf(x) !== i)) f.push('«' + u.t + '» has one word of each way'); }
  for (const p of [...K.INGR.map((x) => x[0]), ...K.HEAVY.flat().map((x) => x[0])]) if (!/^svg:/.test(p) && !ONE_THING.has(p)) f.push('the counting picture «' + p + '» is not known to show one thing');
  // a situation picture shared by two situations cannot show either of them
  const figs = K.ASK.map((x) => x.fig); figs.forEach((p, i) => { if (figs.indexOf(p) !== i) f.push('two K-793 situations share the picture «' + p + '»'); });
  return f;
}
function wholePageFaults(id, lv, built, PN, child, teach) {
  const f = [], $ = cheerio.load(built.html, null, false);
  const all = child + ' ' + teach;
  const CODE = /\[\[|\b[a-z]+_[a-z]+\b|\b[a-z]+[A-Z][a-z]+\b|\b(slot|theme|calc|undefined|sort|bank)\b:|@[a-z]+-[a-z]+|\b(LEARN|FORMS|STYPES|TIMEW)\b/;
  if (CODE.test(all)) f.push(`${PN}: an internal code on the page («${(CODE.exec(all) || [''])[0]}»)`);
  let sec = 1; $('.c3-num, [data-c3-item]').each((i, e) => { if ($(e).is('.c3-num')) { sec = Number(norm($(e).text())) || sec; return; } const n = Number((/^(\d+)/.exec($(e).attr('data-c3-item')) || [])[1]); if (n && n !== sec) f.push(`${PN}: item ${$(e).attr('data-c3-item')} stands under task ${sec}`); });
  const seen = new Set();
  $('[data-c3-item]').each((i, e) => { const it = $(e); if (!it.find('[data-c3-opt]').length) return; const card = it.closest('.l2-card'); const cl = cheerio.load($.html(card.length ? card : it.parent()) || '', null, false); cl('[data-c3-item]').removeAttr('data-c3-item'); const attrs = cl('*').map((j, x) => Object.entries(x.attribs || {}).filter(([an]) => /^data-lc-|^src$|^href$/.test(an) && an !== 'data-lc-calc').map(([an, v]) => an + '=' + v).join(',')).get().join(';'); const k = norm(cl.root().text()) + '|' + attrs + '|' + it.attr('data-c3-key') + '|' + (it.attr('data-lc-calc') || ''); if (seen.has(k)) f.push(`${PN}: the same task twice («${k.slice(0, 60)}»)`); seen.add(k); });
  f.push(...c4FixFaults(id, lv, built, PN, child, teach));
  const n = $('[data-c3-item]').length, P = LEVEL_PROMISE[`${id}|${lv}`]; if (P) { const why = P($, n, child); if (why) f.push(`${PN}: the level does not do what it promises (${why})`); }
  return f;
}
const calcs = ($) => $('[data-lc-calc]').map((i, e) => $(e).attr('data-lc-calc')).get();
const nOf = ($, re) => calcs($).filter((c) => re.test(c)).length;
const want = (re, n, what) => ($) => (nOf($, re) === n ? '' : `${nOf($, re)} ${what}, not ${n}`);
/** what the level instructions promise, as far as a gate can see it */
const LEVEL_PROMISE = {
  'K-793|1': want(/^jn:/, 4, 'pictures'), 'K-793|2': want(/^jn:/, 6, 'pictures'), 'K-793|3': want(/^jn:/, 6, 'pictures'),
  'G1-970|1': want(/^jn:/, 4, 'signs'), 'G1-970|2': want(/^jn:/, 6, 'signs'), 'G1-970|3': want(/^jn:/, 4, 'signs'),
  'G1-968|3': want(/^gap:/, 3, 'gaps'), 'G2-921|3': want(/^gap:/, 3, 'gaps'), 'G3-436|3': want(/^gap:/, 3, 'gaps'), 'G1-968|1': want(/^gap:/, 0, 'gaps'),
  'G2-927|1': want(/^howto:/, 6, 'picture cards'), 'G2-927|2': want(/^howto:/, 4, 'picture cards'), 'G2-927|3': want(/^howto:/, 5, 'picture cards'),
  'G2-928|1': want(/^listen:/, 2, 'questions'), 'G2-928|2': want(/^listen:/, 3, 'questions'), 'G2-928|3': want(/^listen:/, 3, 'questions'),
  'G2-931|1': ($) => (nOf($, /^cut:/) === 3 && !nOf($, /^move:/) ? '' : 'not three cuts only'), 'G2-931|2': ($) => (nOf($, /^cut:/) === 2 && nOf($, /^move:/) === 2 ? '' : 'not two cuts and two moves'), 'G2-931|3': want(/^move:/, 3, 'moves'),
  'G2-924|2': ($) => (nOf($, /^intext:/) ? '' : 'nothing checked against the text'), 'G2-923|2': want(/^mean:/, 1, 'meanings'), 'G2-923|1': want(/^mean:/, 0, 'meanings'),
  'G2-930|2': want(/^mark:/, 4, 'reading marks'), 'G2-930|1': want(/^mark:/, 0, 'reading marks'),
  'G3-437|1': want(/^puz:/, 0, 'puzzle questions'), 'G3-437|2': want(/^puz:/, 2, 'puzzle questions'), 'G3-437|3': want(/^puz:/, 3, 'puzzle questions'),
  'G3-439|3': want(/^sum$/, 1, 'sums'), 'G3-440|3': ($) => (nOf($, /^why:/) === 4 ? '' : 'no reasons on level 3'), 'G3-267|3': ($) => (nOf($, /^gain$/) && nOf($, /^max$/) ? '' : 'no reading passport'),
  'G3-269|3': want(/^between:/, 1, 'places on the shelf'), 'G3-264|2': want(/^hit:/, 1, 'hit lists'), 'G3-264|3': want(/^info:/, 1, 'notes'),
  'G3-266|3': want(/^panel:/, 0, 'panels to order'), 'G3-266|1': want(/^panel:/, 4, 'panels'), 'G3-263|2': want(/^clar:/, 2, 'clarifying questions'),
  'K-792|3': ($) => (calcs($).filter((c) => /^count:/.test(c)).length === 3 ? '' : 'no two crowns on level 3'), 'K-796|3': ($) => (nOf($, /^heavy:/) ? '' : 'no balance on level 3'),
};
// the levels step up (C4 review): level 3 reads its own longer texts and sentences, asks more
const gapsOf = (id) => DK.LACS[id.startsWith('G1') ? 'G1' : id.startsWith('G2') ? 'G2' : 'G3'];
const gap3 = (id) => ($) => { const g = calcs($).filter((c) => /^gap:/.test(c)).map((c) => c.slice(4)); if (g.length !== 3) return g.length + ' gaps, not 3'; return g.every((x) => gapsOf(id).gaps3.some((y) => y[0] === x)) ? '' : 'a level-2 gap sentence on level 3'; };
Object.assign(LEVEL_PROMISE, {
  'G1-968|3': gap3('G1-968'), 'G2-921|3': gap3('G2-921'), 'G3-436|3': gap3('G3-436'),
  'G1-969|3': ($) => { const it = $('[data-lc-calc^="feel:"]'); return it.length === 4 && it.toArray().every((e) => $(e).find('[data-c3-opt]').length === 4) ? '' : 'not four situations with all four feelings'; },
  'G1-967|3': ($) => { const t = norm($('[data-lc-text]').first().text()); return DK.FLASH_TEXTS3.some((x) => norm(x.join(' ')) === t) ? '' : 'a short level-1/2 text on level 3'; },
  'G2-919|3': ($) => ($('[data-lc-marked]').toArray().every((e) => ($(e).attr('data-lc-marked').match(/\{/g) || []).length >= 2) ? '' : 'a sentence with one correction only'),
  'G2-922|2': want(/^gq:/, 1, 'questions on the text'), 'G2-922|3': want(/^gq:/, 2, 'questions on the text'),
  'G3-442|2': ($) => { const bad = calcs($).filter((c) => /^odd:/.test(c)).filter((c) => { const ws = c.slice(4).split(','); const g = D3.SUPERS.find((s) => ws.filter((w) => s[1].includes(w)).length === ws.length - 1); const odd = g && ws.find((w) => !g[1].includes(w)); const og = odd && D3.SUPERS.find((s) => s[1].includes(odd)); return !g || !og || D3.NEAR[g[0]] !== og[0]; }); return bad.length ? 'an odd word from a far group (' + bad[0].slice(4, 50) + ')' : ''; },
});
const newT = () => ({ pos: {}, len: {}, sets: {}, vals: {}, side: {} });
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 40) continue;
    if (T.sets[k] && T.sets[k].size < 2) { for (let i = 0; i < n; i++) { const sh = arr.filter((x) => x === i).length / arr.length; if (sh > 1 / n + 0.25) f.push(`${name}: ticking «${[...T.sets[k]][0].split('|')[i]}» in ${k.split('|')[0]} is right in ${(sh * 100).toFixed(0)} %`); } continue; }
    const sh = Array.from({ length: n }, (_, i) => arr.filter((x) => x === i).length / arr.length);
    if (sh.some((v) => Math.abs(v - 1 / n) > THR(1 / n, arr.length))) f.push(`${name}: the right option of ${k.split('|')[0]} stands at places 1-${n} in ${sh.map((v) => (v * 100).toFixed(0)).join('/')} % (n ${arr.length})`);
  }
  for (const [k, arr] of Object.entries(T.vals)) { if (arr.length < 40) continue; const c = {}; arr.forEach((v) => { c[v] = (c[v] || 0) + 1; }); const [v, n] = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; if (n / arr.length > 0.5) f.push(`${name}: the answer of ${k.split('|')[0]} is ${v} in ${((n / arr.length) * 100).toFixed(0)} %`); }
  for (const [k, arr] of Object.entries(T.side)) { if (arr.length < 40) continue; for (const sd of ['min', 'max']) { const sh = arr.filter((x) => x === sd).length / arr.length; if (sh > 0.62) f.push(`${name}: the answer of ${k.split('|')[0]} is the ${sd === 'min' ? 'smallest' : 'largest'} option in ${(sh * 100).toFixed(0)} %`); } }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 40 || (T.sets[k] && T.sets[k].size < 2)) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.62) f.push(`${name}: the right option of ${k.split('|')[0]} is the longest in ${(s * 100).toFixed(0)} %`); }
  return f;
}
const keyGroups = (html) => { const $ = cheerio.load(html, null, false), g = {}; $('[data-c3-item]').each((i, e) => { const n = $(e).attr('data-c3-item').replace(/\d+$/, '').replace(/[a-z]+$/, ''); if ($(e).find('[data-c3-opt]').length && $(e).attr('data-c3-multi') === undefined) (g[n] = g[n] || []).push($(e).attr('data-c3-key')); }); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  for (const [g, ks] of Object.entries(keyGroups(html))) { const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [] }); P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); }
}
function patternFaults(P, name) {
  const f = [];
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  if (P.shapes.every((x) => new Set(x).size === x.length)) return f;
  const n = Math.max(...P.shapes.map((s) => s.length)); if (n < 2) return f;
  const top = (arr) => { const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return [k, v / arr.length]; };
  const [sh, sp] = top(P.shapes), [rw, rp] = top(P.raws);
  if (n >= 3 && sp > 0.6) f.push(`${name}: the answers follow one pattern (${sh}) on ${(sp * 100).toFixed(0)} % of the copies`);
  if (n === 2 && rp > 0.9) f.push(`${name}: the same answers (${rw}) on ${(rp * 100).toFixed(0)} % of the copies`);
  return f;
}
function teacherFaults(PN, html, extra) {
  const f = [];
  const child = norm(cheerio.load(html, null, false).root().text());
  const pages = (extra || []).filter((x) => /data-c3-teacherpage|data-c3-teacher=/.test(x.bodyHtml || '') || /^Für die (Lehrkraft|Erwachsenen)/.test(x.title || ''));
  const all = norm(pages.map((x) => norm(cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text())).join(' '));
  if (/\bkeine?[nrs]? [^.]{0,80}\b(abgebildet|gezeichnet)\b|nicht abgebildet/.test(all)) f.push(`${PN}: the teacher page says what is not on the page`);
  const anyWriting = /schreib/i.test(child) || /data-dk-writerow|class="lc-lines|data-lc-box/.test(html);
  if (/\bschreibt (das Kind|es)\b|\bDanach schreibt\b/.test(all) && !anyWriting) f.push(`${PN}: the teacher page says the child writes; the page has no writing`);
  if (/data-c3-key="[^"]+"/.test(html) && !/Lösung/.test(all)) f.push(`${PN}: closed items but no «Lösung» for the teacher`);
  if (/data-lc-open/.test(html) && !/zählt|keine falsche Antwort|Es zählt/.test(all)) f.push(`${PN}: a writing or drawing task with no word on what counts`);
  return f;
}
/** the meta description: «Kostenloses druckbares <title> Arbeitsblatt für <level>.» + a middle + a tail must fit 120-170 */
function metaFault(id, t, S) {
  const lvl = { K: 'die Vorschule', G1: 'die 1. Klasse', G2: 'die 2. Klasse', G3: 'die 3. Klasse' }[BAND(id)];
  const lead = `Kostenloses druckbares ${S.title} Arbeitsblatt für ${lvl}.`, tail = ' Mit Lösung.';
  const mids = [S.instruction, (t.skillSentence && t.skillSentence.de && t.skillSentence.de.full) || '', (t.skillSentence && t.skillSentence.de && t.skillSentence.de.short) || ''].filter(Boolean);
  const lens = mids.map((m) => `${lead} ${m}${tail}`.length);
  return lens.some((l) => l >= 120 && l <= 170) ? '' : `${id}: no meta description fits 120-170 (${lens.join('/')})`;
}

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const DE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const TAXO = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8')).axes['exercise-type'];
  const exTypeFault = (id, t) => (TAXO[t.exerciseType] ? '' : `${id}: the exerciseType «${t.exerciseType}» is not in topics-taxonomy.json axes['exercise-type']`);
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    if (!t || t.id !== id) { ok(false, `${id}: not found`); continue; }
    types[id] = t;
    let refused = false; try { buildPage(t, 1, 1, 'en'); } catch (e) { refused = true; }
    ok(refused, `${id}: an English page builds (German only)`);
    ok(JSON.stringify(t.onlyLocales || []) === '["de"]', `${id}: onlyLocales is not ['de']`);
    const xf = exTypeFault(id, t); ok(!xf, xf);
    const S = resolveStrings(id, 'de', t);
    ok(S && S.title && S.title.length <= 70, `${id}: the German title is missing or longer than 70`);
    const same = Object.entries(DE).filter(([k, v]) => k !== id && v && v.title && norm(v.title).toLowerCase() === norm(S.title).toLowerCase()).map(([k]) => k);
    ok(!same.length, `${id}: the title is also ${same.join(' ')}`);
    const ins = [1, 2, 3].map((lv) => withLevelInstruction(S, id, lv, 'de').instruction);
    ok(new Set(ins).size === 3 && ins.every(Boolean), `${id}: the three level instructions are not three`);
    for (const x of ins) ok(!/\b(Sie|Ihr|Ihre|Ihnen)\b/.test(x) && !ENGLISH.test(x.replace(/„[^“]*“/g, '')), `${id}: the instruction is not a German du-instruction («${x}»)`);
    const SEN = resolveStrings(id, 'en', t); ok(SEN && SEN.title && /\(German\)$/.test(SEN.title), `${id}: the English title does not say (German)`);
    const mf = metaFault(id, t, S); ok(!mf, mf);
    for (const lv of [1, 2, 3]) { const a = buildPage(t, lv, 1).html, b = buildPage(t, lv, 2).html; ok(a !== b, `${id} L${lv}: copies 1 and 2 are the same`); }
  }
  console.log(`registry: ${Object.keys(types).length} types (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  let pages = 0;
  for (const id of Object.keys(types)) {
    for (const lv of [1, 2, 3]) {
      const T = newT(); let pf = 0;
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(types[id], lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: does not build (${e.message.slice(0, 120)})`); continue; }
        pages++;
        const f = pageFaults(id, lv, b, T).concat(s <= 40 ? teacherFaults(`${id} L${lv}`, b.html, b.extra) : []);
        f.forEach((x) => { if (pf < 4) ok(false, x + (s > 1 ? ` (seed ${s})` : '')); pf++; });
        if (!f.length) pass++;
        collectPattern(`${id} L${lv}`, b.html);
      }
      if (pf > 4) ok(false, `${id} L${lv}: ${pf - 4} more page faults`);
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
    }
  }
  const sum = (k) => Object.values(TOLD).reduce((a, x) => a + x[k], 0);
  console.log(`pages: ${pages} built; answers recomputed by the gate ${sum('own')}, checked against its tables ${sum('table')}, judgement items ${sum('none')} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);

  /* 6. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON && IDS.length === ALL.length) {
    const pf = (id, lv, b) => pageFaults(id, lv, b, newT());
    const pg = (id, lv, s = 1) => buildPage(types[id], lv, s);
    const seek = (id, lv, re) => { for (let s = 1; s <= 80; s++) { const b = pg(id, lv, s); if (re.test(b.html)) return b; } return null; };
    const pick$ = (html, re) => { const $ = cheerio.load(html, null, false); const it = $('[data-c3-item]').filter((j, e) => re.test($(e).attr('data-lc-calc') || $(e).find('[data-lc-calc]').attr('data-lc-calc') || '')).first(); return [$, it]; };
    const moveRight = (html, re) => { const [$, it] = pick$(html, re); const os = it.find('[data-c3-opt]'); const r = os.filter((j, o) => $(o).attr('data-c3-right') === '1').first(); const w = os.filter((j, o) => $(o).attr('data-c3-right') !== '1').first(); r.attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); return $.html(); };
    const setKey = (html, re, fn) => { const [$, it] = pick$(html, re); it.attr('data-c3-key', fn(it.attr('data-c3-key'))); return $.html(); };
    const spoilX = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    const GC = /the gate computes/;
    const cases = [
      ['K-793', 1, /jn:/, 'PJ a yes/no answer flipped', (b) => ({ ...b, html: moveRight(b.html, /^jn:/) }), /the gate computes|the stamp says/],
      ['K-791', 1, /songgap:/, 'PS a wrong missing picture', (b) => ({ ...b, html: moveRight(b.html, /^songgap:/) }), GC],
      ['K-792', 1, /more:/, 'PM a chain drawn one strip longer', (b) => ({ ...b, html: b.html.replace(/data-lc-count="(\d+)"/, (m, n) => `data-lc-count="${Number(n) + 5}"`) }), /the drawing shows/],
      ['K-792', 2, /count:/, 'PC a dot card one off', (b) => ({ ...b, html: moveRight(b.html, /^count:\d/) }), /gate computes|dot card/],
      ['K-794', 2, /cross:/, 'PX the treasure under another thing', (b) => ({ ...b, html: moveRight(b.html, /^cross:/) }), GC],
      ['K-796', 2, /heavy:/, 'PH the balance tipped the other way', (b) => ({ ...b, html: b.html.replace(/data-lc-heavy="(left|right)"/, (m, s) => `data-lc-heavy="${s === 'left' ? 'right' : 'left'}"`) }), /the balance tips/],
      ['G1-967', 1, /count:[a-z]/, 'PW a word counted one too many', (b) => ({ ...b, html: setKey(b.html, /^count:[a-z]/, (k) => String(Number(k) + 1)) }), GC],
      ['G1-968', 2, /gap:/, 'PG a wrong word in the gap', (b) => ({ ...b, html: moveRight(b.html, /^gap:/) }), GC],
      ['G1-969', 2, /feel:/, 'PF a wrong feeling', (b) => ({ ...b, html: moveRight(b.html, /^feel:/) }), GC],
      ['G2-916', 1, /sort:LEARN/, 'PL a sentence in the wrong column', (b) => ({ ...b, html: moveRight(b.html, /^sort:LEARN/) }), GC],
      ['G2-917', 1, /plandays/, 'PD a practice day ticked more', (b) => ({ ...b, html: b.html.replace('data-lc-day="0"', 'data-lc-day="1"') }), GC],
      ['G2-917', 3, /fewer/, 'PD2 a copied word mistake hidden', (b) => ({ ...b, html: b.html.replace(/data-lc-copy="([^|"]+)\|(?!\1")[^"]+"/, 'data-lc-copy="$1|$1"') }), GC],
      ['G2-918', 2, /story:/, 'PT the story given back its missing part', (b) => { const st = D2.STORIES.find((x) => b.html.includes(x.wer)); return { ...b, html: b.html.replace(/(data-lc-missing="[a-z]+"[^>]*>)/, `$1<span data-lc-sent="9">${st.wo} ${st.ende} ${st.rede[0]}</span>`) }; }, /exactly one part/],
      ['G2-919', 1, /fair/, 'PR a fair copy keeping the wrong word', (b) => ({ ...b, html: moveRight(b.html, /^fair$/) }), GC],
      ['G2-920', 2, /strat:/, 'PS2 a strategy swapped', (b) => ({ ...b, html: moveRight(b.html, /^strat:/) }), GC],
      ['G2-923', 1, /unclear:/, 'PU an explained word sent to «ich frage nach»', (b) => ({ ...b, html: moveRight(b.html, /^unclear:/) }), GC],
      ['G2-924', 1, /new:/, 'PN a known fact marked new', (b) => ({ ...b, html: moveRight(b.html, /^new:/) }), GC],
      ['G2-927', 1, /howto:/, 'PO the cards already in order', (b) => { const $ = cheerio.load(b.html, null, false); $('[data-lc-howto]').first().find('[data-lc-calc^="howto:"]').each((j, e) => { $(e).attr('data-c3-key', String(j + 1)); }); $('[data-lc-howto]').first().attr('data-lc-ks', $('[data-lc-howto]').first().find('[data-lc-calc^="howto:"]').map((j, e) => $(e).attr('data-lc-calc').split('|')[1]).get().join(',')); return { ...b, html: $.html() }; }, /already stand in order/],
      ['G2-928', 1, /listen:/, 'PL2 another child’s activity marked right', (b) => ({ ...b, html: moveRight(b.html, /^listen:/) }), GC],
      ['G2-929', 2, /hw:/, 'PW2 a handwriting sample with another fault', (b) => ({ ...b, html: b.html.replace(/data-lc-hw="(size|slant)"/, (m, s) => `data-lc-hw="${s === 'size' ? 'gap' : 'line'}"`).replace(/data-lc-hw="(gap|line)"(?![^]*data-lc-hw="(size|slant)")/, (m, s) => m) }), /the sample shows|gate computes/],
      ['G2-930', 2, /mark:/, 'PV a whisper read loudly', (b) => ({ ...b, html: moveRight(b.html, /^mark:/) }), GC],
      ['G2-931', 2, /move:/, 'PG2 a moved sentence that breaks a group', (b) => ({ ...b, html: moveRight(b.html, /^move:/) }), GC],
      ['G3-433', 2, /cue:/, 'PQ a pause mark inside a word group', (b) => ({ ...b, html: moveRight(b.html, /^cue:/) }), GC],
      ['G3-434', 1, /sol:miss/, 'PZ a solution not missing the noun', (b) => ({ ...b, html: moveRight(b.html, /^sol:miss/) }), GC],
      ['G3-437', 2, /puz:/, 'PP a puzzle with two solutions', (b) => ({ ...b, html: b.html.replace(/(data-lc-puzzle="[^"]*clues&quot;:\[)[^\]]*\](,)?/, '$1') }), /solutions|could not read/],
      ['G3-437', 3, /puz:/, 'PP2 the wrong owner', (b) => ({ ...b, html: moveRight(b.html, /^puz:/) }), GC],
      ['G3-439', 3, /sum/, 'PT2 a tally drawn one short', (b) => ({ ...b, html: b.html.replace(/data-lc-tally="(\d+)"/, (m, n) => `data-lc-tally="${Number(n) - 1}"`) }), /gate computes|tie/],
      ['G3-440', 1, /len:/, 'PL3 a lengthening letter swapped', (b) => ({ ...b, html: moveRight(b.html, /^len:/) }), GC],
      ['G3-441', 2, /fuge:/, 'PF2 a wrong linking letter', (b) => ({ ...b, html: moveRight(b.html, /^fuge:/) }), GC],
      ['G3-442', 2, /odd:/, 'PO2 a member marked as the odd one', (b) => ({ ...b, html: moveRight(b.html, /^odd:/) }), GC],
      ['G3-443', 2, /punct:/, 'PP3 a question with a full stop', (b) => ({ ...b, html: moveRight(b.html, /^punct:/) }), GC],
      ['G3-260', 2, /sign:/, 'PS3 a wrong sign of the word class', (b) => ({ ...b, html: moveRight(b.html, /^sign:/) }), GC],
      ['G3-264', 2, /hit:/, 'PH2 the advert marked right', (b) => ({ ...b, html: moveRight(b.html, /^hit:/) }), GC],
      ['G3-266', 1, /panel:/, 'PC2 the panels numbered wrong', (b) => ({ ...b, html: setKey(b.html, /^panel:/, (k) => String(Number(k) === 1 ? 2 : 1)) }), /gate computes|not numbered/],
      ['G3-267', 2, /wpm/, 'PW3 the stop mark moved', (b) => ({ ...b, html: b.html.replace(/data-lc-stop="(\d+)"/, (m, n) => `data-lc-stop="${Number(n) + 1}"`) }), GC],
      ['G3-267', 3, /gain/, 'PW4 a passport column changed', (b) => ({ ...b, html: b.html.replace(/data-lc-columns="(\d+),/, (m, n) => `data-lc-columns="${Number(n) - 3},`) }), GC],
      ['G3-269', 1, /shelf:/, 'PB a book sent to the wrong shelf', (b) => ({ ...b, html: moveRight(b.html, /^shelf:/) }), GC],
      ['G3-269', 3, /between:/, 'PB2 the wrong gap on the shelf', (b) => ({ ...b, html: moveRight(b.html, /^between:/) }), GC],
      ['G3-435', 3, /diary:/, 'PY diary cards out of date order', (b) => ({ ...b, html: setKey(setKey(b.html, /^diary:0/, () => '2'), /^diary:1/, () => '1') }), /gate computes|do not rise/],
    ];
    for (const [id, lv, re, name, spoil, wantRe] of cases) {
      let lvl = lv, b = seek(id, lvl, re); if (!b) for (const l of [1, 2, 3]) { b = seek(id, l, re); if (b) { lvl = l; break; } }
      if (!b) { ok(false, `${name}: no page of ${id} with ${re}`); continue; }
      clean(`${name} (control ${id} L${lvl})`, pf(id, lvl, b));
      judge(name, pf(id, lvl, spoil(b)), wantRe);
    }
    const bk = pg('K-793', 1), b2 = pg('G2-920', 1), b3 = pg('G3-261', 2);
    judge('PX1 a numeral on a Kita page', pf('K-793', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' 3 $1') }), /numeral or calculation sign/);
    judge('PX2 a word option on a Kita page', pf('K-793', 1, { ...bk, html: bk.html.replace(/(<[a-z]+[^>]*data-c3-item[^>]*>)/, '$1<span data-c3-opt="Haus">Haus</span>') }), /reading demanded/);
    judge('PX3 an English word', pf('G2-920', 1, { ...b2, html: b2.html.replace(/(<\/div>)/, ' Circle the word $1') }), /English word/);
    judge('PX4 an internal code on the Lösung', pf('G2-920', 1, { ...b2, extra: spoilX(b2, (h) => h.replace('Lösung', 'Lösung sort:LEARN:x')) }), /internal code/);
    judge('PX5 a teacher page that says du', pf('G3-261', 2, { ...b3, extra: spoilX(b3, (h) => h.replace('Lösung', 'Hilf dir selbst. Lösung')) }), /teacher page says «du»|says «dir»/);
    judge('PX6 two right options', pf('G3-261', 2, { ...b3, html: b3.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /2 right options/);
    judge('PX7 no teacher page', pf('G3-261', 2, { ...b3, extra: [] }), /no teacher page/);
    judge('PX8 an item under the wrong task', pf('G3-261', 2, { ...b3, html: b3.html.replace(/data-c3-item="2a"/, 'data-c3-item="1z"') }), /stands under task/);
    { const $d = cheerio.load(b3.html, null, false); const c = $d('[data-c3-item]').first().closest('.l2-card'); c.after($d.html(c)); judge('PX9 the same task twice', pf('G3-261', 2, { ...b3, html: $d.html() }), /the same task twice/); }
    { const bl = pg('G3-437', 3); clean('PX10 control G3-437 L3', pf('G3-437', 3, bl)); judge('PX10 level 3 without its puzzle', pf('G3-437', 3, { ...bl, html: bl.html.replace(/data-lc-calc="puz:/g, 'data-lc-calc="puzx:') }), /does not do what it promises|has no rule/); }
    judge('PX11 a stamp the gate has no rule for', pf('G3-261', 2, { ...b3, html: b3.html.replace(/data-lc-calc="vf:/, 'data-lc-calc="zz:') }), /has no rule/);
    { const bs = pg('G2-916', 1); judge('PX12 a drawing slot left on a page', pf('G2-916', 1, { ...bs, html: bs.html.replace(/(<\/div>)/, '<div class="s1-slot" data-s1-slot="kartei">Zeichnung folgt</div>$1') }), /a drawing slot/); judge('PX13 straight quotes', pf('G2-916', 1, { ...bs, html: bs.html.replace(/(<\/div>)/, ' "Hallo" $1') }), /another quotation mark/); }
    // fault classes of the C4 review (2026-12-17): each with a clean control and a poison
    clean('PF0 the banks (time words, sentence types, fable speakers, signal words, explanations, counting pictures)', bankFixFaults(DK, D2, D3));
    { const cp = (o) => JSON.parse(JSON.stringify(o)); const B3 = Object.assign({}, D3, { VFORMS: D3.VFORMS.concat([['Gerade ___ der Bus um die Ecke.', 'fährt', ['fuhr'], 1]]) });
      judge('PF1 a second right answer: «gerade» as present', bankFixFaults(DK, D2, B3), /ambiguous time word/);
      judge('PF2 a second right answer: an exclamation that reads as a question', bankFixFaults(DK, D2, Object.assign({}, D3, { STYPES: D3.STYPES.concat([['Oh, ist das ein schöner Regenbogen', 2, '!']]) })), /reads as a question/);
      const FB = cp(D3.FABLES); FB[0].panels[0][2] = 'Mmh, was für ein feiner Käse!'; judge('PF3 a second right answer: a bubble the text does not give', bankFixFaults(DK, D2, Object.assign({}, D3, { FABLES: FB })), /speaker of/);
      const FB2 = cp(D3.FABLES); FB2[1].text = FB2[1].text.replace('Doch die Ameise antwortet:', 'Doch sie antwortet:'); judge('PF4 a second right answer: a bubble led in by «sie» only', bankFixFaults(DK, D2, Object.assign({}, D3, { FABLES: FB2 })), /speaker of/);
      judge('PF5 a signal word in every row of a column', bankFixFaults(DK, Object.assign({}, D2, { LEARN: D2.LEARN.map((r) => (r[1] === 0 && !/schon/.test(r[0]) ? [r[0].replace(/^Ich (\w+)/, 'Ich $1 schon'), 0] : r)) }), D3), /carry the signal word/);
      const U = cp(D2.UNCLEAR); U[1].s = U[1].s.replace('Laich, also', 'Laich: Das sind'); judge('PF6 an explanation only after a colon', bankFixFaults(DK, Object.assign({}, D2, { UNCLEAR: U }), D3), /after a colon/);
      judge('PF19 two situations with one picture', bankFixFaults(Object.assign({}, DK, { ASK: DK.ASK.map((x, i) => (i === 1 ? { ...x, fig: DK.ASK[0].fig } : x)) }), D2, D3), /share the picture/);
      judge('PF7 a counting picture of three eggs', bankFixFaults(Object.assign({}, DK, { INGR: DK.INGR.map((x) => (x[1] === 'Eier' ? ['At the Supermarket/egg', 'Eier'] : x)) }), D2, D3), /not known to show one thing/); }
    judge('PF8 every LEARN row signalled on a page', [signalFault('LEARN', ['Ich lese schon ganze Sätze ohne Hilfe.', 'Lange Wörter lese ich noch langsam.', 'Die Wörterkartei hat mir beim Üben geholfen.'])].filter(Boolean), /signal word/);
    clean('PF8 control a page with an unsignalled row', [signalFault('LEARN', ['Ich lese schon ganze Sätze ohne Hilfe.', 'Ich verwechsle oft b und d.', 'Die Wörterkartei hat mir beim Üben geholfen.'])].filter(Boolean));
    { const b = pg('K-793', 2); clean('PF9 control K-793 L2 (ticks and crosses)', pf('K-793', 2, b));
      judge('PF9 yes/no shown as faces', pf('K-793', 2, { ...b, html: b.html.replace('data-c3-icon="haken"', 'data-c3-icon="face-happy"') }), /shown as a face/);
      let k = 0; judge('PF10 yes/no answers in one block', pf('K-793', 2, { ...b, html: b.html.replace(/data-c3-key="(ja|nein)" data-lc-calc="jn:/g, () => 'data-c3-key="' + (k++ < 3 ? 'ja' : 'nein') + '" data-lc-calc="jn:') }), /one block/); }
    { const b = pg('G3-261', 2); clean('PF11 control G3-261 L2', pf('G3-261', 2, b)); judge('PF11 tick-all answers all at one end', pf('G3-261', 2, { ...b, html: b.html.replace(/data-c3-key="[01]+" data-c3-multi/, 'data-c3-key="0001111" data-c3-multi') }), /all in one block/); }
    { const b = seek('K-796', 1, /bakery\/egg/); if (!b) ok(false, 'PF12: no K-796 page with an egg'); else { clean('PF12 control K-796 L1', pf('K-796', 1, b)); judge('PF12 a counting picture of three eggs on a page', pf('K-796', 1, { ...b, html: b.html.replace(/bakery\/egg/g, 'At the Supermarket/egg') }), /not known to show one thing/); } }
    { const b = pg('G3-439', 2); clean('PF13 control G3-439 L2', pf('G3-439', 2, b)); judge('PF13 a survey of more children than a class', pf('G3-439', 2, { ...b, html: b.html.replace(/data-lc-tally="\d+"/g, 'data-lc-tally="9"') }), /at most 28/); }
    { const b = pg('G1-970', 2); clean('PF14 control G1-970 L2', pf('G1-970', 2, b)); judge('PF14 a full stop after «…!“»', pf('G1-970', 2, { ...b, extra: spoilX(b, (h) => h.replace('Lösung', 'Auf dem Schild steht: „Halt!“. Lösung')) }), /full stop after a closed quote/); }
    { const b = seek('G3-435', 3, /\d+\. Oktober/); if (b) { clean('PF15 control G3-435 L3', pf('G3-435', 3, b)); judge('PF15 a diary date on 3 October', pf('G3-435', 3, { ...b, html: b.html.replace(/\d+\. Oktober/, '3. Oktober') }), /school-free day/); } else ok(false, 'PF15: no G3-435 page in October'); }
    { const b = pg('G1-967', 3); clean('PF16 control G1-967 L3', pf('G1-967', 3, b)); const short = DK.FLASH_TEXTS[0].join(' '); judge('PF16 level 3 reads a level-1 text', pf('G1-967', 3, { ...b, html: b.html.replace(/(<div data-lc-text="1">)[\s\S]*?(<\/div><\/div>)/, '$1<div>' + short + '$2') }), /does not do what it promises/); }
    { const b = pg('G2-919', 3); clean('PF17 control G2-919 L3', pf('G2-919', 3, b)); judge('PF17 level 3 with one correction per sentence', pf('G2-919', 3, { ...b, html: b.html.replace(/data-lc-marked="[^"]*"/, 'data-lc-marked="Der {hunt|Hund} bellt [laut]."') }), /does not do what it promises/); }
    { const b = pg('G3-442', 2); clean('PF18 control G3-442 L2', pf('G3-442', 2, b)); judge('PF18 an odd word from a far group', pf('G3-442', 2, { ...b, html: b.html.replace(/data-lc-calc="odd:[^"]*"/, 'data-lc-calc="odd:Apfel,Birne,Kirsche,Hammer"') }), /far group/); }
    // fault classes of the C2 reviews: a second right order (steps that may swap), a teacher page naming what is not there
    clean('PR0 every HOWTO of the bank in its one order', D2.HOWTO.flatMap((h) => orderSwapFaults(h.s.map((x) => x[0]), h.t)).concat(orderSwapFaults(D2.COPY_STEPS, 'copy'), orderSwapFaults(D3.BREATH, 'breath')));
    judge('PR1 two adding steps that may swap', orderSwapFaults(['Ich gieße Milch in die Tasse.', 'Ich gebe Kakaopulver dazu.'], 'PR1'), /may swap/);
    judge('PE1 an exerciseType the taxonomy does not know', [exTypeFault('K-789', { exerciseType: 'medien-und-ich' })].filter(Boolean), /is not in topics-taxonomy/);
    clean('PE0 the 50 exerciseTypes', Object.entries(types).map(([id, t]) => exTypeFault(id, t)).filter(Boolean));
    judge('PM1 a meta description that cannot fit', [metaFault('G3-260', { skillSentence: { de: { full: 'x', short: 'y' } } }, { title: 'Quatschwörter', instruction: 'Kreise ein.' })].filter(Boolean), /no meta description fits/);
    clean('PM0 the 50 meta descriptions', Object.entries(types).map(([id, t]) => metaFault(id, t, resolveStrings(id, 'de', t))).filter(Boolean));
    // the gate's own rules against known answers
    const own = [];
    if (lengthenGap('Der Hun_ bellt.', 'die Hunde') !== 'd' || lengthenGap('Das ist kal_.', 'kälter') !== 't' || lengthenGap('Der Zu_ fährt.', 'die Züge') !== 'g') own.push('lengthening');
    if (solvePuzzle({ kids: ['A', 'B', 'C'], pets: ['x', 'y', 'z'], clues: [['has', 0, 0], ['not', 1, 2]] }).length !== 1 || solvePuzzle({ kids: ['A', 'B', 'C'], pets: ['x', 'y', 'z'], clues: [['has', 0, 0]] }).length !== 2) own.push('logic');
    if (SPEECH_RULE('„Psst“, flüstert Mama.') !== 'leise' || SPEECH_RULE('„Tor!“, schreit Ali.') !== 'laut') own.push('speech verbs');
    clean('PO0 the gate\'s own rules on known answers', own);
    judge('PO1 a known answer the rules contradict', [lengthenGap('Der Kor_ ist voll.', 'die Körbe') === 'p' ? '' : 'rule Korb'].filter(Boolean), /rule Korb/);
    { const T = newT(); T.pos['x|3'] = Array(400).fill(0); judge('PT1 the right option always first', tellFaults('PT', T), /stands at places 1-3 in 100\/0\/0/); const T2 = newT(); T2.pos['x|3'] = Array.from({ length: 400 }, (_, i) => i % 3); clean('PT0 places that vary', tellFaults('PT', T2)); }
    { const T = newT(); T.len['x|3'] = Array(400).fill(1); T.pos['x|3'] = Array.from({ length: 400 }, (_, i) => i % 3); T.sets['x|3'] = new Set(['a', 'b']); judge('PT2 the right option always the longest', tellFaults('PT', T), /is the longest in 100 %/); }
    { const T = newT(); T.vals['x|3'] = Array(400).fill(7); judge('PT3 the answer always 7', tellFaults('PT', T), /is 7 in 100 %/); const T2 = newT(); T2.side['x|3'] = Array(400).fill('max'); judge('PT4 the answer always the largest', tellFaults('PT', T2), /largest option in 100 %/); }
    { const T = newT(); T.pos['x|2'] = Array(400).fill(0); T.sets['x|2'] = new Set(['ja|nein']); judge('PT5 «ja» always right in a fixed pair', tellFaults('PT', T), /ticking «ja»/); }
    { const mk = (sh) => ({ shapes: Array.from({ length: 400 }, (_, i) => sh(i)), raws: Array.from({ length: 400 }, (_, i) => sh(i)), keys: new Set(['a', 'b']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 one pattern on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two items always «ja»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('ja|ja'), keys: new Set(['ja', 'nein']) }, 'PA'), /the same answers \(ja\|ja\)/); }
    const bw = pg('K-789', 2), bo = pg('G3-261', 2);
    clean('PB0 K-789 L2 teacher page', teacherFaults('PB', bw.html, bw.extra));
    judge('PB1 «kein Tablet abgebildet»', teacherFaults('PB', bw.html, spoilX(bw, (h) => h.replace('Was zählt', 'Auf dem Blatt ist kein Tablet abgebildet. Was zählt'))), /says what is not on the page/);
    clean('PC0 G3-261 L2 with its Lösung', teacherFaults('PC', bo.html, bo.extra));
    judge('PC1 closed items, no teacher page', teacherFaults('PC', bo.html, []), /closed items but no «Lösung»/);
    judge('PC3 a writing task with no word on what counts', teacherFaults('PC', bo.html, spoilX(bo, (h) => h.replace(/Was zählt/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'ein Hinweis'))), /no word on what counts/);
    judge('PC4 a Kita page with nothing to read aloud', pf('K-793', 1, { ...bk, extra: spoilX(bk, (h) => h.replace(new RegExp(READ_ALOUD.source, 'g'), '…')) }), /nothing to read aloud/);
  } else if (!NO_POISON) ok(false, 'poisons: run without --only');

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(WG, 'out', 'qa-de-lit-c4'); fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' }); const page = await browser.newPage();
    let rendered = 0;
    const one = async (t, lv, v, base, strs) => {
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { return [`${base}: ${e.message.slice(0, 200)}`]; }
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) try { fs.unlinkSync(path.join(OUTD, fl)); } catch (e) {}
      return [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`);
    };
    try {
      for (const id of Object.keys(types)) for (const lv of [1, 2, 3]) for (const v of [1, 2]) {
        const S = withLevelInstruction(resolveStrings(id, 'de', types[id]), id, lv, 'de');
        const f = await one(types[id], lv, v, `${id}-d${lv}-v${v}`, { title: S.title, instruction: S.instruction, source: 'locale' });
        rendered++; f.slice(0, 3).forEach((x) => ok(false, x)); if (!f.length) pass++;
      }
      console.log(`render: ${rendered} pages (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
      if (!NO_POISON && types['G3-261']) {
        const t = types['G3-261'], S = withLevelInstruction(resolveStrings('G3-261', 'de', t), 'G3-261', 1, 'de'), strs = { title: S.title, instruction: S.instruction, source: 'locale' };
        clean('PR0 the rendered G3-261 L1 page', await one(t, 1, 1, 'poison-clean', strs));
        const tall = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/<\/div>\s*$/, '<div data-dk-box style="height:760px;width:100px;flex-shrink:0;border:1px solid #000"></div></div>') }; } });
        judge('PR1 a box 760 px tall added to the page', await one(tall, 1, 1, 'poison-tall', strs), /stack|below the body|overflow|exceeds/);
        const tiny = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/class="c3-chip"/, 'class="c3-chip" style="font-size:9px"') }; } });
        judge('PR2 a text too small', await one(tiny, 1, 1, 'poison-tiny', strs), /font|small|px/);
        // the drawing poisons on K-789, whose page carries code drawings (the sun)
        const tk = types['K-789'], SK = withLevelInstruction(resolveStrings('K-789', 'de', tk), 'K-789', 2, 'de'), strsK = { title: SK.title, instruction: SK.instruction, source: 'locale' };
        clean('PR5 the rendered K-789 L2 page', await one(tk, 2, 1, 'poison-clean-k', strsK));
        const changed = (b, h) => { if (h === b.bodyHtml) throw new Error('a render poison changed nothing'); return { ...b, bodyHtml: h }; };
        const paint = Object.assign(Object.create(Object.getPrototypeOf(tk)), tk, { build: (...xs) => { const b = tk.build(...xs); return changed(b, b.bodyHtml.replace(/(<svg data-lcs-prim="ns-art"[^>]*>)/, '$1<rect x="0" y="0" width="4" height="4" fill="#12AB34"/>')); } });
        judge('PR3 a drawing painted outside the family palette', await one(paint, 2, 1, 'poison-paint', strsK), /family palette/);
        const wide = Object.assign(Object.create(Object.getPrototypeOf(tk)), tk, { build: (...xs) => { const b = tk.build(...xs); return changed(b, b.bodyHtml.replace(/(<svg data-lcs-prim="ns-art"[^>]*data-c3-icon[^>]*>)/, '$1<rect x="-40" y="0" width="4" height="4" fill="#3A3530"/>')); } });
        judge('PR4 a drawing out of its frame', await one(wide, 2, 1, 'poison-wide', strsK), /out of its frame/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
  }

  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`checks: ${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, SHOW).forEach((x) => console.log('FAIL ' + x));
  process.exit(fails.length ? 1 : 0);
})();

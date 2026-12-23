/**
 * sv-head.js: the Swedish browser title and description of a worksheet page (2026-12-22, native review of the Swedish defect batch).
 * The shared composer glues parts together that are no Swedish sentence ("Gratis utskrivbart arbetsblad: X Lätt Arbetsblad för
 * Årskurs 1. …", "… lätt — Set 2", a theme called "Hem och Natur SV"). Here:
 *   title        X – Tema – Årskurs 1 – lätt nivå, set 2                                             (at most 70 characters)
 *   description  X, tema, lätt nivå, set 2. Arbetsblad för årskurs 1 att skriva ut. <what it trains>.   (120 to 160)
 * Only new and rebuilt pages get it; every other language is composed as before.
 */
'use strict';
// a theme's name on the page: the internal marks of the picture folders (SV, S/V, S&V) are never shown
const NAMES = { thanksgivinng: 'Skördefest', dessert_bw: 'Efterrätter', home_and_nature_bw: 'Hem och natur', travel_and_holiday_bw: 'Resor och semester', objects_bw: 'Saker' };
function themeName(key, raw) {
  if (!key || !raw) return raw || null;
  if (NAMES[key]) return NAMES[key] + (/_bw$/.test(key) ? ', svartvitt' : '');
  if (!/_bw(_\d+)?$/.test(key)) return raw;
  const n = (/_bw_(\d+)$/.exec(key) || [])[1];
  const base = raw.replace(/\s*\(?S\s*[/&]?\s*V\)?/i, '').replace(/\s+\d+$/, '').trim();
  return base + ', svartvitt' + (n ? ' ' + n : '');   // (2026-12-23) always said: a teacher looks for outline pictures
}
/** What a page trains where the sentence of its whole family speaks of something else (native review 2026-12-22). */
const SKILL = {
  'G2-748': 'Kryssa sant eller falskt och det bästa du kan göra.',
  'K-713': 'Öva på att turas om, dela och vänta på sin tur.',
  'K-365': 'Sortera kallt, varmt och hett.',
  'G1-396': 'Ordna ord från svagast till starkast.',
  'G3-726': 'Namnen på ögats och örats delar.',
  'G1-379': 'Läs kartans tecken.',
  'G2-371': 'Norr, söder, öster och väster på kartan.',
  'G1-377': 'Fjärilens livscykel steg för steg.',
  'G2-365': 'Fjärilens livscykel steg för steg.',
  'G1-389': 'Grodans livscykel steg för steg.',
  'G1-390': 'Vad kommer sedan i livet för fjärilen, grodan och nyckelpigan?',
  'K-376': 'Vatten, ljus och jord: vad växten behöver för att växa.',
  'G2-707': 'Skriv k eller ck efter kort och lång vokal.',
  'G1-668': 'Gör en sparplan för något du vill köpa.',
  'G2-698': 'Bygg en näringskedja: vem äter vem?',
  'K-741': 'Hitta titel, författare och illustratör på bokens framsida.',
  // (native review 2026-12-23)
  'G3-216': 'Tränar på att mäta och jämföra pulsen.',
  'G3-422': 'Tränar på att undersöka jämvikt.',
  'G3-215': 'Tränar på skelettets och musklernas namn.',
  'G1-447': 'Tränar på att hitta och rätta fel.',
  'G3-781': 'Tränar på att skriva och redigera på dator.',
  'G2-747': 'Tränar på att läsa resultatet av en omröstning.',
  'G2-710': 'Tränar på att läsa med flyt.',
  'G1-722': 'Tränar på att läsa med flyt.',
  'G1-423': 'Tränar på att följa ett trassligt snöre med blicken.',
  'G1-427': 'Tränar på att räkna sig genom en labyrint.',
  'G2-393': 'Tränar på att räkna sig genom en labyrint.',
  ...Object.fromEntries('G1-420 G1-424 G1-425 K-405 K-406 K-407 K-409 K-410'.split(' ').map((t) => [t, 'Tränar på att hitta vägen genom en labyrint.'])),
};
const NAMED = { 'G1-263': 'Alfabetisk ordning: numrera och skriv av orden', 'G2-319': 'Logikpussel: två ledtrådar, ett svar' };
/** the name of a page as a Swedish title writes it: a capital after ? and !, the letter of the week as a capital, a single word quoted */
function pageName(title, type) {
  let t = String(title || '').trim();
  if (NAMED[type] && /skriv (om|av)|Logikrutnät/.test(t)) return NAMED[type];
  if (type === 'K-390') t = t.replace(/^En mening med (?!ordet )[”"]?([^\s”"]+)[”"]?$/, 'En mening med ordet ”$1”');
  if (type === 'K-317') t = t.replace(/^(Veckans bokstav: )(\p{L})( \p{L})$/u, (m, a, b, c) => a + b.toLocaleUpperCase('sv') + c);
  if (type === 'K-325') t = t.replace(/^(Ord med )(\p{L})(?=:)/u, (m, a, b) => a + b.toLocaleUpperCase('sv'));
  if (type === 'K-326') t = t.replace(/(var hör du )(\p{L})(?=\?)/u, (m, a, b) => a + b.toLocaleUpperCase('sv'));
  if (type === 'K-328') t = t.replace(/^(Börjar ordet på )(\p{L})( eller )(\p{L})(?=\?)/u, (m, a, b, c, d) => a + b.toLocaleUpperCase('sv') + c + d.toLocaleUpperCase('sv'));
  return t.replace(/([!?] )(\p{Ll})(?=\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase('sv'));
}
/** a first step cut out of an instruction says something of its own, or it is left out (« Kryssa. », « Tre uppgifter. ») */
const STUB = /(^|[.!?…] )(?:Lyssna|Räkna|Säg ordet|Orden är långa|Tre uppgifter|Åtta bilder|Ett tal står på varje bit|Fyra kort med fyra olika frågor|Svara på de fem frågorna)\.(?= |$)/g;
const whole = (s) => String(s || '').replace(/(^|[.!?…] )Kryssa\.(?= |$)/g, '$1Kryssa rätt svar.').replace(STUB, '$1').replace(/ {2,}/g, ' ').trim();
const straight = (s) => whole(s).replace(/ — /g, ' – ').replace(/"([^"]*)"/g, '”$1”');
const lc = (s) => s.charAt(0).toLocaleLowerCase('sv') + s.slice(1);
const len = (s) => [...s].length;
const dot = (s) => { const t = String(s || '').trim(); return !t || /[.!?…]$/.test(t) ? t : t + '.'; };
/** o: { title, theme (display name), mode (display name or null), grade, set (number or null), instruction, full, short, own, type (the id of the worksheet type) } */
function svHead(o) {
  const level = !o.mode ? '' : /^(lätt|svår)$/i.test(o.mode) ? o.mode.toLocaleLowerCase('sv') + ' nivå' : lc(o.mode);
  const extra = [level, o.set ? 'set ' + o.set : ''].filter(Boolean).join(', ');
  const T = pageName(o.title, o.type);
  if (o.type && SKILL[o.type] && !o.own) o = { ...o, full: SKILL[o.type], short: SKILL[o.type] };
  const join = (p) => p.filter(Boolean).join(' – ');
  const shortExtra = extra.replace(' nivå', '');
  const title = [join([T, o.theme, o.grade, extra]), join([T, o.theme, o.grade, shortExtra]), join([T, o.theme, extra]), join([T, o.theme, shortExtra])].find((t) => len(t) <= 70) || join([T, o.theme, shortExtra]);
  const tail = [o.theme ? 'tema ' + lc(o.theme) : '', extra].filter(Boolean).join(', ');
  const lead = /[.!?…]$/.test(T) ? T + (tail ? ' ' + tail.charAt(0).toLocaleUpperCase('sv') + tail.slice(1) + '.' : '') : T + (tail ? ', ' + tail : '') + '.';
  const forWhom = o.grade === 'Förskola' ? 'förskolan' : lc(o.grade);   // the preschool is always spoken of in the definite form
  const base = lead + ' Arbetsblad för ' + forWhom + ' att skriva ut.';
  const S = dot(o.short), F = dot(o.full), I = dot(straight(o.instruction)), I1 = I.split(/(?<=[.!?])\s+/)[0] || '';
  const cand = o.own ? [S + ' ' + F, S, F] : [S + ' ' + I, S + ' ' + I1, S, I, I1, F];
  const PDF = ' Ladda ner som pdf.', KEY = ' Ladda ner som pdf. För skolan och hemmet.';
  const fits = (d) => len(d) >= 120 && len(d) <= 160;
  const bases = [base, lead + ' Arbetsblad för ' + forWhom + '.', lead + ' För ' + forWhom + '.'];
  let description = null;
  const pick = (list) => { for (const b of bases) for (const c of list) { const m = c.trim(); if (!m) continue; const d = [b + ' ' + m, b + ' ' + m + PDF, b + ' ' + m + KEY].find(fits); if (d) return d; } return null; };
  // a type with its own short sentence borrows the page's instruction only when its own sentences do not reach the length
  description = pick(cand) || (o.own ? pick([S + ' ' + I, S + ' ' + I1, I]) : null);
  if (!description) description = [base + PDF, base + KEY, lead + ' Arbetsblad.' + PDF].sort((a, b) => Math.abs(140 - len(a)) - Math.abs(140 - len(b)))[0];
  return { title, description };
}
module.exports = { svHead, themeName, pageName, SKILL, whole };

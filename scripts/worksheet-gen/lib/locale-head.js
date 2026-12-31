/**
 * locale-head.js: the French, Dutch, Norwegian, (2026-12-24) Finnish and (2026-12-28) Danish, Italian, Spanish and Portuguese browser title and description of a worksheet page (2026-12-22, after a French
 * teacher's review of the template; the same points hold for Dutch and Norwegian).
 * The shared composer glues parts together that are no sentence in these languages ("Fiche imprimable gratuite : X Facile Fiche
 * d'exercices pour CE1.", "Gratis printbaar X Werkblad voor Kleuters.", "Gratis utskrivbart X Arbeidsark for 1. trinn."). Here:
 *   title        X – thème – CE1 – facile, fiche 12                       the class NEVER falls out, also when the title gets long
 *   description  X (niveau facile, fiche 12). Fiche d’exercices à imprimer pour le CE1. Objectif : <what it trains>.
 *                Corrigé inclus.                                                                                    (120 to 160)
 * Nothing says "free" or "without an account" (2026-12-23): a download needs an account and its number is limited.
 * One voice only: never the child's instruction, never a sentence that says the title again. "Corrigé inclus" only when the file
 * really has its answers. Only new and rebuilt pages get this; Swedish has its own file (sv-head.js), every other language is
 * composed as before.
 */
'use strict';
const L = {
  fr: {
    bw: /\s*\(?N\s*&?\s*B\)?/, inBw: ' en noir et blanc', theme: 'thème : ', keep: /^(Noël|Pâques|Saint|Action de grâce|Halloween)/,
    level: { facile: 'niveau facile', difficile: 'niveau difficile' }, sheet: 'fiche ',
    short: (g) => (g === 'Grande section' ? 'GS' : g), inTitle: (g) => (g === 'Grande section' ? /\bGS\b|grande section/i : new RegExp('\\b' + g + '\\b', 'i')),
    who: (g) => 'pour ' + (/^(CP|CE1|CE2|CM1|CM2)$/.test(g) ? 'le ' + g : g === 'Grande section' ? 'la grande section de maternelle' : /^maternelle$/i.test(g) ? 'la maternelle' : 'la classe de ' + g),
    free: (g) => (/^C[PEM]/.test(g) ? 'Fiche d’exercices à imprimer' : 'Fiche à imprimer'), plain: 'Fiche',
    aim: 'Objectif : ', aimable: /^(?!(?:Entour|Compar|Montr|Mesur|Repèr|Sépar|Prépar|Explor|Décor|Encadr|Ouvr|Découvr|Rencontr|Illustr|Insèr|Tir|Retir|Amélior)e )(?:\p{Lu}\p{Ll}*(?:er|ir|re|oir)|S’\p{Ll}+|Se \p{Ll}+)(?=[ ,.])/u, key: 'Corrigé inclus.', pdf: 'PDF à télécharger.', print: 'PDF à télécharger, prêt à photocopier.', open: 'Pour la classe et pour la maison.',
  },
  nl: {
    bw: /\s*\(?Z\s*[&/]?\s*W\)?/, inBw: ' in zwart-wit', theme: 'thema: ', keep: /^(Kerstmis|Pasen|Valentijnsdag|Thanksgiving|Halloween)/,
    level: { makkelijk: 'makkelijk niveau', moeilijk: 'moeilijk niveau' }, sheet: 'blad ',
    short: (g) => g, inTitle: (g) => new RegExp('\\b' + g + '\\b', 'i'),
    who: (g) => 'voor ' + lc(g),
    free: () => 'Werkblad om te printen', plain: 'Werkblad',
    aim: 'Doel: ', aimable: /^[^:]+$/, key: 'Met antwoorden.', pdf: 'Download de pdf.', print: 'Download de pdf, klaar voor de klas.', open: 'Voor in de klas en om thuis te oefenen.',
  },
  no: {
    bw: /\s*\(?S\s*[&/]?\s*H\)?/, inBw: ' i svart-hvitt', theme: 'tema: ', keep: /^(Thanksgiving)/,
    level: { lett: 'lett nivå', vanskelig: 'vanskelig nivå' }, sheet: 'ark ',
    short: (g) => g, inTitle: (g) => new RegExp(g.replace('.', '\\.'), 'i'),
    who: (g) => 'for ' + (g === 'Barnehage' ? 'barnehagen' : lc(g)),
    free: () => 'Arbeidsark til utskrift', plain: 'Arbeidsark',
    aim: 'Mål: ', aimable: /^[^:]+$/, key: 'Med fasit.', pdf: 'Last ned som PDF.', print: 'Last ned som PDF, klar til kopiering.', open: 'Til bruk på skolen og hjemme.',
  },
  // (2026-12-24) Finnish inflects: the grade stands in a case of its own (1. luokalle, esiopetukseen), a theme name only after "teema: " in its
  // basic form. A goal that begins with a verb ("Vahvistaa laskutaitoa.") is a sentence about the sheet and stays one; a noun phrase follows "Tavoite: "
  fi: {
    bw: /\s*\(?M\s*[&/]?\s*V\)?(?=\s|$)/, inBw: ' mustavalkoisena', theme: 'teema: ', keep: /^(Yhdysvaltain|Thanksgiving)/,
    level: { helppo: 'helppo taso', normaali: 'perustaso', vaikea: 'vaikea taso' }, sheet: 'arkki ',
    short: (g) => g, inTitle: (g) => (/^\d/.test(g) ? new RegExp(g.charAt(0) + '\\.\\s*luok', 'i') : g === 'Esiopetus' ? /esiopetu|esikoulu|eskari/i : /varhaiskasvatu/i),
    who: (g) => (/^\d/.test(g) ? g.replace(/luokka$/, 'luokalle') : g === 'Esiopetus' ? 'esiopetukseen' : 'varhaiskasvatukseen'),
    free: () => 'Tulostettava tehtäväarkki', plain: 'Tehtäväarkki',
    aim: 'Tavoite: ', aimable: /^(?!\p{Lu}\p{Ll}*(?:aa|ää|ee|soi)(?!\p{L})|(?:Lue|Opi|Minä|Lapsi|Oppilas|Kun|Pieni)(?!\p{L}))[^:]+$/u, key: 'Mukana vastaukset.', pdf: 'Lataa PDF.', print: 'Lataa PDF, valmis kopioitavaksi.', open: 'Kouluun ja kotiin.',
  },
  // (2026-12-28) Danish, Italian, Mexican Spanish, Brazilian Portuguese. A goal written as an infinitive ("At læse …", "Leggere …") follows the word for
  // goal; a sentence about the sheet ("Træner …", "Allena …", "Desarrolla …") stays a sentence of its own.
  da: {
    bw: /\s*\(?S\s*[&/]?\s*H\)?(?=\s|$)/, inBw: ' i sort-hvid', theme: 'tema: ', keep: /^(Thanksgiving|Halloween|Valentinsdag)/,
    level: { let: 'let niveau', svær: 'svært niveau' }, sheet: 'ark ',
    short: (g) => g, inTitle: (g) => (/^\d/.test(g) ? new RegExp(g.charAt(0) + '\\.\\s*klasse', 'i') : g === 'Børnehaveklasse' ? /børnehaveklasse|0\.\s*klasse/i : /børnehave(?!klasse)/i),
    who: (g) => 'til ' + (g === 'Børnehaveklasse' ? 'børnehaveklassen' : g === 'Børnehave' ? 'børnehaven' : g),
    free: () => 'Opgaveark til print', plain: 'Opgaveark',
    aim: 'Mål: ', aimable: /^At (?=\p{Ll})[^:]+$/u, key: 'Med facit.', pdf: 'Hent som PDF.', print: 'Hent som PDF, klar til kopiering.', open: 'Til skolen og til hjemmet.',
  },
  it: {
    bw: /\s*\(?B\s*[&/]?\s*N\)?(?=\s|$)/, inBw: ' in bianco e nero', theme: 'tema: ', keep: /^(Natale|Pasqua|Halloween|San |Ringraziamento)/,
    level: { facile: 'livello facile', difficile: 'livello difficile' }, sheet: 'scheda ',
    short: (g) => itGrade(g), inTitle: (g) => ({ 'classe prima': /(classe )?prima (elementare|primaria)|classe prima|(?:\b(?:in|la)|[:,]) prima$/i, 'classe seconda': /classe seconda|seconda (elementare|primaria)|(?:\b(?:in|la)|[:,]) seconda$/i, 'classe terza': /classe terza|terza (elementare|primaria)|(?:\b(?:in|la)|[:,]) terza$/i }[itGrade(g)] || /infanzia|prescolar/i),
    who: (g) => 'per ' + ({ '5 anni': 'l’ultimo anno della scuola dell’infanzia', infanzia: 'la scuola dell’infanzia' }[itGrade(g)] || 'la ' + itGrade(g) + ' della primaria'),
    free: () => 'Scheda didattica da stampare', plain: 'Scheda didattica',
    aim: 'Obiettivo: ', aimable: /^\p{Lu}\p{Ll}*(?:are|ere|ire|rre|rsi)(?=[ ,.])[^:]+$/u, key: 'Con le soluzioni.', pdf: 'PDF da scaricare.', print: 'PDF da scaricare, pronto da fotocopiare.', open: 'Per la classe e per casa.',
  },
  es: {
    bw: /\s*\(?B\s*[&/]?\s*N\)?(?=\s|$)/, inBw: ' en blanco y negro', theme: 'tema: ', keep: /^(Navidad|Pascua|Halloween|San |Acción de Gracias|Día )/,
    level: { fácil: 'nivel fácil', difícil: 'nivel difícil' }, sheet: 'hoja ',
    short: (g) => esGrade(g), inTitle: (g) => ({ 'primer grado': /primer grado|1\.?[º°] /i, 'segundo grado': /segundo grado|2\.?[º°] /i, 'tercer grado': /tercer grado|3\.?[º°] de primaria/i }[esGrade(g)] || /preescolar|k[ií]nder/i),
    who: (g) => 'para ' + ({ '3° de preescolar': 'tercero de preescolar', preescolar: 'preescolar' }[esGrade(g)] || esGrade(g) + ' de primaria'),
    free: () => 'Hoja de trabajo para imprimir', plain: 'Hoja de trabajo',
    aim: 'Objetivo: ', aimable: /^(?!Primer )\p{Lu}\p{Ll}*(?:ar|er|ir|ír)(?:se)?(?=[ ,.])[^:]+$/u, key: 'Incluye respuestas.', pdf: 'PDF para descargar.', print: 'PDF para descargar, listo para fotocopiar.', open: 'Para el salón y para la casa.',
  },
  pt: {
    bw: /\s*\(?P\s*[&/]?\s*B\)?(?=\s|$)/, inBw: ' em preto e branco', theme: 'tema: ', keep: /^(Natal|Páscoa|Halloween|São |Ação de Graças|Dia )/,
    level: { fácil: 'nível fácil', difícil: 'nível difícil' }, sheet: 'folha ',
    short: (g) => (/^\d/.test(g) ? g : lc(g)), inTitle: (g) => (/^\d/.test(g) ? new RegExp(g.charAt(0) + 'º\\s*ano', 'i') : g === 'Pré-escola' ? /pré-escola|educação infantil/i : /educação infantil/i),
    who: (g) => 'para ' + (/^\d/.test(g) ? 'o ' + g : 'a ' + lc(g)),
    free: () => 'Atividade para imprimir', plain: 'Atividade',
    aim: 'Objetivo: ', aimable: /^\p{Lu}\p{Ll}*(?:ar|er|ir|or)(?:-se)?(?=[ ,.])[^:]+$/u, key: 'Com gabarito.', pdf: 'Baixe em PDF.', print: 'Baixe em PDF, pronto para copiar.', open: 'Para a sala de aula e para casa.',
  },
};
/** the class as teachers write it: "Prima elementare" → "classe prima", "1.º de primaria" → "primer grado"; the last year before school by its own name */
function itGrade(g) { return { 'Prima elementare': 'classe prima', 'Seconda elementare': 'classe seconda', 'Terza elementare': 'classe terza', Prescolare: '5 anni', 'Scuola dell\'infanzia': 'infanzia' }[g] || g; }
function esGrade(g) { return { '1.º de primaria': 'primer grado', '2.º de primaria': 'segundo grado', '3.º de primaria': 'tercer grado', 'Kínder': '3° de preescolar', Preescolar: 'preescolar' }[g] || g; }
/** the words with which the teacher page of a file calls its answers: the description may promise them only when one is there */
const KEY_WORD = { fr: />\s*(?:Le )?Corrigé/i, nl: />\s*(?:De )?(?:Antwoorden|Oplossing)/i, no: />\s*(?:Fasit|Svar)\b/i, fi: />\s*(?:Vastaukset|Vastausavain|Ratkaisut)\b/i,
  da: />\s*(?:Facit|Svar|Løsning(?:er)?)(?!\p{L})/iu, it: />\s*(?:Le )?(?:Soluzion[ei]|Risposte)\b/i, es: />\s*(?:Las )?(?:Respuestas|Soluciones|Clave de respuestas)\b/i, pt: />\s*(?:Gabarito|Respostas)\b/i };
const hasKey = (locale, html) => !!(KEY_WORD[locale] && html && KEY_WORD[locale].test(html));
const lc = (s) => (/^\p{Lu}(?:\p{Lu}|\d)/u.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));   // CP, CE1 keep their capitals
const len = (s) => [...s].length;
const dot = (s) => { const t = String(s || '').trim(); return !t || /[.!?…]$/.test(t) ? t : t + '.'; };
const curly = (s) => String(s || '').replace(/(\p{L}|\d)'(?=\p{L}|\d|\s|$)/gu, '$1’');
/** a black-and-white picture folder says so in words, never with the mark of the folder (NB, ZW, S/H) */
function themeName(locale, key, raw) {
  if (locale === 'nl' && key === 'birds_2' && raw) return 'Meer vogels';   // the number of a picture folder says nothing to a teacher
  if (locale === 'fi' && raw && key === 'around_the_house') return 'Kotona';   // "Kodin ympärillä" is around the outside of a house
  if (locale === 'fi' && raw && key === 'birds_2') return 'Linnut (2)';
  if (locale === 'fr' && raw) raw = raw.replace(/ et (Nature|Vacances)(?=\s|$)/, (m, w) => ' et ' + w.toLowerCase());   // « voyages et vacances »: no capital inside a French name
  if (locale === 'fi' && raw) raw = raw.replace(/ ja (Luonto|Loma)(?=\s|$)/, (m, w) => ' ja ' + w.toLowerCase());   // "Koti ja luonto": no capital inside a Finnish name
  if (!raw || !key || !L[locale] || !/_bw(_\d+)?$/.test(key)) return raw || null;
  const n = (/_bw_(\d+)$/.exec(key) || [])[1];
  return raw.replace(L[locale].bw, '').replace(/\s+\d+$/, '').trim() + L[locale].inBw + (n ? ' (' + n + ')' : '');
}
/** true when the goal says no more than the title: most of its longer words stand there already (compared by their first letters) */
function repeats(goal, title) {
  const w = (s) => (s.toLowerCase().match(/\p{L}{4,}/gu) || []).map((x) => x.slice(0, 5));
  const t = new Set(w(title)), g = w(goal);
  return g.length > 0 && g.filter((x) => t.has(x)).length / g.length >= 0.7;
}
/** o: { locale, title, theme, mode (display name or null), grade, set (number or null), full, short, own, keyed } */
const cutAt = (t, i) => (/[?!]/.test(t[i]) ? t.slice(0, i + 1) : t.slice(0, i)).trim();
/** (2026-12-22, 14 refused pages of G3-057) a page name may lose its last part only when what is left names ONE page of the language: no other
 *  type begins the same way, and the part that goes holds no filled-in word ("Pluriels et féminins difficiles : {UNIT}"). */
const FIRST = {};
function only(loc, c) {
  if (!FIRST[loc]) {
    const m = FIRST[loc] = new Map(); const all = require('../i18n/strings.' + loc + '.json');
    for (const id of Object.keys(all)) { const t = all[id] && all[id].title && curly(String(all[id].title)).trim(); if (!t) continue;
      const seen = new Set([t]); for (let i = t.length - 1; i > 12; i--) if (/[:,?!(–]/.test(t[i])) { const p = cutAt(t, i); seen.add(p); if (/\{/.test(t.slice(p.length))) m.set(p, 99); }
      for (const p of seen) m.set(p, (m.get(p) || 0) + 1); }
  }
  return FIRST[loc].get(c) === 1;
}
function localeHead(o) {
  const W = L[o.locale]; const T = curly(o.title).trim(); const m = o.mode ? lc(curly(o.mode)) : '';
  const sheet = o.set ? W.sheet + o.set : ''; const list = (a) => a.filter(Boolean).join(', '); const join = (p) => p.filter(Boolean).join(' – ');
  const theme = curly(o.theme), grade = W.inTitle(o.grade).test(T) ? '' : W.short(o.grade);
  const long = list([W.level[m] || m, sheet]), brief = list([m, sheet]);
  // too long: first the word "niveau" goes, then the level (the sheet number still tells the pages apart), then the last part of the
  // page name (behind its colon, comma or first question mark); the class stays
  const cuts = []; for (let i = T.length - 1; i > 12; i--) if ((/[:,?!(]/.test(T[i]) || (T[i] === '–')) && !(o.locale === 'fi' && /[:,–]/.test(T[i]) && /\S/.test(T[i + 1] || ''))) { const c = cutAt(T, i); if (!/-$/.test(c) && only(o.locale, c)) cuts.push(c); }
  const tries = [[T, long], [T, brief], ...(sheet ? [[T, sheet]] : []), ...cuts.flatMap((c) => [[c, brief], ...(sheet ? [[c, sheet]] : [])])];
  // (2026-12-22, G2-250 fr) the easy and the hard ladder of a page can carry the same sheet numbers as the middle one: the level stays while the title is at most 80
  const all70 = tries.map(([t, x]) => join([t, theme, grade, x])); const withLevel = join([T, theme, grade, brief]);
  const title = (m && len(withLevel) <= 80 ? all70.slice(0, 2).find((t) => len(t) <= 70) || withLevel : all70.find((t) => len(t) <= 70)) || withLevel;
  const inside = list([theme ? W.theme + (W.keep.test(theme) ? theme : lc(theme)) : '', long]);
  const lead = T.replace(/(?<![.!?…])\.$/, '') + (inside ? ' (' + inside + ').' : /[.!?…]$/.test(T) ? '' : '.');
  const who = ' ' + W.who(o.grade) + '.';
  // the goal: a type's own sentence; the general sentence of a family only as a last filler (it can be untrue for an unlike page)
  const goalOf = (s) => { const t = curly(dot(s)); return !t || repeats(t, T) ? '' : W.aimable.test(t) ? W.aim + lc(t) : t; };
  const S = goalOf(o.short), F = goalOf(o.full);
  const goals = o.own ? [S, F, ''] : ['', S];
  const key = o.keyed ? W.key : '';
  const fits = (d) => len(d) >= 120 && len(d) <= 160; const say = (a) => a.filter(Boolean).join(' ');
  const all = [];
  for (const g of goals) for (const b of [lead + ' ' + W.free(o.grade) + who, lead + ' ' + W.plain + who]) for (const end of [[key], [key, W.pdf], [key, W.print], [key, W.print, W.open], [W.pdf], [W.pdf, W.open], []]) all.push(say([b, g, ...end]));
  // with its goal first; a page that has one shows it even when the text gets a little shorter or longer than the ideal
  const near = (a) => a.sort((x, y) => Math.abs(140 - len(x)) - Math.abs(140 - len(y)))[0];
  const description = all.find(fits) || near(all.slice());
  if (/[{}]/.test(title + description)) throw new Error('locale-head: an empty name in the title or description: ' + title);
  return { title, description };
}
module.exports = { localeHead, themeName, hasKey, only, LOCALES: Object.keys(L) };

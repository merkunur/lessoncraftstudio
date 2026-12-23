/**
 * _fr-world-2-rules.js: the rules that came out of the native review of batch fr-world-2 (2026-12-22), one for each class of fault.
 * regles(p, title) reads a page (qa/_fr-world-2-read.js) and gives back the faults. Each rule has its poison in _fr-world-2-poison.js.
 *   A  no { } on a page or in the title of the page for the teacher
 *   B  the right side of a matching exercise never starts with il, elle, son, sa, ce...: the gender would give the match away
 *   C  a true and a false statement of one exercise are not each other's contrary
 *   D  no « ne ... pas » in a true-or-false statement
 *   E  what the child says of itself stands in both genders
 *   F  the far past is told in a past tense
 *   H  the letters a, b stand twice on a page only when the exercises have numbers
 *   I  the key has no empty answer
 *   J  a card that has two right boxes stays off the page
 *   K  a question does not hold its own answer
 *   L  the key of a table of two people names both
 *   M  on a map of the zones the point and the letter lie in the zone of the place; the Allier reaches the Loire; the blue of a
 *      flag is at the pole
 * (G, a text stays inside its box, is measured on the rendered page: verify-fr-world-2.js, BOXES)
 */
'use strict';
const { norm, low, PICS } = require('./_fr-world-2-read.js');
const PRON = /^(Il|Elle|Ils|Elles|Son|Sa|Ses|Ce|Cet|Cette)\b(?! (fait (?:très |toujours |souvent |plus |encore )?(?:chaud|froid|nuit|jour|doux|frais|beau)|gèle|y a|n’y a|pleut|neige|faut)\b)/;
const VIDE = new Set('dans pour avec sans leur leurs elle elles sont est tout tous toute toutes cette plus aussi très peut peuvent faut être avoir fait faire quand comme chaque même deux trois une des les ses son nos nous vous ils entre sous vers chez plusieurs toujours souvent'.split(' '));
const mots = (s) => [...new Set((low(s).match(/[\p{L}]{4,}/gu) || []).filter((w) => !VIDE.has(w)).map((w) => w.slice(0, 5)))];
/** pairs with the same words that were read and are no contraries: each can be judged without the other */
const LUS = [['Je brosse aussi les dents du fond.', 'Je prête ma brosse à dents à un camarade.'], ['Je brosse mes dents deux minutes.', 'Je prête ma brosse à dents à un camarade.'], ['Le renard laisse la marque de ses griffes.', 'Le chat laisse la marque de ses griffes.'], ['Un glaçon fondu devient de l’eau.', 'Le glaçon sur la table a fondu en premier.'], ['Chaque enfant grandit à son rythme.', 'Un pied d’enfant grandit de dix centimètres par an.'], ['Au jour 10, on voit des feuilles vertes.', 'Au jour 10, on voit une fleur.'], ['Au jour 10, on voit des feuilles vertes.', 'Au jour 5, la plantule a deux grandes feuilles vertes.'], ['Le drapeau français a trois couleurs.', 'Le drapeau français a une étoile.']];
const GENRE = 'curieux|joyeux|surpris|seul|content|fier|inquiet|fatigué|assis|prêt|concentré|attentif|sûr|perdu|blessé|respecté|soigné|né|étonné|triste et seul|patient|courageux|heureux|déçu|mouché|agité|protégé|distrait|descendu|(?:plus )?mon ami';
const SEUL = new RegExp(`(?:\\b(?:je|tu)(?: ne)? (?:me sens|te sens|suis|es|seras|serai|serais|reste)|être|me suis|m’être|s’être|rester|(?:m|t)’(?:as|a|ai|ont)(?: bien)?) (${GENRE}|poussé|aidé|prévenu|vu)(?!\\p{L})(?! ou\\b)(?!,? ?\\p{L}*(?:se|ée|ve)(?!\\p{L}))`, 'iu');
const LISTE = /, (curieux|surpris|joyeux|fier|content)(?=,| et| ou)(?! ou (?:curieuse|surprise|joyeuse|fière|contente))/u;
const QUI = 'Lucy|Cléopâtre|Vercingétorix|Charlemagne|Jeanne d’Arc|Léonard de Vinci|Louis XIV|(?:Louis )?Pasteur|Marie Curie|[Cc]hevaliers?|[Gg]aulois|[Ss]oldats romains|[Hh]ommes et des femmes|Louise Michel|Jean Jaurès|artiste(?: de la grotte)?';
const PASSE = new RegExp(`(?:${QUI}) (?:ne |se |s’|y |en )?(meurt|naît|perd|devient|arrive|délivre|garde(?:nt)?|construit|construisent|marche(?:nt)?|danse|peint|vit|vivent|taillent|gouverne|habite(?:nt)?|découvre|reçoit|étudie|veut|dessine|est (?!né|mort|devenu|arrivé|un|une|le|la|en|au|à|dans|sur))\\b`, 'u');
const PASSET = /\p{L}{2,}(?:ait|aient|it|ut)(?!\p{L})/u;
/** cards that fit two boxes: found by the review, kept off these pages */
const DOUTE = { 'G2-803': /^(l’eau|les lentilles)\b/, 'G2-079': /^le jambon\b/, 'G2-614': /^apprendre\b/, 'G2-680': /^(J’attache ma ceinture dès que je suis assis|Je parle doucement)\b/, 'G2-100': /berce son bébé|console son enfant/, 'G2-777': /La maison (est bien chauffée|tient sur une pente)/, 'G2-659': /^(J’attends mon tour|Je laisse passer)\.$/ };
/** an answer that stands in its question on purpose */
const DEDANS = new Set(['G2-082', 'G2-809', 'G2-069', 'G2-071']);
const ZONES = { 'la France métropolitaine': 'm', 'Saint-Pierre-et-Miquelon': 'm', 'la Guadeloupe': 't', 'la Guyane': 't', 'La Réunion': 't', Mayotte: 't', 'la Nouvelle-Calédonie': 't', 'la terre Adélie': 'f', 'le nord du Canada': 'f', 'le Brésil': 't', 'l’Allemagne': 'm', 'le Congo': 't', 'l’Antarctique': 'f', 'le Japon': 'm', Madagascar: 't', 'le nord des États-Unis': 'm', 'le Groenland': 'f' };
function regles(p, title = '', extra = '') {
  const f = [], bad = (m) => f.push(m), $ = p.$, facit = p.parts['Corrigé'] || '', all = p.child + ' ¶ ' + p.teacher + ' ¶ ' + title + ' ¶ ' + extra.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  if (/[{}]/.test(all)) bad('A: a bracket that was not filled: ' + all.match(/.{0,20}[{}].{0,20}/)[0]);
  p.blocks.forEach((b, i) => {
    if (b.kind === 'match') $('#c [data-w1-part]').eq(i).find('.l2-card').not('[data-c3-item]').each((_, c) => { const t = p.tx(c); if (PRON.test(t)) bad('B: the gender gives the match away: ' + t); });
    const I = p.items.filter((x) => x.part === i);
    if (b.kind === 'tf') { const V = I.filter((x) => x.opts[0] && x.opts[0].right), W = I.filter((x) => x.opts[1] && x.opts[1].right);
      for (const x of I) if (/\b(?:ne|n’)\s?.*\b(pas|plus|jamais|rien|aucune?|personne)\b|\b(personne|aucune?)\b ne\b/i.test(x.t)) bad('D: a statement with ne ... pas: ' + x.t);
      for (const x of V) for (const y of W) { const a = mots(x.t), c = mots(y.t), n = a.filter((w) => c.includes(w)).length; if (n >= 2 && n / Math.min(a.length, c.length) >= 0.6 && !LUS.some((l) => l[0] === x.t && l[1] === y.t)) bad(`C: contraries: ${x.t} / ${y.t}`); } }
  });
  for (const s of p.child.split(/(?<=[.!?»]) /).concat(p.items.filter((x) => ['sort', 'pick'].includes(x.kind)).flatMap((x) => (x.opts || []).map((o) => o.w).concat(x.t || '')))) { const m = s && (s.match(SEUL) || s.match(LISTE)); if (m && !/^[A-ZÉ]\p{L}+ |Il |Elle /u.test(s.slice(0, 5) === 'Comme' ? '' : (s.match(/^(Il|Elle|Malo|Noé|Karim) /) || [''])[0])) bad('E: the masculine alone: ' + s.slice(0, 90)); }
  const past = p.child.match(PASSE); if (past) bad('F: the far past in the present: ' + p.child.slice(Math.max(0, past.index - 10), past.index + 60));
  if (p.id === 'G2-911') p.items.forEach((x) => { if (x.kind === 'sort' && x.key === 'passé lointain' && !PASSET.test(x.t)) bad('F: the far past in the present: ' + x.t); });
  const L = p.blocks.map((b, i) => [b, p.items.some((x) => x.part === i && x.mark === 'a')]).filter((x) => x[1]); if (L.length > 1 && L.some((x) => !x[0].h)) bad('H: the letters a, b stand twice and an exercise has no number');
  if (/…|___/.test(facit)) bad('I: an empty answer in the key: ' + facit.match(/.{0,30}(…|___)/)[0]);
  if (DOUTE[p.id]) for (const t of p.items.map((x) => x.t || '').concat($('#c .l2-card').get().map((c) => p.tx(c).replace(/^[a-h] /, '')))) if (DOUTE[p.id].test(t)) { bad('J: two boxes are right for: ' + t); break; }
  for (const x of p.items) if (x.kind === 'ask' && !DEDANS.has(p.id)) { const q = low(x.t || ''), r = /\b[A-H]$/.test(x.key) ? '' : low(x.key).replace(/^(l’|le |la |les |un |une |des |du |de la |de l’|en |au |à |d’)+/, ''), others = x.opts.filter((o) => !o.right).map((o) => low(o.w).replace(/^(l’|le |la |les |un |une |des |du |de la |de l’|en |au |à |d’)+/, '')); if (r.length > 3 && new RegExp('(^|[^\\p{L}])' + r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u').test(q) && !others.every((o) => q.includes(o))) bad(`K: the question holds its answer: ${x.t} / ${x.key}`); }
  if (p.id === 'G2-089' && p.lv === 2) { const N = p.blocks.filter((b) => b.kind === 'text').map((b) => b.h); for (const w of ['où \\?', 'ce que l’on retient :']) if (!new RegExp(w + `[^·]*(${N[0]}) : [^·]+ ; [^·]*(${N[1]}) : |` + w + `[^·]*(${N[1]}) : [^·]+ ; [^·]*(${N[0]}) : `).test(norm(facit))) bad('L: the key does not say who: ' + w); }
  // M: the maps
  if (['G2-094', 'G3-865'].includes(p.id) && /stroke-dasharray/.test(p.big) && p.items.some((x) => /^[A-F]$/.test(x.key) || /^[A-F] : /.test(x.t || ''))) {
    const Y = [...p.big.matchAll(/<path d="M[\d.-]+,([\d.]+) [^>]*stroke-dasharray="[\d.]+ [\d.]+"/g)].map((m) => +m[1]).sort((a, b) => a - b), R = [...p.big.matchAll(/<circle cx="([\d.-]+)" cy="([\d.]+)" r="([\d.]+)" fill="#FFFFFF"[^>]*><\/circle><text[^>]*>([A-H])<|<circle cx="([\d.-]+)" cy="([\d.]+)" r="([\d.]+)" fill="#FFFFFF"[^>]*\/><text[^>]*>([A-H])</g)].map((m) => (m[4] ? m.slice(1, 5) : m.slice(5, 9))).map((m) => [m[3], +m[1], +m[2], +m[0]]);
    const D = [...p.big.matchAll(/<path d="M([\d.-]+),([\d.]+) L([\d.-]+),([\d.]+)"/g)].map((m) => m.slice(1).map(Number)), who = {}; p.items.forEach((x) => { const z = /^([A-F]) : (.+)$/.exec(x.t || ''); if (z) who[z[1]] = z[2]; else if (/^[A-F]$/.test(x.key) && (x.kind === 'letters' || x.col === 'lettre')) who[x.key] = x.t; });
    if (Y.length !== 4 || !R.length) bad('M: the lines of the zones cannot be read'); else for (const [k, y, r, x] of R) { const z = ZONES[who[k]], ins = (v, g) => { const m = Math.abs(v), t = v - g > Y[1] && v + g < Y[2], fr = v + g < Y[0] || v - g > Y[3]; return z === 't' ? t : z === 'f' ? fr : !t && ((v - g > Y[0] && v + g < Y[1]) || (v - g > Y[2] && v + g < Y[3])) && m > 0; }; if (!z) bad('M: no zone known for ' + who[k]); else if (!ins(y, z === 'f' ? 0 : r * 0.98)) bad(`M: the letter of ${who[k]} is not in its zone`); const d = D.find((q) => Math.hypot(q[2] - x, q[3] - y) < 1); if (z === 'f' && !d && r > 1 && y < Y[0]) bad(`M: ${who[k]} has no point`); if (d && !ins(d[1], 1)) bad(`M: the point of ${who[k]} is not in its zone`); }
  }
  if (p.id === 'G2-096' && p.lv === 3) { const V = [...p.big.matchAll(/<path d="(M[\d., L-]+)"[^>]*stroke="#3B84B4"[^>]*>/g)].map((m) => m[1].match(/-?[\d.]+,-?[\d.]+/g).map((q) => q.split(',').map(Number))), loire = V[0], allier = V[1], e = allier && allier[allier.length - 1], geo = e && [(e[0] - 60) / 44 - 5.4, 50.4 - (e[1] - 6) / 60]; if (!e || !loire.some((q) => Math.hypot(q[0] - e[0], q[1] - e[1]) < 1)) bad('M: the Allier does not reach the Loire'); else if (Math.abs(geo[0] - 3.08) > 0.12 || Math.abs(geo[1] - 46.96) > 0.1) bad('M: the Allier reaches the Loire at another place than near Nevers: ' + geo.map((x) => x.toFixed(2))); const m = V[3] && V[3][V[3].length - 1]; if (!m || !V[2].some((q) => Math.hypot(q[0] - m[0], q[1] - m[1]) < 1)) bad('M: the Marne does not reach the Seine'); }
  if (p.id === 'G2-083' && p.lv === 2) { const d = p.big.match(/translate\(268 144\) rotate\(-8\)">\s*((?:<rect [^>]*>(?:<\/rect>)?\s*){3})/), c = d && [...d[1].matchAll(/x="(-?[\d.]+)"[^>]*fill="(#\w+)"/g)].map((m) => [+m[1], m[2]]).sort((a, b) => b[0] - a[0]); if (!c || c[0][1] !== '#2F4FA0' || c[2][1] !== '#D8323C') bad('M: the blue of the flag is not at the pole'); }
  return f;
}
module.exports = { regles, PICS, mots };

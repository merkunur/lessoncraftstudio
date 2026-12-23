/**
 * _fr-world-3-poison.js: the pages made wrong on purpose for verify-fr-world-3.js. A: on every level of every type one answer of
 * every part gets a wrong stamp (and, where there are boxes, the wrong box). B: the drawing, the table or the text is changed while
 * the stamps stay. C: text and key faults. Each one must be found, and the same page untouched must be quiet.
 */
'use strict';
const JUGE = /wrong:|the page says|out of order|is not at|stamp|right answers|no fact|1 to|letter|names other cards|has not the line|has no line|does not|a row without|second right|no place known/;
module.exports = async function poison({ clean, faults, ok, count, unitOf }) {
  const quiet = {}, page = (id, lv) => clean[id + '|' + lv], extra = (b) => b.extraPages[0].bodyHtml;
  const silent = (id, lv) => { const k = id + '|' + lv; if (quiet[k] === undefined) { const b = page(id, lv), c = faults(b.bodyHtml, extra(b), unitOf(id)).f; quiet[k] = !c.length; ok(!c.length, `poison ${k}: the clean page fails: ${c[0]}`); } return quiet[k]; };
  const see = (id, lv, h, x, want, what) => { const b = page(id, lv); count(); silent(id, lv); const d = faults(h, x, unitOf(id)).f, changed = h !== b.bodyHtml || x !== extra(b); return ok(changed && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${what}: ${changed ? 'not found (' + d.slice(0, 2).join('; ') + ')' : 'nothing changed'}`); };
  /* A */
  for (const k of Object.keys(clean)) {
    const [id, l] = k.split('|'), lv = Number(l), b = page(id, lv), p = faults(b.bodyHtml, extra(b), unitOf(id)).p, done = new Set();
    const cut = b.bodyHtml.split(/(?=data-c3-item=")/); if (cut.length - 1 !== p.items.length) { ok(false, `poison ${k}: ${cut.length - 1} stamps, ${p.items.length} questions read`); continue; }
    for (const it of p.items) {
      if (done.has(it.part) || it.key === '…' || it.key === '') continue; const at = p.items.indexOf(it), same = p.items.filter((x) => x.part === it.part), C = cut.slice();
      let z = C[at + 1]; const setKey = (s, w) => s.replace(/data-c3-key="[^"]*"/, () => `data-c3-key="${w}"`), nb = (s) => (s.match(/data-c3-key="([^"]*)"/) || [])[1];
      if (it.multi) z = z.replace(/data-c3-right="(\d)"/, (_, d) => `data-c3-right="${1 - d}"`);
      else if (it.opts.length) { const o = [...z.matchAll(/data-c3-opt="([^"]*)" data-c3-right="0"/g)].map((m) => m[1])[0]; z = setKey(z, o).replace(/data-c3-right="1"/, 'data-c3-right="Z"').replace(/data-c3-right="0"/, 'data-c3-right="1"').replace('data-c3-right="Z"', 'data-c3-right="0"'); }
      else { const other = same.map((x) => nb(cut[p.items.indexOf(x) + 1])).find((w) => w && w !== nb(z)); z = setKey(z, it.key === 'true' ? 'false' : it.key === 'false' ? 'true' : other || 'caillou'); }
      done.add(it.part); C[at + 1] = z; see(id, lv, C.join(''), extra(b), JUGE, `(A, ${it.kind}, « ${it.h} »)`);
    }
  }
  /* B */
  const B = (id, lv, fn, want = /the page says|wrong:/, what = 'the drawing') => { const b = page(id, lv); if (!b) return ok(false, `poison ${id}: no page`); see(id, lv, fn(b.bodyHtml), extra(b), want, `(B, ${what})`); };
  const swap = (h, a, b) => h.split(a).join('\u0001').split(b).join(a).split('\u0001').join(b);
  const bar = (w, n, plus) => (h) => { let i = 0; return h.replace(new RegExp(`(<rect x="[\\d.]+" y=")([\\d.]+)(" width="${w}" height=")([\\d.]+)`, 'g'), (z, a, y, b, ht) => (i++ === n ? a + (+y - plus) + b + (+ht + plus) : z)); };
  const nombre = (from, k = 1) => (h) => { const i = h.indexOf(from), m = /(>|>\s*)(\d+)/g; m.lastIndex = i + from.length; let x; for (let j = 0; j < k; j++) x = m.exec(h); return h.slice(0, x.index) + x[1] + (+x[2] + 7) + h.slice(m.lastIndex); };
  B('G3-127', 1, bar('62\\.5', 1, 46.8)); B('G3-227', 1, (h) => { const H = [...h.matchAll(/width="74" height="([\d.]+)"/g)].map((m) => +m[1]), a = Math.max(...H), b = Math.min(...H); return h.replace(new RegExp(`width="74" height="(${a}|${b})"`, 'g'), (z, x) => `width="74" height="${+x === a ? b : a}"`); }, undefined, 'the bars');
  B('G3-127', 2, nombre('taille en cm'), undefined, 'the table'); B('G3-128', 1, (h) => h.replace(/ h46 v-26 h46 v-26 h46 v-26 h46 v-26 h40/, ' h46 v0 Q1,1').replace(/( d="M[\d.]+,150) Q[^"]*"/, '$1 h46 v-26"'), undefined, 'slope and stairs');
  B('G3-128', 3, (h) => h.replace(/L168,([\d.]+) L168,[\d.]+ L270,[\d.]+/, (z, a) => `L168,${a} L168,${a} L270,${a}`), undefined, 'one step less'); B('G3-124', 2, (h) => { let i = 0; return h.replace(/height="([\d.]+)"([^>]*fill="#5FAEDB")/g, (z, a, b) => (i++ === 0 ? `height="${+a + 12.6}"${b}` : z)); }, undefined, 'the water');
  for (const lv of [2, 3]) B('G3-203', lv, (h) => { const i = Math.max(0, h.indexOf('La roue A tourne')); return h.slice(0, i) + h.slice(i).replace(/(<path d="M[\d.]+,[\d.]+ A[\d.]+,[\d.]+ 0 0 )([01])/, (z, a, s) => a + (1 - s)); }, undefined, 'the arrow'); B('G3-148', 1, (h) => swap(h, '>A</text>', '>C</text>'), undefined, 'the maps');
  B('G3-732', 2, (h) => h.replace(/translate\(330 214\) scale\(0\.9\)/, 'translate(620 60) scale(0.9)').replace(/x="294" y="/, 'x="584" y="').replace(/(x="584" y=")[\d.]+/, '$165'), undefined, 'the cyclist moved');
  for (const lv of [1, 2, 3]) B('G3-210', lv, (h) => h.replace(/rotate\((\d+)\)(\"><g transform="scale\(1\)")/, (z, a, r) => `rotate(${(+a + 180) % 360})${r}`), /the page says|wrong:|all or nothing/, 'the robot turned');
  B('G3-604', 2, (h) => h.replace(/>(judo|vélo|danse|natation|parc)<\/text>/, '>écran</text>'), undefined, 'the evening'); B('G3-709', 2, (h) => h.replace(/fr3-bat(1[34])"/, 'fr3-bat3"'), undefined, 'the ballots'); B('G2-747', 1, (h) => { const m = [...h.matchAll(/fr3-bat(\d+)"/g)].map((x) => x[1]); return swap(h, `fr3-bat${m[0]}"`, `fr3-bat${m.find((x) => x !== m[0])}"`); }, undefined, 'the ballots');
  B('G3-118', 1, (h) => h.replace(/fr3-niv(m?\d+)ok/, 'fr3-niv$1ko'), undefined, 'the bottle'); B('G3-419', 2, nombre('Biscuits au chocolat'), undefined, 'the label'); B('G3-421', 2, nombre('en accordéon'), undefined, 'the coins'); B('G3-216', 2, nombre('en une minute', 1), undefined, 'the beats');
  B('G2-744', 2, nombre('longueur', 3), /no fact|the page says/, 'the puddle'); B('G3-228', 2, nombre('kilogrammes', 5), undefined, 'the weeks'); B('G3-227', 2, nombre('kilogrammes', 2), undefined, 'the leftovers'); B('G3-134', 3, (h) => h.replace(/(il est )(\d+)(.h (?:en|à) (?:Gua|Mar|Guy|La|May))/, (z, a, n, r) => a + (+n + 2) + r), undefined, 'the clock');
  for (const [id, lv] of [['G3-133', 1], ['G3-042', 1], ['G3-414', 1], ['G3-139', 1], ['G3-137', 2], ['G3-129', 1], ['G3-023', 2]]) B(id, lv, (h) => { const L = [...new Set([...h.matchAll(/>([A-H])<\/text>/g)].map((m) => m[1]))]; return swap(h, `>${L[0]}</text>`, `>${L[1]}</text>`); }, /is not at|no place|letter|the page says|wrong:/, 'two letters');
  /* C */
  const C = (id, lv, fn, want, xf) => { const b = page(id, lv); if (!b) return ok(false, `poison ${id}: no page`); see(id, lv, fn ? fn(b.bodyHtml) : b.bodyHtml, xf ? xf(extra(b)) : extra(b), want, '(C, ' + want + ')'); }, add = (t) => (h) => h.replace(/<\/div>/, ` ${t}</div>`);
  C('G2-690', 1, add('undefined'), /hole/); C('G2-690', 1, add('\u{1F600}'), /emoji/); C('G2-690', 1, add('www.ecole.fr'), /web address/); C('G2-690', 1, add('och inte'), /Swedish/); C('G2-690', 1, add('l\'eau'), /straight apostrophe/); C('G2-690', 1, (h) => h.replace('fill="', 'fill="#4E7F9E" data-x="'), /religious sign/);
  C('G2-745', 3, null, /names other cards/, (e) => e.replace(/(retient\s*:\s*)([a-c]), [a-c]/, '$1$2')); C('G2-745', 3, null, /has not the line|does not name|names other cards/, (e) => swap(e, 'le filtre le retient', 'il passe avec l’eau')); C('G2-690', 2, null, /has no line for part/, (e) => e.replace(/2\. [^\n<]*/, ''));
  C('G2-690', 2, null, /not whole/, (e) => e.replace(/(data-c3-teacherlabel="1"[^>]*>[^<]*<\/div>\s*<[^>]*>)[^<]*</, '$1<')); C('G2-690', 1, null, /two marks/, (e) => e.replace(/sucre, /, 'sucre., '));
  C('G3-147', 1, (h) => h.replace(/data-c3-opt="(au palais du Louvre|à la cathédrale de Paris)"/, 'data-c3-opt="à la cathédrale de Reims"'), /twice|second right|no fact|stamp|answers/); C('G3-732', 1, (h) => h.replace('Je reste derrière lui.', 'Je passe à côté.'), /wrong|partner|no fact/);
  C('G3-146', 2, (h) => h.replace(/data-w1-part="ask"([\s\S]*?)<\/div>/, (z) => z + '<div data-w1-part="text"><div class="w1-body">Les grands seigneurs choisissent Hugues Capet.</div></div>'), /tell/);
  /* D: one poison for every class of the native review of 22 December 2026 */
  const V = (id, lv, fn, want, what, xf) => { const b = page(id, lv); if (!b) return ok(false, `poison ${id}: no page`); see(id, lv, fn ? fn(b.bodyHtml) : b.bodyHtml, xf ? xf(extra(b)) : extra(b), want, '(D, ' + what + ')'); };
  const text = (t) => (h) => h.replace(/<div data-w1-part/, `<p>${t}</p><div data-w1-part`);
  V('G2-690', 2, (h) => { const L = [...h.matchAll(/<[^>]*c3-num[^>]*>[^<]*<\/[^>]*>/g)].pop(); return h.slice(0, L.index) + h.slice(L.index + L[0].length); }, /without a number/, 'an exercise without a number');
  V('G2-690', 2, (h) => h.replace(/(<[^>]*c3-num[^>]*>\s*)2(\s*<)/, '$13$2'), /not numbered 1 2 3/, 'a wrong number');
  V('G3-713', 1, (h) => h.replace(/(class="c3-letter"[^>]*>)b</, '$1a<'), /a letter stands twice/, 'the letter a twice');
  V('G3-607', 1, (h) => { const P = h.split(/(?=data-w1-part=")/), i = P.findIndex((x) => x.startsWith('data-w1-part="sort"')); P[i] = P[i].split(/(?=data-c3-item=")/).map((z, k) => { if (!k) return z; const O = [...z.matchAll(/data-c3-opt="([^"]*)" data-c3-right="(\d)"/g)]; return O.length < 2 ? z : z.replace(/data-c3-right="\d"/g, (() => { let n = 0; return () => `data-c3-right="${n++ ? 0 : 1}"`; })()); }).join(''); return P.join(''); }, /in place 1/, 'always the first box');
  V('G3-789', 1, (h) => h.replace('Planter des arbres pour avoir de l’ombre.', 'Planter des arbres pour tout le monde.').replace('Installer une fontaine d’eau potable.', 'Installer une fontaine pour tout le monde.').replace('Mettre des bancs pour se reposer.', 'Mettre des bancs pour tout le monde.'), /says its column/, 'the column word in the item');
  V('G3-146', 1, (h) => h.replace(/data-c3-opt="[^"]*" data-c3-right="1"/, 'data-c3-opt="Elle règne." data-c3-right="1"').replace(/data-c3-opt="[^"]*" data-c3-right="0"/, 'data-c3-opt="Il règne." data-c3-right="0"'), /pronoun shows the answer/, 'elle beside il');
  V('G3-122', 3, text('La cane avance. Que fait-il ?'), /il or elle/, 'il for la cane'); V('G2-036', 3, text('Ils se déplacent dans l’air. Qu’ont-ils en commun ?'), /il or elle/, 'ils for two feminine nouns');
  V('G3-607', 1, (h) => h.replace('data-c3-opt="éteint le feu"', 'data-c3-opt="des frites"').replace(/data-c3-opt="(l’ascenseur|le 15 ou le 17|reste près du sol|attends qu’il s’arrête)"/, 'data-c3-opt="un gâteau"'), /a joke/, 'a joke as a choice');
  for (const t of ['Tu es candidat.', 'un bon délégué', 'une règle juste pour tous', 'le président travaille', 'Je me sens seul.', 'plein d’énergie', 'le numéro de maman', 'un ami qui doute']) V('G3-709', 3, text(t), /only the masculine/, t);
  V('G3-887', 3, null, /dangerous/, 'one nostril', (e) => e.replace(/pincer les deux narines/, 'appuyer sur la narine')); V('G2-745', 3, null, /dangerous/, 'tasting', (e) => e.replace(/<\/div>/, ' puis goûtez-en une goutte</div>')); V('G3-225', 3, null, /dangerous/, 'leaving late', (e) => e.replace(/<\/div>/, ' remonter à 13 h, la mer monte</div>'));
  V('G3-873', 2, (h) => h.replace(/>(dispute|bruit|colère|horloge|hasard)</, '>banane<'), /joke in the word bank/, 'a joke in the word bank');
  V('G3-214', 2, null, /full stop before its answer/, 'a full stop before the colon of the key', (e) => e.replace(/(piste)(\s: piste)/, '$1.$2'));
  V('G3-232', 2, null, /last full stop/, 'J.-C without its stop', (e) => e.replace(/J\.-C\.(\s:)/, 'J.-C$1'));
  V('G3-607', 3, (h) => { const i = h.indexOf('gende'); return h.slice(0, i) + swap(h.slice(i), ' la cuisine', ' la chambre 2'); }, /passes the fire/, 'the way out past the fire');
  V('G3-120', 1, (h) => h.replace(/fr3-heroncendre/g, 'birds 2/heron').concat('<i data-w1-own="birds 2/heron"></i>'), /stork/, 'the stork'); V('G3-608', 1, null, /without its hours/, 'the 3018', (e) => e.replace(/9.h à 23.h/g, 'midi')); V('G3-138', 1, null, /without 1794/, 'the abolition', (e) => e.replace(/1794/g, '1790'));
};

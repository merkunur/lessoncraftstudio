/**
 * _fr-world-2-poison.js: the pages made wrong on purpose for verify-fr-world-2.js. A: on every level of every type one answer of
 * every part gets a wrong stamp (and, where there are boxes, the wrong box). B: the drawing, the table or the text is changed while
 * the stamps stay. C: text and key faults. Each one must be found, and the same page untouched must be quiet.
 */
'use strict';
const JUGE = /wrong:|the page says|out of order|is not at|stamp|right answers|no fact|1 to|letter|names other cards|has not the line|does not/;
module.exports = async function poison({ clean, faults, ok, count }) {
  const quiet = {}, page = (id, lv) => clean[id + '|' + lv], extra = (b) => b.extraPages[0].bodyHtml, unitOf = (id) => (id === 'G2-089' ? 'prehistoire' : null);
  const silent = (id, lv) => { const k = id + '|' + lv; if (quiet[k] === undefined) { const b = page(id, lv), c = faults(b.bodyHtml, extra(b), unitOf(id)).f; quiet[k] = !c.length; ok(!c.length, `poison ${k}: the clean page fails: ${c[0]}`); } return quiet[k]; };
  const see = (id, lv, h, x, want, what) => { const b = page(id, lv); count(); silent(id, lv); const d = faults(h, x, unitOf(id)).f, changed = h !== b.bodyHtml || x !== extra(b); return ok(changed && d.some((q) => want.test(q)), `poison ${id} level ${lv} ${what}: ${changed ? 'not found (' + d.slice(0, 2).join('; ') + ')' : 'nothing changed'}`); };
  /* A */
  for (const k of Object.keys(clean)) {
    const [id, l] = k.split('|'), lv = Number(l), b = page(id, lv), p = faults(b.bodyHtml, extra(b), unitOf(id)).p, done = new Set();
    for (const it of p.items) {
      if (done.has(it.part) || it.key === '…' || it.key === '') continue; const at = p.items.indexOf(it), same = p.items.filter((x) => x.part === it.part);
      // the n-th stamp of the page
      const cut = b.bodyHtml.split(/(?=data-c3-item=")/); if (cut.length - 1 !== p.items.length) { ok(false, `poison ${k}: ${cut.length - 1} stamps, ${p.items.length} questions read`); break; }
      let z = cut[at + 1]; const setKey = (s, w) => s.replace(/data-c3-key="[^"]*"/, () => `data-c3-key="${w}"`), nb = (s) => (s.match(/data-c3-key="([^"]*)"/) || [])[1];
      if (it.multi) z = z.replace(/data-c3-right="(\d)"/, (_, d) => `data-c3-right="${1 - d}"`);
      else if (it.opts.length) { const o = [...z.matchAll(/data-c3-opt="([^"]*)" data-c3-right="0"/g)].map((m) => m[1])[0]; z = setKey(z, o).replace(/data-c3-right="1"/, 'data-c3-right="Z"').replace(/data-c3-right="0"/, 'data-c3-right="1"').replace('data-c3-right="Z"', 'data-c3-right="0"'); }
      else { const other = same.map((x) => nb(cut[p.items.indexOf(x) + 1])).find((w) => w && w !== nb(z)); z = setKey(z, it.key === 'x' ? 'vide' : it.key === 'vide' ? 'x' : other || 'caillou'); }
      done.add(it.part); cut[at + 1] = z; see(id, lv, cut.join(''), extra(b), JUGE, `(A, ${it.kind}, « ${it.h} »)`);
    }
  }
  /* B */
  const B = (id, lv, fn, want = /the page says|wrong:/, what = 'the drawing') => { const b = page(id, lv); if (!b) return ok(false, `poison ${id}: no page`); see(id, lv, fn(b.bodyHtml), extra(b), want, `(B, ${what})`); };
  const swap = (h, a, b) => h.split(a).join('\u0001').split(b).join(a).split('\u0001').join(b), bar = (fill, n, y, ht) => (h) => { let i = 0; return h.replace(new RegExp(`(<rect x="[\\d.]+" y=")[\\d.]+(" width="[\\d.]+" height=")[\\d.]+("[^>]*fill="${fill}")`, 'g'), (z, a, b, c) => (i++ === n ? a + y + b + ht + c : z)); };
  B('G2-940', 1, bar('#2A9D8F', 4, 26, 164)); B('G2-940', 2, (h) => h.replace(/(\d\d)(\s*–\s*)(\d\d)/, (z, a, m, b) => '40' + m + b), /has not the line|the page says/); B('G2-940', 3, bar('#2A9D8F', 0, 26, 164)); B('G2-940', 3, bar('#F2784B', 4, 26, 164), undefined, 'the graph of CP');
  B('G2-585', 2, bar('#2A9D8F', 2, 173.6, 16.4)); B('G1-957', 2, (h) => h.replace(/>(\d+)<\/div>/, (z, n) => `>${+n + 20}</div>`));
  B('G1-011', 1, (h) => h.replace(/En hiver, nous avons vu [^.]+\./, 'En hiver, nous avons vu le corbeau.')); B('G1-011', 2, (h) => h.replace(/En été.: [^.]+\./, 'En été : la pie.'));
  B('G2-066', 1, (h) => { let i = 0; return h.replace(/translate\(([\d.]+) ([\d.]+)\)( rotate\([^)]*\) scale\(1\.25\))/g, (z, x, y, r) => (i++ ? z : `translate(${+x > 310 ? 60 : 500} ${y})${r}`)); }); B('G2-066', 3, (h) => swap(h, 'côté clair', 'côté sombre'));
  B('G2-069', 1, (h) => h.replace(/>(\d+).g<\/text>/, '>999 g</text>')); B('G2-691', 3, (h) => h.replace(/elle montre (\d+)/, 'elle montre 999')); B('G2-900', 3, (h) => h.replace(/>bon</, '>mauvais<').replace(/>moyen</, '>bon<'));
  B('G2-079', 1, (h) => { const w = [...h.matchAll(/>(l[ea]s? [^<]+|l’[^<]+)<\/div>/g)].map((m) => m[1]); return h.replace('>' + w[0] + '<', '>l’eau<'); }); B('G2-079', 2, (h) => h.replace(/data-c3-key="x"/g, 'data-c3-key="vide"'));
  B('G2-080', 1, (h) => h.replace(/<g transform="translate\([^)]*\) scale\(0\.92\)"><path d="(M0,-11 L3|M4,-10 A10|M0,-10 L10|M-3\.5,-10|M0,-11 L9)[\s\S]*?<\/g>/g, (z, s, i) => (s === 'M0,-11 L3' ? '' : z)).replace(/$/, ' ')); B('G2-080', 2, (h) => h.replace(/<g transform="translate\([^)]*\) scale\(0\.92\)"><rect[\s\S]*?<\/g>/g, ''), /the drawing says|the page says/);
  B('G2-693', 2, (h) => h.replace(/>un sachet de chips<|>une briquette de jus<|>une compote en gourde à jeter</, '>trois bonbons emballés<'));
  B('G2-912', 1, (h) => { const T = [...h.matchAll(/>(20\d\d)<\/text>/g)].map((m) => m[1]); return T.reduce((a, y) => a.replace(`>${y}</text>`, `>${+y - 3}</text>`), h); }); B('G2-912', 2, (h) => h.replace(/>(20\d\d)<\/div>/, '>2026</div>')); B('G2-912', 3, (h) => h.replace(/>(19|20)(\d\d)(?=\s:)/, '>16$2'));
  B('G3-860', 1, (h) => swap(h, 'Louis Pasteur', 'l’artiste de la grotte')); B('G2-093', 3, (h) => h.replace('>A</text>', '>Z</text>').replace('>B</text>', '>A</text>').replace('>Z</text>', '>B</text>').replace(/<rect x="(\d+(?:\.\d+)?)"( y="[\d.]+" width="15")/g, (z, x, r) => `<rect x="${+x < 330 ? +x + 336 : +x - 336}"${r}`));
  B('G2-092', 1, (h) => { const L = [...h.matchAll(/>([ABC])<\/text>/g)]; return h.replace(L[0][0], '>Z</text>').replace(L[2][0], L[0][0]).replace('>Z</text>', L[2][0]); }, /the page says|is not at/);
  for (const lv of [1, 2, 3]) B('G2-078', lv, (h) => h.replace(/rotate\((\d+)\) scale\(0\.82\)/, (z, a) => `rotate(${(+a + 90) % 360}) scale(0.82)`), undefined, 'the robot turned'); B('G2-078', 3, (h) => h.replace(/(<ellipse cx=")([\d.]+)(" cy="[\d.]+" rx="15")/, (z, a, x, c) => a + (+x > 48 ? +x - 44 : +x + 44) + c), undefined, 'the base moved');
  B('G2-065', 3, (h) => h.replace('>A</text>', '>Z</text>').replace('>B</text>', '>A</text>').replace('>Z</text>', '>B</text>'), /is not at/, 'two letters');
  for (const [id, lv] of [['G1-854', 1], ['G2-753', 1], ['G3-730', 2], ['G2-094', 1], ['G3-865', 3], ['G2-096', 3]]) B(id, lv, (h) => h.replace('>A</text>', '>Z</text>').replace('>B</text>', '>A</text>').replace('>Z</text>', '>B</text>'), /is not at/, 'two letters');
  B('G2-082', 1, (h) => h.replace(/>Malo perd|>Noé vient|>Karim fait|>Awa lit|>Jeanne montre/, '>Le chat'), /no fact/, 'another scene');
  /* C */
  const C = (id, lv, fn, want, xf) => { const b = page(id, lv); if (!b) return ok(false, `poison ${id}: no page`); see(id, lv, fn ? fn(b.bodyHtml) : b.bodyHtml, xf ? xf(extra(b)) : extra(b), want, '(C, ' + want + ')'); }, add = (t) => (h) => h.replace(/<\/div>/, ` ${t}</div>`);
  C('G2-063', 1, add('undefined'), /hole/); C('G2-063', 1, add('\u{1F600}'), /emoji/); C('G2-063', 1, add('www.ecole.fr'), /web address/); C('G2-063', 1, add('och inte'), /Swedish/); C('G2-063', 1, add('l\'eau'), /straight apostrophe/); C('G2-063', 1, (h) => h.replace('fill="', 'fill="#4E7F9E" data-x="'), /headscarf/);
  C('G2-595', 2, (h) => h.replace(/>[^<>]*(table|radiateur|soleil)[^<>]*<\/div>/, '>Quand il fait chaud, le glaçon fond.</div>'), /tell/); C('G2-087', 2, (h) => h.replace(/En.Bretagne/, 'La langue de la République est le français. En Bretagne'), /tell/);
  C('G2-070', 1, null, /has not the line|does not name/, (e) => swap(e, 'vrai', 'faux')); C('G1-953' in clean ? 'G1-953' : 'G2-064', 1, null, /not whole/, (e) => e.replace(/(data-c3-teacherlabel="1"[^>]*>[^<]*<\/div>\s*<[^>]*>)[^<]*</, '$1<'));
  C('G2-659', 3, null, /two marks/, (e) => e.replace(/question.;/, 'question.,')); C('G2-743', 1, null, /names other cards/, (e) => e.replace(/la coccinelle, |, la coccinelle|la fourmi, |, la fourmi/, ''));
  C('G2-083', 1, (h) => h.replace(/data-c3-opt="faux"/, 'data-c3-opt="vrai"'), /twice/); C('G2-089', 1, (h) => h.replace(/(data-c3-item="v1"[\s\S]*?class="s1-\w+"[^>]*>)[^<]+</, '$1le caillou bleu<'), /no fact|stands 0/);
  /* D: the rules of the native review, one page made wrong for each class (qa/_fr-world-2-rules.js) */
  const D = (n, id, lv, fn, xf, unit) => C(id, lv, fn, new RegExp('^' + n + ': '), xf), mot = (re, t) => (h) => h.replace(re, (z, a, b, c) => a + t + (c || '')), item = (v, t) => mot(new RegExp('(data-c3-key="' + v + '"[\\s\\S]*?class="s1-\\w+"[^>]*>)([^<]+)(<)'), t);
  D('A', 'G2-063', 1, add('{L}')); D('A', 'G2-063', 1, null, (e) => e + '<p>{L}</p>'); { const b = page('G2-063', 1); count(); ok(faults(b.bodyHtml, extra(b), null, 'Page {L}').f.some((x) => /^A: /.test(x)), 'poison A: a bracket in the title is not found'); }
  D('B', 'G2-803', 1, (h) => h.replace(/>de.quoi.grandir</, '>Il fait grandir le corps<')); D('B', 'G2-803', 1, (h) => h.replace(/>de.quoi.grandir</, '>Sa force est là<'));
  D('C', 'G2-083', 1, (h) => { const $ = require('cheerio').load(h, null, false), T = { vrai: 'On voit Marianne dans chaque mairie.', faux: 'On voit Marianne seulement dans une mairie.' }; $('[data-c3-item]').each((_, e) => { const k = $(e).attr('data-c3-key'), x = $(e).closest('.l2-card').find('.s1-sent').first(); if (T[k] && x.length) x.text(T[k]); }); return $.html(); });
  D('D', 'G2-083', 1, item('faux', 'Marianne n’est pas une vraie personne.')); D('D', 'G2-083', 1, item('faux', 'Le drapeau ne sort jamais.'));
  D('E', 'G2-063', 1, add('Je suis content. ')); D('E', 'G2-063', 1, add('Je me sens triste, fier ou bien.')); D('E', 'G2-063', 1, add('Merci, tu m’as aidé.')); D('E', 'G2-063', 1, add('Si je suis agité, je respire.')); D('F', 'G2-083', 1, add('Louis Pasteur découvre un vaccin.')); D('F', 'G2-083', 1, add('Un chevalier garde le château.'));
  D('F', 'G2-911', 1, item('passé lointain', 'Un enfant dort dans la grotte.')); D('H', 'G2-940', 1, (h) => h.replace(/\bl2-head\b/g, 'l2-sans')); D('I', 'G2-083', 1, null, (e) => e.replace('Marianne', '…')); D('J', 'G2-803', 1, (h) => h.replace(/>la.tomate</, '>l’eau<'));
  D('K', 'G2-064', 3, (h) => h.replace(/>Quelles.dents.tombent[^<]*</, '>Les incisives tombent à quel âge ?<').replace(/>À.7.ans, quelles[^<]*</, '>Les incisives tombent à quel âge ?<')); D('L', 'G2-089', 2, null, (e) => e.replace(/(Lucy|L’artiste de la grotte|l’artiste de la grotte)\s:\s/g, ''));
  D('M', 'G2-094', 1, (h) => h.replace(/(<circle cx="[\d.-]+" cy=")([\d.]+)(" r="50")/g, (z, a, y, c) => a + 354 + c)); D('M', 'G3-865', 3, (h) => h.replace(/(<circle cx="[\d.-]+" cy=")([\d.]+)(" r="[\d.]+" fill="#FFFFFF")/g, (z, a, y, c) => a + 354 + c)); D('M', 'G2-083', 2, (h) => swap(h, '#2F4FA0', '#D8323C'));
  D('M', 'G2-096', 3, (h) => { let i = 0; return h.replace(/(<path d="M[^"]*?)(-?[\d.]+),(-?[\d.]+)("[^>]*stroke="#3B84B4")/g, (z, a, x, y, e) => (i++ === 1 ? `${a}${+x + 30},${y}${e}` : z)); });
  C('G2-080', 1, null, /shapes, the key/, (e) => e.replace(/étoiles?.: \d+/, 'étoiles : 3')); C('G2-912', 2, null, /has not the line/, (e) => e.replace(/(20\d\d.: )[A-E]/, '$1F'));
};

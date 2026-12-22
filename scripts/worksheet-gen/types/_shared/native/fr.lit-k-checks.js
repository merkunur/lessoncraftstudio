/**
 * fr.lit-k-checks.js: the check cards of the French grande section pages of batch fr-lit-k (Daily Teaching System, 2026-12-22).
 * Those pages carry their answers for the eye of the render check, not for the cutter of the unit checks, so each type gives the
 * check cards of its own here: one question that the adult reads aloud (the child of five does not read), and pictures or signs to
 * circle. The words, scenes and questions are the ones of the pages (data/literacy/fr-lit-k.js, fr-lit-k-textes.js), dealt anew.
 * Each card leaves room for the picture mark the adult names (lib/listen-marks.js): the child of five cannot tell from the words which card is read.
 * No page is touched: the cards come in by `chain` (lib/native-pages.js), as in fr.math-checks.js.
 * Without a card of their own, because the task needs a long story, a voice or a hand: K-742, K-112, K-941, K-907, K-918, K-920,
 * K-114, K-917, K-119 (« Elle a sauté » can be this morning as well as yesterday) and K-911 (a sentence printed on the card gives away the number of its words).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const K = require('./_fr-lit-k-kit.js');
const D = require('../../../data/literacy/fr-lit-k.js');
const X = require('../../../data/literacy/fr-lit-k-textes.js');
const { FA } = K;

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .flk-lead{align-self:flex-start;padding:4px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .flk-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:23px;line-height:30px;letter-spacing:.04em;color:${KIT.INK};white-space:nowrap}
[data-dec] .flk-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;line-height:18px;text-align:center;color:${KIT.INK}}
[data-dec] .flk-opts .dec-o{padding:4px 9px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const tag = (s) => `<span class="flk-tag">${KIT.esc(s)}</span>`;
/** a picture of the library, a scene "s:…" or a drawing "d:…" */
const draw = (p, px) => (p.startsWith('s:') ? FA.scene(p.slice(2), Math.round(px * 2.1), Math.round(px * 1.4)) : K.pic(p, px));
const PX = 50;   // cols: 1 = one card a row (long sentences, covers, scenes), what is asked about beside the choice
/** what may be chosen: [word, picture]; { w, html } for a sign; under: the word stands below it (two or three signs that never move) */
const optOf = (o) => (Array.isArray(o) ? { choice: o[0], html: draw(o[1], PX), key: o[0] } : { choice: o.w, html: o.html + (o.under ? `<span class="flk-w">${KIT.esc(o.under)}</span>` : ''), key: o.w });
/**
 * item: { q, lead?: picture | { html, key }, r, x: [wrong, …], n?: how many wrong ones, signs?: [all in their fixed order] }
 * With signs the right one is r (its word) and the signs keep their order on every card, as on the page of the lesson.
 */
// the text and the choices have a width of their own: the check sets a card a pixel or two narrower than it was cut, and a line that
// was just full would wrap once more and be cut off
function card(rng, it, wide) {
  const opts = it.signs
    ? it.signs.map((o) => { const s = optOf(o); return { ...s, html: s.html.replace(/\.(webp|png|svg)"/g, '.$1#signe"'), ok: o.w === it.r }; })   // #signe: the same signs stand on every card of the part; build-checks.js would take them for « the same picture twice »
    : rng.shuffle([{ ...optOf(it.r), ok: true }].concat(rng.shuffle(it.x.slice()).slice(0, it.n || 2).map((o) => ({ ...optOf(o), ok: false }))));
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('fr.lit-k-checks: « ' + it.q + ' » needs one right answer among different ones');
  // {N}: the words of the pictures in the order they stand, for the adult to say (a cushion must not be heard as « oreiller »)
  const names = opts.map((o) => o.choice), ask = it.q.replace('{N}', names.slice(0, -1).join(', ') + ' ou ' + names[names.length - 1]);
  const lead = it.lead ? `<div class="flk-lead">${typeof it.lead === 'string' ? draw(it.lead, 54) : it.lead.html}</div>` : '';
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${KIT.esc(ask.replace(/\u00A0/g, ' '))}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 22 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead.replace('class="flk-lead"', wide ? 'class="flk-lead" style="align-self:center"' : 'class="flk-lead"')}<div class="dec-opts flk-opts"${wide ? '' : ' style="width:288px"'}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-fc-item="${hash([it.q, typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '', nameOf(it.r)].join('|'))}"${it.part ? ` data-lcs-part="${it.part}"` : ''}`);   // part: two cards of a check ask for two parts of the book (lists kindAttr + mixKinds)
}
const nameOf = (r) => (Array.isArray(r) ? r[0] : r.w || r);
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const pics = (a) => a.map((o) => [o.w, o.pic]);

/* ---------------------------------------------------------------- the items of each type */
const T = {};
// the same label among names that begin with the same letter
T['K-921'] = { items: D.SETS.flatMap((s) => s.slice(0, 2).map((a) => ({ q: 'Où est la même étiquette ?', lead: { html: `<span style="display:block;padding:3px 4px">${tag(a)}</span>`, key: a }, r: { w: a, html: tag(a) }, x: s.filter((b) => b !== a).map((b) => ({ w: b, html: tag(b) })) }))) };
// tu or vous
const TUV = [{ w: 'tu', get html() { return K.pic('d:head-malo', 54); }, under: 'tu' }, { w: 'vous', get html() { return K.pic('d:gens-1', 54); }, under: 'vous' }];
T['K-922'] = { items: [['tu', D.TU], ['vous', D.VOUS]].flatMap(([r, l]) => l.map((o) => ({ q: o.say.replace('Que dis-tu ?', 'Lui dis-tu « tu » ou « vous » ?'), lead: o.pic, r, signs: TUV }))) };
// a rule kept or not
T['K-923'] = { items: [['oui', D.BONNE], ['non', D.MAUVAISE]].flatMap(([r, l]) => l.map((id) => ({ q: 'Que font les enfants ? Est-ce qu’ils respectent la règle ?', lead: 's:' + id, r, signs: [{ w: 'oui', html: K.thumb(true, 46) }, { w: 'non', html: K.thumb(false, 46) }] }))) };
T['K-903'] = { items: D.BRUITS.map((b) => ({ q: `Ferme les yeux et écoute : « ${b.say} » Qu’est-ce qui fait ce bruit ?`, r: [b.w, b.pic], x: pics(D.BRUITS.filter((o) => o.g !== b.g && o.kind === b.kind)) })) };
const VOIX = ['chuchoter', 'parler', 'crier'].map((id) => ({ w: id, get html() { return K.pic('d:voix-' + id, 54); }, under: id }));
T['K-930'] = { cols: 1, items: VOIX.flatMap((v) => D.VOIX[v.w].map(([p, say]) => ({ q: say + ' Quelle voix faut-il ?', lead: D.P(p), r: v.w, signs: VOIX }))) };
// syllables
T['K-904'] = { items: D.LONGS.map((l, i) => ({ q: 'Quel est le mot le plus long : {N} ?', r: [l.w, l.pic], x: pics([D.COURTS[i % D.COURTS.length], D.MOYENS[i % D.MOYENS.length]]) })) };
const HAS = Object.keys(D.OREILLE).filter((x) => x !== 'chameau' && (D.MORE[x] || D.I[x]));
const ear = (x) => D.OREILLE[x].split(' '), share = (a, b) => ear(a).some((s) => ear(b).includes(s)), fin = (x) => /(?:ou|on|an|in|eu|oi|[aeiouéèêy])[^aeiouéèêy]*$/.exec(D.OREILLE[x].replace('pluie', 'plui'))[0];   // the rhyme: a wrong picture that rhymes would also « finish the same »
T['K-111'] = { items: Object.values(D.FINALE).map((l) => l.split(',')).filter((l) => l.length > 1).map(([a, b]) => ({ a, b })).filter(({ a, b }) => HAS.includes(a) && HAS.includes(b) && ear(a).at(-1) === ear(b).at(-1))
  .map(({ a, b }) => ({ q: `Dis « ${a} » et frappe les syllabes. Quel mot finit par la même syllabe : {N} ?`, lead: D.P(a), r: D.w(b), x: HAS.filter((o) => o !== a && o !== b && !share(o, a) && !share(o, b) && fin(o) !== fin(a) && fin(o) !== fin(b)).map(D.w) })) };
T['K-912'] = { items: D.SYL.map((s) => ({ q: `Dis « ${s.w} ». Enlève « ${s.gone.replace(/-/g, '')} » ${s.at === 'fin' ? 'à la fin' : 'au début'}. Que reste-t-il : {N} ?`, lead: s.pic, r: s.r, x: D.SYLX.filter((o) => o[1] !== s.r[1] && !(s.r[0] === 'gant' && o[0] === 'main')) })) };
// verbs, noises of words
T['K-935'] = { items: D.VERBES.map((v) => ({ q: v.say.replace(/^.*?! /, ''), r: v.r, x: v.x })) };
T['K-113'] = { cols: 1, items: ['joie', 'tristesse', 'colere', 'peur'].flatMap((e) => X.MOMENTS[e].slice(4).map(([say, p]) => ({ q: say + ' Que ressent l’enfant ?', lead: p[1], r: X.E[e][0], signs: ['joie', 'tristesse', 'colere', 'peur'].map((o) => ({ w: X.E[o][0], get html() { return K.pic(X.E[o][1], 48); } })) }))) };
const F = (o) => D.RIMEF.includes(o[0]);
T['K-910'] = { items: D.RIMES.map((v) => ({ q: `Écoute : « ${v.v[0]} ${v.v[1]} » Quel mot va à la fin et rime avec « ${v.lead[0]} » : {N} ?`, lead: v.lead[1], r: v.ans, x: D.RIMES.filter((o) => o.r !== v.r && F(o.ans) === F(v.ans)).map((o) => o.ans).concat(D.RIMEX[F(v.ans) ? 'f' : 'm']) })) };
T['K-914'] = { items: D.TROIS.flatMap((t) => t.slice(0, 2).map((a) => ({ q: `Écoute bien et répète : « ${a} ». Entoure son image.`, r: D.w(a), x: t.filter((o) => o !== a).map(D.w) }))) };
// letters
const cur = (s) => `<span style="display:block;padding:0 4px 9px">${K.cur(s, 22)}</span>`;
T['K-115'] = { font: true, items: D.ECRITURES.mots.map(([m, x]) => ({ q: `Voici le mot « ${m} ». Où est-il écrit en cursive ?`, lead: { html: tag(m), key: m }, r: { w: m, html: cur(m) }, x: x.map((o) => ({ w: o, html: cur(o) })) })) };
// where the sound is
const PLACE = [{ w: 'au début', get html() { return FA.place('debut', 60); }, under: 'au début' }, { w: 'à la fin', get html() { return FA.place('fin', 60); }, under: 'à la fin' }], long = (s) => (s === 'ch' ? 'ch' : D.LONGSON[s] || s);
// as many sounds at the end as at the start, and consonants that can be held on both sides: the kind of sound does not give the answer away
const DEB = { lune: 'l', moto: 'm', sac: 's', vélo: 'v', fée: 'f', roue: 'r', nez: 'n', souris: 's', chat: 'ch', mouton: 'm', lapin: 'l' }, FIN = { bus: 's', vase: 'z', bol: 'l', four: 'r', tasse: 's', poule: 'l', vache: 'ch', luge: 'j', rose: 'z', cerf: 'r', chaise: 'z' };
const ou = (w, s, r) => ({ q: `Dis « ${w} » lentement. Où entends-tu « ${long(s)} » ?`, lead: D.P(w), r, signs: PLACE });
T['K-916'] = { items: Object.entries(DEB).flatMap(([w, s], i) => { const [w2, s2] = Object.entries(FIN)[i]; return [ou(w, s, 'au début'), ou(w2, s2, 'à la fin')]; }) };
// ou or on: one of the two in every word, never both (mouton, bouton stay out)
const OUON = [{ w: 'ou', html: tag('ou') }, { w: 'on', html: tag('on') }];
T['K-378'] = { items: [['poule', 'loup', 'hibou', 'roue', 'souris', 'couteau', 'poussin', 'tambour'], ['maison', 'lion', 'avion', 'ballon', 'melon', 'citron', 'poisson', 'camion', 'cochon']].flatMap((ws, k) => ws.map((w) => ({ q: `Dis « ${w} » lentement. Entends-tu « ou » ou « on » ?`, lead: D.P(w), r: k ? 'on' : 'ou', signs: OUON }))) };
// telling, describing
T['K-928'] = { items: X.DEVINETTES.slice(8, 18).concat(X.DEVINETTES.slice(0, 8)).map((d) => ({ q: d.say, r: d.r, x: d.x })) };
T['K-937'] = { items: X.ALLONGER.filter((a) => a.lv === 2 || a.lv === 1).map((a) => ({ q: `${a.say.replace(/ …$/, '…')} Quelle image finit bien la phrase ?`, lead: a.lead, r: a.r, x: a.x })) };
// who: one child or two, boys or girls; « il » and « ils » sound alike, the verb tells (FA.HOLD holds only such verbs)
const WHO = ['il', 'elle', 'ils', 'elles'], says = (w, a) => maj(w) + ' ' + (/s$/.test(w) ? FA.HOLD[a].two : FA.HOLD[a].one);
T['K-120'] = { cols: 1, items: Object.keys(FA.HOLD).filter((a) => !/dor/.test(FA.HOLD[a].one)).flatMap((a) => WHO.map((w) => ({ q: `Écoute la phrase : « ${says(w, a)}. » De qui parle-t-on ?`, r: [w, `s:qui-${w}-${a}`], x: WHO.filter((o) => o !== w).map((o) => [o, `s:qui-${o}-${a}`]) }))) };
// the parts of a book
const VUES = { couverture: ['la couverture', 'Où voit-on la couverture, avec le titre ?'], quatrieme: ['quatrième de couverture', 'Où voit-on l’arrière du livre, la quatrième de couverture ?'], dos: ['le dos', 'Où voit-on le dos du livre, celui que l’on voit sur l’étagère ?'], pages: ['les pages', 'Où voit-on les pages du livre ouvert ?'] };
T['K-925'] = { cols: 1, items: X.ALBUMS.slice(0, 5).flatMap((c) => Object.keys(VUES).map((v) => { const f = (id) => ({ w: VUES[id][0], get html() { return FA.livre(id, c, 100, 120); } }); return { q: `Voici le livre « ${c.title} ». ${VUES[v][1]}`, r: f(v), part: v, x: Object.keys(VUES).filter((o) => o !== v).map(f) }; })) };
// tales
T['K-121'] = { items: X.OBJETS.map((o) => ({ q: o.say, lead: o.lead, r: o.r, x: o.x })) };
T['K-940'] = { cols: 2, items: X.PREVOIR.filter((a) => a.lv < 3).map((a) => ({ q: a.say, r: a.r, x: a.x })) };
// (three words at most: an answer of four words counts as a sentence of its own, build-checks.js saOf, and could stand in one form only)
const QUI = { loup: 'le loup', paille: 'cochon de paille', briques: 'cochon de briques' }, ACT = Object.keys(QUI).map((id) => ({ w: QUI[id], get html() { return K.pic('d:actor-' + id, 58); } }));
T['K-944'] = { cols: 1, items: Object.keys(QUI).flatMap((id) => X.REPLIQUES[id].flat().map((s) => ({ q: `Dans « Les Trois Petits Cochons », qui dit : « ${s} » ?`, r: QUI[id], signs: ACT }))) };
const DEUX = [{ w: 'Petit Chaperon rouge', get html() { return K.pic('d:rouge-1', 54); } }, { w: 'sept chevreaux', get html() { return K.pic('farm animals/goat', 54); } }];
T['K-943'] = { items: ['C', 'V'].flatMap((c, i) => X.COMPARER.filter((o) => o.in === c).map((o) => ({ q: `${maj(o.w)} : dans quel conte ? Le Petit Chaperon rouge, ou Le Loup et les sept chevreaux ?`, lead: o.pic, r: DEUX[i].w, signs: DEUX }))) };
// writing around us
const PAS = { pieton: ['stop'], stop: ['pieton'], farine: ['lait'], lait: ['farine'], sortie: ['ascenseur', 'metro', 'velo'], metro: ['pieton', 'velo', 'stop'], velo: ['pieton'], ascenseur: ['sortie'] };
const EC = X.AUTOUR.map(([id, say]) => ({ id, say, r: [FA.wrName(id), 'd:wr-' + id] }));
T['K-905'] = { items: EC.map((e) => ({ q: e.say, r: e.r, x: EC.filter((o) => o !== e && !(PAS[e.id] || []).includes(o.id)).map((o) => o.r) })) };
const GEN = [['album', 'une histoire', 'conte'], ['poesie', 'une poésie', 'poesie'], ['documentaire', 'un documentaire', 'documentaire']], GS = GEN.map(([, w, d]) => ({ w, get html() { return K.pic('d:txt-' + d, 56); }, under: w }));
T['K-938'] = { cols: 1, items: GEN.flatMap(([id, w]) => X.EXTRAITS[id].map((s) => ({ q: `Écoute : ${s} Qu’est-ce que c’est ?`, r: w, signs: GS }))) };
// the displays of the classroom, texts by their look, for whom one writes (what fits nearly as well is never offered beside the answer)
const BADT = { prenoms: ['alphabet', 'services'], alphabet: ['prenoms', 'boites'], services: ['prenoms'], calendrier: ['meteo'], meteo: ['calendrier'], boites: ['alphabet'] }, tool = (id) => [FA.TOOL[id].w, 'd:tool-' + id];
T['K-123'] = { items: Object.keys(X.OUTILS).flatMap((id) => X.OUTILS[id].map((s) => ({ q: s + ' Où trouves-tu la réponse ?', r: tool(id), x: Object.keys(X.OUTILS).filter((o) => o !== id && !BADT[id].includes(o)).map(tool) }))) };
const ENV = ['carte', 'message', 'affiche'].map((id) => ({ w: X.ENVOIW[id], get html() { return K.pic('d:txt-' + id, 56); }, under: X.ENVOIW[id] }));
T['K-739'] = { cols: 1, items: ['carte', 'message', 'affiche'].flatMap((id) => X.ENVOI[id].map((s) => ({ q: s + ` ${id === 'carte' && s.startsWith('Awa') ? 'Qu’écrit-elle' : 'Que faut-il écrire'} ?`, r: X.ENVOIW[id], signs: ENV }))) };
// first words
// (no misspelt word is ever shown to a child of five: one wrong word has the same first letter, the other another first letter and the same end)
const ECRIT = { vélo: 'vase moto', moto: 'mare vélo', lama: 'lune papa', bébé: 'bobo café', lune: 'lama dune', jupe: 'joli pipe', robe: 'rame tube', cube: 'café tube', domino: 'demain piano', limonade: 'lavabo salade', canapé: 'cerise bébé', tomate: 'tulipe pirate', banane: 'bouche cabane', cabane: 'citron banane', salade: 'souris malade', tulipe: 'tomate jupe' };
T['K-125'] = { items: D.MOTS2.concat(D.MOTS3).map(([m]) => ({ q: `Dis « ${m} » lentement. Où est écrit « ${m} » ?`, lead: D.P(m), r: { w: m, html: tag(m) }, x: ECRIT[m].split(' ').map((o) => ({ w: o, html: tag(o) })) })) };
const CONS = ['l', 'm', 'r', 't', 'b', 'v', 'n', 's', 'p', 'd'], VOYL = ['a', 'i', 'o', 'u', 'é'], CLOSE = { b: 'pdvm', d: 'tbn', p: 'btd', t: 'dp', m: 'nb', n: 'mdl', v: 'fb', l: 'rn', r: 'l', s: 'zc', c: 'sgk', j: 's', é: 'i', o: 'u', u: 'oi', i: 'éu', a: 'é' };
T['K-837'] = { items: D.MOTS2.concat(D.MOTS3).map(([m], i) => { const at = m.length > 4 ? 2 : i % 2 ? 1 : 2, c = m[at], set = VOYL.concat('e').includes(c) ? VOYL : CONS; return c === 'e' ? null : { q: `Dis « ${m} » lentement. Quelle lettre manque ?`, lead: { html: `<span style="display:block;padding:3px 4px">${tag(m.slice(0, at) + '_' + m.slice(at + 1))}</span>`, key: m }, r: { w: c, html: tag(c) }, x: set.filter((o) => o !== c && !(CLOSE[c] || '').includes(o) && !m.includes(o)).map((o) => ({ w: o, html: tag(o) })) }; }).filter(Boolean) };
T['K-951'] = { cols: 1, items: X.LECTEURS.map((g) => { const f = (i) => ({ w: X.ALBUMS[i].title, get html() { return FA.cover(X.ALBUMS[i], 100, 128); } }); return { q: g.say + ' Quel livre choisit-on ?', lead: 'd:head-' + g.who, r: f(g.r), x: g.x.map(f) }; }) };

const entry = (id, def) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {};
    if (String(a.locale || 'en').slice(0, 2) === 'fr' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).slice(0, 14).map((it) => card(x.rng, it, def.cols === 1)), { cols: def.cols || 2, css: CSS + (def.font ? K.fontFace().replace(/<\/?style[^>]*>/g, '') : '') });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  } };
} });
for (const [id, def] of Object.entries(T)) if (def) { const seen = new Set(); for (const it of def.items) { const k = it.q + '|' + JSON.stringify(typeof it.lead === 'string' ? it.lead : (it.lead || {}).key || '') + nameOf(it.r); if (seen.has(k)) throw new Error('fr.lit-k-checks ' + id + ': the same card twice: ' + k); seen.add(k); } }
module.exports = Object.fromEntries(Object.entries(T).filter(([, def]) => def).map(([id, def]) => [id, entry(id, def)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });

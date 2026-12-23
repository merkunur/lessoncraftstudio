/**
 * fr.writing-checks.js — les tâches d'écriture et de geste des bilans ajoutés par le lot fr-ladders (Daily Teaching System,
 * 2026-12-22) : les phrases de l'évaluation de positionnement « Écrire des phrases » (G2-278) et les deux bilans du geste
 * d'écriture en grande section (G1-964, K-117), où l'enfant trace et l'adulte regarde. Le nom du fichier le place après
 * fr.units-2-checks.js : les tâches de ce lot s'ajoutent à celles qui existent. Aucune page n'est touchée.
 */
'use strict';
const L1 = require('../fr-lit-1-kit.js');
const KIT = require('../de-check-kit.js');
const CW = require('../../../templates/components-b6/cursive-writing.js');
const SR = require('../../../primitives/school-ruling.js');
const { esc, INK } = KIT;
const nb = (s) => String(s).replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/ »/g, '\u202f»').replace(/« /g, '«\u202f');
const pic = (p) => ({ theme: p.split('/')[0], file: p.split('/')[1] });
const image = (id, p) => ({ id, prompt: 'Regarde l’image. Écris deux ou trois phrases.', picture: pic(p), linesHtml: L1.seyes(4, { w: 660 }) });
const dessin = (id, s) => ({ id, prompt: s, picture: null });
/** prompt : pour les pages de l'enseignant, qui le mettent déjà entre « » ; promptHtml : la fiche. Le mot en cursive, puis la bande où l'enfant écrit son prénom et celle où il écrit le mot */
const X = 23, W = 520, rang = (row, text) => { const g = SR.rulingGeometry({ unit: L1.UNIT, kind: 'doble', X }); return CW.cwRow({ kind: 'doble', unit: L1.UNIT, geom: g, w: W, marginX: 6, row, inner: text ? CW.cwText({ unit: L1.UNIT, text, fs: g.fs, yB: g.yB, left: 18, role: 'model' }) : '' }).replace(/#DDEBE8/g, '#E3EFEC'); };
const lab = (s) => `<span style="display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:22px;margin-top:6px;color:${INK}">${esc(s)}</span>`;
const prenom = (mot) => ({ id: 'cursive:' + mot, prompt: `Écris ton prénom. Puis écris le mot “${mot}” en attachant bien les lettres.`, picture: null,
  promptHtml: `${L1.fontFace()}${lab(nb(`Écris ton prénom. Puis écris le mot « ${mot} » en attachant bien les lettres.`))}${lab('Mon prénom')}${rang('p1')}${lab('Le mot')}${rang('m1', mot)}` });

const WRITE = {
  'G2-278': [image('phrases:chat', 'animals/cat'), image('phrases:tortue', 'animals/turtle')],
  'G1-964': [dessin('dessin:pluie', 'Dessine la pluie qui tombe. Dessine ensuite un long chemin, puis des vagues.'), dessin('dessin:douche', 'Dessine l’eau qui coule de la douche. Dessine ensuite une longue route, puis des montagnes.')],
  'K-117': [prenom('lama'), prenom('dame')],
};
const entry = (id) => ({ chain(spec) {
  const before = typeof spec.checkWrite === 'function' ? spec.checkWrite : null;
  return { checkWrite(args, ctx) {
    const old = before ? before.call(this, args, ctx) : { tasks: [] };
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'fr' || (this && this.id && this.id !== id)) return old;
    return { ...old, tasks: (old.tasks || []).filter((t) => !WRITE[id].some((x) => x.id === t.id)).concat(WRITE[id]) };
  } };
} });
module.exports = Object.fromEntries(Object.keys(WRITE).map((id) => [id, entry(id)]));

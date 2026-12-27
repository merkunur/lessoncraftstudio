#!/usr/bin/env node
/**
 * The Finnish curriculum pages (Daily Teaching System, Part 6). The Perusopetuksen opetussuunnitelman perusteet 2014 state
 * their goals (T1, T2 …) for vuosiluokat 1-2 and 3-6, with contents (S1 …) beside them; the esiopetus has areas with unnumbered
 * sentences. A line of a page is one goal with the lessons under it. Teachers type "opetussuunnitelma 1. luokka",
 * "esiopetuksen opetussuunnitelma" (docs/SEO/daily-system-demand/report.fi.md).
 *
 *   node scripts/curriculum-pages/lists/build-fi-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=fi
 *
 * RUN IT ONLY WHEN THE UNITS OF A PAGE EXIST, with --only= naming the pages that are ready: a page needs 15 goals with lessons,
 * or 8 when that is at least 80 % of its goals. Until then defs/fi.json holds no page. Uskonto and elämänkatsomustieto are two
 * subjects with their own goals: two pages, always published together. A sentence of the esiopetus that is no goal for children
 * (a duty of the staff, an introduction) goes into `notGoals` with its reason.
 */
'use strict';
// S1, S2 … are content areas (sisältöalueet), no goals: they are not counted on a page
const CONTENTS = (fw) => Object.fromEntries(require('../../../frontend/content/curricula/fi/framework.json').nodes.filter((n) => n.f === fw && n.parent && /\.S\d+$/.test(n.id)).map((n) => [n.id, 'a content area (sisältöalue), no goal']));
const GRADES = { registry: 'fi', grades: ['1-2', '3-6'], gradeLabel: '1.–3. luokka' };
const ESI = { registry: 'fi', framework: 'esiopetus2014', partsTitle: 'Oppimiskokonaisuus', grades: ['K'], unitGrades: ['K'], gradeLabel: 'esiopetus' };
const PAGES = [
  {
    id: 'ops2014-matematiikka', framework: 'ops2014-matematiikka', partsTitle: 'Matematiikka', subject: 'math', ...GRADES,
    slug: 'ops-2014-matematiikka-1-3-luokka',
    title: 'Matematiikan tavoitteet (OPS 2014) ja oppituntimme 1.–3. luokalle',
    metaTitle: 'OPS 2014: matematiikan tavoitteet ja oppitunnit, 1.–3. lk',
    metaDescription: 'Opetussuunnitelman perusteiden 2014 matematiikan tavoitteet vuosiluokille 1–2 ja 3–6: mihin tavoitteisiin meillä on oppitunteja ja tehtäväarkkeja.',
  },
  {
    id: 'ops2014-aidinkieli', framework: 'ops2014-aidinkieli', partsTitle: 'Suomen kieli ja kirjallisuus', subject: 'ela', ...GRADES,
    slug: 'ops-2014-aidinkieli-1-3-luokka',
    title: 'Äidinkielen ja kirjallisuuden tavoitteet (OPS 2014) ja oppituntimme 1.–3. luokalle',
    metaTitle: 'OPS 2014: äidinkielen tavoitteet ja oppitunnit, 1.–3. lk',
    metaDescription: 'Opetussuunnitelman perusteiden 2014 suomen kielen ja kirjallisuuden tavoitteet vuosiluokille 1–2 ja 3–6 sekä niihin sopivat oppitunnit ja tehtäväarkit.',
  },
  {
    id: 'ops2014-ymparistooppi', framework: 'ops2014-ymparistooppi', partsTitle: 'Ympäristöoppi', subject: 'science', ...GRADES,
    slug: 'ops-2014-ymparistooppi-1-3-luokka',
    title: 'Ympäristöopin tavoitteet (OPS 2014) ja oppituntimme 1.–3. luokalle',
    metaTitle: 'OPS 2014: ympäristöopin tavoitteet ja oppitunnit, 1.–3. lk',
    metaDescription: 'Opetussuunnitelman perusteiden 2014 ympäristöopin tavoitteet vuosiluokille 1–2 ja 3–6 sekä niihin sopivat oppitunnit ja tehtäväarkit 1.–3. luokalle.',
  },
  {
    id: 'ops2014-uskonto', framework: 'ops2014-uskonto', partsTitle: 'Uskonto', subject: 'uskonto', ...GRADES,
    slug: 'ops-2014-uskonto-1-3-luokka',
    title: 'Uskonnon tavoitteet (OPS 2014) ja oppituntimme 1.–3. luokalle',
    metaTitle: 'OPS 2014: uskonnon tavoitteet ja oppitunnit, 1.–3. luokka',
    metaDescription: 'Opetussuunnitelman perusteiden 2014 uskonnon tavoitteet vuosiluokille 1–2 ja 3–6 sekä niihin sopivat oppitunnit ja tehtäväarkit, koko luokalle yhdessä.',
  },
  {
    id: 'ops2014-elamankatsomustieto', framework: 'ops2014-elamankatsomustieto', partsTitle: 'Elämänkatsomustieto', subject: 'elamankatsomustieto', ...GRADES,
    slug: 'ops-2014-elamankatsomustieto-1-3-luokka',
    title: 'Elämänkatsomustiedon tavoitteet (OPS 2014) ja oppituntimme 1.–3. luokalle',
    metaTitle: 'OPS 2014: elämänkatsomustiedon tavoitteet, 1.–3. luokka',
    metaDescription: 'Opetussuunnitelman perusteiden 2014 elämänkatsomustiedon tavoitteet vuosiluokille 1–2 ja 3–6 sekä niihin sopivat oppitunnit, koko luokalle yhdessä.',
  },
  {
    id: 'esiopetus2014-kielet', ...ESI, areas: ['ESI.4.3.2'], subject: 'literacy',
    slug: 'esiopetuksen-opetussuunnitelma-kielten-rikas-maailma',
    title: 'Kielten rikas maailma: esiopetuksen perusteet 2014 ja tuokiomme',
    metaTitle: 'Kielten rikas maailma: esiopetuksen tavoitteet ja tuokiot',
    metaDescription: 'Esiopetuksen opetussuunnitelman perusteet 2014, Kielten rikas maailma: mihin kohtiin meillä on tuokioita. Riimejä, tavuja, äänteitä, kirjaimia ja tarinoita.',
  },
  {
    id: 'esiopetus2014-ymparisto', ...ESI, areas: ['ESI.4.3.4'], subject: 'science',
    slug: 'esiopetuksen-opetussuunnitelma-tutkin-ja-toimin-ymparistossani',
    title: 'Tutkin ja toimin ympäristössäni: esiopetuksen perusteet 2014 ja tuokiomme',
    metaTitle: 'Tutkin ja toimin ympäristössäni: esiopetuksen tuokiot',
    metaDescription: 'Esiopetuksen opetussuunnitelman perusteet 2014, Tutkin ja toimin ympäristössäni: tuokiomme matematiikkaan, luontoon ja tekniikkaan, kohta kohdalta.',
  },
  {
    id: 'esiopetus2014-yhteiso', ...ESI, areas: ['ESI.4.3.3'], subject: 'social',
    slug: 'esiopetuksen-opetussuunnitelma-mina-ja-meidan-yhteisomme',
    title: 'Minä ja meidän yhteisömme: esiopetuksen perusteet 2014 ja tuokiomme',
    metaTitle: 'Minä ja meidän yhteisömme: esiopetuksen tuokiot',
    metaDescription: 'Esiopetuksen opetussuunnitelman perusteet 2014, Minä ja meidän yhteisömme: tuokiomme kavereista, perheistä, juhlista, katsomuksista ja lähiympäristöstä.',
  },
  {
    id: 'esiopetus2014-kasvu', ...ESI, areas: ['ESI.4.3.5'], subject: 'kasvu',
    slug: 'esiopetuksen-opetussuunnitelma-kasvan-liikun-ja-kehityn',
    title: 'Kasvan, liikun ja kehityn: esiopetuksen perusteet 2014 ja tuokiomme',
    metaTitle: 'Kasvan, liikun ja kehityn: esiopetuksen tuokiot',
    metaDescription: 'Esiopetuksen opetussuunnitelman perusteet 2014, Kasvan, liikun ja kehityn: tuokiomme ruoasta, unesta, terveydestä, tunteista, turvallisuudesta ja liikkeestä.',
  },
  // (fi-units-themes-a, 2026-12-27) the Vasu 2022 on ONE page: laaja-alainen osaaminen (2.7) and the five oppimisen alueet (4.5), with the
  // lessons of the theme year only (`themes`); its arts and movement parts carry framework keys of their own in the registry
  {
    id: 'vasu2022', registry: 'fi', framework: 'vasu2022', frameworks: ['vasu2022-arts', 'vasu2022-pe'], themes: true, partsTitle: 'Vasun alueet', subject: 'vasu2022', grades: ['P'], gradeLabel: 'varhaiskasvatus, 3–5 v.',
    slug: 'varhaiskasvatussuunnitelman-perusteet-2022-teemat',
    title: 'Varhaiskasvatussuunnitelman perusteet 2022 ja teemamme 3–5-vuotiaille',
    metaTitle: 'Vasun perusteet 2022: alueet ja teemat 3–5-vuotiaille',
    metaDescription: 'Varhaiskasvatussuunnitelman perusteet 2022 alue alueelta: mitkä teemamme ja toimintatuokiomme sopivat oppimisen alueisiin ja laaja-alaiseen osaamiseen.',
  },
];
module.exports = PAGES;
for (const p of PAGES) if (/^ops2014-/.test(p.framework)) p.notGoals = { ...CONTENTS(p.framework), ...p.notGoals };
if (require.main === module) {
  const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
  const unknown = only.filter((id) => !PAGES.some((p) => p.id === id));
  if (!only.length || unknown.length) { console.error('name the pages that are ready: --only=<id>,...' + (unknown.length ? ' (unknown: ' + unknown.join(', ') + ')' : '') + '\n  ' + PAGES.map((p) => p.id).join('\n  ')); process.exit(2); }
  require('./_write-defs.js')('fi', PAGES.filter((p) => only.includes(p.id)));
}

/**
 * _no-lit-k-kort.js: the page for the adult that three picture types without words get in Norwegian (K-535 same first sound,
 * K-537 rhyme memory, K-538 which does not rhyme; batch no-lit-k, 2026-12-22). A child can only judge the first sound or the
 * rhyme when everybody uses the same name for the picture, so the adult gets every name, card by card. The child's page stays
 * the one of the type; only the pen (a picture that looks like a pencil) is shown as a pen. Used through chain in no.lit-k.js:
 * no other language and no maker page changes.
 */
'use strict';
const { fileUri } = require('../../../image-cache/resolve.js');
const K = require('./_no-lit-k-kit.js');
/** another right name of the same picture: word on the page -> what the child may say */
const OGSA = { ovn: 'komfyr', vask: 'kum', ørn: 'fugl', istapp: 'is', ispinne: 'is', mark: 'meitemark', tog: 'lokomotiv', ansikt: 'fjes', teip: 'tape', sel: 'kobbe', krakk: 'stol', brus: 'cola', lås: 'hengelås', port: 'grind', bein: 'legg',
  kost: 'feiekost', rake: 'rive', lokk: 'grytelokk', kopp: 'krus', kajakk: 'båt', pakke: 'eske', brev: 'konvolutt', kort: 'kortstokk', tau: 'rep', pai: 'kake' };
/** a name that belongs to another thing: the adult says the right word */
const IKKE = { nisse: 'alv', jakke: 'genser', peis: 'bål', dukke: 'jente', kål: 'salat', gås: 'and', mopp: 'kost', hane: 'høne', hjort: 'elg', pose: 'veske' };
const store = (s) => s[0].toUpperCase() + s.slice(1);
const flere = (words) => { const of = (M) => words.filter((w) => M[w]).sort((x, y) => (y === 'rake') - (x === 'rake')).slice(0, 5), a = of(OGSA), i = of(IKKE);
  const t = [a.length ? `${store(a.map((w) => `${w} (noen sier ${OGSA[w]})`).join(', '))}. Si: «Det kan vi også si. I dag bruker vi ordet ${a[0]}.»` : '', i.length ? `Lett å blande: ${i.map((w) => `${w} (ikke ${IKKE[w]})`).join(', ')}.` : ''].filter(Boolean);
  return t.length ? ['Når barnet sier et annet ord', t.join('\n')] : null; };
const nr = (a) => a.map((s, i) => `${i + 1}: ${s}`).join('\n');
const PAGE = {
  'K-535': (m) => { const c = m.pairs.map((x) => /^(.+)\/(.+) (same|different)$/.exec(x).slice(1)), of = (k) => c.map((x, i) => (x[2] === k ? i + 1 : 0)).filter(Boolean).join(', ');
    return { title: 'Samme lyd først?', o: { doel: 'Å høre om to ord begynner med den samme lyden.', namen: nr(c.map(([a, b]) => `${a} – ${b}`)), zo: 'Si navnet på bildene sammen først. Si så de to ordene en gang til, og gjør den første lyden litt sterkere. Barnet lytter og setter ring rundt haken eller krysset.', key: `Samme lyd først (haken): ${of('same')}.\nIkke samme lyd (krysset): ${of('different')}.`, weten: flere(c.flatMap((x) => x.slice(0, 2))), daarna: 'Finn noe i rommet som begynner med samme lyd som navnet ditt.' } }; },
  'K-537': (m) => { const c = m.pairs.map((x) => x.split('/')), w = c.flat();
    return { title: 'Rimkort til å snu', o: { doel: 'Å høre at to ord rimer.', namen: w.slice().sort((a, b) => a.localeCompare(b, 'no')).join(', '), zo: 'Klipp ut kortene. Hjelp til med saksa der det trengs. Legg kortene med bildet opp først, og si navnene sammen.' + (w.includes('rake') ? ' «Dette er en rake. Noen sier rive.»' : '') + ' Snu dem så med bildet ned. Den som snur to kort, sier ordene høyt og hører om de rimer.', key: c.map(([a, b]) => `${store(a)} – ${b}`).join('\n'), weten: flere(w), daarna: 'Finn på et tredje ord som rimer på paret. Tulleord er lov.' } }; },
  'K-538': (m, html) => { const c = [...html.matchAll(/data-lcs-rhyme-row="[^"]*" data-lcs-odd="([^"]*)"(.*?)(?=data-lcs-rhyme-row=|$)/gs)].map((x) => [x[1], [...x[2].matchAll(/data-lcs-rhyme-pic="([^"]*)"/g)].map((y) => y[1])]);
    return { title: 'Hvilket ord rimer ikke?', o: { doel: 'Å høre hvilke to ord som rimer, og hvilket ord som ikke gjør det.', namen: nr(c.map(([, w]) => w.join(', '))), zo: 'Si navnet på de tre bildene sammen, rad for rad. Si dem en gang til, og la barnet lytte til slutten av ordene. Barnet setter ring rundt bildet som ikke rimer.', key: c.map(([odd, w]) => `${store(odd)} rimer ikke. ${store(w.filter((x) => x !== odd)[0])} og ${w.filter((x) => x !== odd)[1]} rimer.`), weten: flere(c.flatMap((x) => x[1])), daarna: 'Finn på enda et ord som rimer på de to.' } }; },
};
/** the wrapped build: Norwegian pages of the catalogue only; a maker page (ctx.overrides, ctx.slotsOut) stays as it is */
const chain = (id) => (spec) => {
  const own = spec.build;
  return { ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), no: '5-7' }, build(a, ctx) {
    const r = own.call(this, a, ctx);
    if (String(a.locale || 'en').slice(0, 2) !== 'no' || !r || (ctx && (ctx.overrides || ctx.slotsOut))) return r;
    const p = PAGE[id](r.meta, r.bodyHtml), bodyHtml = id === 'K-535' ? r.bodyHtml.split(fileUri('around the house', 'pen')).join(fileUri('classroom', 'pen')) : r.bodyHtml;
    return { ...r, bodyHtml, extraPages: [...(r.extraPages || []), ...K.doc(p.title, '', {}, p.o).extraPages] };
  } };
};
module.exports = { KORT: ['K-535', 'K-537', 'K-538'], chain, OGSA, IKKE };

#!/usr/bin/env node
/**
 * The Italian curriculum pages (Daily Teaching System, Part 6). The Indicazioni nazionali of 2012 state the "Obiettivi di
 * apprendimento al termine della classe terza" of each subject. The five campi di esperienza of the
 * scuola dell'infanzia (Indicazioni 2025) stand on one page (31 Dec 2026). DRAFT texts, native pass owed.
 *
 *   node scripts/curriculum-pages/lists/build-it-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=it
 *
 * Run it only when the units of a page exist (15 goals with lessons, or 8 when that is at least 80 %). Rules: lists/_run-defs.js.
 */
'use strict';
// (2 January 2027) Two documents are in force side by side in the school year 2026/27: the Indicazioni of 2025 in class 1, those of 2012 in classes 2 and 3.
// Each subject has ONE page with the goals of both, the traguardi of 2012 included; educazione civica (Linee guida 2024) has its own.
const P = { registry: 'it', status: 'live', grades: ['1-3', '1-2', '1', '2', '3', '1-5'], unitGrades: ['1', '2', '3'], gradeLabel: 'classi 1ª, 2ª e 3ª' };
// The goals stand under the headings of the document (`domain` in the registry), and those under document + class: «Indicazioni 2025: fine della classe terza» › «Scrittura».
const FW = require('../../../frontend/content/curricula/it/framework.json');
const CIVICA = {
  1: 'Persone, regole e comunità', 2: 'Stato, Comune e istituzioni', 3: 'Regole della vita insieme e sicurezza', 4: 'Salute e benessere',
  5: 'Lavoro ed economia', 6: 'Ambiente, clima e rischi', 7: 'Beni comuni e patrimonio', 8: 'Denaro e risparmio', 9: 'Legalità',
  10: 'Cercare e valutare informazioni', 11: 'Comunicare in rete', 12: 'Identità, dati e benessere digitale',
};
const WHEN = (id, year) => year === 2025 ? (/^STO25\.[SAB]/.test(id) ? 'Indicazioni 2025: conoscenze anno per anno' : /\.C\d/.test(id) ? 'Indicazioni 2025: fine della classe quinta' : 'Indicazioni 2025: fine della classe terza')
  : /\.T\d/.test(id) ? 'Indicazioni 2012: traguardi a fine primaria' : 'Indicazioni 2012: fine della classe terza';
const NAME = { italiano: 'Italiano', matematica: 'Matematica', scienze: 'Scienze', tecnologia: 'Tecnologia', storia: 'Storia', geografia: 'Geografia' };
/** the frameworks of a page (2025 first) and the heading of each of its goals */
const frames = (...s) => {
  const list = [2025, 2012].flatMap((y) => s.flatMap((x) => ['indicazioni-' + y + '-' + x, 'indicazioni-' + y + '-' + x + '-traguardi'])).filter((k) => FW.frameworks.some((f) => f.key === k));
  const domainOf = {};
  for (const n of FW.nodes) if (list.includes(n.f) && n.kind !== 'area' && !/^4/.test(n.grade)) {
    const [, year, disc] = n.f.split('-');
    domainOf[n.id] = (s.length > 1 ? NAME[disc] + ', ' : '') + WHEN(n.id, +year) + ' › ' + (n.domain || FW.nodes.find((x) => x.id === n.parent).text);
  }
  return { framework: list[0], frameworks: list.slice(1), frameworkShort: 'Indicazioni nazionali 2012 e 2025', partBy: 'domain', order: 'frameworks', domainOf };
};
const PAGES = [
  {
    id: 'indicazioni-italiano', ...P, ...frames('italiano'), partsTitle: 'Italiano', subject: 'ela',
    slug: 'indicazioni-nazionali-italiano-scuola-primaria',
    title: 'Indicazioni nazionali di italiano: obiettivi 2012 e 2025 per le classi 1ª, 2ª e 3ª',
    metaTitle: 'Indicazioni nazionali italiano: obiettivi primaria 1ª-3ª',
    metaDescription: 'Obiettivi di italiano delle Indicazioni nazionali 2012 e 2025 per le classi 1ª, 2ª e 3ª: lettura, scrittura, lessico e grammatica, con lezioni e schede.',
  },
  {
    id: 'indicazioni-matematica', ...P, ...frames('matematica'), partsTitle: 'Matematica', subject: 'math',
    slug: 'indicazioni-nazionali-matematica-scuola-primaria',
    title: 'Indicazioni nazionali di matematica: obiettivi 2012 e 2025 per le classi 1ª, 2ª e 3ª',
    metaTitle: 'Indicazioni nazionali matematica: obiettivi 1ª, 2ª e 3ª',
    metaDescription: 'Obiettivi di matematica delle Indicazioni nazionali 2012 e 2025 per le classi prima, seconda e terza: numeri, figure, misure, dati, con lezioni e schede.',
  },
  {
    id: 'indicazioni-scienze', ...P, ...frames('scienze', 'tecnologia'), partsTitle: 'Scienze e tecnologia', subject: 'science',
    slug: 'indicazioni-nazionali-scienze-tecnologia-scuola-primaria',
    title: 'Indicazioni nazionali di scienze e tecnologia: obiettivi per le classi 1ª, 2ª e 3ª',
    metaTitle: 'Indicazioni nazionali scienze: obiettivi 1ª, 2ª e 3ª',
    metaDescription: 'Obiettivi di scienze e tecnologia delle Indicazioni nazionali 2012 e 2025 per le classi 1ª, 2ª e 3ª: materiali, acqua, piante, animali, con lezioni e schede.',
  },
  {
    id: 'indicazioni-storia-geografia', ...P, ...frames('storia', 'geografia'), partsTitle: 'Storia e geografia', subject: 'social',
    slug: 'indicazioni-nazionali-storia-geografia-scuola-primaria',
    title: 'Indicazioni nazionali di storia e geografia: obiettivi per le classi 1ª, 2ª e 3ª',
    metaTitle: 'Indicazioni nazionali storia e geografia: obiettivi 1ª-3ª',
    metaDescription: 'Obiettivi di storia e geografia delle Indicazioni nazionali 2012 e 2025 per le classi 1ª, 2ª e 3ª: tempo, fonti, carte e paesaggi, con lezioni e schede.',
  },
  {
    id: 'educazione-civica', ...P, framework: 'linee-guida-2024-educazione-civica', partBy: 'domain', ownNames: true, domainOf: Object.fromEntries(FW.nodes.filter((n) => /^CIV\.\d+/.test(n.id)).map((n) => [n.id, FW.nodes.find((a) => a.id === (+n.id.split('.')[1] < 5 ? 'CIV.C' : +n.id.split('.')[1] < 10 ? 'CIV.S' : 'CIV.D')).text + ' › Traguardo ' + n.id.split('.')[1] + ': ' + CIVICA[n.id.split('.')[1]]])), partsTitle: 'Educazione civica', subject: 'linee-guida-2024-educazione-civica',
    slug: 'linee-guida-educazione-civica-2024-scuola-primaria',
    title: 'Linee guida di educazione civica 2024: obiettivi e lezioni per le classi 1ª, 2ª e 3ª',
    metaTitle: 'Educazione civica primaria: linee guida 2024 e lezioni',
    metaDescription: 'Le linee guida 2024 di educazione civica per la scuola primaria, obiettivo per obiettivo: Costituzione, ambiente e cittadinanza digitale, con lezioni e schede.',
  },
  // (it-units-lit-k1, 2026-12-31) the Indicazioni of 2025 for the scuola dell'infanzia: the five campi di esperienza and the passage to the primaria on ONE page, with the lessons of all the ages from 3 to 5
  {
    id: 'indicazioni-2025-infanzia', registry: 'it', framework: 'indicazioni-2025-infanzia', frameworks: ['indicazioni-2025-infanzia-arts', 'indicazioni-2025-infanzia-pe'], partsTitle: 'Campi di esperienza', subject: 'indicazioni-2025-infanzia', grades: ['P', 'K'], unitGrades: ['P', 'K'], gradeLabel: 'scuola dell’infanzia, attività per i 5 anni',   // «3-5 anni» again when units for the 3- and the 4-year-olds stand on the page; the same line in metaDescription and in ui.it.json (lead)
    slug: 'indicazioni-nazionali-2025-scuola-infanzia-campi-di-esperienza',
    title: 'Indicazioni nazionali 2025 per la scuola dell’infanzia: campi di esperienza e attività',
    metaTitle: 'Indicazioni nazionali 2025 infanzia: campi di esperienza',
    metaDescription: 'Le Indicazioni nazionali 2025 per la scuola dell’infanzia, campo per campo: per quanti obiettivi trovi qui una proposta, con attività e schede per i 5 anni.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('it', PAGES);

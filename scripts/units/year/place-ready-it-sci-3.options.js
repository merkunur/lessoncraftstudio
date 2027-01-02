'use strict';
// Scienze e tecnologia, classe terza (2027-01-01, UW4): 10 units, the whole year of 34 weeks, two or three hours a week. What needs days (salt water that dries, the thermometer at noon, the bean) starts in the first lesson of its unit.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['it3-sci-materia', 'it3-sci-acqua', 'it3-sci-terra', 'it3-sci-corpo', 'it3-sci-forze', 'it3-sci-energia', 'it3-sci-piante', 'it3-sci-animali', 'it3-sci-cielo', 'it3-sci-sicurezza'];
const WORDS = {
  'it3-sci-materia': { title: 'La materia: stati, volumi, miscugli', metaTitle: 'Stati della materia in classe terza: schede e UDA', metaDescription: 'La materia in classe terza: {L} lezioni con esperimenti in {W} settimane su passaggi di stato, volume dei liquidi e dei solidi, miscugli, separazioni e relazione.',
    order: ['3:changes-of-state', '3:same-volume-new-shape', '3:water-rises-when-immersed', '3:mixing-substances', '3:separate-a-mixture', '3:investigation'] },
  'it3-sci-acqua': { title: 'L’acqua, il tempo e il clima che cambia', metaTitle: 'Il ciclo dell’acqua in classe terza: schede e UDA', metaDescription: 'Acqua e clima in classe terza: {L} lezioni in {W} settimane su ciclo dell’acqua, acquedotto, risparmio, dati del tempo, previsioni e ghiacciai che si ritirano.',
    order: ['3:water-cycle', '3:weather-data', '3:drinking-water', '3:save-water', '3:water-pollution', '3:weather-forecast-online', '3:climate-is-changing'] },
  'it3-sci-terra': { title: 'Rocce, fossili e suolo', metaTitle: 'Rocce, fossili e suolo in classe terza: schede', metaDescription: 'Rocce, fossili e suolo in classe terza: {L} lezioni in {W} settimane su rocce italiane, fossili di Bolca e Ciro, vulcani e frane, vita nel suolo e usi del bosco.',
    order: ['3:life-in-the-soil', '3:uses-of-the-forest', '3:finnish-rocks', '3:fossils', '3:slow-fast-earth-changes'] },
  'it3-sci-corpo': { title: 'Il corpo al lavoro', metaTitle: 'Il corpo umano in classe terza: schede e UDA', metaDescription: 'Il corpo umano in classe terza: {L} lezioni in {W} settimane su ossa e muscoli, battito, respiro, digestione, difese, etichette, sonno e schermi con misure.',
    order: ['3:skeleton-muscles', '3:measure-pulse', '3:lungs-and-breathing', '3:way-of-the-food', '3:outer-defence', '3:read-the-label', '3:sleep-screens-play'] },
  'it3-sci-forze': { title: 'Forze, calamite e macchine', metaTitle: 'Forze e calamite in classe terza: esperimenti', metaDescription: 'Forze e calamite in classe terza: {L} lezioni con esperimenti in {W} settimane su che cosa attira la calamita, poli e bussola, attrito, dinamometro e ingranaggi.',
    order: ['3:what-magnets-pull', '3:magnet-poles', '3:friction', '3:dynamometer', '3:levers-spin-and-gears'] },
  'it3-sci-energia': { title: 'Energia, circuiti e computer', metaTitle: 'Elettricità e computer in classe terza: schede', metaDescription: 'Energia e tecnologia in classe terza: {L} lezioni in {W} settimane su circuito, pericoli della corrente, campanello e torcia, fonti di energia, programmi e testi.',
    order: ['3:electric-circuit', '3:electricity-safety', '3:how-a-device-works', '3:energy-sources', '3:controlled-by-a-program', '3:type-correct-save'] },
  'it3-sci-piante': { title: 'Piante: dal fiore al frutto', metaTitle: 'Le piante in classe terza: schede, fiore e frutto', metaDescription: 'Le piante in classe terza: {L} lezioni in {W} settimane su parti del fiore, dal seme al frutto, crescita misurata e chiave per riconoscere le piante.',
    order: ['3:flower-parts', '3:from-seed-to-fruit', '3:graph-a-growing-plant', '3:identify-meadow-plants'] },
  'it3-sci-animali': { title: 'Animali: vita, travestimenti, reti', metaTitle: 'Catena e rete alimentare in classe terza: schede, UDA', metaDescription: 'Gli animali in classe terza: {L} lezioni in {W} settimane su carta d’identità, cicli di vita, mimetismo, reti alimentari, inverno, lupo e cane e vita sulla costa.',
    order: ['3:living-thing-id-card', '3:life-cycles-compare', '3:camouflage', '3:forest-food-web', '3:wolf-and-dog', '3:life-by-the-sea', '3:migration-hibernation-dormancy'] },
  'it3-sci-cielo': { title: 'Il cielo: pianeti, Terra e spazio', metaTitle: 'Il Sistema solare in classe terza: schede e UDA', metaDescription: 'Il cielo in classe terza: {L} lezioni in {W} settimane sui pianeti in ordine, il modello di Sole, Terra e Luna, le stagioni e gli italiani nello spazio.',
    order: ['3:models-sun-earth-moon', '3:planets', '3:why-the-seasons-change', '3:people-in-space-timeline'] },
  'it3-sci-sicurezza': { title: 'Sicuri in bici, in casa, all’aperto', metaTitle: 'Bici e sicurezza in classe terza: schede e UDA', metaDescription: 'Sicurezza in classe terza: {L} lezioni in {W} settimane su bici in regola, segnali per ciclisti, pericoli nascosti, piano di fuga e piccole ferite.',
    order: ['3:safe-bicycle', '3:cycling-signs-and-rules', '3:anticipate-traffic-dangers', '3:fire-escape-plan', '3:first-aid-small-injuries'] },
};
module.exports = {
  lists: ['it-science-3'], grade: '3', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    '3:changes-of-state': D1, '3:same-volume-new-shape': D1, '3:water-rises-when-immersed': { ...D2, types: ['G3-255'] }, '3:mixing-substances': D2, '3:separate-a-mixture': D2, '3:investigation': D1,
    '3:water-cycle': D1, '3:weather-data': D2, '3:drinking-water': D1, '3:save-water': D1, '3:water-pollution': D1, '3:weather-forecast-online': D1, '3:climate-is-changing': D2,
    '3:life-in-the-soil': D1, '3:uses-of-the-forest': D1, '3:finnish-rocks': D2, '3:fossils': D1, '3:slow-fast-earth-changes': D1,
    '3:skeleton-muscles': D2, '3:measure-pulse': D2, '3:lungs-and-breathing': D1, '3:way-of-the-food': D1, '3:outer-defence': D1, '3:read-the-label': D1, '3:sleep-screens-play': D1,
    '3:what-magnets-pull': D1, '3:magnet-poles': D1, '3:friction': D2, '3:dynamometer': { ...D1, types: ['G3-256'] }, '3:levers-spin-and-gears': D1,
    '3:electric-circuit': D2, '3:electricity-safety': D1, '3:how-a-device-works': D2, '3:energy-sources': D1, '3:controlled-by-a-program': D1, '3:type-correct-save': D2,
    '3:flower-parts': D1, '3:from-seed-to-fruit': D1, '3:graph-a-growing-plant': D2, '3:identify-meadow-plants': D2,
    '3:living-thing-id-card': D2, '3:life-cycles-compare': D1, '3:camouflage': D1, '3:forest-food-web': D2, '3:wolf-and-dog': D1, '3:life-by-the-sea': D1, '3:migration-hibernation-dormancy': D1,
    '3:models-sun-earth-moon': D1, '3:planets': D1, '3:why-the-seasons-change': D1, '3:people-in-space-timeline': D1,
    '3:safe-bicycle': D1, '3:cycling-signs-and-rules': D1, '3:anticipate-traffic-dangers': D1, '3:fire-escape-plan': D2, '3:first-aid-small-injuries': D1,
  },
  PLANS: [{
    id: 'plan-3-science', slug: 'programmazione-annuale-scienze-classe-terza', grade: '3', subject: 'science',
    title: 'Scienze e tecnologia, classe terza: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale di scienze, classe terza',
    metaDescription: 'Programmazione annuale di scienze e tecnologia per la classe terza: {weeks} settimane, {units} unità con lezioni, esperimenti, schede e verifiche pronte.',
    units: K,
  }],
};

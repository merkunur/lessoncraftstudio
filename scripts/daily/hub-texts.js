#!/usr/bin/env node
/**
 * The overview pages of a language whose first unit is live but not yet its year (2026-12-29): a short text that is true today, and the
 * full text back when the year stands.   node scripts/daily/hub-texts.js <it|es|pt> first|full
 * `first` keeps the full texts in frontend/content/units/hub-full.<loc>.json; `full` puts them back and deletes that file.
 */
'use strict';
const fs = require('fs'), path = require('path'), C = path.join(__dirname, '..', '..', 'frontend', 'content'), [loc, mode] = process.argv.slice(2);
const FIRST = {
  it: { units: { hubMetaDescription: 'Unità di apprendimento per la scuola dell’infanzia (3, 4 e 5 anni) e la classe prima: ogni lezione ha un obiettivo, le schede da stampare e le note.', hubEyebrow: 'Scuola dell’infanzia e classe prima' }, 'sub-plans': { hubMetaDescription: 'Lezioni di supplenza pronte per i 5 anni dell’infanzia e la classe prima: due schede, due schede in più e una traccia passo per passo per il supplente.' }, assessments: { hubMetaDescription: 'Verifiche brevi da stampare per la classe prima e osservazioni per i 5 anni dell’infanzia: una prima dell’unità e una dopo, con le soluzioni.', hubEyebrow: 'Scuola dell’infanzia e classe prima' } },
  es: { units: { hubMetaDescription: 'Secuencias didácticas de matemáticas para primaria: cada sesión con su propósito, hojas para imprimir y notas para el docente, listas para tu grupo.', hubEyebrow: 'Primaria' }, 'sub-plans': { hubMetaDescription: 'Clases listas para cubrir una suplencia en primaria: una clase con dos hojas, dos hojas extra y un guion paso a paso para quien cubre al grupo.' }, assessments: { hubMetaDescription: 'Evaluaciones cortas para imprimir de matemáticas para primaria: una antes de la secuencia y otra después, con respuestas y páginas para el docente.', hubEyebrow: 'Primaria' } },
  pt: { units: { hubMetaDescription: 'Sequências didáticas de matemática para os anos iniciais: cada aula com objetivo, fichas para imprimir e notas para o professor, prontas para usar.', hubEyebrow: 'Anos iniciais' }, 'sub-plans': { hubMetaDescription: 'Aulas prontas para o professor substituto nos anos iniciais: uma aula com duas fichas, duas fichas extras e um roteiro passo a passo.' }, assessments: { hubMetaDescription: 'Avaliações curtas para imprimir de matemática para os anos iniciais: uma antes da sequência e outra depois, com respostas e páginas para o professor.', hubEyebrow: 'Anos iniciais' } },
}[loc];
if (!FIRST || !['first', 'full'].includes(mode)) throw new Error('node scripts/daily/hub-texts.js <it|es|pt> first|full');
const KEEP = path.join(C, 'units', 'hub-full.' + loc + '.json'), kept = fs.existsSync(KEEP) ? JSON.parse(fs.readFileSync(KEEP, 'utf8')) : null;
if (mode === 'full' && !kept) { console.log(loc + ': the full texts stand already'); process.exit(0); }
if (mode === 'first' && kept) { console.log(loc + ': the first texts stand already'); process.exit(0); }
const full = {};
for (const area of Object.keys(FIRST)) {
  const f = path.join(C, area, 'ui.' + loc + '.json'); let t = fs.readFileSync(f, 'utf8'); const ui = JSON.parse(t), to = mode === 'first' ? FIRST[area] : kept[area]; full[area] = {};
  for (const [k, v] of Object.entries(to)) { const a = '"' + k + '": ' + JSON.stringify(ui[k]); if (t.split(a).length !== 2) throw new Error(f + ' ' + k); full[area][k] = ui[k]; t = t.replace(a, () => '"' + k + '": ' + JSON.stringify(v)); }
  JSON.parse(t); fs.writeFileSync(f, t);
}
if (mode === 'first') fs.writeFileSync(KEEP, JSON.stringify(full, null, 1) + '\n'); else fs.unlinkSync(KEEP);
console.log(loc + ': ' + mode + ' texts written');

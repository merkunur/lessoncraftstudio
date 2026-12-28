#!/usr/bin/env node
/**
 * The Mexican curriculum pages (Daily Teaching System, Part 6). The Programa Sintético of the Plan de Estudio 2022 (Nueva
 * Escuela Mexicana) has four campos formativos; contents and PDA stand by grade in Fase 3 (1º-2º) and Fase 4 (3º-4º), and by
 * grade of preescolar in Fase 2. One page per campo for primaria 1º-3º and one page for the whole of preescolar: our K year is
 * 3º de preescolar. DRAFT texts, native pass owed.
 *
 *   node scripts/curriculum-pages/lists/build-es-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=es
 *
 * Run it only when the units of a page exist (15 goals with lessons, or 8 when that is at least 80 %). Rules: lists/_run-defs.js.
 */
'use strict';
const P = { registry: 'es', grades: ['1', '2', '3', '1-2', '3-4'], unitGrades: ['1', '2', '3'], gradeLabel: '1.º a 3.º de primaria' };
const PAGES = [
  {
    id: 'nem-lenguajes', ...P, framework: 'nem-lenguajes', partsTitle: 'Lenguajes', subject: 'ela',
    slug: 'nem-lenguajes-contenidos-pda-1-a-3-primaria',
    title: 'Campo formativo Lenguajes: contenidos y PDA de 1.º a 3.º de primaria',
    metaTitle: 'Lenguajes NEM: contenidos y PDA, 1.º a 3.º de primaria',
    metaDescription: 'Contenidos y PDA del campo formativo Lenguajes de la Nueva Escuela Mexicana, de 1.º a 3.º de primaria, con las sesiones y hojas de trabajo para cada uno.',
  },
  {
    id: 'nem-saberes', ...P, framework: 'nem-saberes-y-pensamiento-cientifico', partsTitle: 'Saberes y Pensamiento Científico', subject: 'math-science',
    slug: 'nem-saberes-pensamiento-cientifico-pda-1-a-3-primaria',
    title: 'Saberes y Pensamiento Científico: contenidos y PDA de 1.º a 3.º',
    metaTitle: 'Saberes y Pensamiento Científico: PDA de 1.º a 3.º',
    metaDescription: 'Contenidos y PDA de Saberes y Pensamiento Científico de la Nueva Escuela Mexicana, de 1.º a 3.º de primaria: matemáticas y ciencias con sesiones y hojas.',
  },
  {
    id: 'nem-etica', ...P, framework: 'nem-etica-naturaleza-y-sociedades', partsTitle: 'Ética, Naturaleza y Sociedades', subject: 'social',
    slug: 'nem-etica-naturaleza-sociedades-pda-1-a-3-primaria',
    title: 'Ética, Naturaleza y Sociedades: contenidos y PDA de 1.º a 3.º',
    metaTitle: 'Ética, Naturaleza y Sociedades: PDA de 1.º a 3.º',
    metaDescription: 'Contenidos y PDA de Ética, Naturaleza y Sociedades de la Nueva Escuela Mexicana, de 1.º a 3.º de primaria, con las sesiones y hojas para cada contenido.',
  },
  {
    id: 'nem-humano', ...P, framework: 'nem-de-lo-humano-y-lo-comunitario', partsTitle: 'De lo Humano y lo Comunitario', subject: 'health',
    slug: 'nem-de-lo-humano-y-lo-comunitario-pda-1-a-3-primaria',
    title: 'De lo Humano y lo Comunitario: contenidos y PDA de 1.º a 3.º',
    metaTitle: 'De lo Humano y lo Comunitario: PDA de 1.º a 3.º',
    metaDescription: 'Contenidos y PDA del campo De lo Humano y lo Comunitario de la Nueva Escuela Mexicana, de 1.º a 3.º de primaria, con las sesiones y hojas para cada uno.',
  },
  {
    id: 'nem-preescolar', registry: 'es', framework: 'nem-lenguajes', frameworks: ['nem-saberes-y-pensamiento-cientifico', 'nem-etica-naturaleza-y-sociedades', 'nem-de-lo-humano-y-lo-comunitario'], partsTitle: 'Campos formativos', subject: 'preescolar', grades: ['P3', 'P1-P3'], unitGrades: ['K'], gradeLabel: '3.º de preescolar',
    slug: 'nem-preescolar-campos-formativos-pda',
    title: 'Campos formativos de preescolar: contenidos y PDA de 3.º grado',
    metaTitle: 'Campos formativos de preescolar: contenidos y PDA',
    metaDescription: 'Los cuatro campos formativos de la Fase 2 de la Nueva Escuela Mexicana: contenidos y PDA de 3.º de preescolar con las actividades y hojas para cada uno.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('es', PAGES);

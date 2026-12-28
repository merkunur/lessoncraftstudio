#!/usr/bin/env node
/**
 * The Brazilian curriculum pages (Daily Teaching System, Part 6). The BNCC states numbered habilidades by year (EF01MA01 …), and
 * teachers look for them by year and subject: mathematics and Portuguese have one page per year; the smaller subjects one page
 * for the three years. The Educação Infantil page takes the group of 4 and 5 years (EI03). DRAFT texts, native pass owed.
 *
 *   node scripts/curriculum-pages/lists/build-pt-defs.js [--out=<file>] [--only=<page id>,...]
 *   then node scripts/curriculum-pages/assemble.js --loc=pt
 *
 * Run it only when the units of a page exist (15 goals with lessons, or 8 when that is at least 80 %). Rules: lists/_run-defs.js.
 */
'use strict';
const YEARS = ['1', '2', '3'];
const LP = { 1: ['1', '1-2', '1-5'], 2: ['2', '1-2', '1-5'], 3: ['3', '3-5', '1-5'] };
const THREE = { registry: 'pt', grades: YEARS, unitGrades: YEARS, gradeLabel: '1º ao 3º ano' };
const PAGES = [
  {
    id: 'bncc-educacao-infantil', registry: 'pt', framework: 'bncc-educacao-infantil', partsTitle: 'Campos de experiências', subject: 'preschool', grades: ['P'], unitGrades: ['P', 'K'], gradeLabel: 'educação infantil, 4 e 5 anos',
    slug: 'bncc-educacao-infantil-campos-de-experiencias',
    title: 'BNCC na educação infantil: campos de experiências e nossas atividades',
    metaTitle: 'BNCC educação infantil: campos de experiências (EI03)',
    metaDescription: 'Objetivos da BNCC para crianças de 4 e 5 anos (EI03), por campo de experiências, com as atividades e fichas que trabalham cada um deles na pré-escola.',
  },
  ...YEARS.map((y) => ({
    id: 'bncc-matematica-' + y, registry: 'pt', framework: 'bncc-matematica', partsTitle: 'Matemática', subject: 'math', grades: [y], unitGrades: [y], gradeLabel: y + 'º ano',
    slug: 'bncc-matematica-' + y + '-ano-habilidades',
    title: 'BNCC de matemática do ' + y + 'º ano: habilidades e nossas aulas',
    metaTitle: 'BNCC matemática ' + y + 'º ano: habilidades e aulas',
    metaDescription: 'As habilidades de matemática da BNCC para o ' + y + 'º ano (EF0' + y + 'MA), por unidade temática, com as aulas e fichas que trabalham cada uma delas na sala de aula.',
  })),
  ...YEARS.map((y) => ({
    id: 'bncc-lingua-portuguesa-' + y, registry: 'pt', framework: 'bncc-lingua-portuguesa', partsTitle: 'Língua Portuguesa', subject: 'ela', grades: LP[y], unitGrades: [y], gradeLabel: y + 'º ano',
    slug: 'bncc-lingua-portuguesa-' + y + '-ano-habilidades',
    title: 'BNCC de língua portuguesa do ' + y + 'º ano: habilidades e nossas aulas',
    metaTitle: 'BNCC língua portuguesa ' + y + 'º ano: habilidades',
    metaDescription: 'As habilidades de língua portuguesa da BNCC para o ' + y + 'º ano, por prática de linguagem, com as aulas e fichas que trabalham cada uma delas na sala de aula.',
  })),
  {
    id: 'bncc-ciencias', ...THREE, framework: 'bncc-ciencias', partsTitle: 'Ciências', subject: 'science',
    slug: 'bncc-ciencias-1-ao-3-ano-habilidades',
    title: 'BNCC de ciências do 1º ao 3º ano: habilidades e nossas aulas',
    metaTitle: 'BNCC ciências, 1º ao 3º ano: habilidades e aulas',
    metaDescription: 'As habilidades de ciências da BNCC do 1º ao 3º ano: matéria e energia, vida e evolução, Terra e Universo, com as aulas e fichas que trabalham cada uma.',
  },
  {
    id: 'bncc-geografia-historia', ...THREE, framework: 'bncc-historia', frameworks: ['bncc-geografia'], partsTitle: 'História e Geografia', subject: 'social',
    slug: 'bncc-historia-geografia-1-ao-3-ano-habilidades',
    title: 'BNCC de história e geografia do 1º ao 3º ano: habilidades e aulas',
    metaTitle: 'BNCC história e geografia, 1º ao 3º ano: habilidades',
    metaDescription: 'As habilidades de história e geografia da BNCC do 1º ao 3º ano: família, comunidade, lugares e mapas, com as aulas e fichas que trabalham cada uma delas.',
  },
];
module.exports = PAGES;
if (require.main === module) require('./_run-defs.js')('pt', PAGES);

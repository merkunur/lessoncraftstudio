'use strict';
/**
 * Hinweise für Erzieherinnen, Kita-Themen (grade P, 3 bis 6 Jahre): das Angebot, das G6 (2026-12-21) zur Themenwoche
 * „Ich bin ich“ (dep-ich-bin-ich) hinzufügt (Liste: lcs-stage-d/stage-f/vorschule-de/g6/notes/lessons-g6.json).
 * Geschrieben aus dem, was das Blatt „Echte Körper, gemalte Körper“ auf jeder Stufe druckt. Form wie de-theme-c4.js:
 * title, objective, routine, week (eine Zeile je Tag), check (die Zeile im Beobachtungsbogen), note { mistake, words,
 * watch }. Die Kinder lesen und schreiben nicht: Du liest vor, die Kinder zeigen, sagen, kreuzen an und malen.
 */
const points = {};
function add(key, title, objective, routine, week, check, mistake, words, watch) {
  points[key] = { title, objective, routine, week, check, note: { mistake, words, watch } };
}

// ───────────── Ich bin ich: Sachwissen (Körperbild) ─────────────
add('P:real-and-made-up-bodies#kita-ich-bin-ich',
  'Echte Körper, gemalte Körper',
  'Die Kinder unterscheiden echte Menschen, die ganz verschieden aussehen, von ausgedachten Figuren wie Puppe, Actionfigur und Comic-Heldin und malen, was ihr Körper kann und was sie an sich mögen.',
  'Echt oder ausgedacht? Im Stuhlkreis liegen Fotos echter Menschen (groß, klein, rund, dünn, alt, im Rollstuhl), dazu eine Modepuppe, eine Actionfigur und ein Comic-Heft. Die Kinder legen alles auf zwei Tücher: echt und ausgedacht. Du fragst: „Woran erkennst du, dass die Puppe ausgedacht ist?“ Dann zeigt, wer mag, was sein Körper gut kann, und alle machen mit.',
  ['Echt oder ausgedacht? Fotos, Puppe und Comic auf zwei Tücher legen.',
    'Arbeitsblatt (das leichtere): die ausgedachte Figur ankreuzen, sich malen.',
    'Bewegungsrunde: Wer mag, zeigt, was sein Körper kann, alle machen mit.',
    'Arbeitsblatt (für alle): drei Reihen, malen, was der Körper kann.',
    'Milas Geschichte vorlesen, Bilderausstellung: Das kann ich.'],
  'Zeigt, welche Figur ausgedacht ist, und erzählt, was der eigene Körper kann',
  'Die Kinder halten die schlanke Puppe oder den Helden mit Muskeln für das Ziel. Manche zeigen auf den Opa mit Stock oder das Mädchen im Rollstuhl, weil sie anders aussehen. Andere vergleichen sich.',
  'Sag: „Echte Menschen sehen alle verschieden aus, und alle sind gut so. Puppen und Comic-Helden sind ausgedacht, niemand muss so aussehen.“ Frag: „Kann ein echter Mensch fliegen?“ Sag zu jedem Beitrag „Danke“. Sprich nie über den Körper eines Kindes.',
  'Das leichtere Blatt hat zwei Reihen mit drei Figuren: Das Kind kreuzt die ausgedachte an (Comic-Heldin, Actionfigur) und malt sich. Das Blatt für alle hat drei Reihen mit der Modepuppe und ein Feld für das, was der Körper kann. Das schwerere Blatt hat Milas Geschichte (du liest vor) mit zwei Sätzen für Ja oder Nein. Jedes Bild zählt. Sagt ein Kind Belastendes über seinen Körper, sprich mit der Familie.');

module.exports = { loc: 'de', points };

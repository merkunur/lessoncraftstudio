'use strict';
/**
 * Hinweise für Erzieherinnen, Deutsch, Kita-Themen (grade P, 3 bis 6 Jahre): die zwei Angebote, die C4 (2026-12-20)
 * zu laufenden Themenwochen hinzufügt (Im Weltall, Beim Bäcker). Jedes Angebot nennt genau die Blätter, die die Woche
 * zeigt (Liste: lcs-stage-d/stage-f/vorschule-de/notes-c4/lessons-deutsch.json): das leichtere Blatt und das Blatt
 * für alle, und ist aus dem geschrieben, was diese Blätter drucken. Form wie de-theme-c3.js: title, objective,
 * routine, week (eine Zeile je Tag), check (die Zeile im Beobachtungsbogen), note { mistake, words, watch }.
 * Die Kinder lesen und schreiben nicht: Du liest vor, die Kinder zeigen, sagen, kreuzen an und malen.
 */
const points = {};
function add(key, title, objective, routine, week, check, mistake, words, watch) {
  points[key] = { title, objective, routine, week, check, note: { mistake, words, watch } };
}

// ───────────── Im Weltall: Sprache ─────────────
add('P:pictures-of-the-great#meine-bilder-vom-grossen',
  'Himmel und Herz: Woran ich denke, was mir kostbar ist',
  'Die Kinder schauen in den Himmel und sagen und malen, woran sie denken. Sie erzählen, was ihnen kostbar ist. Jede Antwort wird gehört: Sterne, Gott, die Oma oder ein Traum.',
  'Himmelsgucker: Bei trockenem Wetter liegt ihr draußen auf Decken und schaut in den Himmel; in die Sonne schaut niemand. Dann fragst du leise: „Woran denkst du, wenn du in den Himmel schaust?“ Drinnen steht ein Schatzkästchen in der Mitte. Jedes Kind darf hineinflüstern, was ihm kostbar ist. Du sagst zu jeder Antwort „Danke“ und bewertest keine.',
  ['Himmelsgucker: draußen auf Decken in den Himmel schauen.',
    'Arbeitsblatt (das leichtere): „Woran denkst du?“ vorlesen, malen.',
    'Schatzkästchen im Stuhlkreis: Was ist dir kostbar?',
    'Arbeitsblatt (für alle): Himmel und „Was ist dir kostbar?“, malen.',
    'Bilderausstellung: Jedes Kind erzählt zu seinem Bild.'],
  'Erzählt, woran es beim Blick in den Himmel denkt, und hört den anderen zu',
  'Die Kinder malen nur ab, was auf den Bildern ist (Mond, Regenbogen), statt was sie dabei denken. Andere warten, was du hören willst, oder sagen über eine fremde Antwort: „Das gibt es nicht.“ Manche sagen nichts, weil ihnen nichts einfällt.',
  'Sag: „Hier gibt es keine falsche Antwort.“ Frag: „Woran denkst du? An jemanden, an einen Ort, an etwas, das du dir wünschst?“ Wertet ein Kind eine Antwort ab: „Für Mila ist das wichtig. Wir hören zu.“ Sag: „Das weiß ich nicht, ist auch eine Antwort.“ Sag nicht, was du selbst glaubst.',
  'Das leichtere Blatt zeigt drei Himmelsbilder (etwa Mond, Stern, Regenbogen) und ein Feld zum Malen. Das Blatt für alle fragt dazu „Was ist dir ganz wichtig und kostbar?“: ein Mensch, ein Tier, ein Ort, ein Ding oder ein Glaube, alles zählt. Schreib unter jedes Bild das Wort, das das Kind sagt. Erzählt ein Kind von einem Verstorbenen, hör zu und sprich später mit der Familie.');

// ───────────── Beim Bäcker: Mathematik ─────────────
add('P:kitchen-lab#kueche-als-labor',
  'Küche als Labor: unser Bildrezept',
  'Die Kinder lesen ein Bildrezept, zählen die Zutaten und finden die passende Punktekarte. Beim echten Backen messen sie mit Becher und Löffel und sehen an der Balkenwaage, was schwerer ist.',
  'Waffeln nach Bildrezept: Vorher hast du mit den Eltern geklärt, wer Ei, Weizen oder Milch nicht verträgt. Alle waschen die Hände. Auf dem Tisch liegt das Bildrezept: Becher Mehl, Eier, Löffel Zucker, Stücke Butter. Die Kinder zählen jede Zutat ab und legen eine Punktekarte daneben. Rohen Teig mit Ei nascht niemand; das heiße Waffeleisen bedienst nur du. Dann legt ihr ein Ei und die Schüssel auf die Balkenwaage: Welche Seite geht nach unten?',
  ['Becher, Löffel und Balkenwaage: Wir wiegen Dinge aus der Küche.',
    'Arbeitsblatt (das leichtere): Bildrezept, Zutaten zählen, Punktekarte.',
    'Wir backen Waffeln nach dem Bildrezept.',
    'Arbeitsblatt (für alle): drei Zutaten zählen, Balkenwaage.',
    'Rezeptkreis: Jedes Kind zeigt eine Zutat und zählt.'],
  'Zählt die Zutaten eines Bildrezepts ab und zeigt an der Balkenwaage, was schwerer ist',
  'Die Kinder zählen die Punktekarten mit, die neben den Zutaten stehen. An der Waage halten sie die Seite oben für die schwerere, oder das größere Ding, auch wenn es leicht ist. Beim Backen wollen alle gleichzeitig schütten.',
  'Sag: „Zähl erst die Eier und tipp jedes einmal an. Dann suchst du die Karte mit genauso vielen Punkten.“ An der Waage: „Die schwere Seite geht nach unten.“ Frag vorher: „Was ist schwerer, die Schüssel oder das Ei?“ Sag beim Backen: „Erst zählen, dann schütten.“',
  'Das leichtere Blatt hat ein Bildrezept mit zwei Zutaten zum Zählen (etwa Eier und Butter) und ein Feld, um zu malen, was das Kind backen möchte. Das Blatt für alle hat drei Zutaten (etwa Eier, Löffel Zucker, Becher Mehl) und eine Balkenwaage mit Schüssel und Ei. Lass jedes Kind beim Backen die gezählte Menge selbst abmessen.');

module.exports = { loc: 'de', points };

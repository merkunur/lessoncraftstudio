'use strict';
/**
 * Guest teacher scripts, language de: the Sachunterricht week lessons (Stage F, 2026-12-08, lists/build-de-weeks.js,
 * the pools of lists/de-weeks-pools.js). One file for the three Klassen, because most points are reviewed in more than
 * one Klasse. New points get their whole script, written for the type the lessons use first; every further type of
 * the point gets '<type>@w'. Points whose script lives in another file (the thinking pages of the closing phase) get a
 * '<type>@w' script. Every script is true of EVERY page of its type (a week lesson may hand out any of them): no
 * answers of one page, no picture only some pages show. Written from the printed text of the pages. Nothing on these
 * pages is tried out for real: no fire, no electricity, no heat, no knives, nothing to taste. Merged into
 * frontend/content/sub-plans/scripts/de.json by scripts/sub-plans/apply-texts.js.
 */

// the picture sorting pages: "Verbinde jedes Bild mit der Gruppe, zu der es gehört."
const NUM = { 2: 'zwei', 3: 'drei', 4: 'vier' };
const groupsText = (g) => (g.length === 2 ? 'zwei Gruppen: ' + g[0] + ' und ' + g[1] : NUM[g.length] + ' Gruppen: ' + g.slice(0, -1).join(', ') + ' und ' + g[g.length - 1]);
const sort = (things, groups, ask, stuck) => ({
  say: '„Auf diesem Blatt sortiert ihr ' + things + '. Es gibt ' + groupsText(groups) + '. Schaut jedes Bild genau an und zieht eine Linie zu der Gruppe, zu der es gehört.“',
  first: 'Lesen Sie die Namen der Gruppen vor und zeigen Sie dabei auf die Kästen. Fragen Sie: „' + ask + '“ Nehmen Sie das erste Bild gemeinsam: Ein Kind sagt, was es sieht, die Klasse zeigt auf die passende Gruppe, dann ziehen alle die Linie.',
  stuck,
});

module.exports = {
  loc: 'de',
  points: {
    // ======== Natur: Lebewesen, Tiere, Pflanzen ========
    'K:plant-needs': {
      say: '„Eine Pflanze braucht zum Wachsen Licht und Wasser. In jeder Reihe bekommt nur eine Pflanze beides. Kreist diese eine Pflanze ein.“',
      first: 'Fragen Sie: „Was braucht eine Pflanze auf der Fensterbank, damit sie wächst?“ Sammeln Sie: Licht und Wasser. Lösen Sie die erste Reihe gemeinsam: Die Kinder sagen bei jeder Pflanze, was sie bekommt und was ihr fehlt.',
      stuck: 'Das Kind prüft jede Pflanze der Reihe zweimal: „Bekommt sie Licht? Bekommt sie Wasser?“ Nur bei einer Pflanze sagt es beide Male Ja; diese kreist es ein.',
    },
    'K:grid-copy': {
      say: '„Auf diesem Blatt zeichnet ihr ein Bild Kästchen für Kästchen ab. Schaut euch das Bild im linken Gitter genau an und malt im leeren Gitter dieselben Kästchen an.“',
      first: 'Zeichnen Sie ein kleines Gitter an die Tafel und zeigen Sie, wie man ein Kästchen findet: in welcher Reihe von oben, in welcher Spalte von links. Malen Sie das erste Kästchen gemeinsam ab, dann arbeiten die Kinder Reihe für Reihe.',
      stuck: 'Das Kind legt einen Finger auf das Kästchen im Bild und zählt: die wievielte Reihe, die wievielte Spalte. Im leeren Gitter zählt es genauso und malt an. Es geht Reihe für Reihe vor und hakt jede fertige Reihe ab.',
      byType: {
        'K-502@w': {
          say: '„Im großen Gitter ist jedes Kästchen doppelt so groß wie im kleinen. Schaut euch das Bild im kleinen Gitter an und malt dieselben Kästchen im großen Gitter an. So wird das Bild doppelt so groß.“',
          first: 'Zeigen Sie an der Tafel: Beide Gitter haben gleich viele Reihen und Spalten, nur die Kästchen sind größer. Malen Sie das erste Kästchen gemeinsam ab: Reihe zählen, Spalte zählen, anmalen.',
          stuck: 'Das Kind zählt im kleinen Gitter die Reihe von oben und die Spalte von links und sucht im großen Gitter dieselbe Reihe und Spalte. Es arbeitet Reihe für Reihe.',
        },
      },
    },
    'K:living-nonliving': sort('Dinge danach, ob sie leben', ['Lebendig', 'Nicht lebendig'], 'Woran erkennt man, dass etwas lebt?',
      'Fragen Sie das Kind: „Wächst es? Braucht es Nahrung und Wasser? Kann es Junge bekommen oder Samen machen?“ Wenn ja, lebt es. Pflanzen leben auch, auch wenn sie sich nicht bewegen; eine Uhr bewegt sich, lebt aber nicht.'),
    'K:day-night': sort('Bilder nach Tag und Nacht', ['Tag', 'Nacht'], 'Was macht ihr am Tag, was in der Nacht? Woran merkt ihr, dass es Nacht wird?',
      'Das Kind schaut, ob es hell oder dunkel ist, und überlegt, wann man das macht. Fragen Sie: „Machst du das, wenn es draußen hell ist, oder wenn es draußen dunkel ist und die Sterne leuchten?“'),
    'K:natural-made': sort('Dinge danach, woher sie kommen', ['Natürlich', 'Von Menschen gemacht'], 'Was gibt es in der Natur, auch ohne Menschen? Was haben Menschen gebaut oder hergestellt?',
      'Fragen Sie: „Gab es das schon, bevor es Menschen gab? Wächst es von allein oder liegt es draußen in der Natur?“ Dann ist es natürlich. Hat jemand es in einer Fabrik oder Werkstatt gemacht, gehört es zu „Von Menschen gemacht“.'),
    'K:transport-flying': {
      ...sort('Dinge danach, ob sie fliegen können', ['Kann fliegen', 'Kann nicht fliegen'], 'Was kann fliegen? Welche Tiere, welche Fahrzeuge?',
        'Das Kind überlegt: „Hat es Flügel? Kann es in die Luft steigen?“ Achtung: Nicht alles mit Flügeln fliegt, und manches fliegt ohne Flügel. Lassen Sie das Kind erzählen, ob es so etwas schon einmal in der Luft gesehen hat.'),
      byType: {
        'K-210@w': sort('Fahrzeuge danach, wo sie fahren', ['Land', 'Wasser', 'Luft'], 'Womit fährt man auf der Straße, womit auf dem Wasser, womit fliegt man?',
          'Das Kind stellt sich vor, wo das Fahrzeug unterwegs ist: auf Rädern auf der Straße oder Schiene, schwimmend auf dem Wasser oder fliegend in der Luft. Fragen Sie: „Wo hast du so etwas schon gesehen?“'),
      },
    },
    'K:animal-groups-homes': {
      ...sort('Tiere danach, wo sie leben', ['Haustiere', 'Wildtiere'], 'Welche Tiere leben bei Menschen zu Hause? Welche leben frei in der Natur?',
        'Fragen Sie: „Könnte dieses Tier bei dir zu Hause wohnen? Füttert es ein Mensch?“ Wenn ja, ist es ein Haustier. Lebt es frei in der Natur, ist es ein Wildtier.'),
      byType: {
        'K-209@w': sort('Tiere danach, wo sie leben', ['Bauernhoftiere', 'Wildtiere'], 'Welche Tiere leben auf dem Bauernhof? Welche leben frei in der Natur?',
          'Fragen Sie: „Kümmern sich Menschen auf dem Bauernhof um dieses Tier? Wohnt es im Stall oder auf der Weide?“ Dann ist es ein Bauernhoftier. Sucht es sich sein Futter allein in der Natur, ist es ein Wildtier.'),
        'K-383@w': {
          say: '„Viele Tiere bauen sich eine Wohnung oder suchen sich ein Zuhause: ein Nest, einen Bau im Boden, eine Burg im Wasser. Verbindet jedes Tier mit seinem Zuhause.“',
          first: 'Lassen Sie die Kinder zuerst die Wohnungen auf dem Blatt beschreiben: „Wo ist das? Oben im Baum, im Boden, im Wasser?“ Nehmen Sie dann das erste Tier gemeinsam und fragen Sie, wo es schläft und seine Jungen aufzieht.',
          stuck: 'Fragen Sie: „Hat das Tier Flügel, gräbt es gern, oder lebt es im Wasser?“ Ein Tier mit Flügeln wohnt oft hoch oben; ein Tier, das gräbt, im Boden; ein Tier, das im Wasser lebt, am oder im Wasser.',
        },
      },
    },
    'K:animal-babies': {
      say: '„Tierkinder sehen ihren Eltern oft ähnlich, manchmal aber auch ganz anders. Verbindet jedes erwachsene Tier mit seinem Tierkind.“',
      first: 'Fragen Sie, welche Tierkinder die Klasse kennt und wie sie heißen. Nehmen Sie das erste erwachsene Tier gemeinsam: Die Kinder beschreiben es (Farbe, Fell, Form) und suchen das Tierkind, das dazu passt.',
      stuck: 'Das Kind vergleicht: Hat das Tierkind dasselbe Fell, dieselbe Farbe, dieselben Ohren oder denselben Schnabel? Sagen Sie den Namen des Tieres und fragen Sie: „Wie heißt sein Kind?“',
    },
    '1:animal-classes-coverings': {
      ...sort('Tiere in Tiergruppen', ['Säugetiere', 'Vögel', 'Reptilien'], 'Woran erkennt man einen Vogel? Und ein Säugetier?',
        'Erinnern Sie an die Merkmale: Vögel haben Federn und einen Schnabel, Säugetiere haben meist Fell und werden als Junge von der Mutter mit Milch gesäugt, Reptilien haben eine trockene, schuppige Haut. Das Kind schaut zuerst auf die Haut des Tieres.'),
      byType: {
        'G1-205@w': {
          say: '„Tiere haben eine Haut, die sie schützt: Manche haben Fell, manche Federn, manche Schuppen. Verbindet jedes Tier mit seiner Körperbedeckung.“',
          first: 'Lesen Sie die drei Wörter vor: Fell, Federn, Schuppen. Fragen Sie, wer ein Tier mit Fell kennt, eines mit Federn, eines mit Schuppen. Nehmen Sie das erste Tier gemeinsam und lassen Sie die Kinder beschreiben, wie sich seine Haut anfühlen würde.',
          stuck: 'Fragen Sie: „Wäre es weich und warm? Dann ist es Fell. Leicht, mit einem harten Kiel in der Mitte? Federn. Glatt und hart, wie kleine Plättchen? Schuppen.“',
        },
      },
    },
    '1:habitats-needs': {
      ...sort('Tiere danach, wo sie leben', ['Land', 'Wasser'], 'Welche Tiere leben auf dem Land, welche im Wasser?',
        'Fragen Sie: „Atmet das Tier unter Wasser? Hat es Beine zum Laufen?“ Tiere, die unter Wasser atmen, leben im Wasser; Tiere mit Beinen zum Laufen leben meist auf dem Land.'),
      byType: {
        'G1-206@w': sort('Tiere danach, was sie fressen', ['Pflanzenfresser', 'Fleischfresser'], 'Was frisst ein Pflanzenfresser? Was frisst ein Fleischfresser?',
          'Fragen Sie: „Frisst das Tier Pflanzen, also Blätter, Körner oder Früchte? Oder jagt es andere Tiere?“ Spitze Reißzähne sind ein Hinweis auf einen Fleischfresser.'),
        'G1-398@w': {
          say: '„Jedes Tier hat einen Lebensraum, in dem es gut leben kann: Wald, Wiese, Teich oder Meer. Schreibt unter jedes Tier den Buchstaben seines Lebensraums.“',
          first: 'Lesen Sie die vier Lebensräume und ihre Buchstaben vor. Lassen Sie die Kinder zu jedem Lebensraum ein Tier nennen, das sie kennen. Nehmen Sie das erste Tier gemeinsam: Wo findet es Futter und Schutz? Welcher Buchstabe kommt darunter?',
          stuck: 'Das Kind stellt sich das Tier zu Hause vor: zwischen Bäumen, auf der offenen Wiese, am Süßwasserteich oder im salzigen Meer. Fragen Sie: „Lebt es im Wasser? Klettert es? Wo schläft es?“',
        },
        'G1-406@w': {
          say: '„Zu jedem Lebensraum gehören Tiere, die dort leben. Aber bei jedem Lebensraum hat sich ein Tier versteckt, das dort nicht hingehört. Streicht es durch.“',
          first: 'Lesen Sie die Namen der Lebensräume vor. Nehmen Sie den ersten gemeinsam: Die Kinder sagen, welches Tier dort lebt und welches nicht, und begründen es: „Ein Tier, das unter Wasser atmet, kann nicht auf der Wiese leben.“',
          stuck: 'Das Kind geht die Tiere einzeln durch und fragt sich: „Könnte dieses Tier hier Futter finden und atmen?“ Das eine Tier, bei dem die Antwort Nein ist, wird durchgestrichen.',
        },
        'G2-697@w': {
          say: '„Auf diesem Blatt stellen sich Tiere aus Wiese und Hecke vor. Lest jedes Rätsel und verbindet es mit dem Tier, das spricht. Kreuzt dann an, wie viele Beine ein Insekt hat.“',
          first: 'Lesen Sie die Tiernamen vor. Lesen Sie das erste Rätsel gemeinsam und unterstreichen Sie an der Tafel das wichtigste Merkmal, zum Beispiel die Zahl der Beine oder die Farbe. Die Kinder suchen das Tier, auf das es passt.',
          stuck: 'Das Kind liest ein Rätsel und streicht in Gedanken alle Tiere weg, auf die es nicht passt. Bei der Frage nach den Beinen hilft es, an ein Insekt zu denken, das die Klasse kennt, und die Beine auf dem Bild zu zählen.',
        },
      },
    },
    '1:life-cycles': {
      say: '„Auch Tiere wachsen und verändern sich, vom Ei bis zum erwachsenen Tier. Bringt die Bilder in die richtige Reihenfolge und schreibt die Zahlen in die Kästchen.“',
      first: 'Fragen Sie: „Was war zuerst da, als das Tier noch ganz klein war?“ Zeichnen Sie an der Tafel drei Kästchen mit Pfeilen. Die Kinder suchen auf dem Blatt das allererste Bild und schreiben die 1, dann sprechen alle gemeinsam, was als Nächstes kommt.',
      stuck: 'Das Kind sucht zuerst das kleinste Bild, das Ei, und dann das größte, das erwachsene Tier. Was dazwischen liegt, wird der Größe nach geordnet. Fragen Sie: „Was passiert, wenn das Ei aufgeht?“',
      byType: {
        'G1-377@w': {
          say: '„Aus einem winzigen Ei wird ein Schmetterling. Das Ei ist die 1. Schreibt 2, 3 und 4 der Reihe nach und ins letzte Kästchen die Zahl des Bildes, das nach dem Schmetterling kommt.“',
          first: 'Sprechen Sie die Stufen mit der Klasse durch: Ei, Raupe, Puppe, Schmetterling. Fragen Sie: „Und was legt der Schmetterling dann?“ Zeigen Sie so, dass der Kreis wieder von vorn beginnt. Die erste Zahl schreiben alle gemeinsam.',
          stuck: 'Das Kind sagt die Stufen laut auf und zeigt bei jeder auf das passende Bild: „Ei, Raupe, Puppe, Schmetterling, wieder Ei.“ Die Raupe frisst und wird größer, die Puppe hängt still, bis der Schmetterling herauskommt.',
        },
        'G1-390@w': {
          say: '„In jeder Reihe seht ihr eine Stufe aus dem Leben eines Tieres. Kreist das Bild ein, das direkt danach kommt. Nach dem erwachsenen Tier beginnt alles wieder beim Ei.“',
          first: 'Nennen Sie die Stufen der Tiere: Ei, Raupe, Puppe, Schmetterling; Laich, Kaulquappe, Frosch; Ei, Larve, Puppe, Marienkäfer. Lösen Sie die erste Reihe gemeinsam: Was ist das erste Bild? Was kommt direkt danach, nicht später?',
          stuck: 'Das Kind sagt die ganze Reihenfolge des Tieres laut auf und hält bei der Stufe des ersten Bildes an. Die nächste Stufe, die es sagt, ist die Antwort. Ist das erste Bild das erwachsene Tier, kommt danach wieder das Ei.',
        },
      },
    },
    '2:life-cycles': {
      say: '„Ein Schmetterling durchläuft vier Stufen. Schreibt den Namen jeder Stufe aus dem Wörterkasten unter das Bild. Ein Wort im Kasten gehört nicht dazu.“',
      first: 'Lesen Sie die Wörter im Kasten gemeinsam vor. Fragen Sie: „Womit fängt das Leben eines Schmetterlings an?“ Die Kinder suchen das Bild und schreiben das erste Wort. Klären Sie, dass ein Wort übrig bleibt.',
      stuck: 'Das Kind beginnt mit dem kleinsten Bild und sagt die Stufen der Reihe nach: Ei, Raupe, Puppe, Schmetterling. Das Wort, das zu keinem Bild passt, streicht es im Kasten durch.',
      byType: {
        'G2-366@w': {
          say: '„Manche Tiere sehen als Junge ganz anders aus als die Eltern. Schaut euch jede Stufe an und schreibt ihren Buchstaben unter das erwachsene Tier, zu dem sie gehört.“',
          first: 'Lassen Sie die Kinder die erwachsenen Tiere auf dem Blatt benennen. Nehmen Sie die erste Stufe gemeinsam: Was ist das? Zu welchem Tier wird es, wenn es groß ist? Schreiben Sie den Buchstaben an die Tafel.',
          stuck: 'Fragen Sie: „Wo lebt diese Stufe, im Wasser oder auf einem Blatt? Welches erwachsene Tier legt dort seine Eier?“ Eine Kaulquappe gehört zum Frosch, eine Raupe zu einem Schmetterling.',
        },
      },
    },
    '3:life-cycles-compare': {
      say: '„Schmetterling und Frosch entwickeln sich beide aus einem Ei, aber auf verschiedenen Wegen. Lest jeden Satz und kreuzt an, ob er für den Schmetterling, für den Frosch oder für beide stimmt.“',
      first: 'Schreiben Sie an die Tafel zwei Reihen: Ei, Raupe, Puppe, Schmetterling und Laich, Kaulquappe, Frosch. Lesen Sie den ersten Satz vor und prüfen Sie ihn mit der Klasse an beiden Reihen: Stimmt er für eines der Tiere oder für beide?',
      stuck: 'Das Kind prüft jeden Satz zweimal: zuerst nur für den Schmetterling, dann nur für den Frosch. Stimmt er bei beiden, kreuzt es beide an. Die Reihen an der Tafel helfen dabei.',
    },
    '2:habitats-adaptations': {
      say: '„Jedes Tier ist an seinen Lebensraum angepasst: Sein Körper hilft ihm, Futter zu finden und zu überleben. Lest jeden Satz und schreibt den Buchstaben des Tieres in das Kästchen, von dem er erzählt. Ein Tier bleibt übrig.“',
      first: 'Lassen Sie die Kinder die Tiere auf dem Blatt benennen und sagen, wo sie leben. Lesen Sie den ersten Satz vor und unterstreichen Sie das Merkmal, um das es geht. Fragen Sie: „Welches Tier braucht genau das?“',
      stuck: 'Das Kind sucht im Satz den Körperteil, um den es geht, und schaut, welches Tier auf dem Blatt genau diesen Körperteil hat. Passen zwei Tiere, liest es den Satz noch einmal: Was macht das Tier damit?',
      byType: {
        'G3-712@w': {
          say: '„Der Wald hat Stockwerke wie ein Haus, von den Wurzeln unten bis zu den Baumkronen oben. Schreibt zu jedem Stockwerk seinen Buchstaben aus dem Bild. Schreibt dann auf, in welchem Stockwerk die Dinge zu finden sind.“',
          first: 'Zeichnen Sie an der Tafel einen Baum mit fünf Höhen. Nennen Sie die Stockwerke von unten nach oben: Wurzelschicht, Moosschicht, Krautschicht, Strauchschicht, Baumschicht. Die Kinder suchen sie auf dem Bild und schreiben den ersten Buchstaben gemeinsam.',
          stuck: 'Das Kind fragt sich: „Wie hoch wächst das? Liegt es auf dem Boden, reicht es mir bis zum Knie, bis über den Kopf oder hoch über das Schuldach?“ So findet es das Stockwerk.',
        },
      },
    },
    '3:forest-food-web': {
      say: '„Im Wald hängen Pflanzen, Tiere und Menschen zusammen. Ordnet zuerst die Nahrungskette: Die Pflanze bekommt die 1. Kreuzt dann an, was passiert, und ob etwas den Wald schützt oder ihm schadet.“',
      first: 'Wiederholen Sie: Eine Nahrungskette beginnt immer mit einer Pflanze; der Pfeil heißt „wird gefressen von“. Lösen Sie die Kette gemeinsam an der Tafel. Lesen Sie dann die Frage zu Aufgabe 1 vor und lassen Sie zwei Kinder ihre Antwort begründen.',
      stuck: 'Bei der Kette fragt das Kind: „Wer frisst die Pflanze? Und wer frisst dieses Tier?“ Bei „schützen oder schaden“ stellt es sich vor, alle Menschen würden das tun: Ginge es dem Wald dann besser oder schlechter?',
    },
    '2:food-chains': {
      say: '„Wer frisst wen? Bringt jede Nahrungskette in die richtige Reihenfolge. Die Pflanze bekommt immer die 1, dann kommt das Tier, das sie frisst, und dann das Tier, das dieses Tier frisst.“',
      first: 'Schreiben Sie eine Kette an die Tafel, zum Beispiel Gras, Hase, Fuchs, und fragen Sie bei jedem Schritt: „Wer frisst das?“ Lösen Sie dann die erste Kette auf dem Blatt gemeinsam.',
      stuck: 'Das Kind sucht zuerst die Pflanze, sie bekommt die 1. Dann fragt es: „Welches Tier hier frisst Pflanzen?“ Das ist die 2. Das Tier, das übrig bleibt, frisst Tiere und bekommt die 3.',
    },
    '3:compare-habitats': {
      say: '„Im Wald, auf der Wiese und am Teich ist es nicht gleich warm. Lest jedes Thermometer genau ab und schreibt die Temperatur auf. Rechnet dann die Unterschiede aus.“',
      first: 'Zeichnen Sie ein Thermometer an die Tafel und zeigen Sie, wie man abliest: Wo die Säule aufhört, steht die Temperatur; zwischen zwei Zahlen hilft das Zählen der Striche. Lesen Sie das erste Thermometer gemeinsam ab.',
      stuck: 'Das Kind legt ein Lineal waagerecht an das Ende der Säule und liest die Zahl daneben. Liegt sie zwischen zwei Zahlen, zählt es die kleinen Striche. Für den Unterschied rechnet es die größere Temperatur minus die kleinere.',
    },
    '1:tree-parts': {
      say: '„Ein Baum hat Wurzeln, einen Stamm, Äste, Zweige, Blätter und eine Krone. Schreibt die Wörter zu den Zahlen. Kreuzt dann an, was ein Laubbaum ist und was ein Nadelbaum.“',
      first: 'Zeichnen Sie einen einfachen Baum an die Tafel und zeigen Sie von unten nach oben: Wurzel, Stamm, Ast, Zweig, Blatt, Krone. Die Kinder zeigen mit, Sie sprechen gemeinsam. Lösen Sie dann die erste Zahl auf dem Blatt zusammen.',
      stuck: 'Das Kind fährt mit dem Finger am Baum von unten nach oben: Was ist im Boden? Was ist dick und trägt alles? Was ist dünn und trägt die Blätter? Bei Laub- und Nadelbaum fragt es: „Breite Blätter oder Nadeln?“',
    },
    '1:tree-leaves-fruits': {
      say: '„Jeder Baum hat seine eigenen Blätter und Früchte. Verbindet jede Frucht mit dem Blatt, das zum selben Baum gehört. Malt dann ein Blatt, das ihr schon einmal gefunden habt.“',
      first: 'Lesen Sie die Namen der Bäume auf dem Blatt vor. Fragen Sie, wer schon einmal Baumfrüchte gesammelt hat. Nehmen Sie das erste Blatt gemeinsam: Die Kinder beschreiben seine Form und suchen die Frucht, die am selben Baum wächst.',
      stuck: 'Das Kind beginnt mit der Frucht, die es kennt, und fragt sich: „Unter welchem Baum habe ich sie gefunden?“ Dann sucht es das Blatt dieses Baumes. Die Baumnamen auf dem Blatt helfen dabei.',
    },
    '1:spring-flowers': {
      say: '„Im Frühling blühen die ersten Blumen, die Frühblüher. Verbindet jede Blume mit ihrem Namen. Schreibt dann zu jedem Wort die passende Zahl an der Zwiebelpflanze.“',
      first: 'Lesen Sie die Blumennamen gemeinsam vor. Fragen Sie: „Welche Blumen habt ihr im Frühling schon gesehen?“ Beschreiben Sie eine Blume genau (Farbe, Form der Blüte) und lassen Sie die Klasse sie auf dem Blatt finden.',
      stuck: 'Das Kind achtet auf Farbe und Form: hängende weiße Glöckchen, eine gelbe Blüte mit einer langen Röhre, ein Kelch, eine kleine Blüte dicht am Boden. Bei der Zwiebelpflanze fährt es von unten nach oben: Wurzeln, Zwiebel, Blatt, Blüte.',
    },
    '1:plant-parts': {
      say: '„Eine Pflanze hat Wurzel, Stängel, Blatt, Blüte, Frucht und Samen. Folgt jedem Strich von der Zahl zur Pflanze und schreibt den Namen des Teils in die Zeile mit derselben Zahl.“',
      first: 'Zeichnen Sie eine blühende Pflanze an die Tafel und benennen Sie die Teile von unten nach oben. Lesen Sie die Wörter im Kasten vor. Folgen Sie auf dem Blatt gemeinsam dem ersten Strich mit dem Finger und schreiben Sie das Wort.',
      stuck: 'Das Kind fährt den Strich mit dem Finger nach, bis es am Teil ankommt, und fragt: „Ist es im Boden, ist es grün und flach, ist es bunt?“ Dann sucht es das Wort im Kasten und streicht es nach dem Schreiben durch.',
    },
    '2:plant-parts': {
      say: '„Wir essen viele Teile von Pflanzen: Wurzeln, Blätter, Stängel, Blüten, Früchte und Samen. Schaut euch jedes Lebensmittel an und kreist den Teil der Pflanze ein, den wir davon essen.“',
      first: 'Nennen Sie die Teile einer Pflanze von unten nach oben. Fragen Sie: „Von welchen Pflanzen essen wir die Wurzel, die im Boden wächst?“ Lösen Sie das erste Lebensmittel auf dem Blatt gemeinsam.',
      stuck: 'Das Kind stellt sich vor, wie das Lebensmittel wächst: im Boden, als Blatt, als Frucht am Strauch? Fragen Sie: „Hast du das schon einmal auf dem Feld oder im Beet gesehen?“',
      byType: {
        'G3-717@w': {
          say: '„Die Kartoffel ist eine wichtige Pflanze auf unseren Feldern. Beschriftet die ganze Kartoffelpflanze mit den Nummern. Kreuzt dann an, was man essen kann und was giftig ist.“',
          first: 'Sprechen Sie mit der Klasse: Was wächst bei der Kartoffel über der Erde, was darunter? Die Knolle, die wir essen, wächst unter der Erde. Lösen Sie die erste Nummer gemeinsam. Lesen Sie dann Aufgabe 2 vor, essen und probieren dürfen die Kinder hier nichts.',
          stuck: 'Das Kind fährt an der Pflanze von unten nach oben: Wurzel, Knolle, Stängel, Blatt, Blüte, Frucht. Bei Aufgabe 2 hilft der Satz: Von der Kartoffel essen wir nur die gekochte Knolle; alles Grüne ist giftig.',
        },
      },
    },
    '3:grain-types': {
      say: '„Aus Getreide wird Mehl gemacht. Beschriftet die Getreidepflanze mit den Nummern. Verbindet dann jede Ähre mit dem Namen ihrer Getreideart.“',
      first: 'Fragen Sie, welche Getreidearten die Klasse kennt. Benennen Sie an einer Skizze an der Tafel die Teile einer Getreidepflanze: Wurzel, Halm, Knoten, Blatt, Ähre, Korn. Lösen Sie die erste Nummer gemeinsam.',
      stuck: 'Beim Beschriften fährt das Kind von unten nach oben. Bei den Ähren schaut es auf die Form: lange Borsten (Grannen) oder keine, dicht oder locker, ein dicker Kolben. Die Wörter am Rand helfen ihm.',
    },
    '3:flower-parts': {
      say: '„Eine Blüte besteht aus mehreren Teilen. Schreibt den Namen jedes nummerierten Teils auf seine Linie. Ein Wort im Wörterkasten gehört nicht zur Blüte: streicht es durch.“',
      first: 'Lesen Sie die Wörter im Kasten vor und fragen Sie: „Welches Wort ist kein Teil der Blüte?“ Zeichnen Sie eine Blüte an die Tafel und zeigen Sie die bunten Blätter, die grünen Blätter darunter, die Staubblätter und den Stempel in der Mitte.',
      stuck: 'Das Kind beginnt außen: Die grünen kleinen Blätter unten sind die Kelchblätter, die bunten die Kronblätter. In der Mitte stehen die Staubblätter mit dem gelben Staub und ganz innen der Stempel.',
    },
    '2:meadow-plants': {
      say: '„Auf der Wiese wachsen viele verschiedene Pflanzen. Verbindet jede Pflanze mit ihrem Namen. Schaut euch dann das Warnfeld genau an: Diese Pflanzen fasst man nicht an und isst man nicht.“',
      first: 'Lesen Sie die Pflanzennamen vor. Fragen Sie, welche Wiesenpflanzen die Kinder kennen. Beschreiben Sie eine Pflanze genau, zum Beispiel weiße Blütenblätter mit gelber Mitte, und lassen Sie die Klasse sie finden. Lesen Sie das Warnfeld laut vor.',
      stuck: 'Das Kind schaut auf die Blüte (Farbe, Form) und auf die Blätter (breit, schmal, gezackt, drei an einem Stiel). Hilft das nicht, lesen Sie die Beschreibung im Teil für die Lehrkraft vor, ohne den Namen zu sagen.',
    },
    '2:moon-phases': {
      say: '„Der Mond sieht nicht jede Nacht gleich aus. Schreibt zu jedem Mond das passende Wort aus dem Wörterkasten auf die Linien. Jedes Wort braucht ihr zweimal.“',
      first: 'Lesen Sie die Wörter im Kasten vor. Malen Sie an die Tafel einen vollen, einen leeren und einen halben Mond und benennen Sie sie. Zeigen Sie: Wächst der Mond, wird er von Nacht zu Nacht größer; nimmt er ab, wird er kleiner.',
      stuck: 'Das Kind schaut, wie viel vom Mond hell ist: alles, nichts oder die Hälfte. Bei einem halben Mond schaut es, welche Seite hell ist: Ist die rechte Hälfte hell, ist es das erste Viertel; ist die linke Hälfte hell, ist es das letzte Viertel.',
    },
    '2:day-and-night': {
      say: '„Die Erde dreht sich, und nur die Seite, die zur Sonne zeigt, ist hell. Schaut, wo die Sonne ist, und kreist für jeden Punkt mit einer Zahl ein, ob dort gerade Tag oder Nacht ist.“',
      first: 'Halten Sie Ihre Faust hoch, sie ist die Erde, und stellen Sie sich vor, die Tafel sei die Sonne. Zeigen Sie: Die Seite zur Tafel ist hell, die andere dunkel. Lösen Sie den ersten Punkt auf dem Blatt gemeinsam: Zeigt er zur Sonne oder von ihr weg?',
      stuck: 'Das Kind legt den Finger auf die Sonne und schaut, ob der Punkt auf der Seite der Erde liegt, die zur Sonne zeigt. Dort ist Tag, auf der anderen Seite Nacht.',
      byType: {
        'G2-688@w': {
          say: '„Manche Dinge leuchten selbst, andere nicht. Kreuzt an, ob etwas eine Lichtquelle ist. Kreuzt dann an, warum es bei uns Nacht wird.“',
          first: 'Fragen Sie: „Was macht Licht, auch wenn alles andere dunkel ist?“ Klären Sie: Eine Lichtquelle leuchtet selbst. Was nur glänzt, weil Licht darauf fällt, ist keine Lichtquelle. Lösen Sie das erste Ding gemeinsam.',
          stuck: 'Das Kind stellt sich einen ganz dunklen Raum vor: Könnte man das Ding dort trotzdem sehen? Dann leuchtet es selbst. Bei der Frage nach der Nacht prüft es jede Antwort: Kann das wirklich so sein?',
        },
      },
    },
    '1:shadows-near-far': {
      say: '„Ein Schatten entsteht, wenn etwas das Licht abhält. Kreuzt an, wo der Schatten richtig liegt und wo er größer ist. Kreuzt dann an, ob die Sätze stimmen.“',
      first: 'Halten Sie Ihre Hand in das Licht des Fensters oder einer Deckenlampe und zeigen Sie den Schatten auf dem Tisch. Fragen Sie: „Auf welcher Seite der Hand liegt er?“ Er liegt immer auf der Seite, die von der Lampe weg zeigt. Lösen Sie das erste Bild gemeinsam.',
      stuck: 'Das Kind zieht mit dem Finger eine Linie von der Lampe durch das Ding: Der Schatten liegt dahinter. Bei der Größe hilft der Satz: Je näher ein Ding an der Lampe ist, desto größer ist sein Schatten.',
    },
    '1:sink-float': {
      ...sort('Dinge danach, ob sie im Wasser oben bleiben oder untergehen', ['Schwimmt', 'Sinkt'], 'Was bleibt oben auf dem Wasser, was geht unter?',
        'Das Kind überlegt, ob das Ding leicht ist oder schwer für seine Größe, aus Holz oder Kunststoff oder aus Metall oder Stein. Sagen Sie: „Es ist eure Vermutung, ausprobieren können wir es heute nicht.“'),
      byType: {
        'G1-408@w': {
          say: '„Die Waage zeigt, was schwerer ist: Die schwere Seite geht nach unten. Kreist ein, was im Wasser schwimmt.“',
          first: 'Zeigen Sie mit beiden Händen eine Waage: Die Hand mit dem schwereren Ding geht nach unten. Lösen Sie die erste Waage gemeinsam: Welche Seite ist unten? Was ist also leichter? Leichte Dinge schwimmen eher.',
          stuck: 'Das Kind zeigt zuerst auf die Seite, die unten ist: Dort liegt das schwerere Ding. Dann überlegt es, ob das leichtere Ding schwimmt, und kreist es ein. Ausprobiert wird heute nichts.',
        },
      },
    },
    '2:sink-float': {
      say: '„Was schwimmt, was sinkt, und warum? Lest jeden Satz und kreist ein, ob er richtig oder falsch ist.“',
      first: 'Lesen Sie den ersten Satz gemeinsam und fragen Sie: „Stimmt das immer? Fällt euch ein Beispiel ein?“ Lassen Sie zwei Kinder begründen. Erinnern Sie: Nicht die Größe allein entscheidet, sondern auch das Material.',
      stuck: 'Das Kind sucht zu jedem Satz ein Beispiel aus dem Alltag, etwa aus der Badewanne. Findet es ein Beispiel, das nicht passt, ist der Satz falsch.',
    },
    '2:materials': {
      say: '„In jeder Reihe sind drei Dinge aus demselben Material. Ein Ding ist aus einem anderen Material. Kreist dieses Ding ein.“',
      first: 'Nennen Sie Materialien: Papier, Metall, Kunststoff, Holz, Stoff. Lösen Sie die erste Reihe gemeinsam: Die Kinder sagen bei jedem Ding, woraus es ist, und finden das, das nicht dazupasst.',
      stuck: 'Das Kind fragt sich bei jedem Ding: „Woraus ist das gemacht? Würde es zerbrechen, knittern oder sich biegen?“ Es sagt das Material laut und vergleicht.',
    },
    '1:materials-recycling': {
      say: '„Dinge sind aus verschiedenen Materialien gemacht: Plastik, Papier, Pappe, Glas oder Metall. Schreibt zu jedem Ding das Wort aus dem Kasten auf die Linie.“',
      first: 'Lesen Sie die Wörter im Kasten vor. Halten Sie Dinge aus dem Klassenzimmer hoch, zum Beispiel ein Blatt Papier, und fragen Sie: „Woraus ist das?“ Lösen Sie das erste Ding auf dem Blatt gemeinsam.',
      stuck: 'Das Kind überlegt, wie sich das Ding anfühlt: Glas ist hart und durchsichtig, Metall kalt und glänzend, Pappe dick und steif, Papier dünn. Dann sucht es das Wort im Kasten und schreibt es ab.',
    },
    '2:water-is-liquid': {
      say: '„Wasser ist flüssig: Es fließt, und manche Dinge saugen es auf, andere nicht. Kreuzt an, ob etwas Wasser aufsaugt. Kreuzt dann an, was mit dem Tropfen passiert und ob die Sätze stimmen.“',
      first: 'Fragen Sie: „Was passiert, wenn ein Tropfen Wasser auf euer Heft fällt? Und auf den Tisch?“ Lösen Sie das erste Ding gemeinsam. Heute wird nichts ausprobiert, wir denken nur nach.',
      stuck: 'Das Kind stellt sich vor, es gießt einen Schluck Wasser auf das Ding: Wird es nass und schwer, oder perlt das Wasser ab? Bei den Sätzen fragt es sich: „Habe ich das schon einmal erlebt?“',
    },
    '3:changes-of-state': {
      say: '„Wasser kann fest, flüssig oder gasförmig sein. Kreuzt bei jedem Satz das Fachwort an, das passt: schmelzen, gefrieren, verdunsten oder kondensieren. Kreuzt dann an, ob die Sätze stimmen.“',
      first: 'Schreiben Sie die vier Fachwörter an die Tafel und klären Sie sie mit der Klasse: Eis wird zu Wasser (schmelzen), Wasser wird zu Eis (gefrieren), Wasser wird zu Dampf (verdunsten), Dampf wird zu Tropfen (kondensieren). Lösen Sie den ersten Satz gemeinsam.',
      stuck: 'Das Kind fragt sich: „Womit fängt es an, und was wird daraus?“ Es sucht an der Tafel die Zeile mit diesem Paar. Warm macht Eis flüssig und Wasser zu Dampf, Kälte macht Wasser zu Eis und Dampf zu Tropfen.',
    },
    '3:water-cycle': {
      say: '„Das Wasser auf der Erde ist immer unterwegs: im Wasserkreislauf. Lest die Wettervorhersage und beantwortet die Fragen. Verbindet dann jedes Fachwort mit seiner Bedeutung.“',
      first: 'Zeichnen Sie den Wasserkreislauf an die Tafel: Sonne wärmt das Meer, Wasser verdunstet, Wolken entstehen, es regnet, das Wasser fließt zurück. Lesen Sie danach die Vorhersage auf dem Blatt gemeinsam: Wo steht der Tag, wo die Temperatur?',
      stuck: 'Bei der Vorhersage legt das Kind den Finger auf den Tag und geht nach unten zum Symbol und zur Zahl. Bei den Fachwörtern hilft die Zeichnung an der Tafel: Was passiert an dieser Stelle des Kreislaufs?',
      byType: {
        'G3-385@w': {
          say: '„Im Bild seht ihr den Wasserkreislauf. Lest die vier Wörter im Kasten und schreibt jedes auf die Linie mit derselben Nummer wie in der Abbildung.“',
          first: 'Lesen Sie die vier Wörter vor und sprechen Sie den Kreislauf gemeinsam: Das Wasser verdunstet, es bilden sich Wolken, es fällt als Regen oder Schnee, es sammelt sich wieder im Meer. Lösen Sie die erste Nummer gemeinsam.',
          stuck: 'Das Kind schaut, wo die Nummer im Bild steht: beim Wasser, das aufsteigt, bei der Wolke, beim Regen oder beim gesammelten Wasser. Dann sucht es das Wort, das genau das beschreibt.',
        },
      },
    },
    '3:save-water': {
      say: '„Sauberes Wasser ist kostbar. Kreuzt an, ob etwas Wasser spart oder verschwendet. Rechnet dann mit Litern.“',
      first: 'Fragen Sie: „Wofür braucht ihr jeden Tag Wasser?“ Sammeln Sie kurz an der Tafel. Lösen Sie die erste Zeile gemeinsam. Lesen Sie bei den Rechenaufgaben jeden Satz zweimal vor und lassen Sie die Kinder die wichtigen Zahlen unterstreichen.',
      stuck: 'Das Kind fragt sich: „Läuft das Wasser hier, ohne dass jemand es braucht?“ Dann wird es verschwendet. Bei den Rechenaufgaben schreibt es zuerst die Zahlen heraus und überlegt, ob mal, plus oder minus gerechnet wird.',
    },
    '3:magnet-poles': {
      say: '„Ein Magnet hat einen Nordpol und einen Südpol. Kreuzt an, ob sich die Magnete anziehen oder abstoßen. Lest dann die Messung und kreuzt den stärksten Magneten an.“',
      first: 'Schreiben Sie die Regel an die Tafel: Gleiche Pole stoßen sich ab, verschiedene Pole ziehen sich an. Zeigen Sie es mit zwei Händen. Lösen Sie das erste Paar gemeinsam: Welche Pole stehen sich gegenüber?',
      stuck: 'Das Kind schaut nur auf die zwei Buchstaben, die sich in der Mitte berühren. Sind es zwei gleiche (N und N oder S und S), stoßen sie sich ab; sind sie verschieden, ziehen sie sich an.',
    },
    '3:electric-circuit': {
      say: '„Ein Lämpchen leuchtet nur, wenn der Stromkreis geschlossen ist. Schaut euch jeden Stromkreis an und kreuzt an, ob das Lämpchen leuchtet. Verbindet dann jedes Schaltzeichen mit seinem Namen.“',
      first: 'Zeichnen Sie einen Kreis aus Batterie, Draht und Lämpchen an die Tafel und fahren Sie ihn mit dem Finger ab: Der Strom muss einmal ganz herum fließen können. Zeichnen Sie eine Lücke ein: Jetzt leuchtet nichts. Ist ein Ding in den Kreis eingebaut, leitet es den Strom nur, wenn es aus Metall ist. Heute wird nur gezeichnet, nichts angeschlossen.',
      stuck: 'Das Kind fährt mit dem Finger von der Batterie aus den Draht entlang. Kommt es ohne Lücke und ohne offenen Schalter zurück zur Batterie, leuchtet das Lämpchen. Ist ein Ding eingebaut, fragt es: „Ist das aus Metall?“ Holz, Kunststoff und Gummi leiten den Strom nicht.',
    },
    '3:energy-sources': {
      say: '„Strom wird aus verschiedenen Quellen gemacht. Kreuzt an, ob eine Quelle erneuerbar ist oder einmal zu Ende geht. Beantwortet die Frage und kreuzt an, ob etwas Energie spart oder verschwendet.“',
      first: 'Erklären Sie: Erneuerbar heißt, es kommt immer wieder, wie Wind, Sonne und fließendes Wasser. Kohle, Erdöl und Erdgas liegen tief im Boden und gehen einmal zu Ende. Lösen Sie die erste Zeile gemeinsam.',
      stuck: 'Das Kind fragt sich: „Kommt das morgen wieder, auch wenn wir es heute benutzen?“ Wenn ja, ist es erneuerbar. Bei Energie sparen fragt es: „Wird hier Strom oder Wärme gebraucht, obwohl es niemand braucht?“',
    },
    '3:the-eye': {
      say: '„Mit den Augen sehen wir. Beschriftet das Auge mit den Nummern. Kreuzt dann an, welches Auge gerade im Dunkeln ist, und beantwortet die Frage.“',
      first: 'Lassen Sie die Kinder sich zu zweit kurz in die Augen schauen: Was seht ihr? Zeigen Sie an einer Skizze an der Tafel: Augenbraue, Lid, Wimpern, Iris (der farbige Ring), Pupille (der schwarze Punkt in der Mitte). Lösen Sie die erste Nummer gemeinsam.',
      stuck: 'Das Kind fährt am Auge von außen nach innen: zuerst Augenbraue, dann Lid und Wimpern, dann der farbige Ring, dann der schwarze Punkt. Bei der Pupille hilft der Satz: Im Dunkeln wird sie groß, damit mehr Licht hineinkommt.',
    },
    // ======== Körper, Sinne, Gesundheit ========
    'K:human-body': {
      say: '„Wir kennen die Teile unseres Körpers. Lest die Wörter im Kasten und schreibt jedes auf die Linie, die auf diesen Körperteil zeigt.“',
      first: 'Spielen Sie kurz „Zeigt mir …“: Die Kinder zeigen an sich selbst auf Kopf, Schulter, Knie, Füße und so weiter. Lesen Sie dann die Wörter im Kasten vor und lösen Sie die erste Linie gemeinsam.',
      stuck: 'Das Kind fährt die Linie mit dem Finger bis zum Körperteil, zeigt dann an sich selbst auf diese Stelle und sagt den Namen. Dann sucht es das Wort im Kasten und streicht es nach dem Schreiben durch.',
      byType: {
        'K-344@w': {
          say: '„Heute geht es um unser Gesicht. Schreibt jedes Wort aus der Wortliste auf die Linie, die zu diesem Teil des Gesichts zeigt. Zeichnet dann euer eigenes Gesicht.“',
          first: 'Lassen Sie die Kinder auf ihre eigenen Gesichtsteile zeigen, während Sie sie nennen. Lesen Sie die Wortliste vor. Lösen Sie die erste Linie gemeinsam: Wohin zeigt sie? Welches Wort passt?',
          stuck: 'Das Kind fährt die Linie mit dem Finger nach, zeigt dann an sich selbst auf die Stelle und sagt den Namen. Beim Zeichnen darf es in einen Spiegel schauen, falls einer da ist, oder sein Gegenüber anschauen.',
        },
        'K-360@w': {
          say: '„Wie viele davon habt ihr? Zählt an eurem eigenen Körper und schreibt die Zahl in das Kästchen.“',
          first: 'Lesen Sie die erste Frage vor und zählen Sie gemeinsam laut, die Kinder zeigen dabei an sich selbst. Schreiben Sie die Zahl an die Tafel. Danach arbeiten die Kinder allein; Sie lesen bei Bedarf die Fragen vor.',
          stuck: 'Das Kind tippt beim Zählen jeden Körperteil einmal an und zählt laut mit. Bei den Fingern zählt es zuerst eine Hand, dann die zweite weiter.',
        },
        'K-361@w': {
          say: '„Malt den Körper nach der Legende an: Neben jedem Namen steht eine Farbe. Malt jeden Körperteil in seiner Farbe an.“',
          first: 'Lesen Sie die Legende gemeinsam: Farbe und Körperteil. Die Kinder legen die Stifte in diesen Farben bereit. Zeigen Sie an der Tafel, wie man eine Zeile der Legende mit dem Finger von links nach rechts liest.',
          stuck: 'Das Kind liest eine Zeile der Legende, legt den passenden Stift hin und zeigt am Körper auf das Teil, bevor es malt. Danach hakt es die Zeile ab.',
        },
        'K-362@w': {
          say: '„Jedem Körper auf diesem Blatt fehlt ein Teil. Findet heraus, welcher es ist, kreist das Bild des fehlenden Teils ein und zeichnet es an.“',
          first: 'Lösen Sie den ersten Körper gemeinsam: Die Kinder gehen von oben nach unten und sagen, was da ist: Kopf, Arme, Beine, Füße … Was fehlt? Zeigen Sie dann, wie man das Teil an die richtige Stelle zeichnet.',
          stuck: 'Das Kind vergleicht den Körper mit seinem eigenen: Es zeigt an sich auf jedes Teil und sucht es auf dem Bild. Das Teil, das es nicht findet, fehlt.',
        },
        'K-363@w': {
          say: '„Manche Körperteile habt ihr einmal, andere zweimal. Kreist jeden Körperteil ein, den ihr zweimal habt.“',
          first: 'Lassen Sie die Kinder an sich zeigen: „Wie viele Nasen habt ihr? Wie viele Ohren?“ Lösen Sie das erste Bild gemeinsam. Lesen Sie die Wörter unter den Bildern bei Bedarf vor.',
          stuck: 'Das Kind zeigt an seinem eigenen Körper auf das Teil und zählt. Sind es zwei, kreist es das Bild ein.',
        },
      },
    },
    '1:body-parts': {
      say: '„Bei jeder Zahl an der Figur zeigt ein Strich auf einen Körperteil. Sucht ihn und schreibt seinen Namen, ein Buchstabe in jedes Kästchen.“',
      first: 'Lösen Sie die erste Zahl gemeinsam: Die Kinder zeigen an sich selbst auf das Teil und sprechen den Namen langsam. Schreiben Sie das Wort an die Tafel und zeigen Sie: In jedes Kästchen kommt ein Buchstabe.',
      stuck: 'Das Kind spricht das Wort langsam und deutlich und schreibt Laut für Laut. Die Zahl der Kästchen zeigt, wie viele Buchstaben das Wort hat. Bleibt ein Kästchen leer, spricht es das Wort noch einmal langsam und sucht den fehlenden Buchstaben.',
    },
    'K:five-senses': {
      say: '„Wir haben fünf Sinne: sehen, hören, riechen, schmecken und fühlen. Verbindet jedes Bild mit dem Körperteil, das ihr dafür braucht.“',
      first: 'Zeigen Sie nacheinander auf Augen, Ohren, Nase, Mund und Hände und fragen Sie: „Was können wir damit?“ Lösen Sie das erste Bild gemeinsam: Was macht man damit? Welcher Körperteil hilft dabei?',
      stuck: 'Das Kind stellt sich vor, es hat das Ding vor sich: Schaut es hin, hört es zu, riecht es daran, schmeckt es oder fasst es an? Dann sucht es den Körperteil dazu.',
    },
    '1:five-senses': {
      say: '„Schaut euch jedes Bild an und zieht eine Linie von seinem Punkt zu dem Kasten des Sinns, den ihr dafür am meisten braucht: sehen, hören, riechen, schmecken oder fühlen.“',
      first: 'Lesen Sie die fünf Sinne vor und zeigen Sie bei jedem auf den Körperteil. Lösen Sie das erste Bild gemeinsam: Was macht man damit, und mit welchem Sinn merkt man es am besten?',
      stuck: 'Das Kind fragt sich: „Was merke ich davon als Erstes: wie es aussieht, wie es klingt, wie es riecht, wie es schmeckt oder wie es sich anfühlt?“ Manches merkt man mit mehreren Sinnen; es nimmt den wichtigsten.',
      byType: {
        'G1-358@w': {
          say: '„Welchen Sinn braucht ihr für jedes Bild? Kreist den passenden Körperteil ein.“',
          first: 'Zeigen Sie auf Augen, Ohren, Nase, Mund und Hände und lassen Sie die Kinder den Sinn dazu sagen. Lösen Sie die erste Reihe gemeinsam: Was zeigt das Bild? Mit welchem Körperteil merkt man das?',
          stuck: 'Das Kind stellt sich das Ding vor und fragt: „Sehe, höre, rieche, schmecke oder fühle ich es?“ Dann kreist es den Körperteil ein, der das kann.',
        },
        'G1-359@w': {
          say: '„In jeder Reihe gehören drei Bilder zum selben Sinn. Ein Bild gehört zu einem anderen Sinn. Streicht es durch.“',
          first: 'Lösen Sie die erste Reihe gemeinsam: Die Kinder sagen bei jedem Bild, mit welchem Sinn man es merkt. Welcher Sinn kommt dreimal vor? Welches Bild passt nicht dazu?',
          stuck: 'Das Kind sagt bei jedem Bild laut den Sinn: „sehen, sehen, hören, sehen“. Das Bild mit dem anderen Sinn wird durchgestrichen.',
        },
        'G1-360@w': {
          say: '„Neben jedem Sinnesorgan ist eine Linie. Schreibt das Wort aus dem Kasten auf die Linie, das sagt, was dieses Sinnesorgan kann.“',
          first: 'Lesen Sie die Wörter im Kasten vor: hören, fühlen, sehen, riechen, schmecken. Zeigen Sie auf das erste Sinnesorgan und fragen Sie: „Was können wir damit?“ Schreiben Sie das Wort gemeinsam.',
          stuck: 'Das Kind zeigt an sich selbst auf das Sinnesorgan und macht es vor: Augen zu und auf, Hand an das Ohr, schnuppern. Dann sucht es das passende Wort im Kasten.',
        },
      },
    },
    'K:feelings': {
      say: '„Schaut euch jedes Bild an. Überlegt, wie ihr euch dabei fühlen würdet, und kreist das passende Gesicht ein. Es gibt kein Falsch: Jeder fühlt ein bisschen anders.“',
      first: 'Machen Sie gemeinsam Gesichter: fröhlich, traurig, wütend, ängstlich. Nehmen Sie das erste Bild und lassen Sie zwei Kinder erzählen, wie sie sich fühlen würden. Sagen Sie deutlich, dass beide Antworten richtig sein können.',
      stuck: 'Fragen Sie das Kind: „Wenn dir das passiert, lachst du, weinst du, ärgerst du dich oder hast du Angst?“ Es macht das Gesicht nach und sucht dann das passende Gesicht auf dem Blatt.',
      byType: {
        'K-319@w': {
          say: '„Jedes Gesicht zeigt ein Gefühl. Verbindet jedes Gesicht mit dem Gefühlswort, das sagt, wie es sich fühlt.“',
          first: 'Lesen Sie die Gefühlswörter vor und machen Sie zu jedem ein passendes Gesicht, die Kinder machen es nach. Nehmen Sie das erste Gesicht auf dem Blatt gemeinsam: Wie sehen Mund und Augen aus?',
          stuck: 'Das Kind schaut auf Mund und Augen und macht das Gesicht selbst nach: „Wie fühle ich mich, wenn ich so schaue?“ Dann sucht es das Wort.',
        },
        'K-332@w': {
          say: '„Lest jedes Gefühlswort und zeichnet in den leeren Kreis ein Gesicht, das dieses Gefühl zeigt.“',
          first: 'Lesen Sie die Gefühlswörter vor. Zeichnen Sie zu einem Wort ein Gesicht an die Tafel und zeigen Sie, wie Mund und Augen das Gefühl zeigen. Die Kinder machen das Gesicht nach, bevor sie zeichnen.',
          stuck: 'Das Kind macht das Gefühl mit dem eigenen Gesicht nach und fühlt, wie sich sein Mund und seine Augen bewegen. Dann zeichnet es genau das: Mund nach oben, nach unten, offen oder zusammengekniffen.',
        },
        'K-333@w': {
          say: '„Manche Gefühle fühlen sich angenehm an, andere unangenehm. Alle Gefühle sind in Ordnung. Verbindet jedes Gesicht mit dem Kasten, der passt.“',
          first: 'Lesen Sie die zwei Wörter vor: angenehm, unangenehm. Fragen Sie: „Wie fühlt es sich an, wenn ihr euch freut? Und wenn ihr traurig seid?“ Lösen Sie das erste Gesicht gemeinsam.',
          stuck: 'Das Kind fragt sich: „Möchte ich mich gern so fühlen, oder soll es schnell vorbeigehen?“ Gern: angenehm. Lieber nicht: unangenehm.',
        },
        'K-334@w': {
          say: '„Lest das Gefühlswort und kreist in der Reihe das eine Gesicht ein, das genau dieses Gefühl zeigt.“',
          first: 'Lesen Sie die Gefühlswörter gemeinsam vor und machen Sie zu jedem ein Gesicht. Lösen Sie die erste Reihe zusammen: Welches Gesicht passt zum Wort, und woran sieht man das?',
          stuck: 'Das Kind macht das Gefühl selbst mit dem Gesicht nach und vergleicht mit den Gesichtern in der Reihe: zuerst den Mund, dann die Augen.',
        },
        'K-335@w': {
          say: '„Wie fühlt ihr euch heute? Kreist das Gesicht ein, das das zeigt. Zeichnet dann euer eigenes Gesicht. Wer mag, schreibt dazu, warum.“',
          first: 'Lesen Sie die Gefühlswörter vor. Sagen Sie selbst, wie Sie sich heute fühlen und warum, als Beispiel. Niemand muss sein Blatt zeigen oder erzählen; das Blatt gehört dem Kind.',
          stuck: 'Ist ein Kind unsicher, fragen Sie: „Wie war dein Morgen? Hast du gut geschlafen?“ Es darf auch zwei Gesichter einkreisen. Möchte es nichts schreiben, reicht das Bild.',
        },
      },
    },
    'K:hygiene-habits': {
      say: '„Wer sauber und gesund bleiben will, braucht die richtigen Dinge. Zieht eine Linie von jedem Kind zu dem Ding, das es gerade benutzt.“',
      first: 'Lassen Sie die Kinder beschreiben, was jedes Kind auf dem Blatt gerade tut. Nehmen Sie das erste Kind gemeinsam: Was braucht es dafür? Ziehen Sie mit dem Finger die Linie in der Luft vor.',
      stuck: 'Das Kind macht nach, was das Kind auf dem Bild tut, und fragt sich: „Was halte ich dabei in der Hand?“ Dann sucht es das Ding unten.',
      byType: {
        'K-382@w': {
          say: '„Hände waschen geht in Schritten. Schreibt 1 bis 5 in die Kästchen, so wie wir die Hände waschen.“',
          first: 'Machen Sie das Händewaschen in der Luft vor und sprechen Sie dazu: nass machen, einseifen, gründlich waschen, abspülen, abtrocknen. Die Kinder machen mit. Suchen Sie dann gemeinsam das Bild für Schritt 1.',
          stuck: 'Das Kind macht die Schritte mit den Händen nach und sagt jeden laut. Bei jedem Schritt sucht es das Bild und schreibt die nächste Zahl.',
        },
      },
    },
    '1:healthy-habits': {
      say: '„Beim Zähneputzen gibt es ein Vorher, ein Beim Putzen und ein Danach. Kreist bei jedem Bild ein, wann das passiert.“',
      first: 'Machen Sie das Zähneputzen in der Luft vor und sprechen Sie dazu: vorbereiten, putzen, ausspülen, aufräumen. Lösen Sie das erste Bild gemeinsam.',
      stuck: 'Das Kind spielt das Zähneputzen von Anfang an nach und hält an, wenn es zu dem Schritt auf dem Bild kommt: Ist das vor dem Putzen, dabei oder danach?',
      byType: {
        'G1-404@w': {
          say: '„Keime machen uns krank. In jeder Reihe zeigt ein Bild, wie man Keime stoppt. Kreist es ein.“',
          first: 'Fragen Sie: „Wie können wir verhindern, dass wir andere anstecken?“ Sammeln Sie: Hände waschen, in die Armbeuge niesen oder husten, Abstand halten. Lösen Sie die erste Reihe gemeinsam.',
          stuck: 'Das Kind vergleicht die Bilder einer Reihe und fragt: „Bei welchem Bild kommen die Keime nicht zu anderen?“ Sagen Sie ihm die Regel als Hilfe: Hände waschen, in die Armbeuge niesen, Abstand halten.',
        },
        'G1-752@w': {
          say: '„Wir putzen die Zähne nach KAI: erst die Kauflächen, dann die Außenflächen, dann die Innenflächen. Kreuzt an, welche Flächen geputzt werden, und schreibt 1, 2, 3. Kreuzt dann an, was gut für die Zähne ist.“',
          first: 'Schreiben Sie KAI an die Tafel: K wie Kauflächen, A wie Außenflächen, I wie Innenflächen. Zeigen Sie die Flächen an Ihrem Mund. Lösen Sie das erste Bild gemeinsam.',
          stuck: 'Das Kind schaut, wo die Bürste auf dem Bild ist: oben auf den Zähnen (Kauflächen), außen an der Wange (Außenflächen) oder innen an der Zunge (Innenflächen). Bei der zweiten Aufgabe hilft die Frage: „Ist da viel Zucker drin?“',
        },
      },
    },
    '2:healthy-habits-why': {
      say: '„Wir können unseren Körper schützen: vor Lärm, vor zu viel Sonne und vor Rauch. Kreuzt an, ob etwas euch schützt oder schadet. Kreuzt dann an, ob die Sätze stimmen, und was das Schild bedeutet.“',
      first: 'Lesen Sie die ersten zwei Zeilen gemeinsam und lassen Sie die Kinder begründen: Warum schützt das, warum schadet das? Erklären Sie ruhig und sachlich: Rauch und Nikotin schaden dem Körper, auch dem von Menschen, die daneben sitzen.',
      stuck: 'Das Kind stellt sich vor, es würde das jeden Tag tun: Hätte es danach Kopfweh, einen Sonnenbrand oder Ohrenschmerzen? Dann schadet es. Bei den Sätzen hilft es, sie langsam zweimal zu lesen.',
      byType: {   // G6 (2026-12-21): the week packs now hand out this page, whose task differs (a habit and its reason)
        'G2-379@w': {
          say: '„Wir tun jeden Tag Dinge, die uns gesund halten. Lest jede Gewohnheit und verbindet sie mit dem Satz, der sagt, warum wir das tun.“',
          first: 'Fragen Sie die Kinder: „Was macht ihr jeden Tag, damit ihr gesund bleibt?“ Sammeln Sie zwei oder drei Antworten und fragen Sie bei jeder: „Warum machen wir das?“ Lesen Sie dann die Sätze auf dem Blatt vor und verbinden Sie die erste Gewohnheit gemeinsam.',
          stuck: 'Das Kind liest die Gewohnheit und fragt sich: „Was tut mir das Gute? Was würde passieren, wenn ich das nie mache?“ Dann sucht es den Satz, der genau dazu passt. Jeden verbundenen Satz hakt es ab; so bleiben am Ende immer weniger Sätze übrig.',
        },
      },
    },
    'K:healthy-food': sort('Lebensmittel danach, ob man sie oft oder lieber selten isst', ['Jeden Tag', 'Nur manchmal'], 'Was esst ihr, damit ihr stark und gesund bleibt? Was ist eher etwas für besondere Tage?',
      'Fragen Sie: „Ist da viel Zucker oder viel Fett drin? Kommt es direkt vom Feld, vom Baum oder vom Tier?“ Sagen Sie dazu: Süßes und süße Getränke gibt es manchmal, Frisches vom Feld und vom Baum jeden Tag.'),
    '1:food-groups': {
      say: '„Lebensmittel gehören zu Gruppen. Verbindet jedes Lebensmittel mit seiner Lebensmittelgruppe.“',
      first: 'Lesen Sie die Namen der Gruppen vor und lassen Sie die Kinder zu jeder Gruppe ein Lebensmittel nennen. Lösen Sie das erste Lebensmittel gemeinsam.',
      stuck: 'Das Kind fragt sich, wo das Lebensmittel herkommt: vom Baum oder Strauch (Obst), vom Feld oder Beet (Gemüse oder Getreide), vom Tier (Fleisch, Fisch, Eier). Brot und Nudeln werden aus Getreide gemacht.',
    },
    '1:nutrition-circle': {
      say: '„Der Ernährungskreis zeigt, was auf unseren Tisch kommt. Jedes Feld hat eine Zahl. Schreibt zu jedem Lebensmittel die Zahl des Feldes, in das es gehört.“',
      first: 'Lesen Sie die Felder des Ernährungskreises mit ihren Zahlen vor. Fragen Sie: „Welches Feld ist am größten? Davon brauchen wir am meisten.“ Lösen Sie das erste Lebensmittel gemeinsam.',
      stuck: 'Das Kind fragt sich, woraus das Lebensmittel gemacht ist oder woher es kommt, und sucht das Feld mit diesem Namen. Lesen Sie ihm die Namen der Felder noch einmal vor.',
    },
    '1:dog-cat-body-language': {
      say: '„Hunde und Katzen sprechen mit ihrem Körper. Lest jeden Satz und kreuzt an, was das Tier zeigt: Es freut sich, es warnt, oder es hat Angst.“',
      first: 'Lesen Sie den ersten Satz vor und fragen Sie: „Was will der Hund oder die Katze uns damit sagen?“ Klären Sie: Ein Tier, das warnt oder Angst hat, lässt man in Ruhe und streichelt es nicht.',
      stuck: 'Das Kind macht die Bewegung aus dem Satz selbst nach (zum Beispiel sich ducken) und fragt: „Wie würde ich mich dabei fühlen?“ Dann kreuzt es an.',
    },
    '1:animal-products': {
      say: '„Viele Lebensmittel und Dinge bekommen wir von Tieren. Kreuzt in jeder Reihe an, von welchem Tier es kommt. Kreuzt dann an, welches Tier uns Wolle gibt.“',
      first: 'Fragen Sie: „Was bekommen wir von der Kuh? Was vom Huhn?“ Lesen Sie die erste Reihe gemeinsam und lassen Sie die Kinder begründen.',
      stuck: 'Das Kind überlegt, was das Tier macht oder hat: Milch geben, Eier legen, Honig sammeln. Butter und Joghurt werden aus Milch gemacht. Lesen Sie die Tiernamen der Reihe noch einmal vor.',
    },
    // ======== Jahreszeiten, Wetter ========
    'K:seasons': {
      ...sort('Kleidung nach der Jahreszeit', ['Sommer', 'Winter'], 'Was zieht ihr an, wenn es heiß ist? Was, wenn es schneit?',
        'Fragen Sie: „Würdest du das anziehen, wenn du schwitzt, oder wenn du frierst?“ Das Kind schaut, ob das Kleidungsstück dick und warm oder dünn und luftig ist.'),
      byType: {
        'K-322@w': {
          say: '„Es gibt vier Jahreszeiten: Frühling, Sommer, Herbst und Winter. Verbindet den Punkt an jedem Bild mit dem Kasten der Jahreszeit, zu der es gehört.“',
          first: 'Lesen Sie die vier Jahreszeiten vor und lassen Sie die Kinder zu jeder etwas sagen: Was sieht man draußen? Was zieht man an? Lösen Sie das erste Bild gemeinsam.',
          stuck: 'Fragen Sie: „Ist es dabei warm oder kalt? Blüht etwas, fallen Blätter, liegt Schnee?“ So findet das Kind die Jahreszeit.',
        },
        'K-339@w': {
          say: '„Die Jahreszeiten kommen immer in derselben Reihenfolge, wie bei einer Uhr. Eine Jahreszeit steht schon auf der Uhr. Zeichnet die anderen drei Zeichen in der richtigen Reihenfolge in die leeren Kreise.“',
          first: 'Sprechen Sie die Reihenfolge gemeinsam: Frühling, Sommer, Herbst, Winter, und dann wieder Frühling. Zeigen Sie mit dem Finger, in welche Richtung man auf der Uhr weitergeht.',
          stuck: 'Das Kind sagt die Jahreszeit, die schon auf der Uhr steht, und dann die nächste. Es zeichnet das Zeichen in den nächsten Kreis und spricht weiter.',
        },
        'K-340@w': {
          say: '„In jeder Reihe gehören drei Bilder zur selben Jahreszeit. Ein Bild gehört zu einer anderen Jahreszeit. Streicht es durch.“',
          first: 'Lösen Sie die erste Reihe gemeinsam: Die Kinder sagen bei jedem Bild die Jahreszeit. Welche kommt dreimal vor? Welches Bild passt nicht?',
          stuck: 'Das Kind sagt bei jedem Bild laut die Jahreszeit und hört, welche anders klingt. Fragen Sie: „Warm oder kalt? Blüten, Blätter oder Schnee?“',
        },
        'K-341@w': {
          say: '„Ein Baum sieht in jeder Jahreszeit anders aus. Zeichnet, wie der Baum im Frühling, im Sommer, im Herbst und im Winter aussieht.“',
          first: 'Fragen Sie: „Wie sieht ein Baum im Frühling aus? Und im Winter?“ Sammeln Sie kurz: Blüten und kleine Blätter, viele grüne Blätter, bunte fallende Blätter, kahle Äste mit Schnee. Die Kinder beginnen mit dem Frühling.',
          stuck: 'Das Kind schaut aus dem Fenster oder erinnert sich: Was hat der Baum jetzt? Erinnern Sie an die Liste: Blüten, grüne Blätter, bunte Blätter, keine Blätter.',
        },
        'G1-753@w': {
          say: '„Tiere verbringen den Winter ganz unterschiedlich: Manche schlafen, manche ziehen weg, manche bleiben wach. Kreuzt bei jedem Tier an, wie es den Winter verbringt. Kreuzt dann die Antwort auf die Frage an.“',
          first: 'Erklären Sie die Möglichkeiten: Winterschlaf, Winterruhe, Wegziehen in den Süden, wach bleiben und Futter suchen. Lösen Sie das erste Tier gemeinsam und lassen Sie die Kinder erzählen, was sie über dieses Tier wissen.',
          stuck: 'Fragen Sie: „Was frisst das Tier? Findet es das im Winter auch?“ Manche Tiere fliegen in den Süden, wo es Futter gibt. Tiere, die nicht wegziehen und kein Futter finden, schlafen den Winter über oder ruhen viel.',
        },
      },
    },
    'K:fruit-vegetable': {
      ...sort('Lebensmittel', ['Obst', 'Gemüse'], 'Was ist Obst, was ist Gemüse?',
        'Erklären Sie: Obst ist meist süß und wächst oft an Bäumen oder Sträuchern; Gemüse sind andere essbare Teile von Pflanzen, zum Beispiel Wurzeln oder Blätter. Das Kind sagt den Namen des Lebensmittels und überlegt, wie es schmeckt.'),
      byType: {
        'G1-763@w': {
          say: '„Was auf unseren Feldern und Bäumen wächst, wird zu bestimmten Jahreszeiten geerntet. Kreuzt an, wann es bei uns geerntet wird. Malt dann euer Lieblingsobst.“',
          first: 'Lesen Sie die Jahreszeiten und die Namen auf dem Blatt vor. Fragen Sie: „Was habt ihr schon frisch vom Feld oder vom Baum gegessen, und wann war das?“ Lösen Sie die erste Zeile gemeinsam.',
          stuck: 'Das Kind überlegt, wann es das frisch vom Feld oder Baum kennt: im Frühling, im Sommer, im Herbst oder sogar im Winter. Lesen Sie die Namen noch einmal vor.',
        },
      },
    },
    'K:weather-temperature': {
      ...sort('Dinge danach, ob sie heiß oder kalt sind', ['Heiß', 'Kalt'], 'Was ist heiß, was ist kalt? Was darf man nicht anfassen?',
        'Fragen Sie: „Würdest du das anfassen, und wie würde es sich anfühlen?“ Das Kind überlegt: Könnte man sich daran verbrennen, oder bekommt man davon kalte Finger? Anfassen wird heute nichts.'),
      byType: {
        'K-356@w': {
          say: '„Das Wetter hat Zeichen. Verbindet jedes Wettersymbol mit seinem Wort.“',
          first: 'Lesen Sie die Wörter vor. Zeichnen Sie ein Wettersymbol an die Tafel und lassen Sie die Kinder es benennen. Lösen Sie das erste Symbol gemeinsam.',
          stuck: 'Das Kind sagt, was es auf dem Symbol sieht, zum Beispiel Striche, Punkte oder Strahlen, und sucht das Wort. Lesen Sie die Wörter noch einmal mit ihm vor.',
        },
      },
    },
    'K:weather-ready': {
      say: '„Bei Gewitter, Hitze und Glätte gelten Regeln, die uns schützen. Kreuzt an, welche Regel zu welchem Wetter gehört. Kreuzt dann an, wo ihr bei Gewitter am sichersten seid.“',
      first: 'Lesen Sie die drei Wörter vor: Gewitter, Hitze, Glätte. Lassen Sie die Kinder sagen, was sie dabei erleben. Lesen Sie die erste Regel vor und fragen Sie: „Bei welchem Wetter hilft das?“',
      stuck: 'Das Kind stellt sich das Wetter vor: ein Gewitter, große Hitze oder Eis auf dem Weg. Dann liest es die Regel noch einmal und fragt: „Wogegen schützt mich das?“',
    },
    // ======== Zusammenleben ========
    'K:class-rules': {
      say: '„Regeln helfen uns, gut zusammen zu lernen. In jeder Reihe seht ihr zwei Bilder. Kreist das Bild ein, auf dem das Kind eine Klassenregel einhält, und streicht das andere durch.“',
      first: 'Fragen Sie: „Welche Regeln habt ihr in eurer Klasse?“ Sammeln Sie zwei oder drei. Lösen Sie die erste Reihe gemeinsam: Was macht das Kind auf jedem Bild? Welches hält sich an die Regel?',
      stuck: 'Das Kind beschreibt, was das Kind auf jedem Bild tut, und fragt: „Ist das gut für die Klasse? Stört es jemanden?“ Das freundliche Bild wird eingekreist.',
    },
    'K:take-turns-share': {
      say: '„Auf jedem Bild sind Kinder zusammen. Kreist die Kinder ein, die sich abwechseln, teilen oder helfen. Streicht die Bilder durch, auf denen ein Kind nicht freundlich ist.“',
      first: 'Lassen Sie die Kinder beschreiben, was auf dem ersten Bild passiert. Fragen Sie: „Wie fühlen sich die Kinder da?“ Lösen Sie die ersten zwei Bilder gemeinsam.',
      stuck: 'Fragen Sie: „Würdest du gern mit diesen Kindern spielen? Fühlen sich beide Kinder gut?“ Ja: einkreisen. Nein: durchstreichen.',
    },
    'K:space-bubble': {
      say: '„Jeder Mensch hat eine Wohlfühlblase um sich. Bevor wir jemanden berühren, fragen wir. Kreist ein, wie das andere Kind begrüßt werden möchte. Wenn ein Kind sagt: Stopp, bitte, kreist ein, was ihr dann macht.“',
      first: 'Fragen Sie: „Wie begrüßt ihr eure Freunde?“ Zeigen Sie Winken, Abklatschen, Faust an Faust. Sagen Sie: Ja und Nein, danke sind beide in Ordnung. Lösen Sie die erste Aufgabe gemeinsam.',
      stuck: 'Das Kind schaut, was das andere Kind auf dem Bild sagt, und fragt sich: „Was möchte das Kind? Was mache ich, damit es sich wohlfühlt?“ Bei Stopp, bitte hört man sofort auf.',
    },
    'K:family': {
      say: '„In einem Stammbaum sieht man, wer zur Familie gehört. Findet jede Person im Stammbaum und schreibt ihre Zahl in das Kästchen neben ihrem Familienwort.“',
      first: 'Zeichnen Sie einen kleinen Stammbaum an die Tafel: oben Oma und Opa, darunter Mama und Papa, unten die Kinder. Lesen Sie die Familienwörter auf dem Blatt vor. Lösen Sie das erste Wort gemeinsam.',
      stuck: 'Das Kind beginnt beim Kind im Stammbaum und fragt: „Wer ist seine Mama, wer sein Papa? Wer sind deren Eltern?“ Die Linien zeigen, wer zusammengehört.',
      byType: {
        'K-375@w': {
          say: '„Spurt jedes Familienwort nach und schreibt es auf die Linie mit der Zahl der passenden Person im Stammbaum.“',
          first: 'Lesen Sie die Familienwörter gemeinsam vor. Zeigen Sie an einem Stammbaum an der Tafel, wer wer ist. Spuren Sie das erste Wort in der Luft nach, dann suchen die Kinder die passende Zahl.',
          stuck: 'Das Kind spurt das Wort langsam nach und liest es dabei laut. Dann sucht es im Stammbaum die Person und schreibt das Wort auf deren Linie.',
        },
      },
    },
    '1:family-generations': {
      say: '„In einer Familie leben oft mehrere Generationen: Großeltern, Eltern und Kinder. Lest die Hinweise und schreibt jeden Namen in das richtige Namensfeld im Stammbaum.“',
      first: 'Zeichnen Sie einen Stammbaum mit drei Ebenen an die Tafel: Großeltern, Eltern, Kinder. Lesen Sie den ersten Hinweis gemeinsam und schreiben Sie den Namen in sein Feld. Die Kinder streichen jeden Hinweis durch, den sie benutzt haben.',
      stuck: 'Das Kind liest einen Hinweis langsam und fragt: „Ist diese Person alt, erwachsen oder ein Kind? Zu wem gehört sie?“ So findet es die Ebene und das Feld.',
      byType: {
        'G1-385@w': {
          say: '„Menschen werden älter: vom Kind zum Erwachsenen bis zum alten Menschen. Schreibt in jeder Reihe 1, 2 und 3, von der ältesten Generation bis zur jüngsten.“',
          first: 'Fragen Sie: „Wer ist in eurer Familie am ältesten?“ Lösen Sie die erste Reihe gemeinsam: Wer ist am ältesten und bekommt die 1? Wer ist am jüngsten?',
          stuck: 'Das Kind schaut auf Haare, Gesicht und Größe: graue Haare und Falten, erwachsen, ein Kind. Es sucht zuerst die älteste Person für die 1.',
        },
      },
    },
    '2:family-relationships': {
      say: '„Lest jedes Rätsel über eine Familie und schreibt das passende Familienwort aus dem Kasten auf die Linie. Ein Wort kann zu mehreren Rätseln passen.“',
      first: 'Lesen Sie die Wörter im Kasten vor. Zeichnen Sie einen kleinen Stammbaum an die Tafel. Lösen Sie das erste Rätsel gemeinsam am Stammbaum: Wer ist die Mutter meiner Mutter?',
      stuck: 'Das Kind zeichnet sich die Familie als kleinen Stammbaum auf ein Schmierblatt und geht dem Rätsel Schritt für Schritt nach.',
    },
    'K:long-ago-today': {
      say: '„Früher haben Menschen andere Dinge benutzt als heute. Verbindet jedes Ding von früher mit dem Ding, das wir heute für dieselbe Arbeit benutzen.“',
      first: 'Fragen Sie: „Wie haben eure Großeltern als Kinder Musik gehört oder telefoniert?“ Lösen Sie das erste Ding gemeinsam: Wofür hat man es gebraucht? Was nimmt man heute dafür?',
      stuck: 'Das Kind beschreibt, was man mit dem alten Ding gemacht hat, und sucht rechts das Ding, das dieselbe Arbeit macht.',
    },
    '1:school-play-long-ago': {
      say: '„Wie war Schule früher, wie ist sie heute? Kreist bei jedem Bild und bei jedem Satz ein: früher oder heute.“',
      first: 'Erzählen Sie kurz, wie Schule früher war: eine Klasse mit Kindern aller Altersstufen, Schiefertafeln statt Heften, strenge Regeln. Lösen Sie das erste Bild gemeinsam und lesen Sie die Sätze vor.',
      stuck: 'Das Kind fragt sich: „Gibt es das in meiner Schule? Hat mein Opa oder meine Oma das als Kind so gehabt?“ Lesen Sie die Sätze mit ihm noch einmal.',
    },
    '1:my-day': {
      say: '„Was macht ihr an einem Tag zuerst, was danach? Schreibt 1 bis 5 in die Kästchen. Kreuzt dann an: morgens oder abends.“',
      first: 'Fragen Sie: „Was macht ihr, wenn ihr aufwacht?“ Sprechen Sie den Tag gemeinsam durch. Lesen Sie die Wörter auf dem Blatt vor und lösen Sie die 1 zusammen.',
      stuck: 'Das Kind erzählt seinen Tag vom Aufwachen bis zum Einschlafen und hält bei jedem Bild an. Lesen Sie die Sätze der zweiten Aufgabe einzeln vor.',
    },
    '1:my-timeline': {
      say: '„Menschen werden älter: vom Baby bis zum alten Menschen. Schreibt 1 bis 5 in die Kästchen. Kreuzt dann das Bild an, das zu euch heute passt, und malt, was ihr gern machen möchtet, wenn ihr groß seid.“',
      first: 'Fragen Sie: „Wie wart ihr als Baby? Was konntet ihr im Kindergarten?“ Lesen Sie die Wörter unter den Bildern vor. Suchen Sie gemeinsam das Bild für die 1, das jüngste.',
      stuck: 'Das Kind sucht zuerst den jüngsten Menschen und dann den ältesten. Fragen Sie: „Wer kommt danach? Wird man zuerst Schulkind oder Erwachsener?“',
    },
    '1:fact-or-fiction': {
      say: '„Manche Sätze erzählen, wie es wirklich war, andere sind ausgedacht, wie in einem Märchen. Lest jeden Satz und kreuzt an, ob es das wirklich gibt oder ob es erfunden ist. Malt dann eine Burg.“',
      first: 'Fragen Sie: „Was gibt es nur im Märchen?“ Sammeln Sie: Feen, Drachen, Zauberei. Lesen Sie den ersten Satz vor und entscheiden Sie gemeinsam.',
      stuck: 'Das Kind fragt sich: „Kann das in echt passieren? Ist darin Zauberei oder ein Fabelwesen?“ Dann ist es erfunden. Lesen Sie die Sätze mit ihm zusammen.',
    },
    '2:pocket-money': {
      say: '„Mit Taschengeld kann man einkaufen. Schaut euch die Preise an. Ihr habt 5 Euro: Kreuzt an, ob das Geld reicht. Rechnet dann aus, wie viel Geld übrig bleibt.“',
      first: 'Schreiben Sie 5 € an die Tafel und lesen Sie die Preise vor. Nehmen Sie die erste Aufgabe gemeinsam: Was kosten die beiden Dinge zusammen? Reicht das Geld? Wie viel bleibt übrig?',
      stuck: 'Das Kind rechnet zuerst die Preise der beiden Dinge zusammen und vergleicht mit 5 €: Ist das Ergebnis höchstens 5 €, reicht das Geld. Für den Rest zählt es vom Ergebnis bis 5 € weiter.',
    },
    '2:ad-detective': {
      say: '„Werbung will, dass wir etwas kaufen. Seid Werbedetektive: Kreuzt an, ob das Versprechen stimmen kann. Kreuzt dann an, ob die Sätze stimmen.“',
      first: 'Fragen Sie: „Wo seht ihr Werbung?“ Lesen Sie das erste Versprechen vor und fragen Sie: „Kann das wirklich passieren?“ Lassen Sie zwei Kinder begründen.',
      stuck: 'Das Kind liest das Versprechen und fragt: „Würde das wirklich passieren, wenn ich das kaufe?“ Klingt es zu toll, um wahr zu sein, stimmt es wahrscheinlich nicht.',
    },
    'K:birds-eye-view': {
      say: '„Von oben sieht alles anders aus, so wie ein Vogel es sieht. Schaut euch den Plan an. Zählt und kreuzt an, wo die Dinge im Raum sind.“',
      first: 'Halten Sie einen Becher hoch und zeigen Sie ihn erst von der Seite und dann von oben: ein Kreis. Lesen Sie die Fragen auf dem Blatt vor. Lösen Sie die erste Frage gemeinsam.',
      stuck: 'Das Kind stellt sich vor, es schwebt über dem Raum und schaut hinunter. Zeigen Sie auf den Plan: oben, unten, links, rechts. Lesen Sie die Frage noch einmal vor.',
      byType: {
        'K-377@w': {
          say: '„Jedes Ding ist von der Seite gemalt. Verbindet es mit einer Linie mit demselben Ding, von oben gesehen.“',
          first: 'Halten Sie einen Gegenstand hoch und zeigen Sie ihn von der Seite und von oben. Lösen Sie das erste Ding gemeinsam: Wie sieht es von oben aus? Rund, eckig, lang?',
          stuck: 'Das Kind stellt sich vor, es schwebt hoch über dem Ding und schaut hinunter. Welche Form bleibt übrig?',
        },
      },
    },
    '1:city-suburb-town': {
      say: '„Wo gibt es das eher, im Dorf oder in der Stadt? Kreuzt an. Verbindet dann jeden Ort mit dem, was dort passiert.“',
      first: 'Fragen Sie: „Was gibt es in einem Dorf? Was in einer Stadt?“ Lesen Sie den ersten Satz vor und entscheiden Sie gemeinsam.',
      stuck: 'Das Kind stellt sich ein Dorf mit Feldern und wenigen Häusern vor und eine Stadt mit vielen Häusern und viel Verkehr. Wo passt der Satz besser?',
    },
    '1:caring-for-places': {
      say: '„Auf dem Plan seht ihr einen Schulhof von oben. Lest jede Frage und schreibt die Nummer des Ortes in das Kästchen.“',
      first: 'Lesen Sie die erste Frage vor und suchen Sie gemeinsam auf dem Plan: Wo kann man das machen? Welche Nummer steht dort? Sprechen Sie dabei kurz darüber, wie man einen Schulhof schützt.',
      stuck: 'Das Kind sucht auf dem Plan das Ding, nach dem gefragt wird, und liest die Nummer daneben. Lesen Sie die Frage noch einmal vor.',
    },
    'K:community-helpers': {
      say: '„Viele Menschen arbeiten für uns. Verbindet jede Person mit dem, was sie bei der Arbeit braucht.“',
      first: 'Fragen Sie: „Welche Berufe kennt ihr?“ Nehmen Sie die erste Person gemeinsam: Was macht sie? Was braucht sie dafür?',
      stuck: 'Das Kind beschreibt, was die Person bei der Arbeit macht, und fragt: „Was halte ich dabei in der Hand?“',
      byType: {
        'G2-687@w': {
          say: '„In unserem Ort gibt es viele Berufe. Kreuzt an, zu welchem Bereich jeder Beruf gehört: Handwerk, Landwirtschaft oder Dienstleistung. Kreuzt dann an, was eine Dienstleistung ist.“',
          first: 'Erklären Sie: Im Handwerk stellt man mit Werkzeug etwas her oder repariert es; in der Landwirtschaft baut man Pflanzen an und hält Tiere; bei einer Dienstleistung hilft man anderen. Lösen Sie den ersten Beruf gemeinsam.',
          stuck: 'Das Kind fragt: „Macht diese Person etwas mit den Händen und Werkzeug? Arbeitet sie auf dem Feld oder im Stall? Oder hilft sie Menschen?“',
        },
      },
    },
    'K:wants-needs': sort('Dinge danach, ob man sie wirklich braucht', ['Bedürfnisse', 'Wünsche'], 'Was braucht jeder Mensch zum Leben? Was wäre schön, aber man braucht es nicht?',
      'Fragen Sie: „Kann man ohne das gesund leben?“ Nein: Es ist ein Bedürfnis, wie Essen, Wasser, ein Dach über dem Kopf. Ja: Es ist ein Wunsch, wie Spielzeug.'),
    '3:childrens-rights': {
      say: '„Alle Kinder auf der Welt haben Rechte. Verbindet jedes Beispiel mit dem Kinderrecht, das dazu passt. Kreuzt dann an, ob etwas ein Recht für alle Kinder ist oder ein Wunsch.“',
      first: 'Lesen Sie die Kinderrechte auf dem Blatt vor. Fragen Sie: „Was brauchen Kinder, damit es ihnen gut geht?“ Lösen Sie das erste Beispiel gemeinsam.',
      stuck: 'Das Kind fragt: „Worum geht es in dem Beispiel: um Gesundheit, Spielen, Gleichbehandlung oder Privatsphäre?“ Bei Recht oder Wunsch: Braucht das jedes Kind, oder wäre es nur schön?',
    },
    '3:ways-to-decide': {
      say: '„In der Klasse und im Ort entscheiden wir gemeinsam. Ordnet die Schritte einer Klassensprecherwahl. Zählt die Stimmen, kreuzt an, wer gewählt ist, und rechnet den Abstand aus.“',
      first: 'Fragen Sie: „Wie wird in eurer Klasse gewählt?“ Lesen Sie die Schritte vor und suchen Sie gemeinsam den ersten: Was passiert, bevor jemand einen Stimmzettel bekommt?',
      stuck: 'Das Kind stellt sich die Wahl wie einen Film vor: vorstellen, Stimmzettel, ankreuzen, einwerfen, zählen. Beim Zählen der Stimmen macht es bei jeder Stimme einen Strich.',
    },
    '3:media-safety': {
      say: '„Im Internet schützen wir uns. Kreuzt an, was ihr im Internet verraten dürft und was geheim bleibt. Kreuzt dann an, was richtig ist, wenn euch jemand im Netz beleidigt.“',
      first: 'Fragen Sie: „Was weiß ein Fremder über euch, wenn ihr eure Adresse sagt?“ Lösen Sie die erste Zeile gemeinsam. Sagen Sie deutlich: Wer im Netz beleidigt wird, erzählt es einem Erwachsenen.',
      stuck: 'Das Kind fragt: „Könnte jemand, den ich nicht kenne, mich damit finden oder etwas Schlechtes damit machen?“ Dann bleibt es geheim.',
      // G3-882 has cards to circle and tasks with one best answer (sub-directions 2026-12-22)
      byType: {
        'G3-882': {
          say: '„Im Internet schützen wir uns. Kreist bei jeder Karte ein, ob ihr das im Internet sagen dürft oder für euch behaltet. Lest dann jede Aufgabe und kreuzt die beste Antwort an.“',
          first: 'Lesen Sie den Kasten oben vor. Fragen Sie: „Was weiß ein Fremder über euch, wenn ihr eure Adresse sagt?“ Lösen Sie die erste Karte gemeinsam. Sagen Sie deutlich: Kommt euch im Netz etwas komisch oder gemein vor, erzählt es einem Erwachsenen.',
          stuck: 'Das Kind fragt: „Könnte jemand, den ich nicht kenne, mich damit finden oder etwas Schlechtes damit machen?“ Dann behält es das für sich. Bei den Aufgaben unten streicht es zuerst die Antworten durch, die gefährlich oder gemein sind.',
        },
      },
    },
    '3:sleep-screens-play': {
      say: '„Schlafen, Bildschirmzeit und Bewegung: Wie sieht ein normaler Schultag bei euch aus? Malt jede halbe Stunde in der Farbe aus der Legende an. Zählt dann eure Stunden Schlaf und eure Minuten Bewegung.“',
      first: 'Wählen Sie die Farben der Legende gemeinsam aus. Zeigen Sie am Streifen: Jedes Kästchen ist eine Stunde, die obere Hälfte die ersten 30 Minuten. Malen Sie an der Tafel ein Beispiel für 7 Uhr. Niemand muss sein Blatt zeigen.',
      stuck: 'Das Kind geht seinen Tag Stunde für Stunde durch: „Was mache ich um 7, um 8, um 9?“ Für die Nacht malt es alle Kästchen bis zum Aufstehen in der Farbe für Schlafen.',
    },
    // ======== Schulweg, Verkehr, Sicherheit ========
    'K:road-safety': {
      say: '„Die Ampel sagt uns, was wir tun müssen. Schaut, welche Lampe leuchtet, und kreist ein, was man jetzt tun muss.“',
      first: 'Fragen Sie: „Was heißt Rot? Was heißt Grün?“ Erklären Sie den Unterschied: Bei der Fahrzeugampel heißt es fahren oder halten, bei der Fußgängerampel gehen oder stehen. Lösen Sie die erste Ampel gemeinsam.',
      stuck: 'Das Kind schaut zuerst, ob es eine Fahrzeugampel oder eine Fußgängerampel ist, dann auf die Farbe: Rot heißt halten oder stehen, Grün heißt fahren oder gehen.',
      byType: {
        'K-373@w': {
          say: '„Bei jeder Ampel leuchtet eine Lampe, sie hat Strahlen. Findet bei jeder Ampel diese Lampe und malt sie in ihrer Farbe an.“',
          first: 'Fragen Sie: „In welcher Reihenfolge sind die Farben an der Ampel?“ Rot oben, Gelb in der Mitte, Grün unten. Lösen Sie die erste Ampel gemeinsam.',
          stuck: 'Das Kind sucht die Lampe mit den Strahlen und zählt: oben, Mitte oder unten. Oben ist Rot, in der Mitte Gelb, unten Grün.',
        },
        'K-374@w': {
          say: '„Über die Straße gehen wir in Schritten. Schreibt 1 bis 4 in die Kästchen: So geht ihr sicher über die Straße.“',
          first: 'Machen Sie es vor: am Bordstein stehen bleiben, nach links schauen, nach rechts schauen, noch einmal nach links, dann zügig gehen. Die Kinder machen die Kopfbewegungen mit. Suchen Sie gemeinsam das Bild für 1.',
          stuck: 'Das Kind spielt die Schritte nach und sagt jeden laut. Bei jedem Schritt sucht es das Bild und schreibt die nächste Zahl.',
        },
        'G1-767@w': {
          say: '„An der Straße gibt es sichere und gefährliche Stellen zum Überqueren. Kreuzt in jeder Reihe an, ob die Stelle sicher oder gefährlich ist.“',
          first: 'Fragen Sie: „Wo geht ihr auf eurem Schulweg über die Straße?“ Lesen Sie die erste Stelle vor und fragen Sie: „Können die Autofahrer mich hier gut sehen?“',
          stuck: 'Das Kind fragt: „Sehe ich die Autos gut, und sehen sie mich? Gibt es eine Ampel oder einen Zebrastreifen?“ Wenn nicht, ist die Stelle gefährlich.',
        },
      },
    },
    '1:be-seen-in-the-dark': {
      say: '„Im Dunkeln müssen Autofahrer uns gut sehen können. Kreuzt an, ob die Sätze stimmen. Kreuzt dann an, was hilft, damit man euch im Dunkeln sieht.“',
      first: 'Fragen Sie: „Welche Farben sieht man im Dunkeln gut?“ Lesen Sie den ersten Satz vor und entscheiden Sie gemeinsam. Erklären Sie Reflektoren: Sie leuchten, wenn Licht darauf fällt.',
      stuck: 'Das Kind stellt sich bei jedem Satz eine dunkle Straße vor und fragt: „Ist das hell oder leuchtet es? Dann sieht man es.“ Lesen Sie die Sätze mit ihm langsam noch einmal.',
    },
    '1:road-signs': {
      say: '„Verkehrszeichen sagen uns etwas, auch ohne Worte. Verbindet jedes Verkehrszeichen mit dem Satz, der sagt, was es bedeutet.“',
      first: 'Lesen Sie die Sätze vor. Zeichnen Sie ein bekanntes Zeichen an die Tafel, zum Beispiel den Zebrastreifen, und fragen Sie, wo die Kinder es schon gesehen haben. Lösen Sie das erste Zeichen gemeinsam.',
      stuck: 'Das Kind beschreibt, was auf dem Zeichen zu sehen ist: ein Mensch, ein Kind, ein Fahrzeug, ein Wort oder nur eine Farbe und eine Form? Dann sucht es den Satz, der dazu passt.',
      byType: {
        'G1-759@w': {
          say: '„Auf dem Schulweg seht ihr Zeichen. Verbindet jedes Zeichen mit dem, was es zeigt. Schaut euch dann die Karte an und kreuzt an, wo ihr über die Straße geht.“',
          first: 'Lesen Sie die Sätze vor und lösen Sie das erste Zeichen gemeinsam. Fragen Sie danach: „Wo ist der sicherste Ort, um über die Straße zu gehen?“',
          stuck: 'Das Kind beschreibt, was auf dem Zeichen zu sehen ist, und sucht den passenden Satz. Bei der Karte fragt es: „Wo gibt es einen Zebrastreifen oder eine Ampel?“',
        },
      },
    },
    '2:road-signs': {
      say: '„Verkehrszeichen haben verschiedene Formen und Farben: Gefahrzeichen, Verbotszeichen und Gebotszeichen. Schreibt den Buchstaben jedes Verkehrszeichens in ein Kästchen seiner Gruppe.“',
      first: 'Zeichnen Sie an die Tafel: ein Dreieck mit rotem Rand (Gefahr), einen Kreis mit rotem Rand (Verbot), einen blauen Kreis (Gebot). Lösen Sie das erste Zeichen gemeinsam.',
      stuck: 'Das Kind schaut zuerst auf die Form und die Farbe: Dreieck mit rotem Rand heißt Achtung, Kreis mit rotem Rand heißt Verbot, blauer Kreis heißt Gebot.',
      byType: {
        'G2-361@w': {
          say: '„Lest jeden Satz und kreist das eine Verkehrszeichen ein, das dazu passt.“',
          first: 'Lesen Sie den ersten Satz vor und schauen Sie gemeinsam die Zeichen an: Was ist darauf zu sehen? Welches passt zum Satz?',
          stuck: 'Das Kind sucht im Satz das wichtigste Wort, zum Beispiel Radweg oder Kinder, und schaut, welches Zeichen das zeigt.',
        },
      },
    },
    '2:safe-by-bus': {
      say: '„Mit dem Bus kommt man sicher an, wenn man die Regeln kennt. Bringt die Schritte in die richtige Reihenfolge. Kreuzt dann an, wann ihr über die Straße geht und ob die Sätze stimmen.“',
      first: 'Fragen Sie: „Wer fährt mit dem Bus zur Schule?“ Lesen Sie die Schritte vor und suchen Sie gemeinsam den ersten. Sagen Sie: Nie vor oder hinter dem stehenden Bus über die Straße gehen.',
      stuck: 'Das Kind stellt sich die Busfahrt vor: warten, einsteigen, aussteigen, warten bis der Bus weg ist. Dann ordnet es die Sätze.',
    },
    '2:scooter-course': {
      say: '„Im Roller-Parcours gibt es Stationen. Verbindet jede Station mit dem, was ihr dort tut. Kreuzt an, ob die Sätze stimmen. Malt dann eure Laufkarte aus.“',
      first: 'Lesen Sie die Stationen vor und fragen Sie, wer schon einmal Roller gefahren ist. Lösen Sie die erste Station gemeinsam. Gefahren wird heute nicht, nur auf dem Papier.',
      stuck: 'Das Kind liest den Namen der Station, überlegt, was das Wort bedeutet, und macht die Bewegung an seinem Platz kurz vor. Dann sucht es den Satz, der genau das beschreibt.',
    },
    '3:safe-bicycle': {
      say: '„Ein Fahrrad muss verkehrssicher sein. Beschriftet das ganze Fahrrad mit den Nummern. Beantwortet die Frage und kreuzt an, ob die Sätze stimmen.“',
      first: 'Fragen Sie: „Was braucht ein Fahrrad, damit man sicher fährt?“ Sammeln Sie: Licht, Klingel, Bremsen, Rückstrahler. Lösen Sie die erste Nummer gemeinsam.',
      stuck: 'Das Kind fährt am Fahrrad von vorn nach hinten und sucht jedes Teil: Was ist vorn, was hinten, was an den Pedalen, was an den Rädern?',
    },
    '3:anticipate-traffic-dangers': {
      say: '„Im Verkehr hilft es, Gefahren vorauszudenken. Kreuzt das Kind im toten Winkel an und wo ihr wartet. Verbindet dann jede Situation mit dem, was gleich passieren könnte.“',
      first: 'Erklären Sie den toten Winkel: Neben großen Fahrzeugen gibt es Stellen, die der Fahrer nicht sehen kann. Lösen Sie die erste Frage gemeinsam am Bild.',
      stuck: 'Das Kind stellt sich vor, es sitzt selbst im Fahrerhaus: Was kann es durch die Fenster und Spiegel sehen? Bei den Situationen fragt es: „Was passiert gleich?“',
    },
    '2:fire-useful-dangerous': {
      say: '„Feuer kann uns helfen, es kann aber auch gefährlich sein. Kreuzt an, ob das Feuer hilft oder gefährlich ist. Kreuzt dann an, ob die Regeln stimmen.“',
      first: 'Fragen Sie: „Wobei hilft uns Feuer?“ Lesen Sie den ersten Satz vor und entscheiden Sie gemeinsam. Sagen Sie klar: Streichhölzer und Feuerzeuge sind kein Spielzeug. Heute wird nur gelesen und gesprochen.',
      stuck: 'Das Kind fragt: „Ist ein Erwachsener dabei, und ist das Feuer an einem sicheren Ort?“ Wenn nicht, ist es gefährlich.',
    },
    '2:fire-protection-school': {
      say: '„In unserer Schule gibt es Dinge, die uns bei einem Feuer schützen. Verbindet jedes Ding mit dem, wozu es da ist. Schreibt dann 1 bis 4: Was kommt beim Probealarm zuerst?“',
      first: 'Fragen Sie: „Was macht ihr bei einem Probealarm?“ Lesen Sie die Sätze vor. Lösen Sie das erste Ding gemeinsam.',
      stuck: 'Das Kind überlegt, wo es dieses Ding in der Schule schon gesehen hat und was es tut. Beim Probealarm spielt es die Schritte in Gedanken nach.',
    },
    '2:emergency-call': {
      say: '„Im Notfall wählt man 112. Verbindet die W-Fragen mit den Antworten. Kreuzt dann an, welche Nummer ihr wählt.“',
      first: 'Schreiben Sie 112 an die Tafel. Lesen Sie die W-Fragen vor und lösen Sie die erste gemeinsam. Sagen Sie: Nicht auflegen, bis man es euch sagt.',
      stuck: 'Das Kind liest eine W-Frage und sucht die Antwort, die genau darauf antwortet: Wo heißt ein Ort, Was heißt was passiert ist, Wie viele heißt eine Zahl.',
    },
    '1:ask-a-grown-up': {
      say: '„Manche Flüssigkeiten sind gefährlich. Kreuzt an, ob ihr das trinken dürft oder ob ihr die Finger davon lasst und einen Erwachsenen fragt. Verbindet dann jedes Gefahrenzeichen mit dem, was es sagt.“',
      first: 'Fragen Sie: „Was steht bei euch zu Hause, das man nicht trinken darf?“ Lesen Sie die erste Zeile gemeinsam. Sagen Sie klar: Nie aus einer Flasche trinken, die man nicht kennt.',
      stuck: 'Das Kind fragt: „Ist das ein Getränk, das ich kenne?“ Wenn nicht, gilt: Finger weg, Erwachsene fragen. Bei den Zeichen schaut es auf das Bild im Zeichen.',
    },
    '2:tool-safety': {
      say: '„Werkzeuge helfen uns, wenn wir sie richtig benutzen. Verbindet jedes Werkzeug mit dem, wozu man es braucht. Lest dann die Frage und kreuzt an.“',
      first: 'Lesen Sie die Namen der Werkzeuge vor. Fragen Sie: „Wer hat schon einmal mit einem Hammer gearbeitet?“ Lösen Sie das erste Werkzeug gemeinsam. Heute wird nur auf dem Papier gearbeitet.',
      stuck: 'Das Kind stellt sich vor, wie das Werkzeug benutzt wird: Wird geschlagen, gesägt, gedreht, gemessen? Dann sucht es den passenden Satz.',
    },
    '3:electricity-safety': {
      say: '„Strom ist nützlich, aber auch gefährlich. Sucht die vier Gefahren im Bild und kreist sie ein. Verbindet jede Gefahr mit ihrer Regel und kreuzt an, ob die Sätze stimmen.“',
      first: 'Fragen Sie: „Wo gibt es bei euch zu Hause Strom?“ Suchen Sie die erste Gefahr im Bild gemeinsam. Heute wird nichts angefasst und nichts ausprobiert.',
      stuck: 'Das Kind fragt: „Kommt hier Strom mit Wasser zusammen? Ist jemand nah an einer Leitung?“ Dort ist Gefahr.',
    },
    // ======== Wasser, Strom, Müll, Umwelt ========
    'K:recycling': {
      say: '„Jedes Ding ist leer oder aufgebraucht. Zieht eine Linie zu der Tonne, in die es gehört.“',
      first: 'Lesen Sie die Namen der Tonnen vor. Fragen Sie: „Welche Tonnen habt ihr zu Hause?“ Lösen Sie das erste Ding gemeinsam.',
      stuck: 'Das Kind fragt: „Woraus ist das Ding? Papier, Glas, Verpackung oder Essensreste?“ Dann sucht es die Tonne.',
      byType: {
        'K-366@w': {
          say: '„Jedes Ding ist leer oder aufgebraucht. Kreist die Tonne ein, in die es gehört.“',
          first: 'Lesen Sie die Namen der Tonnen vor. Lösen Sie das erste Ding gemeinsam.',
          stuck: 'Das Kind fragt: „Woraus ist das Ding? Papier, Glas, Verpackung oder Essensreste?“ Dann kreist es die Tonne ein.',
        },
        'K-367@w': {
          say: '„Lest den Namen auf jeder Tonne und malt sie in der Farbe an, die die Legende zeigt.“',
          first: 'Lesen Sie die Legende gemeinsam vor: Farbe und Name. Die Kinder legen die Stifte bereit.',
          stuck: 'Das Kind liest den Namen auf der Tonne, sucht ihn in der Legende und nimmt die Farbe daneben.',
        },
      },
    },
    '2:avoid-waste': {
      say: '„Am besten ist Müll, der gar nicht erst entsteht. Kreuzt an, was in der Pause Müll vermeidet und was Müll macht. Kreuzt dann an, in welche Tonne der leere Saftkarton kommt.“',
      first: 'Fragen Sie: „Was bleibt nach eurer Pause übrig?“ Lesen Sie die Dinge vor und entscheiden Sie gemeinsam beim ersten.',
      stuck: 'Das Kind fragt: „Kann ich das morgen wieder benutzen?“ Dann vermeidet es Müll. Wirft man es nach der Pause weg, macht es Müll.',
    },
    '2:save-water-energy': {
      say: '„Wasser und Strom sind wertvoll. Kreuzt an, ob ein Gerät Strom oder Wasser braucht. Kreuzt dann an, wie ihr sparen könnt.“',
      first: 'Fragen Sie: „Was braucht bei euch zu Hause Strom?“ Lösen Sie das erste Ding gemeinsam. Sagen Sie dazu: In eine Steckdose steckt man nie etwas anderes als einen Stecker.',
      stuck: 'Das Kind fragt: „Hat es einen Stecker oder einen Schalter? Dann braucht es Strom. Kommt Wasser heraus? Dann braucht es Wasser.“',
    },
    '2:build-to-plan': {
      say: '„Eine Bauanleitung zeigt Schritt für Schritt, was dazukommt. Bringt die Schritte in die richtige Reihenfolge. Kreuzt dann an, woraus jedes Bauwerk gebaut ist.“',
      first: 'Fragen Sie: „Wie baut man einen Turm aus Bausteinen?“ Zeigen Sie: Bei jedem Schritt kommen Steine dazu. Suchen Sie gemeinsam den ersten Schritt auf dem Blatt.',
      stuck: 'Das Kind zählt die Steine bei jedem Schritt: Der Schritt mit den wenigsten Steinen ist der erste. Bei den Bauwerken schaut es auf Farbe und Form des Materials.',
    },
    // ======== Raum, Karten, Zeit ========
    '1:map-key': {
      say: '„Eine Karte hat eine Legende: Sie zeigt, was die Zeichen bedeuten. Schaut euch die Legende an, findet jedes Zeichen auf der Karte und schreibt, wie viele es sind.“',
      first: 'Lesen Sie die Legende vor. Suchen Sie das erste Zeichen gemeinsam auf der Karte und zählen Sie laut.',
      stuck: 'Das Kind sucht die Karte Reihe für Reihe ab und macht bei jedem gefundenen Zeichen einen Strich.',
      byType: {
        'G1-529@w': {
          say: '„Folgt dem Weg vom ersten Bild an. Kreist für jedes Stück die Richtung ein und schreibt, wie viele Felder es sind.“',
          first: 'Zeigen Sie die Richtungen mit dem Arm: nach oben, unten, links, rechts. Folgen Sie dem ersten Stück des Weges gemeinsam mit dem Finger und zählen Sie die Felder.',
          stuck: 'Das Kind legt den Finger auf den Anfang, geht Feld für Feld und zählt laut, bis der Weg abbiegt.',
        },
      },
    },
    '2:cardinal-directions': {
      say: '„Die Himmelsrichtungen sind Norden, Osten, Süden und Westen. Die orange Spitze zeigt immer nach Norden. Schreibt in jede Windrose die drei fehlenden Buchstaben.“',
      first: 'Zeichnen Sie eine Windrose an die Tafel und schreiben Sie N oben hin. Gehen Sie im Uhrzeigersinn: N, O, S, W. Merkspruch: Nie Ohne Seife Waschen. Lösen Sie die erste Windrose gemeinsam.',
      stuck: 'Das Kind sucht die orange Spitze, schreibt dort gedanklich N hin und geht dann im Uhrzeigersinn weiter: O, S, W.',
      byType: {
        'G2-371@w': {
          say: '„Findet das erste Bild auf der Karte, schaut in die Richtung, die das Wort nennt, und kreist das Bild ein, das dort liegt.“',
          first: 'Zeichnen Sie eine Windrose an die Tafel. Lösen Sie die erste Aufgabe gemeinsam: Wo ist das erste Bild? In welche Richtung schauen wir? Was liegt dort?',
          stuck: 'Das Kind legt den Finger auf das erste Bild und schiebt ihn in die genannte Richtung, wie auf der Windrose. Das Bild, auf das es trifft, kreist es ein.',
        },
      },
    },
    '3:map-scale': {
      say: '„Eine Karte hat eine Legende und einen Maßstab. Ein Kästchen sind 100 Meter. Messt mit dem Maßstab, schreibt die Entfernungen auf und kreuzt die Himmelsrichtung an.“',
      first: 'Wiederholen Sie die Himmelsrichtungen. Zeigen Sie, wie man Kästchen zählt und mal 100 rechnet. Lösen Sie die erste Entfernung gemeinsam.',
      stuck: 'Das Kind zählt die Kästchen zwischen den zwei Orten und rechnet mal 100. Bei der Himmelsrichtung legt es den Finger auf den ersten Ort und schaut, wohin es gehen muss.',
    },
    '2:continents': {
      say: '„Die Erde hat sieben Kontinente. Schreibt den Namen jedes nummerierten Kontinents auf seine Linie. Die Namen stehen im Kasten.“',
      first: 'Lesen Sie die Namen im Kasten vor. Fragen Sie: „Auf welchem Kontinent leben wir?“ Lösen Sie Europa gemeinsam.',
      stuck: 'Das Kind beginnt mit dem Kontinent, den es kennt, und streicht den Namen im Kasten durch. Dann sucht es den größten und den kältesten Kontinent.',
    },
    '3:continents-oceans': {
      say: '„Auf der Weltkarte seht ihr Kontinente und Ozeane. Findet jeden Kontinent und jeden Ozean auf der Karte und schreibt seine Zahl in das Kästchen neben seinem Namen.“',
      first: 'Lesen Sie die Namen vor und klären Sie: Kontinente sind Land, Ozeane sind Wasser. Suchen Sie Europa gemeinsam.',
      stuck: 'Das Kind beginnt mit Europa und Afrika, die es kennt, und streicht die Namen durch. Ozeane liegen zwischen den Kontinenten.',
    },
    '3:timeline-decades': {
      say: '„Eine Zeitleiste zeigt Jahre, Jahrzehnte und Jahrhunderte. Schreibt den Buchstaben des Jahrzehnts aus der Zeitleiste. Rechnet dann mit Jahren und Jahrzehnten.“',
      first: 'Zeichnen Sie eine Zeitleiste an die Tafel und schreiben Sie das aktuelle Jahr und das Geburtsjahr der Kinder dazu. Erklären Sie: Ein Jahrzehnt sind 10 Jahre. Lösen Sie die erste Aufgabe gemeinsam.',
      stuck: 'Das Kind sucht auf der Zeitleiste die Zahl, die vor dem Jahr kommt und auf 0 endet. Der Buchstabe darüber ist das Jahrzehnt.',
    },
    '3:stone-age': {
      say: '„So lebten die Menschen in der Steinzeit. Kreuzt an, ob etwas in der Steinzeit war oder heute so ist. Schreibt dann 1 bis 3: Wie wurden die Menschen sesshaft?“',
      first: 'Fragen Sie: „Was hatten die Menschen in der Steinzeit nicht?“ Lösen Sie den ersten Satz gemeinsam.',
      stuck: 'Das Kind fragt: „Gab es dafür in der Steinzeit schon Geschäfte, Strom oder Maschinen?“ Wenn nicht, ist es heute.',
    },
    '3:inventions': {
      say: '„Erfindungen verändern den Alltag. Schreibt 1 bis 4: vom ersten Fahrrad bis heute. Verbindet dann, was die Arbeit erleichtert, und kreuzt die Antwort an.“',
      first: 'Fragen Sie: „Was wurde erfunden, das euch heute hilft?“ Lesen Sie die Fahrräder vor und suchen Sie gemeinsam das älteste.',
      stuck: 'Das Kind sucht zuerst das einfachste Fahrrad ohne Pedale, dann das, was jeweils dazukam: Pedale, Kette, Motor.',
    },
    '3:big-feelings': {
      say: '„Starke Gefühle sind in Ordnung. Was wir damit machen, entscheiden wir selbst. Benennt das Gefühl, zeigt, wie stark es ist, und wählt aus, wie ihr euch beruhigen könnt. Schreibt dann eine Ich-Botschaft.“',
      first: 'Schreiben Sie an die Tafel: „Ich fühle mich …, wenn … Ich brauche …“ Sprechen Sie ein Beispiel vor: „Ich fühle mich wütend, wenn sich jemand vordrängelt. Ich brauche einen Moment Ruhe.“ Niemand muss sein Blatt zeigen.',
      stuck: 'Fragen Sie das Kind: „Wie würdest du dich fühlen?“ Es sagt das Gefühl zuerst laut. Für die Ich-Botschaft hilft der Satz an der Tafel.',
    },
    '3:planets': {
      say: '„Um die Sonne kreisen acht Planeten. Schreibt den Namen jedes Planeten auf seine Linie. Beginnt neben der Sonne und nehmt jeden Namen von den Karten einmal.“',
      first: 'Lesen Sie die Namen der Planeten vor. Merkspruch: Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel. Schreiben Sie ihn an die Tafel.',
      stuck: 'Das Kind sagt den Merkspruch langsam und nimmt bei jedem Wort den Planeten mit demselben Anfangsbuchstaben.',
      byType: {
        'G3-395@w': {
          say: '„Sortiert die Namen und schreibt jeden in das richtige Feld: Riesenplanet, kleiner Gesteinsplanet oder kein Planet.“',
          first: 'Lesen Sie die Namen vor. Fragen Sie: „Ist die Sonne ein Planet?“ Klären Sie: Sonne und Mond sind keine Planeten.',
          stuck: 'Das Kind beginnt mit Sonne und Mond (kein Planet), dann mit der Erde (Gesteinsplanet). Die vier großen äußeren Planeten sind Riesenplaneten.',
        },
      },
    },
    // ======== thinking pages of the closing phase (their points have a script in another file) ========
    '1:mazes': {
      byType: {
        'G1-423@w': {
          stuck: 'Das Kind fährt die Schnur erst mit dem Finger nach, dann mit einem Buntstift, für jedes Tier in einer anderen Farbe. An einer Kreuzung läuft die Schnur geradeaus weiter; sie biegt nicht auf die andere Schnur ab.',
        },
        'G1-425@w': {
          say: '„In diesem Labyrinth muss ein Tier sicher an sein Ziel kommen. Lest die Aufgabe: Sie sagt, wer wohin möchte und welche Wege gefährlich sind. Zeichnet einen sicheren Weg ein.“',
          first: 'Lesen Sie die Aufgabe auf dem Blatt gemeinsam vor und lassen Sie ein Kind am hochgehaltenen Blatt zeigen: Wo ist der Start, wo das Ziel, und was liegt auf den Wegen, die man nicht nehmen darf? Die Kinder planen den Weg erst mit dem Finger und zeichnen dann.',
          stuck: 'Das Kind geht mit dem Finger vom Ziel aus rückwärts zum Start; so findet man den freien Weg oft leichter. Jeder Weg, auf dem nichts Gefährliches liegt, ist richtig.',
        },
      },
    },
    'K:spot-the-difference': {
      byType: {
        'K-398@w': {
          say: '„Die zwei Bilder sehen fast gleich aus. Kreist im unteren Bild die Dinge ein, die anders sind, und setzt für jeden Unterschied ein Häkchen. Achtet auch auf die Farben.“',
          first: 'Zeigen Sie, wie man Stück für Stück vergleicht: zuerst die eine Ecke oben, dann unten, dann die andere Seite. Die Kinder legen dabei einen Finger auf jedes Bild.',
          stuck: 'Das Kind vergleicht eine kleine Stelle nach der anderen. Fragen Sie: „Ist die Farbe gleich? Fehlt etwas? Ist etwas größer?“',
        },
      },
    },
    'K:mazes': {
      byType: {
        'K-408@w': {
          say: '„Jedes Tierkind sucht seine Mutter. Zeichnet von jedem Tierkind eine Linie zu seiner Mutter. Bleibt mit eurer Linie immer auf dem hellen Weg.“',
          first: 'Zeigen Sie am hochgehaltenen Blatt mit dem Finger, wie man einen Weg sucht: vom Tierkind los, an jeder Gabelung überlegen. Lösen Sie den Anfang des ersten Weges gemeinsam.',
          stuck: 'Das Kind fährt zuerst mit dem Finger, bevor es zeichnet. Kommt es in eine Sackgasse, geht es zurück zur letzten Abzweigung.',
        },
        'K-409@w': {
          say: '„Die Überschrift sagt, wer wohin möchte. Geht an jeder Gabelung zu dem Buchstaben, der im Alphabet als Nächstes kommt. So findet ihr den Weg von A bis Z.“',
          first: 'Sprechen Sie das Alphabet gemeinsam. Suchen Sie den ersten Buchstaben und den nächsten gemeinsam.',
          stuck: 'Das Kind sagt das Alphabet leise vor sich hin, bis es zum letzten Buchstaben kommt. Der nächste ist der Weg.',
        },
        'K-410@w': {
          say: '„Die Überschrift sagt, wer wohin möchte. Geht an jeder Gabelung zu dem kleinen Buchstaben, der im Alphabet als Nächstes kommt. So findet ihr den Weg von a bis z.“',
          first: 'Sprechen Sie das Alphabet gemeinsam. Lösen Sie die ersten zwei Gabelungen zusammen.',
          stuck: 'Das Kind sagt das Alphabet leise vor sich hin. Der nächste Buchstabe ist der Weg.',
        },
        'K-413@w': {
          say: '„Zeichnet den Weg durch das Labyrinth und malt den ganzen Weg aus. Malt dann das Bild aus.“',
          first: 'Lesen Sie die Aufgabe vor: Wer möchte wohin? Zeigen Sie am hochgehaltenen Blatt den Anfang des Weges. Die Kinder fahren zuerst mit dem Finger, dann mit dem Stift; erst danach malen sie das Bild aus.',
          stuck: 'Das Kind fährt den Weg erst mit dem Finger. In einer Sackgasse geht es zurück zur letzten Abzweigung und probiert den anderen Weg.',
        },
      },
    },
    '2:find-differences': {
      byType: {
        'G2-388@w': {
          say: '„In jedem Bildpaar sind Unterschiede versteckt. Kreist alle Unterschiede ein und setzt unter dem Paar für jeden gefundenen Unterschied ein Häkchen.“',
          first: 'Zeigen Sie am hochgehaltenen Blatt, wie man Stück für Stück vergleicht: immer dieselbe Stelle in beiden Bildern. Suchen Sie den ersten Unterschied gemeinsam. Die Überschrift sagt, wie viele Unterschiede es sind.',
          stuck: 'Das Kind vergleicht eine kleine Stelle nach der anderen. Fehlen noch Häkchen, schaut es auf Farben und kleine Dinge.',
        },
        'G2-389@w': {
          say: '„Kreist die drei Unterschiede ein. Etwas kann auch fehlen. Schreibt zu jedem Unterschied einen Satz auf die Zeilen. Nehmt die Wörter aus den beiden Wortstreifen zu Hilfe.“',
          first: 'Lesen Sie die Wörter in den beiden Wortstreifen vor. Finden Sie den ersten Unterschied gemeinsam und sprechen Sie den Satz dazu; er beginnt mit „Auf Bild 2 ist“ und endet mit einem Wort aus dem zweiten Streifen.',
          stuck: 'Das Kind sagt den Satz zuerst laut, dann schreibt es ihn. Das Ding nimmt es aus dem ersten Wortstreifen, was damit passiert ist aus dem zweiten.',
        },
      },
    },
  },
};

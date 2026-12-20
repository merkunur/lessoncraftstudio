'use strict';
/**
 * Guest scripts, language de: the Vorschule lessons (grade K, the Vorschulkinder of a Kita, 5-6 years; ids vk-woche-<n>,
 * lists/build-de-weeks.js, 2026-12-20). The guest does not know the group and has only the pack in hand. New points get
 * their whole script; points whose script lives in another file and speaks of school (Klasse, Tafel) or names one page
 * get a week script for each type the Vorschule lessons use ('<type>@w'), in Kita words: die Gruppe, das Blatt zeigen
 * (no Tafel). Every script is true of EVERY page of its type (core, easier, harder): it names no picture, word or number
 * that only one page has; where a page carries the box „Für die Erwachsenen“ (the sentences to read aloud and the
 * solutions), the script sends the guest there. Written from the printed text of the pages (out/sub-plans/thumbs/text).
 * Merged into frontend/content/sub-plans/scripts/de.json by scripts/sub-plans/apply-texts.js.
 */
const traceW = (what) => ({
  say: '„Auf eurem Blatt ist ' + what + ' aus gestrichelten Linien. Fahrt die Linien mit dem Stift ganz langsam nach. Bleibt dabei genau auf der Linie.“',
  first: 'Halten Sie das Blatt hoch und lesen Sie die Überschrift und die Aufgabe vor. Stellen Sie sich mit dem Rücken zur Gruppe und fahren Sie ein Stück der Linie groß mit dem Finger in der Luft vor; alle Kinder machen dieselbe Bewegung mit. Achten Sie darauf, dass jedes Kind den Stift locker mit Daumen und Zeigefinger hält und er auf dem Mittelfinger aufliegt.',
  stuck: 'Das Kind fährt die Linie zuerst mit dem Finger nach, dann mit dem Stift. Wer von der Linie abrutscht, setzt einfach an der Stelle wieder an. Langsam und genau ist wichtiger als schnell.',
});

module.exports = {
  loc: 'de',
  points: {
    // ---- new points: the whole script ----
    'K:turn-a-shape-into-a-picture': {
      say: '„Auf eurem Blatt sind Formen. Was könnte aus jeder Form werden? Malt etwas dazu, sodass ein Bild daraus wird.“',
      first: 'Halten Sie das Blatt hoch, zeigen Sie auf die erste Form und fragen Sie: „Was könnte das sein?“ Sammeln Sie zwei oder drei Ideen der Kinder, aber malen Sie selbst nichts vor. Gehen Sie danach von Kind zu Kind: Jedes erzählt Ihnen, was es gemalt hat, und Sie schreiben seine Worte auf die Linie „Das ist …“. Jede Idee ist richtig.',
      stuck: 'Drehen Sie das Blatt und fragen Sie: „Sieht es jetzt aus wie etwas?“ Fragen Sie auch: „Ist es ein Tier, ein Ding zum Spielen oder etwas zum Essen?“ Schon ein paar Striche, die aus der Form etwas machen, sind genug.',
    },
    'K:whole-body-listening': {
      say: '„Ich lese euch Sätze vor. Bei jedem Satz überlegt ihr: Was hilft mir da beim Zuhören? Malt in der Reihe den Punkt unter diesem Bild an.“',
      first: 'Machen Sie es zuerst zusammen vor: Die Ohren hören, der Mund ist still, die Hände sind ruhig, die Augen schauen zu dem, der spricht. Sagen Sie dazu: Manche Kinder hören auch gut zu, wenn sie woanders hinschauen. Die Sätze zum Vorlesen und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Lösen Sie die erste Reihe gemeinsam und lesen Sie danach Satz für Satz vor; warten Sie, bis alle ihren Punkt angemalt haben.',
      stuck: 'Lesen Sie den Satz noch einmal langsam vor. Das Kind macht vor, was der Satz sagt, und zeigt an sich selbst auf den Körperteil, der dabei hilft. Dann sucht es das Bild dazu.',
    },
    'K:scene-search': {
      say: '„Im Kasten seht ihr ein Bild. Es ist auf dem Blatt noch oft versteckt. Sucht jedes Bild, das genauso aussieht, und kreist es ein.“',
      first: 'Halten Sie das Blatt hoch und zeigen Sie auf das Bild im Kasten. Fragen Sie: „Wie sieht es aus? Welche Form, welche Farbe?“ Suchen Sie gemeinsam ein gleiches Bild auf dem Blatt und kreisen Sie es mit dem Finger ein. Sagen Sie: Ein Bild, das nur ähnlich aussieht, bleibt frei.',
      stuck: 'Das Kind legt einen Finger auf das Bild im Kasten und sucht mit dem anderen Finger Stück für Stück, von oben nach unten. Jedes gefundene Bild wird sofort eingekreist. Zum Schluss schaut es noch einmal über das ganze Blatt.',
      byType: {
        'K-371@w': {
          say: '„Auf diesem Blatt seht ihr Dinge, die es überall gibt. Schaut, welche Form jedes Ding hat. Malt bei jedem Ding die passende Form an.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor; sie sagt, zwischen welchen Formen die Kinder wählen. Zeichnen Sie die Formen mit dem Finger in die Luft und sagen Sie ihre Namen. Lösen Sie das erste Bild gemeinsam: „Ist es rund oder hat es Ecken?“',
          stuck: 'Das Kind fährt mit dem Finger am Rand des Dings entlang: Ist der Rand rund oder hat er Ecken? Dann fährt es die beiden Formen daneben nach und malt die an, die genauso aussieht.',
        },
      },
    },
    'K:say-it-right': {
      say: '„Hört gut zu: Ich sage ein Wort, und ihr kreist das Bild ein, das ihr hört. Ist es eins oder sind es mehrere? Danach sprechen wir zusammen ganze Sätze.“',
      first: 'Die Sätze zum Vorlesen und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Sprechen Sie zuerst ein Paar laut vor und lassen Sie alle nachsprechen, etwa „ein Kind, zwei Kinder“. Lesen Sie dann Zeile für Zeile vor; die Kinder kreisen das Bild ein, das sie hören. Beim Teil mit „heute und gestern“ sprechen die Kinder den Satz zu Ende und malen den Stern an.',
      stuck: 'Sagen Sie das Wort noch einmal und betonen Sie das Ende. Fragen Sie: „Hörst du eins oder viele?“ Das Kind spricht das Wort nach und zeigt dann auf das passende Bild.',
    },
    'K:one-to-one': {
      say: '„Jedes Bild bekommt einen Partner. Verbindet immer ein Bild mit genau einem anderen Bild. Kein Bild bleibt allein und keines bekommt zwei Linien.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Ziehen Sie mit dem Finger am Blatt die erste Linie vor und sagen Sie: „Dieses Bild hat jetzt seinen Partner.“ Zeigen Sie, dass jedes Bild genau eine Linie bekommt.',
      stuck: 'Das Kind macht an jedes Bild, das schon eine Linie hat, einen kleinen Haken. Dann sucht es das nächste Bild ohne Haken. So sieht es, wer noch einen Partner braucht.',
    },
    'K:subitize': {
      say: '„Schaut auf jedes Feld nur ganz kurz und zählt nicht einzeln. Wie viele seht ihr auf einen Blick? Kreist die Zahl ein.“',
      first: 'Halten Sie eine Hand hoch und zeigen Sie kurz zwei, drei oder fünf Finger; die Kinder rufen, wie viele es sind, ohne zu zählen. Lesen Sie dann die Aufgabe vor und lösen Sie das erste Feld gemeinsam: kurz hinschauen, Zahl sagen, Zahl einkreisen.',
      stuck: 'Das Kind sucht im Feld kleine Gruppen, etwa zwei und zwei, und legt sie in Gedanken zusammen. Zur Kontrolle darf es danach mit dem Finger nachzählen.',
    },
    'K:rhyme-and-beat-in-poems': {
      say: '„Heute sprechen und klatschen wir einen Reim. Danach sucht ihr Bilder, die sich reimen. Hört gut auf das Ende der Wörter.“',
      first: 'Der Reim, die Bildwörter und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Sprechen Sie den Reim zweimal vor und klatschen Sie die Silben; die Kinder sprechen und klatschen mit. Benennen Sie danach alle Bilder gemeinsam und lösen Sie das erste Reimpaar zusammen.',
      stuck: 'Sprechen Sie die Wörter langsam und betonen Sie das Ende. Fragen Sie: „Klingt das Ende gleich?“ Das Kind spricht beide Wörter nach und hört, ob sie zusammen klingen.',
    },
    'K:compare-size-extremes': {
      say: '„Schaut euch jede Reihe genau an. Welches Bild ist das größte? Kreist in jeder Reihe genau ein Bild ein.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie die erste Reihe und vergleichen Sie gemeinsam: „Welches ist größer, dieses oder dieses?“ So lange, bis das größte gefunden ist.',
      stuck: 'Das Kind vergleicht immer nur zwei Bilder: Es legt den Finger auf das größere und vergleicht es mit dem nächsten. Der Finger bleibt immer auf dem größeren, bis die Reihe zu Ende ist.',
      byType: {
        'K-037@w': {
          say: '„Schaut euch jede Reihe genau an. Welches Bild ist das längste? Kreist in jeder Reihe genau ein Bild ein.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie mit zwei Stiften, was „länger“ heißt: Legen Sie sie nebeneinander, an einem Ende genau gleich. Vergleichen Sie dann in der ersten Reihe gemeinsam, bis das längste Bild gefunden ist.',
          stuck: 'Das Kind vergleicht immer nur zwei Bilder: Es legt den Finger auf das längere und vergleicht es mit dem nächsten. Der Finger bleibt immer auf dem längeren, bis die Reihe zu Ende ist.',
        },
      },
    },
    'K:order-by-size': {
      say: '„In jeder Reihe sind die Bilder durcheinander. Sucht zuerst das kleinste und schreibt eine 1 darunter. Dann kommt das nächstgrößere mit der 2, bis zum größten.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Lösen Sie die erste Reihe gemeinsam: „Welches ist das kleinste? Das bekommt die 1.“ Fragen Sie dann nach dem nächsten, bis jedes Bild eine Zahl hat.',
      stuck: 'Das Kind sucht immer nur das kleinste Bild, das noch keine Zahl hat. Es schreibt die nächste Zahl darunter und sucht weiter. Die Zahlen darf es vorher an den Fingern abzählen.',
      byType: {
        'K-034@w': {
          say: '„In jeder Reihe sind fünf Bilder durcheinander. Sucht zuerst das kleinste und schreibt eine 1 darunter. Dann kommt das nächstgrößere mit der 2, bis zum größten mit der 5.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zählen Sie gemeinsam an den Fingern bis 5. Lösen Sie die erste Reihe zusammen: „Welches ist das kleinste? Das bekommt die 1.“ So geht es weiter bis zur 5.',
          stuck: 'Das Kind sucht immer nur das kleinste Bild, das noch keine Zahl hat, und schreibt die nächste Zahl darunter. Bei zwei fast gleich großen Bildern legt es den Finger auf beide und vergleicht genau.',
        },
      },
    },
    'K:new-word-in-a-story': {
      say: '„Ich lese euch Sätze aus einem Bilderbuch vor. In jedem Satz steckt ein neues Wort. Hört genau zu und kreist das Bild ein, das zu dem neuen Wort passt.“',
      first: 'Die Sätze zum Vorlesen und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Lesen Sie den ersten Satz vor und betonen Sie das neue Wort. Fragen Sie: „Was kann das sein? Was hilft uns im Satz?“ Lösen Sie die erste Reihe gemeinsam, dann lesen Sie Satz für Satz vor.',
      stuck: 'Lesen Sie den Satz noch einmal vor und fragen Sie: „Was macht man damit? Wo ist es?“ Das Kind schaut, welches Bild dazu passt. Danach sprechen Sie das neue Wort zusammen und klatschen seine Silben.',
    },
    'K:combine-groups': {
      say: '„In jeder Reihe seht ihr zwei Gruppen. Zählt beide Gruppen zusammen. Schreibt auf, wie viele es insgesamt sind.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Die Zeichen zwischen den Gruppen müssen die Kinder nicht kennen; sagen Sie einfach „und dazu“ und „zusammen sind es“. Zählen Sie in der ersten Reihe gemeinsam: erst die eine Gruppe, dann ohne neu anzufangen weiter durch die zweite Gruppe. Schreiben Sie die Zahl zusammen in das letzte Kästchen.',
      stuck: 'Das Kind tippt jedes Bild beim Zählen an und macht einen kleinen Punkt darauf, damit es keines doppelt zählt. Es zählt beide Gruppen ohne Pause durch.',
    },
    'K:long-and-short-words': {
      say: '„Wir sprechen die Wörter zu den Bildern und klatschen dabei. Welches Wort ist länger? Das hört ihr an den Klatschern, nicht an der Größe des Dings.“',
      first: 'Die Bildwörter und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Sprechen Sie die Wörter der ersten Reihe vor und klatschen Sie die Silben; alle sprechen und klatschen mit. Lesen Sie dann die Aufgabe vor und lösen Sie die erste Reihe gemeinsam.',
      stuck: 'Sprechen Sie das Wort noch einmal langsam und klatschen Sie mit dem Kind. Das Kind zählt die Klatscher an den Fingern. Mehr Klatscher heißt: das längere Wort.',
    },
    'K:mirror-image': {
      say: '„Neben jedem Bild seht ihr mehrere Bilder. Nur eines zeigt das Spiegelbild. Kreist es ein.“',
      first: 'Halten Sie beide Hände nebeneinander hoch, die Handflächen zur Gruppe: Die Daumen zeigen zueinander, die eine Hand ist das Spiegelbild der anderen. Gibt es im Raum einen Spiegel, zeigen Sie es dort. Halten Sie dann das Blatt hoch, lesen Sie die Aufgabe vor und lösen Sie die erste Reihe gemeinsam. Fragen Sie: „Wohin schaut das Bild? Wohin müsste es im Spiegel schauen?“',
      stuck: 'Das Kind sucht am Bild eine Stelle, die nur auf einer Seite ist, etwa einen Kopf oder einen Griff. Dann schaut es, auf welcher Seite diese Stelle beim Spiegelbild sein muss: auf der anderen.',
    },
    'K:listen-and-follow-directions': {
      say: '„Heute ist Mal-Diktat. Ich sage euch, was ihr malen sollt. Hört gut zu: In jedem Auftrag stecken zwei Dinge.“',
      first: 'Legen Sie Buntstifte in allen Farben bereit. Die Aufträge zum Vorlesen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Lesen Sie jeden Auftrag einmal langsam vor und wiederholen Sie ihn höchstens einmal. Vergleichen Sie zum Schluss gemeinsam mit dem Diktat.',
      stuck: 'Lesen Sie den Auftrag noch einmal vor. Das Kind sagt ihn mit eigenen Worten nach und zeigt an zwei Fingern: Was ist das erste Ding, was ist das zweite? Dann malt es eins nach dem anderen.',
    },
    'K:classify-count-kinds': {
      say: '„Auf eurem Blatt sind verschiedene Sorten durcheinander. Zählt jede Sorte für sich. Schreibt auf, wie viele ihr von jeder Sorte findet.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie, wo die Zahl für jede Sorte hinkommt. Zählen Sie die erste Sorte gemeinsam: Jedes gezählte Bild bekommt einen kleinen Strich.',
      stuck: 'Das Kind sucht immer nur eine Sorte und macht an jedes gezählte Bild einen kleinen Strich. Erst wenn diese Sorte fertig ist, kommt die nächste. So zählt es kein Bild doppelt.',
    },
    'K:segment-phonemes': {
      say: '„Sprecht jedes Bildwort ganz langsam, wie in Zeitlupe. Für jeden Laut, den ihr hört, malt ihr einen Punkt. Dann schreibt ihr die Zahl dazu.“',
      first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dasselbe Wort meint. Machen Sie es an einem Wort vor, das nicht auf dem Blatt steht, etwa „Mama“: M – a – m – a, vier Laute, bei jedem Laut ein Finger. Lösen Sie dann das erste Bild gemeinsam.',
      stuck: 'Sprechen Sie das Wort langsam mit dem Kind und strecken Sie für jeden Laut einen Finger aus. Das Kind zählt die Finger und malt so viele Punkte. „sch“, „ch“, „ei“, „au“ und „eu“ sind jeweils nur ein Laut.',
    },
    'K:tally-marks': {
      say: '„Zählt die Bilder in jedem Kästchen. Für jedes Bild malt ihr einen Strich. Der fünfte Strich geht quer über die vier anderen.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie die Zählstriche an einem Blatt Papier: vier Striche nebeneinander, der fünfte quer darüber. Lösen Sie das erste Kästchen gemeinsam: ein Bild antippen, einen Strich malen.',
      stuck: 'Das Kind tippt ein Bild an, macht einen kleinen Punkt darauf und malt dann einen Strich. Erst dann kommt das nächste Bild. Zum Schluss zählt es die Striche nach.',
    },
    'K:real-life-word-connections': {
      say: '„Wir benennen zuerst die Bilder. Ich lese euch die Frage zu jeder Reihe vor, zum Beispiel: Ist es laut oder leise? Malt den Punkt unter der richtigen Antwort an.“',
      first: 'Die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Benennen Sie jedes Bild gemeinsam und lesen Sie die Fragen vor. Zeigen Sie es mit Ihrer Stimme: einmal laut, einmal flüsternd. Holen Sie, wenn möglich, ein weiches und ein hartes Ding aus dem Gruppenraum zum Anfassen.',
      stuck: 'Das Kind stellt sich das Ding vor: „Wenn es da ist, höre ich es dann? Wie fühlt es sich in der Hand an?“ Es darf ein ähnliches Ding im Raum anfassen und vergleichen.',
    },
    'K:problem-and-solution': {
      say: '„Ich lese euch kleine Geschichten vor. In jeder Geschichte gibt es ein Problem. Kreist das Ding ein, mit dem das Problem gelöst wird.“',
      first: 'Die Geschichten zum Vorlesen und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Lesen Sie die erste Geschichte vor und fragen Sie: „Was ist das Problem? Wie wird es gelöst?“ Lösen Sie die erste Reihe gemeinsam, dann lesen Sie Geschichte für Geschichte vor.',
      stuck: 'Lesen Sie die Geschichte noch einmal vor. Fragen Sie: „Was hilft am Ende?“ Achtung: Auch andere Dinge aus der Reihe kommen manchmal vor, sie lösen das Problem aber nicht.',
    },
    'K:spoken-written-words': {
      say: '„Oben steht in jeder Reihe ein Wort zwischen Buchstaben. Ein Wort hat mehrere Buchstaben: Kreist es ein. Unten lese ich Sätze vor, und ihr malt unter jedes Wort einen Punkt aus.“',
      first: 'Die Sätze und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Zeigen Sie am hochgehaltenen Blatt die erste Reihe: einzelne Buchstaben und ein Wort aus mehreren Buchstaben. Lesen Sie unten den ersten Satz langsam vor und tippen Sie bei jedem Wort auf ein geschriebenes Wort; zwischen den Wörtern ist eine Lücke.',
      stuck: 'Das Kind zählt die Zeichen in jedem Kästchen: ein Zeichen ist ein Buchstabe, mehrere zusammen sind ein Wort. Unten tippt es bei jedem Wort, das Sie sprechen, auf ein Wort im Satz. Ein langes Wort ist trotzdem nur ein Wort.',
    },
    'K:pictures-and-text': {
      say: '„Euer Bild erklärt, woraus etwas besteht. Pfeile mit Nummern zeigen auf die Teile. Hört die Frage und sucht mit dem Finger am Pfeil den richtigen Teil.“',
      first: 'Die Fragen zum Vorlesen und die Lösungen stehen unten auf dem Blatt im Kasten „Für die Erwachsenen“. Schauen Sie das Bild gemeinsam an und benennen Sie die Teile. Lesen Sie die Aufgabe auf dem Blatt vor; sie sagt, ob die Kinder die Nummer einkreisen oder den Teil anmalen. Lösen Sie die erste Frage gemeinsam und fahren Sie den Pfeil mit dem Finger nach.',
      stuck: 'Das Kind zeigt zuerst auf den Teil, nach dem gefragt wird. Dann fährt es mit dem Finger rückwärts den Pfeil entlang bis zur Nummer.',
    },

    // ---- 2026-12-20, the review's coverage plan: Erzählen, Anlaute, erste Buchstaben, Zahlzerlegung, Formen ----
    'K:tell-an-experience': {
      say: '„Malt etwas, das ihr selbst erlebt habt. Danach erzählt ihr davon mit der Erzählhand: Für jede Frage tippt ihr auf einen Finger.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Die Fragen der Erzählhand stehen unten im Kasten „Für die Erwachsenen“. Erzählen Sie selbst kurz etwas mit der Erzählhand und tippen Sie bei jeder Frage auf einen Finger. Die Ideen auf dem Blatt sind nur Vorschläge; niemand muss erzählen, was er nicht erzählen möchte. Wer fertig gemalt hat, erzählt Ihnen oder einem anderen Kind.',
      stuck: 'Fragen Sie nach etwas von heute oder gestern: „Was hast du heute Morgen gemacht?“ Das Kind malt nur ein Ding davon. Beim Erzählen tippen Sie gemeinsam Finger für Finger an und stellen die Frage dazu.',
    },
    'K:beginning-sounds': {
      say: '„Sagt, wie jedes Bild heißt. Hört genau hin: Mit welchem Laut fängt das Wort an?“',
      first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dasselbe Wort meint. Sprechen Sie beim ersten Bild das Wort langsam und ziehen Sie den ersten Laut lang; die Kinder sprechen nach. Lösen Sie die erste Aufgabe gemeinsam.',
      stuck: 'Sprechen Sie das Wort langsam und ziehen Sie den ersten Laut lang. Das Kind spricht nach und sagt nur diesen ersten Laut.',
      byType: {
        'K-535': {
          say: '„Sagt, wie die beiden Bilder heißen. Fangen beide Wörter mit demselben Laut an, kreist ihr den Haken ein. Wenn nicht, kreist ihr das Kreuz ein.“',
          first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dasselbe Wort meint. Machen Sie es an zwei Wörtern vor, die nicht auf dem Blatt sind: „Mmmaus und Mmmond fangen gleich an. Mmmaus und Sssonne nicht.“ Lösen Sie dann das erste Paar gemeinsam: beide Wörter langsam sprechen, den ersten Laut lang ziehen, Haken oder Kreuz einkreisen.',
          stuck: 'Sprechen Sie beide Wörter langsam und ziehen Sie den ersten Laut lang. Das Kind spricht nach und sagt nur den ersten Laut jedes Wortes. Klingen beide gleich, kreist es den Haken ein, sonst das Kreuz.',
        },
        'K-228': {
          say: '„Oben sind Bilder, unten stehen Buchstaben. Sagt, wie jedes Bild heißt, und hört, mit welchem Laut es anfängt. Verbindet das Bild mit dem Buchstaben für diesen Laut.“',
          first: 'Benennen Sie zuerst alle Bilder gemeinsam; gibt es für ein Bild zwei Wörter, nehmen Sie das, dessen Anfang unten steht. Zeigen Sie dann auf jeden Buchstaben unten und sprechen Sie seinen Laut so, wie man ihn im Wort hört, nicht den Buchstabennamen. Lösen Sie das erste Bild gemeinsam: Wort langsam sprechen, ersten Laut lang ziehen, Buchstaben suchen, Linie ziehen.',
          stuck: 'Sprechen Sie das Wort langsam und ziehen Sie den ersten Laut lang. Sprechen Sie danach die Laute der Buchstaben unten nacheinander; das Kind sagt, welcher genauso klingt. Bilder, die schon verbunden sind, bekommen einen Haken.',
        },
      },
    },
    'K:number-bonds-k': {
      say: '„Der Kreis oben ist das Ganze, die zwei Kreise darunter sind die Teile. Beide Teile zusammen sind so viel wie das Ganze. Eine Zahl fehlt: Findet sie und schreibt sie in den gestrichelten Kreis.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Lösen Sie die erste Zerlegung gemeinsam mit den Fingern: Zeigen Sie so viele Finger, wie das Ganze sagt. Klappen Sie so viele ein, wie der Teil sagt, der schon dasteht; die Finger, die noch stehen, sind der fehlende Teil. Schreiben Sie die Zahl gemeinsam in den gestrichelten Kreis.',
      stuck: 'Das Kind zeigt das Ganze mit den Fingern und klappt so viele ein, wie der eine Teil sagt. Die Finger, die noch stehen, zählt es: Das ist der andere Teil. Fehlt das Ganze, zeigt es beide Teile mit den Fingern und zählt alle zusammen.',
    },
    'K:arrow-code-paths': {
      say: '„Die Biene geht bei jedem Pfeil ein Feld weiter, in die Richtung, in die der Pfeil zeigt. Welcher Pfeilweg bringt sie zur Blume? Kreuzt ihn an. Dann malt ihr euren eigenen Pfeilweg in die Kästchen.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgaben vor. Zeigen Sie mit dem Finger: Bei jedem Pfeil geht die Biene ein Feld weiter, nach oben, unten, links oder rechts. Fahren Sie den ersten Pfeilweg gemeinsam Feld für Feld nach: Kommt die Biene bei der Blume an? Die Lösung steht unten im Kasten „Für die Lehrkraft“. Beim eigenen Pfeilweg ist jeder Weg richtig, der bei der Blume ankommt.',
      stuck: 'Das Kind legt einen Finger auf die Biene und tippt die Pfeile nacheinander an; bei jedem Pfeil rückt der Finger ein Feld weiter. Für den eigenen Weg geht es zuerst mit dem Finger zur Blume und malt dann für jeden Schritt einen Pfeil.',
    },
    'K:compose-shapes': {
      say: '„Über jeder Form seht ihr die Teile, aus denen sie gelegt ist. Wo liegen die Teile in der Form? Zeichnet die Linien ein, wo zwei Teile aneinanderstoßen.“',
      first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie bei der ersten Form die Teile darüber und fragen Sie: „Wo könnte dieses Teil in der Form liegen?“ Fahren Sie die Kante, an der zwei Teile aneinanderstoßen, mit dem Finger vor; dann zeichnen alle diese Linie ein.',
      stuck: 'Das Kind sucht zuerst das größte Teil und zeigt mit dem Finger, wo es in der Form liegt: Seine Ecken passen in Ecken der Form. Dann zeichnet es die Kante dieses Teils ein. Was übrig bleibt, ist das nächste Teil.',
    },
    // types of the coverage plan whose point script was written for another type or for a school class: week
    // scripts true of every page of the type (K-019, K-229, K-372 are also read by Klasse 1 week lessons: no Kita words)
    'K:count-forward-missing': {
      byType: {
        'K-019@w': {
          first: 'Zählen Sie mit den Kindern laut bis zu der Zahl, mit der die Streifen enden. Lesen Sie den ersten Streifen gemeinsam von vorne und halten Sie an der ersten Lücke an: „Welche Zahl kommt hier? Welche kommt davor, welche danach?“ Die Kinder schreiben sie in das leere Feld.',
        },
      },
    },
    'K:letter-identification': {
      byType: {
        'K-229@w': {
          first: 'Nennen Sie den Buchstaben oben auf dem Blatt und seinen Laut, und zeigen Sie ihn klein und groß. Gehen Sie die erste Reihe darunter gemeinsam durch: „Ist das derselbe Buchstabe?“ Achten Sie auf Buchstaben, die sich ähnlich sehen, wie b und d oder a und ä.',
          stuck: 'Das Kind fährt den Buchstaben oben mit dem Finger nach und vergleicht dann jeden Buchstaben darunter einzeln damit, Reihe für Reihe. Ein Blatt Papier unter der Reihe hilft, in der Zeile zu bleiben.',
        },
      },
    },
    'K:draw-shapes': {
      byType: {
        'K-372@w': {
          say: '„In jedem Feld steht der Name einer Form. Ich lese ihn euch vor. Zeichnet die Form, indem ihr Punkte mit geraden Linien verbindet. Wo schon ein dicker Strich ist, fangt ihr dort an.“',
          first: 'Lesen Sie die Namen der Formen auf dem Blatt der Reihe nach vor; die Kinder zeigen dabei auf das Feld und sagen, wie viele Ecken diese Form hat. Zeichnen Sie die erste Form groß auf ein Blatt Papier vor und zeigen Sie, wie man ganz ruhig mit dem Stift von Punkt zu Punkt zieht.',
        },
      },
    },
    'K:shape-naming': {
      byType: {
        'K-265@w': {
          say: '„Oben steht der Farbcode: Jede Form hat ihre Farbe. Sagt, wie jede Form heißt, und malt sie in ihrer Farbe aus.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie auf jede Form im Farbcode; die Kinder sagen, wie sie heißt, und Sie lesen die Farbe dazu vor. Malen Sie gemeinsam die erste Form aus: Form benennen, im Farbcode suchen, in ihrer Farbe ausmalen.',
          stuck: 'Das Kind legt einen Finger auf die Form und sucht mit einem anderen Finger dieselbe Form im Farbcode. Sagen Sie gemeinsam ihren Namen; dann nimmt es den Stift in der Farbe, die daneben steht.',
        },
        'K-359@w': {
          say: '„In jedem Bild sind Dreiecke und Quadrate versteckt. Zählt die Dreiecke und schreibt die Zahl in das erste Kästchen. Dann zählt ihr die Quadrate für das zweite Kästchen.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie die kleinen Zeichen vor den Kästchen: ein Dreieck und ein Quadrat. Fahren Sie im ersten Bild ein Dreieck mit dem Finger nach und zählen Sie die Dreiecke gemeinsam. Ein Quadrat hat vier gleich lange Seiten und vier Ecken; andere Formen im Bild werden nicht gezählt.',
          stuck: 'Das Kind macht in jedes gezählte Dreieck einen kleinen Punkt, damit es keines doppelt zählt. Danach macht es dasselbe mit den Quadraten, in einer anderen Farbe.',
        },
      },
    },
    'K:take-away': {
      byType: {
        'K-954@w': {
          say: '„Ich lese euch zu jeder Reihe eine kleine Geschichte vor. Was durchgestrichen ist, ist weg. Zählt nur, was noch da ist, und kreist die Zahl ein.“',
          first: 'Die Bildgeschichten zum Vorlesen und die Lösungen stehen im Kasten „Für die Lehrkraft“. Lesen Sie die erste Geschichte vor und zeigen Sie dabei auf die Reihe: Was durchgestrichen ist, ist weg. Zählen Sie gemeinsam nur die Bilder, die nicht durchgestrichen sind, und kreisen Sie die Zahl ein. Lesen Sie danach Geschichte für Geschichte vor und warten Sie, bis alle die Zahl eingekreist haben.',
          stuck: 'Das Kind tippt nur die Bilder an, die nicht durchgestrichen sind, und zählt dabei laut. Zur Probe zählt es die durchgestrichenen dazu und kommt wieder auf alle.',
        },
      },
    },
    // ---- points with a script elsewhere: week scripts in Kita words, true of every page of the type ----
    'K:same-different-visual': {
      byType: {
        'K-058@w': {
          say: '„Jedes Bild hat auf dem Blatt einen Zwilling, der genauso aussieht. Sucht die beiden Zwillinge. Verbindet sie mit einer Linie.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Suchen Sie gemeinsam den Zwilling des ersten Bildes und ziehen Sie die Linie mit dem Finger am Blatt. Sagen Sie: Jedes Bild bekommt genau eine Linie.',
          stuck: 'Das Kind legt einen Finger auf ein Bild und sucht mit dem anderen Finger auf der anderen Seite, bis es dasselbe Bild findet. Bilder, die schon eine Linie haben, bekommen einen kleinen Haken.',
        },
        'K-062@w': {
          say: '„In jedem Feld sehen sich die Bilder ähnlich. Aber nur zwei sind genau gleich. Findet die beiden und kreist sie ein.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Vergleichen Sie im ersten Feld gemeinsam zwei Bilder: „Ist alles gleich? Die Form, die Farbe, die kleinen Dinge?“ So lange, bis die beiden gleichen gefunden sind.',
          stuck: 'Das Kind vergleicht immer nur zwei Bilder miteinander, Stück für Stück. Wenn es einen Unterschied findet, nimmt es das nächste Bild. Erst bei zwei ganz gleichen Bildern wird eingekreist.',
        },
        'K-078@w': {
          say: '„Jede Form hat auf dem Blatt einen Zwilling, der genauso aussieht. Sucht die beiden Zwillinge. Verbindet sie mit einer Linie.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Suchen Sie gemeinsam den Zwilling der ersten Form und ziehen Sie die Linie mit dem Finger am Blatt. Achten Sie auf Form, Größe und Farbe.',
          stuck: 'Das Kind fährt die Form mit dem Finger nach: Ist sie rund oder hat sie Ecken, und wie viele? Dann sucht es eine Form, die genauso aussieht, in derselben Größe und Farbe. Formen, die schon verbunden sind, bekommen einen Haken.',
        },
        'K-080@w': {
          say: '„In jeder Reihe gehören die Formen fast alle zusammen. Eine Form passt nicht dazu. Kreist sie ein.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie die erste Reihe und fragen Sie: „Was haben die Formen gemeinsam? Welche ist anders?“ Lassen Sie die Kinder sagen, woran sie es sehen.',
          stuck: 'Das Kind fährt jede Form der Reihe mit dem Finger nach und sagt dazu: rund oder eckig, wie viele Ecken, groß oder klein, welche Farbe? Die Form, die dabei anders ist als alle anderen, wird eingekreist.',
        },
      },
    },
    'K:spot-the-difference': {
      byType: {
        'K-061@w': {
          say: '„Ihr seht zwei Bilder, die fast gleich sind. Im rechten Bild hat sich etwas verändert. Kreist rechts ein, was anders ist.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zeigen Sie, wie man vergleicht: links eine Stelle anschauen, dann dieselbe Stelle rechts. Finden Sie den ersten Unterschied gemeinsam.',
          stuck: 'Das Kind legt je einen Finger auf dieselbe Stelle im linken und im rechten Bild und wandert mit beiden Fingern gleichzeitig weiter. Wo es etwas anderes sieht, kreist es rechts ein.',
        },
      },
    },
    'K:compare-groups': {
      byType: {
        'K-008@w': {
          say: '„In jeder Reihe seht ihr zwei Gruppen. In einer Gruppe sind mehr. Schaut genau hin und kreist die Gruppe ein, in der MEHR sind.“',
          first: 'Halten Sie das Blatt hoch und zeigen Sie die erste Reihe. Fragen Sie: „Wo sind mehr? Woran seht ihr das?“ Lassen Sie beide Gruppen gemeinsam zählen und die größere einkreisen. Sagen Sie dazu: Wenn zwei Gruppen fast gleich groß aussehen, hilft nur Zählen.',
          stuck: 'Das Kind zählt beide Gruppen, tippt dabei jedes Bild an und schreibt die Zahl klein daneben. Dann fragen Sie: „Welche Zahl ist größer?“ Die Gruppe mit der größeren Zahl wird eingekreist.',
        },
      },
    },
    'K:mazes': {
      byType: {
        'K-242@w': {
          say: '„Das ist ein Labyrinth. Ihr startet oben und sucht einen Weg bis zum Ziel unten. Erst mit dem Finger, dann mit dem Stift.“',
          first: 'Halten Sie das Blatt hoch und zeigen Sie den Start oben und das Ziel unten. Fahren Sie das erste Stück des Weges mit dem Finger vor. Sagen Sie: Der Stift geht nicht über die Wände; wer in eine Sackgasse kommt, geht zurück und probiert den anderen Weg.',
          stuck: 'Das Kind sucht den Weg rückwärts: vom Ziel unten zurück nach oben. Erst wenn der Finger den ganzen Weg gefunden hat, wird gezeichnet. Ein falscher Strich darf durchgestrichen werden.',
        },
      },
    },
    'K:position-words': {
      byType: {
        'K-065@w': {
          say: '„Auf eurem Blatt sind Bilder links und rechts von einer Linie. Kreist jedes Bild auf der linken Seite der Linie ein. Die Bilder rechts bleiben frei.“',
          first: 'Stellen Sie sich mit dem Rücken zur Gruppe, damit Ihr Links das Links der Kinder ist, und heben Sie die linke Hand; alle machen mit. Halten Sie dann das Blatt hoch, lesen Sie die Aufgabe vor und zeigen Sie die Linie. Kreisen Sie gemeinsam das erste Bild links ein.',
          stuck: 'Tippen Sie dem Kind auf die linke Hand und sagen Sie: „Das ist deine linke Hand.“ Das Kind legt diese Hand flach neben das Blatt. Die Seite, auf der die Hand liegt, ist links. Dann kreist es nur die Bilder auf dieser Seite der Linie ein.',
        },
        'K-064@w': {
          first: 'Stellen Sie eine Schachtel oder ein Mäppchen auf den Tisch und legen Sie einen Stift einmal darauf, einmal darunter und einmal daneben. Die Kinder sagen jedes Mal, wo er liegt. Lesen Sie dann die Wörter auf den Karten der Reihe nach vor, denn die Kinder lesen sie noch nicht selbst; alle legen dabei den Finger auf die Karte. Lösen Sie die erste Karte gemeinsam.',
        },
        'K-066@w': {
          say: '„Euer Blatt hat drei Reihen: oben, in der Mitte und unten. Ich lese euch vor, welche Reihe gemeint ist. Kreist jedes Bild in dieser Reihe ein.“',
          first: 'Halten Sie das Blatt hoch, fahren Sie die beiden Trennlinien mit dem Finger nach und zeigen Sie: oben, in der Mitte, unten. Die Kinder zeigen mit: Hand nach oben, auf den Bauch, nach unten. Lesen Sie dann die Aufgabe vor; das großgeschriebene Wort sagt, welche Reihe gemeint ist. Kreisen Sie gemeinsam das erste Bild dieser Reihe ein.',
          stuck: 'Das Kind legt die Hände flach auf die Reihen, die nicht gemeint sind, sodass nur die richtige Reihe frei bleibt. Dann kreist es jedes Bild ein, das es dort sieht.',
        },
        'K-067@w': {
          say: '„Auf eurem Blatt ist eine große Form. Manche Bilder sind darin, manche draußen. Kreist jedes Bild ein, das in der großen Form ist.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Fahren Sie den Rand der großen Form mit dem Finger nach und sagen Sie: „Alles hier drin ist innen.“ Kreisen Sie gemeinsam das erste Bild innen ein.',
          stuck: 'Das Kind fährt den Rand der großen Form mit einem Buntstift ganz leicht nach. Dann kreist es nur die Bilder ein, die ganz in diesem Rand liegen.',
        },
      },
    },
    'K:count-how-many': {
      byType: {
        'K-027@w': {
          say: '„In jeder Reihe sind Bilder. Zählt alle Bilder der Reihe. Schreibt auf, wie viele es zusammen sind.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zählen Sie die erste Reihe gemeinsam laut und tippen Sie bei jeder Zahl auf ein Bild. Schreiben Sie die Zahl zusammen in das Kästchen; zeigen Sie die Zahl, wenn nötig, groß auf einem Blatt Papier.',
          stuck: 'Das Kind tippt jedes Bild an und macht einen kleinen Punkt darauf, damit es keines doppelt zählt. Kann es die Zahl noch nicht schreiben, zeigt es sie an den Fingern, und Sie schreiben sie zum Nachspuren ganz leicht vor.',
        },
        'K-640@w': {
          say: '„In jedem Feld sind mehr als zehn Bilder. Zählt alle Bilder genau. Schreibt auf, wie viele es zusammen sind.“',
          first: 'Zählen Sie mit der Gruppe laut von 10 bis 20. Halten Sie dann das Blatt hoch, lesen Sie die Aufgabe vor und zählen Sie das erste Feld gemeinsam; jedes gezählte Bild bekommt einen Punkt. Schreiben Sie die Zahlen von 11 bis 20 groß auf ein Blatt Papier, damit die Kinder nachschauen können.',
          stuck: 'Das Kind macht auf jedes gezählte Bild einen kleinen Punkt. Bei 10 macht es eine kurze Pause und zählt dann weiter. Die Zahl schreibt es vom Zahlenblatt ab.',
        },
      },
    },
    'K:numeral-formation': {
      byType: {
        'K-467@w': {
          say: '„Zählt die Bilder in jeder Reihe. Wie viele sind es? Spurt die Zahl nach oder schreibt sie dazu.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Zählen Sie die erste Reihe gemeinsam laut. Stellen Sie sich mit dem Rücken zur Gruppe und malen Sie die Zahl groß mit dem Finger in die Luft; die Kinder machen mit. Dann wird sie auf dem Blatt nachgespurt.',
          stuck: 'Das Kind tippt jedes Bild beim Zählen an. Für die Zahl fährt es sie zuerst mit dem Finger nach und schreibt dann mit dem Stift. Wo ein Punkt den Anfang zeigt, beginnt es dort.',
        },
        'K-252@w': {
          say: '„Auf eurem Blatt stehen die Zahlen von 1 bis 10. Spurt jede Zahl nach. Beginnt am orangen Punkt und folgt den Pfeilen.“',
          first: 'Zählen Sie mit der Gruppe laut bis 10. Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Stellen Sie sich mit dem Rücken zur Gruppe und malen Sie die erste Zahl groß mit dem Finger in die Luft, so wie die Pfeile auf dem Blatt zeigen; die Kinder machen mit. Dann spuren alle sie auf dem Blatt nach.',
          stuck: 'Das Kind fährt die Zahl zuerst mit dem Finger nach, vom orangen Punkt entlang der Pfeile. Dann nimmt es den Stift. Langsam und genau ist wichtiger als schnell.',
        },
      },
    },
    'K:dot-to-dot-sequence': {
      byType: {
        'K-294@w': {
          say: '„Auf diesem Blatt versteckt sich ein Bild. Verbindet die Punkte der Reihe nach, von 1 bis 10. Los geht es am orangen Punkt.“',
          first: 'Zählen Sie mit der Gruppe laut bis 10. Halten Sie das Blatt hoch, zeigen Sie den orangen Punkt und ziehen Sie gemeinsam mit dem Finger den ersten Strich zur 2. Wo unten eine Zahlenreihe steht, hilft sie beim Weiterzählen. Wer fertig ist, darf das Bild ausmalen.',
          stuck: 'Das Kind sagt die Zahl, bei der es gerade ist, und fragt sich: „Welche Zahl kommt danach?“ Es sucht nur diese eine Zahl auf dem Blatt.',
        },
      },
    },
    'K:pre-writing-strokes': {
      byType: {
        'K-419@w': Object.assign(traceW(''), { say: '„Auf eurem Blatt ist ein großes Bild aus gestrichelten Linien. Fangt am Punkt an und fahrt die Linie mit dem Stift ganz langsam einmal ganz herum. Bleibt dabei genau auf der Linie.“' }),
        'K-421@w': Object.assign(traceW(''), { say: '„Auf eurem Blatt ist eine Reihe von Kringeln aus gestrichelten Linien. Fangt bei jedem Kringel am Punkt an und fahrt ganz langsam rundherum, so wie beim o. Bleibt dabei genau auf der Linie.“' }),
        'K-424@w': traceW('eine Reihe von Bildern mit Kringeln'),
        'K-431@w': Object.assign(traceW(''), { say: '„Auf eurem Blatt ist ein Bild aus gestrichelten Linien. Fahrt zuerst die Wellen von links nach rechts nach, dann den Rest des Bildes. Ganz langsam, und bleibt dabei genau auf der Linie.“' }),
        'G1-429@w': {
          say: '„Auf diesem Blatt ist ein Bild aus lauter Pünktchen. Fahrt die gepunkteten Linien mit dem Stift nach, ganz ruhig und genau. Dann seht ihr, was alles auf dem Bild ist.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Überschrift vor; sie sagt, was das Bild zeigt. Lassen Sie die Kinder erzählen, was sie schon erkennen. Zeigen Sie dann, wie man eine Linie ohne Hast nachfährt, und sagen Sie: Erst das Große, dann die kleinen Einzelheiten.',
          stuck: 'Das Kind sucht sich zuerst ein großes Ding auf dem Bild und fährt nur dieses nach. Kleine Einzelheiten kommen zum Schluss. Wer abrutscht, setzt an derselben Stelle wieder an.',
        },
      },
    },
    'K:count-sides': {
      byType: {
        'K-076@w': {
          say: '„Jede Form hat Seiten, das sind ihre geraden Kanten. Zählt die Seiten jeder Form. Verbindet die Form mit der Zahl ihrer Seiten.“',
          first: 'Halten Sie das Blatt hoch und lesen Sie die Aufgabe vor. Fahren Sie die erste Form mit dem Finger nach und zählen Sie laut bei jeder Seite. Ziehen Sie gemeinsam die Linie zur passenden Zahl.',
          stuck: 'Das Kind setzt den Finger auf eine Ecke, fährt die Form einmal ganz herum und macht an jede Seite einen kleinen Strich. Dann zählt es die Striche und sucht die Zahl.',
        },
      },
    },
    'K:count-syllables': {
      byType: {
        'K-234@w': {
          say: '„Wir sprechen die Wörter zu den Bildern und klatschen dabei die Silben. Wie oft klatscht ihr bei jedem Wort? Verbindet das Bild mit dieser Zahl.“',
          first: 'Benennen Sie zuerst alle Bilder gemeinsam, damit jedes Kind dasselbe Wort meint. Klatschen Sie zuerst zwei, drei Namen von Kindern der Gruppe vor: Jede Silbe ist ein Klatscher. Lösen Sie dann das erste Bild zusammen.',
          stuck: 'Sprechen Sie das Wort langsam mit dem Kind und klatschen Sie gemeinsam. Das Kind zählt die Klatscher an den Fingern und sucht dann die Zahl.',
        },
      },
    },
  },
};

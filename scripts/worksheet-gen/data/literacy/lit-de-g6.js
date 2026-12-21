/**
 * lit-de-g6.js — Batch DE-G6 (2026-12-21): the Deutsch page G2-412 «Eine Figur: Aussehen und Eigenschaften»
 * (LehrplanPLUS Bayern Deutsch 1/2, Lesen – Texte erschließen). Three short stories; each names how the figure looks and
 * shows (never names) what the figure is like; every proof sentence stands word for word in the story (the gate checks).
 */
'use strict';
const STORIES = [
  { name: 'Lotta', title: 'Lotta und der Drachen', text: [
    'Lotta hat rote, lockige Haare und viele Sommersprossen. Sie trägt fast immer eine grüne Latzhose mit großen Taschen.',
    'Am Samstag baut Lotta mit ihrem Opa einen Drachen. Zweimal reißt die Schnur. Lotta knotet die Schnur jedes Mal neu.',
    'Der kleine Ben weint, weil sein Drachen im Baum hängt. Lotta holt ihn mit einem langen Stock herunter. Ben strahlt.'],
    look: ['Lotta hat rote, lockige Haare.', 'Lotta hat viele Sommersprossen.', 'Lotta trägt eine grüne Latzhose.'],
    traits: [{ t: 'hilfsbereit', s: 'Lotta ist hilfsbereit.', proof: 'Lotta holt ihn mit einem langen Stock herunter.' }, { t: 'ausdauernd', s: 'Lotta gibt nicht so schnell auf.', proof: 'Lotta knotet die Schnur jedes Mal neu.' }],
    lookProof: 'Sie trägt fast immer eine grüne Latzhose mit großen Taschen.' },
  { name: 'Fritz', title: 'Fritz, der kleine Igel', text: [
    'Fritz ist ein kleiner Igel mit einer spitzen Nase und kurzen, braunen Stacheln. Auf dem Rücken hat er einen weißen Fleck.',
    'Jeden Abend schnuppert Fritz an neuen Ecken im Garten. Einmal findet er einen glänzenden Knopf und schaut ihn von allen Seiten an.',
    'Die Maus Mimi hat Angst vor dem Gewitter. Fritz bleibt die ganze Nacht bei ihr und erzählt Geschichten, bis sie einschläft.'],
    look: ['Fritz hat eine spitze Nase.', 'Fritz hat kurze, braune Stacheln.', 'Fritz hat einen weißen Fleck auf dem Rücken.'],
    traits: [{ t: 'neugierig', s: 'Fritz ist neugierig.', proof: 'Jeden Abend schnuppert Fritz an neuen Ecken im Garten.' }, { t: 'ein guter Freund', s: 'Fritz ist ein guter Freund.', proof: 'Fritz bleibt die ganze Nacht bei ihr und erzählt Geschichten, bis sie einschläft.' }],
    lookProof: 'Auf dem Rücken hat er einen weißen Fleck.' },
  { name: 'Emma', title: 'Emma spielt Fußball', text: [
    'Emma ist groß für ihr Alter und hat einen langen, blonden Zopf. Sie trägt eine Brille mit blauem Rahmen.',
    'Beim Fußball in der Pause fällt Jonas hin und schürft sich das Knie auf. Emma bringt ihn sofort zur Lehrerin.',
    'Am Ende verliert Emmas Mannschaft. Emma gibt den anderen Kindern die Hand und gratuliert ihnen.'],
    look: ['Emma ist groß.', 'Emma hat einen langen, blonden Zopf.', 'Emma trägt eine Brille mit blauem Rahmen.'],
    traits: [{ t: 'hilfsbereit', s: 'Emma ist hilfsbereit.', proof: 'Emma bringt ihn sofort zur Lehrerin.' }, { t: 'fair', s: 'Emma ist eine faire Verliererin.', proof: 'Emma gibt den anderen Kindern die Hand und gratuliert ihnen.' }],
    lookProof: 'Sie trägt eine Brille mit blauem Rahmen.' },
];
// level 3: longer stories of their own; three traits each, every one shown only by what the figure does
const STORIES3 = [
  { name: 'Noah', title: 'Noah baut ein Baumhaus', text: [
    'Noah hat kurze, schwarze Haare und trägt immer eine rote Mütze.',
    'Mit Papa baut Noah ein Baumhaus. Ein Brett ist zu kurz. Noah misst, sägt und probiert, bis es passt.',
    'Abends ist der Strom weg. Noah geht allein in den dunklen Keller und holt die Taschenlampe. Danach trägt er Omas schwere Wasserflaschen hoch.'],
    traits: [{ t: 'geduldig', proof: 'Noah misst, sägt und probiert, bis es passt.' }, { t: 'mutig', proof: 'Noah geht allein in den dunklen Keller und holt die Taschenlampe.' }, { t: 'hilfsbereit', proof: 'Danach trägt er Omas schwere Wasserflaschen hoch.' }],
    lookProof: 'Noah hat kurze, schwarze Haare und trägt immer eine rote Mütze.' },
  { name: 'Mira', title: 'Mira und der Handstand', text: [
    'Mira hat lange, braune Zöpfe und trägt eine gelbe Regenjacke.',
    'Mira findet ein Portemonnaie. Sie bringt es sofort ins Sekretariat.',
    'Mira schafft den Handstand nicht. Sie übt jeden Tag, bis sie ihn kann.',
    'Tarek ist neu und steht allein. Mira fragt ihn, ob er mitspielen will.'],
    traits: [{ t: 'ehrlich', proof: 'Sie bringt es sofort ins Sekretariat.' }, { t: 'fleißig', proof: 'Sie übt jeden Tag, bis sie ihn kann.' }, { t: 'freundlich', proof: 'Mira fragt ihn, ob er mitspielen will.' }],
    lookProof: 'Mira hat lange, braune Zöpfe und trägt eine gelbe Regenjacke.' },
];
const ENG = require('../../types/_shared/su-de-g6.js');
const TYPES = {};
TYPES.figur = {
  title: 'Eine Figur: Aussehen und Eigenschaften',
  levels(lv, rng) {
    const S = rng.pick(STORIES);
    const text = { kind: 'text', q: 'Lies die Geschichte.', head: S.title, paras: S.text };
    const pool = S.look.map((t) => ({ t, k: 0 })).concat(S.traits.map((x) => ({ t: x.s, k: 1 })));
    const sort = (n) => ({ kind: 'sort', q: 'Aussehen oder Eigenschaft? Kreuze an.', pool, n, cols: ['Aussehen', 'Eigenschaft'], colW: 130, cover: true });
    const proof = (tr, other) => ({ q: `Welcher Satz zeigt: ${S.name} ist ${tr.t}?`, opts: [tr.proof, other.proof, S.lookProof], right: tr.proof, optW: 600 });
    const [a, b] = rng.shuffle(S.traits.slice());
    if (lv === 1) return [text, sort(4)];
    if (lv === 2) return [text, sort(3), { kind: 'ask', q: 'Suche den Beweis im Text. Kreuze an.', items: [proof(a, b)] }];
    // level 3: a longer story of its own, two proofs; the first trait asked turns with the copy
    const S3 = rng.pick(STORIES3), c = ENG.copyNo(), tr = [0, 1, 2].map((i) => S3.traits[(c + i) % 3]);
    const why = (x, other) => ({ q: `Woran merkst du, dass ${S3.name} ${x.t} ist?`, opts: [x.proof, other.proof, S3.lookProof], right: x.proof, optW: 600 });
    return [{ kind: 'text', q: `Lies die Geschichte „${S3.title}“.`, paras: S3.text }, { kind: 'ask', q: 'Suche den Beweis im Text. Kreuze an.', items: [why(tr[0], tr[2]), why(tr[1], tr[2])], keepOrder: true },
      { kind: 'write', q: 'Steckbrief: Wähle eine Figur aus deinem Buch oder deiner Kinderserie. Wie sieht sie aus? Wie ist sie? Woran merkst du das?', lines: 2, own: 'Name der Figur, mindestens ein Merkmal des Aussehens, mindestens eine Eigenschaft und eine Stelle aus Buch oder Serie, die die Eigenschaft zeigt (zum Beispiel: „Pippi ist stark. Sie hebt ihr Pferd hoch.“).' }];
  },
  maxGrow: 24,
  target: 660,
  wissen: 'Eine Figur beschreibt man nach dem Aussehen (Haare, Kleidung, Größe, Merkmale) und nach den Eigenschaften (wie sie ist: hilfsbereit, neugierig, mutig, fair). Das Aussehen steht oft direkt im Text; Eigenschaften zeigt der Text meist durch das, was die Figur tut. Die Kinder belegen eine Eigenschaft mit einem Satz aus dem Text.',
  sogeht: 'Lesen Sie die Geschichte gemeinsam. Die Kinder unterstreichen Aussehen und Taten in zwei Farben und überlegen, welche Eigenschaft die Tat zeigt. Danach gestalten sie einen Steckbrief zu einer Figur aus ihrem Lieblingsbuch oder ihrer Kinderserie.',
  lp: 'LehrplanPLUS Bayern, Deutsch Jahrgangsstufe 1/2, Lernbereich 2: Lesen – mit Texten und weiteren Medien umgehen (Texte erschließen).',
};
module.exports = { TYPES, FACTS: { STORIES, STORIES3 } };

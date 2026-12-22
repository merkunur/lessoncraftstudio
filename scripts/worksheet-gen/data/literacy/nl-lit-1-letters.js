/**
 * nl-lit-1-letters.js: key pictures, sentences and teacher notes of the sixteen Dutch letter lessons (Batch nl-lit-1,
 * 2026-12-22). A sentence of lesson n holds only letters of lessons 1 to n and the little words a child knows as a whole by
 * then (de, een, het, ziet, zit, heb, voor …); [sentence, the word of the picture]. The gate reads every sentence again.
 */
'use strict';
module.exports = {
  /** the picture that goes with a letter: the klank stands first where it can */
  SLEUTEL: { i: 'vis', k: 'kip', m: 'maan', aa: 'kaas', s: 'sok', v: 'vis', e: 'mes', r: 'roos', oo: 'boom', n: 'neus', p: 'pen', t: 'taart', ee: 'been', b: 'boot', oe: 'koe', a: 'kat', d: 'doos', z: 'zon', ie: 'wiel', h: 'huis', o: 'pop', l: 'lamp', w: 'wolk', ij: 'bij', u: 'bus', j: 'jas', g: 'geit', ui: 'muis', uu: 'vuur', f: 'fiets', ou: 'zout', eu: 'neus', ei: 'geit', au: 'saus' },
  /** pictures a child may call by the other name: never together in one item */
  ZELFDE: [['kat', 'poes'], ['fiets', 'wiel'], ['pot', 'pan'], ['hut', 'huis'], ['kip', 'hen', 'haan'], ['zak', 'tas'], ['lam', 'schaap'], ['bos', 'boom'], ['kom', 'bak'], ['bed', 'wieg'], ['schip', 'boot'], ['pruim', 'kers'], ['jas', 'vest'], ['muis', 'rat'], ['lip', 'mond'], ['bes', 'braam'], ['roos', 'bloem', 'tulp', 'tuin'], ['wolf', 'hond', 'vos'], ['haas', 'konijn'], ['juf', 'boek'], ['ei', 'kip'], ['melk', 'glas'], ['fee', 'pop'], ['kok', 'bakker'], ['das', 'sjaal'], ['berg', 'rots'], ['vuur', 'zon'], ['step', 'fiets'], ['teen', 'voet'], ['konijn', 'haas'], ['huis', 'huisje'], ['boek', 'boekje'], ['koek', 'koekje'], ['neus', 'hoofd'], ['reus', 'boer'], ['pet', 'hoed', 'muts'], ['duif', 'mus', 'vink', 'vogel'], ['bij', 'mug', 'vlieg'], ['gans', 'zwaan', 'eend', 'duif'], ['huis', 'kerk'], ['boot', 'ship'], ['pen', 'potlood']],
  /** words that do not stand alone well in a word row */
  NIET_LOS: ['dan', 'van', 'is', 'met', 'hou', 'mijn', 'fel', 'mis', 'hoe', 'toen', 'in', 'op', 'om', 'uit', 'ook', 'mee', 'bil', 'dik'],
  ZINNEN: {
    4: [["ik maak een vaas.","vaas"],["ik mis een mes.","mes"],["ik maak de kaas.","kaas"],["de vis is ver.","vis"]],
    5: [["ik mis een roos.","roos"],["de maan is ver.","maan"],["de roos is in de vaas.","vaas"],["ik maak een raam.","raam"],["ik ren naar de vis.","vis"],["de kaas is raar.","kaas"]],
    6: [["de aap ziet een pen.","pen"],["ik mis een pet.","pet"],["de kip ziet een vis.","kip"],["het is een net.","net"],["de aap ziet een roos.","aap"],["ik vis met een net.","net"],["de pen is in een vaas.","pen"],["ik ren met een pet.","pet"]],
    7: [["ik neem een boot.","boot"],["de aap eet een bes.","bes"],["het is een boom.","boom"],["ik eet kaas.","kaas"],["ik vis met een net.","net"],["ik neem een pet.","pet"],["de kip ziet een boot.","boot"],["ik neem het mes mee.","mes"]],
    8: [["de koe ziet een kat.","koe"],["ik pak een boek.","boek"],["de aap zit in de boom.","aap"],["ik neem een pan.","pan"],["de poes is nat.","kat"],["de pen zit in de tas.","pen"],["ik zit aan het raam.","raam"],["de kat zit in de tas.","tas"]],
    9: [["de poes zit in de doos.","doos"],["ik zoek de tas.","tas"],["de boot is in de zee.","boot"],["de zak is van de aap.","zak"],["de koe is zoek.","koe"],["ik zoen de poes.","kat"],["de vis zit in de zee.","vis"],["ik zet een vaas in het raam.","vaas"]],
    10: [["ik zie een haan.","haan"],["de haas eet een biet.","biet"],["de koe ziet het hek.","hek"],["ik heb een boek.","boek"],["ik zoek een pan voor de soep.","pan"],["de mier zit in de kaas.","mier"],["ik heb een pet.","pet"],["ik zie een raam.","raam"]],
    11: [["de zon is heet.","zon"],["ik loop in het bos.","bos"],["de vos zit in een hol.","vos"],["de bal is nat.","bal"],["ik zoek een sok.","sok"],["de kat zit op het boek.","boek"],["ik kook soep in de pan.","pan"],["ik pak een bel.","bel"]],
    12: [["ik was de pan.","pan"],["de bij is op de roos.","roos"],["wij zijn in het bos.","bos"],["ik kijk naar de maan.","maan"],["opa eet kaas.","kaas"],["oma zit bij de pop.","pop"],["mijn sok is zoek.","sok"],["het wiel is van opa.","wiel"]],
    13: [["ik zit in de bus.","bus"],["mijn jas is nat.","jas"],["jij eet jam.","jam"],["de mus zit op het hek.","hek"],["ik zie een hut in het bos.","hut"],["de pop zit in de hut.","pop"],["opa wil de bal.","bal"],["jij ziet een boek.","boek"]],
    14: [["de muis zit in huis.","muis"],["de uil zit op het dak.","uil"],["ik zie een gat in de sok.","sok"],["we zijn in het huis.","huis"],["mijn duim is nat.","duim"],["ze ziet een mug.","mug"],["ik pak een boek voor oma.","boek"],["ze zit in de bus.","bus"]],
    15: [["het vuur is heet.","vuur"],["ik zie de fee.","fee"],["de juf heeft een boek.","juf"],["ik doe zout in de pan.","pan"],["de duif zit op de muur.","duif"],["ik hou van kaas.","kaas"],["we zien de bus.","bus"],["het hout is van de boom.","boom"]],
    16: [["de geit eet een roos.","geit"],["ik voel aan mijn neus.","neus"],["de reus is boos.","reus"],["nu eet ik een ei.","ei"],["de reis is met de bus.","bus"],["er is een deuk in de pan.","pan"],["ik doe saus op de vis.","vis"],["de geit is in de tuin.","geit"]],
  },
  /** for the teacher: what is easily heard or seen in another way */
  WEET: {
    1: ['De i is de korte klank van “vis”. Hoofdletters komen later in het jaar: het kind schrijft nu alleen kleine letters.'],
    2: ['“aa” is één klank en krijgt één kaartje: twee letters, één klank.'],
    3: ['In veel streken klinken v en f bijna gelijk. Daarom staan er geen woorden met f naast woorden met v.'],
    4: ['De e is hier de korte klank van “mes”. De zachte e van “de” komt later.'],
    5: ['“oo” klinkt in “oor” anders. Woorden met “oor” komen later.'],
    6: ['Zeg p en t kort, zonder “uh” erachter.'],
    7: ['“ee” klinkt in “beer” anders. Woorden met “eer” komen later. Aan het eind klinkt een b als p: zulke woorden staan er niet.'],
    8: ['“oe” is één klank. De a is de korte klank van “kat”, de aa de lange klank van “kaas”.'],
    9: ['Aan het eind klinkt een d als t (hond): zulke woorden staan er niet. In veel streken klinkt een z bijna als een s. Beide uitspraken zijn goed.'],
    10: ['“ie” is één klank: de lange klank van “wiel”.'],
    11: ['De o is de korte klank van “pop”. Zeg de l kort.'],
    12: ['“ij” is één klank en telt als één letter. De korte ei komt later: die klinkt precies hetzelfde.'],
    13: ['De u is de korte klank van “bus”.'],
    14: ['De g klinkt niet overal hetzelfde: een harde en een zachte g zijn allebei goed.'],
    15: ['“ou” staat bewust apart van “au”: ze klinken precies hetzelfde. Het kaartje laat zien welke letters je schrijft.'],
    16: ['“ei” klinkt als “ij” en “au” klinkt als “ou”. Je hoort het verschil niet: het kind onthoudt hoe het woord eruitziet.'],
  },
};

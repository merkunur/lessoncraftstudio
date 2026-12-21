'use strict';
/**
 * Words of batch 2a (steg 15 to 17, nivå D and E; 2026-12-21), each parsed by rule (gate.no.js) or, where the spelling does not show the
 * reading, with its parse here: o read as å (overs, bom, sov), a long vowel before two consonants (barn, klart, gult, påske), a d or t
 * that is heard (id, lyd, torden, strikket). The groups are the stages the gate computes.
 */
module.exports = {
  WORDS: [
    // steg 2
    'mel', 'ses',
    // steg 3
    'alarmen', 'alene', 'la', 'lar', 'lista', 'rester', 'rister', 'rotete', 'samler', 'sine', 'siste', 'snora', 'stolen', 'tante', 'te', 'tro',
    // steg 4
    'barn', 'barna', 'beste', 'bie', 'bit', 'blåser', 'låser', 'naboen', 'når', 'reven', 'små', 'var', 'våren', 'våte',
    // steg 5
    'bak', 'esken', 'familie', 'fant', 'fastelavn', 'film', 'filmen', 'fisker', 'frisk', 'få', 'kalv', 'kaster', 'klart', 'koser', 'kroner',
    'lekene', 'lekse', 'melk', 'måker', 'ruta', 'skriver', 'skrur', 'slik', 'smask', 'smuler', 'snu', 'snuser', 'stue', 'tut', 'uka',
    'uler',
    // steg 6
    'besøk', 'da', 'dit', 'egen', 'glemt', 'glemte', 'grus', 'gult', 'id', 'legen', 'mørkt', 'møtes', 'nede', 'rører', 'smører',
    'storesøster', 'søler', 'tørker', 'ører', 'øvelse', 'øver', 'øverst',
    // steg 7
    'barnehagen', 'dråpe', 'dråper', 'hanske', 'hønene', 'høsten', 'kampen', 'poteten', 'pumpe', 'puster', 'påske',
    // steg 8
    'dyna', 'lyd', 'lyner', 'lyser', 'mye', 'mæ', 'sykler', 'vært',
    // steg 10
    'altfor', 'blomsten', 'boksen', 'bom', 'brum', 'fersk', 'fram', 'frokost', 'overs', 'sov', 'strøm', 'tomt', 'torden', 'traktor', 'traktoren',
    'utenfor',
    // steg 11
    'ballen', 'blitt', 'brillene', 'brygga', 'butikken', 'dommeren', 'ennå', 'flatt', 'flytt', 'flytter', 'fullt', 'fått', 'gass', 'gutt',
    'hull', 'hylla', 'hytta', 'inne', 'inni', 'jobb', 'klapper', 'klassen', 'klipp', 'klokka', 'knekker', 'krabber', 'lammene', 'lapper', 'lett',
    'ligge', 'lille', 'litt', 'lomma', 'metall', 'middag', 'natta', 'nett', 'nytt', 'nøtt', 'oppå', 'pannekaka', 'pannekaker', 'passer', 'pepperkaker',
    'rekke', 'rett', 'ruller', 'rydder', 'rykker', 'slipper', 'slukker', 'smeller', 'sokken', 'sommeren', 'spille', 'spinner', 'stille',
    'stopp', 'strikket', 'tannfeen', 'tannlegen', 'tatt', 'teller', 'tenner', 'trappa', 'trapper', 'triller', 'trygge', 'tygger', 'tykk', 'vann',
    'velkommen', 'voff', 'vinner', 'votter',
    // steg 12
    'deigen', 'fløy', 'oi', 'reiser', 'sauene', 'øynene',
    // steg 13
    'blank', 'dunk', 'gang', 'lange', 'lengste', 'ringen', 'ringer', 'syng', 'synger',
    // steg 15
    'kikke', 'kikker', 'kinn', 'kjeksen', 'kjele', 'kjempeklem', 'kjolen', 'kjære', 'kjører', 'kyllingen', 'tjern',
    // steg 16
    'geita', 'gir', 'gjemt', 'gjennom', 'gjesper', 'gjest', 'gjett', 'gjær', 'gjæren', 'gjørma', 'hjelm', 'hvalen', 'hvisker', 'hvite',
    // steg 17
    'bondens', 'bordet', 'fjøset', 'gjerdet', 'godt', 'gulvet', 'gården', 'hiet', 'kvelden', 'regner', 'treet', 'ved', 'vind',
  ],
  NAMES: ['Kirsten'],
  PARSES: {
    overs: 'o:åå v:v e:e r:r s:s',
    barn: 'b:b a:aa r:r n:n',
    barna: 'b:b a:aa r:r n:n a:a',
    barnehagen: 'b:b a:aa r:r n:n e:e h:h a:aa g:g e:e n:n',
    klart: 'k:k l:l a:aa r:r t:t',
    altfor: 'a:a l:l t:t f:f o:å r:r',
    utenfor: 'u:uu t:t e:e n:n f:f o:å r:r',
    frokost: 'f:f r:r o:oo k:k o:å s:s t:t',
    gult: 'g:g u:uu l:l t:t',
    påske: 'p:p å:åå s:s k:k e:e',
    traktor: 't:t r:r a:a k:k t:t o:å r:r',
    traktoren: 't:t r:r a:a k:k t:t o:å r:r e:e n:n',
    bom: 'b:b o:å m:m',
    velkommen: 'v:v e:e l:l k:k ˈo:å mm:m e:e n:n',
    sov: 's:s o:åå v:v',
    bordet: 'b:b o:oo rd:r e:e t:-',
    gården: 'g:g å:åå rd:r e:e n:n',
    bondens: 'b:b o:o nd:n e:e n:n s:s', // NAOB: [bo`n:e], the d is silent
    vært: 'v:v æ:ææ r:r t:t',
    puster: 'p:p u:uu s:s t:t e:e r:r',
    tannfeen: 't:t a:a nn:n f:f e:ee e:e n:n',
    pannekaker: 'p:p a:a nn:n e:e k:k a:aa k:k e:e r:r',
    pannekaka: 'p:p a:a nn:n e:e k:k a:aa k:k a:a',
    pepperkaker: 'p:p e:e pp:p e:e r:r k:k a:aa k:k e:e r:r',
    gjennom: 'gj:j e:e nn:n o:å m:m',
    gjerdet: 'gj:j e:ææ rd:r e:e t:-',
    id: 'i:ii d:d',
    lyd: 'l:l y:yy d:d',
    torden: 't:t o:å r:r d:d e:e n:n',
    strikket: 's:s t:t r:r i:i kk:k e:e t:t',
  },
  STRESS: { poteten: 2, alene: 2, alarmen: 2, metall: 2, butikken: 2, familie: 2, fastelavn: 3, besøk: 2 },
};

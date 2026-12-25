/**
 * fi-math-2-tarinat.js: word stories of the Finnish 2. luokka (batch fi-math-2, 2026-12-24), written for the pages G2-146 and G2-145.
 * One story = { op, id, g(ri, pick) => { t, a, b, u, p? } }: t the text ({N} Aino, {G} Ainon, {L} Ainolla, {E} Ainolle, {M} the other
 * child), a op b is its calculation, u the unit after the answer, p a picture of the library. Tables 1 to 5 and 10 only.
 * No word gives the operation away: « yhteensä » and « enemmän » stand in stories of different operations.
 */
'use strict';
const TARINAT = [
  { op: '·', id: 'poydat', g: (ri) => { const a = ri(2, 5), b = ri(3, 5); return { a, b, u: 'lasta', t: `Leirikoulussa on ${a} pöytää. Joka pöydässä istuu ${b} lasta. Kuinka monta lasta istuu pöydissä yhteensä?` }; } },
  { op: '·', id: 'pellit', g: (ri) => { const a = ri(3, 5), b = ri(2, 5); return { a, b, u: 'korvapuustia', p: 'oma/korvapuusti', t: `Pellillä on ${a} riviä korvapuusteja. Joka rivissä on ${b} korvapuustia. Kuinka monta korvapuustia pellillä on?` }; } },
  { op: '·', id: 'tarrat', g: (ri, pick) => { const a = ri(3, 5), b = pick([3, 5, 10]); return { a, b, u: 'tarraa', t: `{N} liimaa tarroja ${a} sivulle. Joka sivulle tulee ${b} tarraa. Kuinka monta tarraa {N} liimaa?` }; } },
  { op: '·', id: 'autot', g: (ri) => { const a = ri(3, 5); return { a, b: 4, u: 'rengasta', p: 'toys/car', t: `{N} rakentaa ${a} pikkuautoa. Joka autoon tulee 4 rengasta. Kuinka monta rengasta {N} tarvitsee?` }; } },
  { op: '·', id: 'pussit', g: (ri) => { const a = ri(2, 4), b = ri(4, 5); return { a, b, u: 'omenaa', p: 'fruits/apple', t: `{N} ostaa ${a} pussia omenoita. Yhdessä pussissa on ${b} omenaa. Kuinka monta omenaa {N} ostaa?` }; } },
  { op: '·', id: 'joukkueet', g: (ri) => { const a = ri(3, 5), b = ri(3, 5); return { a, b, u: 'lasta', t: `Viestissä juoksee ${a} joukkuetta. Joka joukkueessa on ${b} lasta. Kuinka monta lasta juoksee?` }; } },
  { op: '·', id: 'heitot', g: (ri) => { const a = ri(2, 5); return { a, b: 10, u: 'heittoa', p: 'toys/ball', t: `{N} harjoittelee heittämistä ${a} päivänä. Joka päivä hän heittää palloa 10 kertaa. Kuinka monta heittoa siitä tulee?` }; } },
  { op: '·', id: 'kukat', g: (ri) => { const a = ri(3, 5), b = ri(3, 5); return a === b ? null : { a, b, u: 'kukkaa', t: `Juhlapöydille tuodaan ${a} maljakkoa. Joka maljakkoon laitetaan ${b} kukkaa. Kuinka monta kukkaa tarvitaan?` }; } },
  { op: '·', id: 'portaat', g: (ri) => { const a = ri(2, 5); return { a, b: 10, u: 'askelmaa', t: `Kerrosten välissä on aina 10 askelmaa. {N} kiipeää ${a} kerrosta. Kuinka monta askelmaa {N} nousee?` }; } },
  { op: '·', id: 'viikkoraha', g: (ri) => { const a = ri(3, 5), b = ri(2, 5); return a === b ? null : { a, b, u: '€', t: `{N} säästää joka viikko ${b} €. Kuinka paljon hän säästää ${a} viikossa?` }; } },
  { op: '+', id: 'linnut', g: (ri) => { const a = ri(6, 14), b = ri(3, 9); return a === b ? null : { a, b, u: 'lintua', t: `Oksalla istuu ${a} lintua. Samalle oksalle lentää ${b} lintua. Kuinka monta lintua oksalla istuu sitten?` }; } },
  { op: '+', id: 'kortit', g: (ri) => { const a = ri(12, 24), b = ri(5, 9); return { a, b, u: 'korttia', t: `{L} on ${a} korttia. {M} antaa hänelle ${b} korttia. Kuinka monta korttia {L} on sitten?` }; } },
  { op: '+', id: 'pelit', g: (ri) => { const a = ri(7, 15), b = ri(4, 9); return a === b ? null : { a, b, u: 'peliä', t: `Luokan hyllyssä on ${a} peliä ja kaapissa ${b} peliä. Kuinka monta peliä luokassa on?` }; } },
  { op: '+', id: 'lumi', g: (ri) => { const a = ri(12, 28), b = ri(4, 9); return { a, b, u: 'cm', t: `Pihalla on lunta ${a} cm. Yöllä sataa ${b} cm lunta. Kuinka paksu lumikerros on aamulla?` }; } },
  { op: '+', id: 'hiihto', g: (ri) => { const a = ri(3, 9), b = ri(2, 8); return a === b ? null : { a, b, u: 'km', t: `{N} hiihtää aamulla ${a} km ja illalla ${b} km. Kuinka pitkän matkan hän hiihtää päivän aikana?` }; } },
  { op: '+', id: 'kirjat', g: (ri) => { const a = ri(8, 17), b = ri(4, 9); return { a, b, u: 'kirjaa', p: 'classroom/book', t: `Pöydällä on ${a} kirjaa. {N} tuo pöydälle ${b} kirjaa. Kuinka monta kirjaa pöydällä on sitten?` }; } },
  { op: '+', id: 'kori', g: (ri) => { const a = ri(6, 12), b = ri(5, 9); return a === b ? null : { a, b, u: 'omenaa', p: 'fruits/apple', t: `Korissa on ${a} punaista omenaa ja ${b} vihreää omenaa. Kuinka monta omenaa korissa on?` }; } },
  { op: '+', id: 'bussi', g: (ri) => { const a = ri(11, 25), b = ri(3, 8); return { a, b, u: 'matkustajaa', p: 'vehicles/bus', t: `Bussissa on ${a} matkustajaa. Pysäkillä kyytiin nousee ${b} matkustajaa. Kuinka monta matkustajaa bussissa on nyt?` }; } },
  { op: '+', id: 'saasto', g: (ri) => { const a = ri(12, 28), b = ri(5, 9); return { a, b, u: '€', t: `{L} on säästölippaassa ${a} €. Hän laittaa lippaaseen ${b} €. Paljonko rahaa lippaassa on nyt?` }; } },
  { op: '+', id: 'palikat', g: (ri) => { const a = ri(9, 16), b = ri(4, 8); return { a, b, u: 'palikkaa', t: `{G} tornissa on ${a} palikkaa. {M} kasaa sen päälle ${b} palikkaa. Kuinka monta palikkaa tornissa on?` }; } },
  { op: '−', id: 'torilla', g: (ri) => { const a = ri(18, 30), b = ri(5, 9); return { a, b, u: 'matkustajaa', t: `Bussissa on ${a} matkustajaa. Torilla jää pois ${b} matkustajaa. Kuinka monta matkustajaa bussissa on sitten?` }; } },
  { op: '−', id: 'liput', g: (ri) => { const a = ri(20, 35), b = ri(8, 17); return a === 2 * b ? null : { a, b, u: 'lippua', t: `Elokuvalippuja on ${a}. Niistä myydään ${b}. Kuinka monta lippua on vielä myymättä?` }; } },
  { op: '−', id: 'kavyt', g: (ri) => { const a = ri(15, 28), b = ri(7, 14); return a - b < 3 || a === 2 * b ? null : { a, b, u: 'käpyä', t: `{N} kerää ${a} käpyä ja {M} ${b} käpyä. Kuinka monta käpyä vähemmän {M} kerää?` }; } },
  { op: '−', id: 'leipomo', g: (ri) => { const a = ri(16, 30), b = ri(6, 12); return a === 2 * b ? null : { a, b, u: 'korvapuustia', t: `Leipomossa on ${a} korvapuustia. Asiakkaat ostavat niistä ${b}. Kuinka monta korvapuustia leipomoon jää?` }; } },
  { op: '−', id: 'mustikat', g: (ri) => { const a = ri(14, 26), b = ri(5, 9); return { a, b, u: 'mustikkaa', t: `{N} poimii ${a} mustikkaa ja syö niistä ${b}. Kuinka monta mustikkaa jää?` }; } },
  { op: '−', id: 'keksit', g: (ri) => { const a = ri(15, 24), b = ri(6, 9); return { a, b, u: 'keksiä', p: 'bakery/cookie', t: `Lautasella on ${a} keksiä. Lapset syövät ${b} keksiä. Kuinka monta keksiä lautasella on sitten?` }; } },
  { op: '−', id: 'sivut', g: (ri) => { const a = ri(24, 40), b = ri(11, 18); return { a, b, u: 'sivua', p: 'classroom/book', t: `{G} kirjassa on ${a} sivua. Hän on lukenut ${b} sivua. Kuinka monta sivua on vielä lukematta?` }; } },
  { op: '−', id: 'ulkona', g: (ri) => { const a = ri(17, 24), b = ri(6, 9); return { a, b, u: 'lasta', t: `Luokassa on ${a} lasta. Heistä ${b} on ulkona. Kuinka monta lasta on sisällä?` }; } },
  { op: '−', id: 'pallo', g: (ri) => { const a = ri(15, 30), b = ri(6, 12); return a === 2 * b ? null : { a, b, u: '€', p: 'toys/ball', t: `{L} on ${a} €. Hän ostaa pallon, joka maksaa ${b} €. Paljonko rahaa hänelle jää?` }; } },
  { op: '−', id: 'naru', g: (ri) => { const a = ri(16, 29), b = ri(8, 14); return a - b < 3 || a === 2 * b ? null : { a, b, u: 'hyppyä', t: `{N} hyppää narua ${a} kertaa ja {M} ${b} kertaa. Kuinka monta hyppyä enemmän {N} hyppää?` }; } },
  { op: ':', id: 'lautaset', g: (ri) => { const b = ri(2, 5), k = ri(2, 5); return b === k ? null : { a: b * k, b, u: 'korvapuustia', p: 'oma/korvapuusti', t: `${b * k} korvapuustia jaetaan tasan ${b} lautaselle. Kuinka monta korvapuustia tulee yhdelle lautaselle?` }; } },
  { op: ':', id: 'porkkanat', g: (ri) => { const b = ri(3, 5), k = ri(2, 5); return b === k ? null : { a: b * k, b, u: 'pussia', p: 'vegetables/carrot', t: `{N} pakkaa ${b * k} porkkanaa pusseihin. Yhteen pussiin mahtuu ${b} porkkanaa. Kuinka monta pussia tarvitaan?` }; } },
  { op: ':', id: 'mansikat', g: (ri) => { const b = ri(2, 5), k = ri(3, 5); return b === k ? null : { a: b * k, b, u: 'mansikkaa', p: 'fruits/strawberry', t: `Kulhossa on ${b * k} mansikkaa. Ne jaetaan tasan ${b} lapselle. Kuinka monta mansikkaa yksi lapsi saa?` }; } },
  { op: ':', id: 'ryhmat', g: (ri) => { const b = ri(3, 5), k = ri(2, 5); return b === k ? null : { a: b * k, b, u: 'ryhmää', t: `Liikuntatunnilla on ${b * k} lasta. He menevät ${b} lapsen ryhmiin. Kuinka monta ryhmää tulee?` }; } },
  { op: ':', id: 'kynat', g: (ri) => { const b = ri(2, 5), k = ri(3, 5); return b === k ? null : { a: b * k, b, u: 'kynää', p: 'classroom/pencil', t: `{N} jakaa ${b * k} kynää tasan ${b} purkkiin. Kuinka monta kynää tulee yhteen purkkiin?` }; } },
  { op: ':', id: 'tuolit', g: (ri) => { const b = ri(3, 5), k = ri(2, 5); return b === k ? null : { a: b * k, b, u: 'riviä', t: `{N} laittaa ${b * k} tuolia riveihin. Yhteen riviin tulee ${b} tuolia. Kuinka monta riviä tulee?` }; } },
  { op: ':', id: 'pelikortit', g: (ri) => { const b = ri(2, 4), k = ri(3, 5); return b === k ? null : { a: b * k, b, u: 'korttia', t: `{N} jakaa ${b * k} korttia tasan ${b} pelaajalle. Kuinka monta korttia yksi pelaaja saa?` }; } },
  { op: ':', id: 'jaatelot', g: (ri) => { const b = ri(2, 4), k = ri(3, 5); return b === k ? null : { a: b * k, b, u: 'jäätelöä', t: `Yksi jäätelö maksaa ${b} €. {L} on ${b * k} €. Kuinka monta jäätelöä hän voi ostaa?` }; } },
  { op: ':', id: 'teltat', g: (ri) => { const b = ri(3, 5), k = ri(2, 5); return b === k ? null : { a: b * k, b, u: 'telttaa', t: `Leirille tulee ${b * k} lasta. Yhteen telttaan mahtuu ${b} lasta. Kuinka monta telttaa tarvitaan?` }; } },
  { op: ':', id: 'nauha', g: (ri, pick) => { const b = pick([2, 5, 10]), k = ri(3, 5); return b === k ? null : { a: b * k, b, u: 'palaa', t: `Nauha on ${b * k} cm pitkä. {N} leikkaa sen ${b} cm:n pituisiksi paloiksi. Kuinka monta palaa tulee?` }; } },
];
/** two steps: s1 and s2 = the two calculations */
const KAKSI = [
  { id: 'ehjat', g: (ri) => { const a = ri(3, 5), b = ri(4, 5), c = ri(2, 4), m = a * b; return { u: 'kynää', s: [`[${a}] [·] [${b}] = [${m}]`, `[${m}] [−] [${c}] = [${m - c}]`], k: m - c, t: `Hyllyllä on ${a} rasiaa. Joka rasiassa on ${b} kynää. Kynistä ${c} on rikki. Kuinka monta kynää on ehjiä?` }; } },
  { id: 'jaatelo', g: (ri) => { const a = ri(2, 4), b = ri(3, 4), m = a * b; return { u: '€', s: [`[${a}] [·] [${b}] = [${m}]`, `[20] [−] [${m}] = [${20 - m}]`], k: 20 - m, t: `{N} ostaa ${a} jäätelöä. Yksi jäätelö maksaa ${b} €. Hän maksaa 20 euron setelillä. Paljonko rahaa hän saa takaisin?` }; } },
  { id: 'keitto', g: (ri) => { const a = ri(3, 5), b = ri(3, 5), c = ri(6, 9), m = a * b; return { u: 'lautasta', s: [`[${a}] [·] [${b}] = [${m}]`, `[${m}] [+] [${c}] = [${m + c}]`], k: m + c, t: `Keittiössä on ${a} pinoa lautasia. Joka pinossa on ${b} lautasta. Pöydällä on vielä ${c} lautasta. Kuinka monta lautasta on yhteensä?` }; } },
  { id: 'lukeminen', g: (ri) => { const a = ri(3, 5), b = 5, m = a * b, T = m + ri(6, 12); return { u: 'sivua', s: [`[${a}] [·] [${b}] = [${m}]`, `[${T}] [−] [${m}] = [${T - m}]`], k: T - m, t: `Kirjassa on ${T} sivua. {N} lukee ${a} iltana ${b} sivua illassa. Kuinka monta sivua jää lukematta?` }; } },
  { id: 'helmet', g: (ri) => { const n = ri(3, 5), k = ri(3, 5), a = ri(4, 9), T = n * k, b = T - a; return b < 3 || n === k ? null : { u: 'helmeä', s: [`[${a}] [+] [${b}] = [${T}]`, `[${T}] [:] [${n}] = [${k}]`], k, t: `{L} on ${a} sinistä ja ${b} keltaista helmeä. Hän jakaa helmet tasan ${n} rasiaan. Kuinka monta helmeä tulee yhteen rasiaan?` }; } },
];
module.exports = { TARINAT, KAKSI };

// node textcheck.js <it|es|pt|da> <file or folder> … : words and forms of the wrong country, missing accents, wrong articles, number style. Seconds, no browser. Exit 1 on a finding.
// node textcheck.js --prove : every rule catches its planted fault and leaves the good sentences alone.
// .md .txt .tsv line by line; .js .json only the quoted texts. A line that must hold a forbidden form (a task about it) carries  textcheck-ok  in a comment, or the text goes in --ok="regex".
const fs=require('fs'),path=require('path');
const W=(s)=>new RegExp('(?<![\\p{L}\\p{N}])(?:'+s+')(?![\\p{L}\\p{N}])','iu');
const ALL=[
 ['broken letters',/Ã[\u0080-\u00BF©¨³¡±]|\uFFFD|â€/,'cittÃ©'],
 ['letter and accent as two signs',/[\u0300-\u0302\u0327]/,'cafe\u0301'],
 ['space before a mark',/\p{L} [,;.](?=\s|$)/u,'il gatto , il cane'],
 ['same word twice',/(?<![\p{L}-])(di|il|la|lo|le|gli|che|un|una|della|dello|del|nel|con|per|non|de|el|los|las|que|en|se|os|as|do|da|dos|das|no|na|em|um|uma|para|com|den|det|en|et|og|at|på|til|af|er|som|med) \1(?![\p{L}-])/iu,'della della'],
];
const R={
it:[
 ['accent: perché, poiché, né, sé',W("(?:per|poi|affin|bench|finch|anzi)chè|nè|sè"),'perchè'],
 ['È, not E’',/(?<!\p{L})E['’](?=\s)/u,"E' un gatto"],
 ['un po’, not pò',W("pò"),'un pò di pane'],
 ['qual è without apostrophe',W("qual['’]è"),"qual'è il suono"],
 ['accents left out',W("piu|citta|e cioe|cioe|perche|poiche|puo|lunedi|martedi|mercoledi|giovedi|venerdi|(?<!-)gia|cosi|meta(?= del)|caffe|papà e papa"),'il piu grande'],
 ['no accent: su, qui, qua, fu, sto, so, do',W("sù|quì|quà|fù|stò|sò|dò"),'quì'],
 ['lo/uno/gli before s + consonant, z, gn, ps, x, y',/(?<!\p{L})(?:il|un|dei|del|al|nel|dal|sul|quel|bel|i) (?:s[bcdfgklmnpqrtvz]|z|gn|ps|x)\p{L}+/iu,'il zaino'],
 ['l’ / dell’ before a vowel',/(?<!\p{L})(?:della|nella|alla|dalla|sulla|dello|nello|allo|dallo|sullo) [aeiouàèéìòù]\p{L}+/iu,'della acqua'],
 ['un amico without apostrophe',W("un['’](?:amico|albero|uomo|uovo|orso|elefante|animale|anno|esercizio|insetto|oggetto|esempio|altro|aereo|ombrello|orologio|occhio|orecchio|ago|asino|angolo)"),"un’albero"],
 ['un’ before a feminine word',W("un (?:amica|ape|anatra|arancia|aula|altra|isola|oca|onda|ora|erba|estate|unghia|uva|immagine|idea|attività|insegnante brava|aquila|elica)"),'un ape'],
 ['number style: 2,50 and 1.000',/(?<![\d.])\d+\.\d{1,2} ?(?:€|euro)|€ ?\d+\.\d{1,2}(?!\d)/i,'2.50 €'],
 ['a cross never means wrong; no English words',W("worksheet|flashcards?|sight words?|kids|teacher"),'la flashcard'],
],
es:[
 ['vosotros',/(?<!\p{L})(?:vosotr[oa]s|vuestr[oa]s?|os (?:toca|gusta|parece|damos|doy)|(?!\p{L}*(?:dieci|veinti)séis)\p{L}{2,}(?:áis|éis))(?!\p{L})/iu,'¿Qué veis? Pintáis'],
 ['word of Spain',W("ordenador(?:es)?|zumos?|cog(?:er|e|en|es|ed|emos|ido|iendo)|patatas?|gafas|tartas?|neveras?|(?:el|mi|tu|su|un|del) móvil|enfadad[oa]s?|grifos?|melocot(?:ón|ones)|judías|guisantes?|aparca\\p{L}*|chándal|bañador(?:es)?|pegatinas?|rotulador(?:es)?|bolígrafos?|jerse[iy]s?|cacahuetes?|piscinas?|aseos?|fontaner[oa]s?|billetes? de (?:tren|avión|autobús)|rebec(?:a|as)|magdalenas?|deberes|parchís|cole|profe de cole"),'coge la patata'],
 ['Encierra, not Rodea',W("rode(?:a|e|en|ar|ado|amos)(?= (?:con|la|el|los|las|cada|todos|todas|tu|en|un|una|lo))"),'Rodea la vocal'],
 ['vale as okay',/(?:¡|¿|(?<=[.!?] )|^)vale(?=[,.!?])/iu,'¡Vale!'],
 ['clock: manecillas; cuarto para las',W("agujas? (?:del reloj|larga|corta|grande|pequeña)|menos cuarto|menos (?:cinco|diez|veinte|veinticinco)(?=[.,;?!]|$)"),'las tres menos cuarto'],
 ['ligero, gráficas, transformación',W("livian[oa]s?|gráficos? de barras|(?:con|sin) llevadas?"),'resta con llevadas'],
 ['number style: 2.50 and 1,000',/\$ ?\d+,\d{1,2}(?!\d)|\$ ?\d{1,3}\.\d{3}(?!\d)|(?<![\d,.])\d{1,3},\d{1,2}(?= (?:pesos|m|cm|kg|km|litros))/i,'$2,50'],
 ['pesos, never euros; 911',/€|(?<!\p{L})euros?(?!\p{L})|(?<![\d$.,])112(?=[^\d]*(?:emergencia|ambulancia|llama))|(?:emergencia|llama)[^.\d]{0,25}(?<!\d)112(?!\d)/iu,'cuesta 2 euros'],
 ['question without ¿',/^(?:[^¿?]*)\p{L}\?/u,'Qué ves?'],
 ['exclamation without ¡',/^(?:[^¡!]*\p{L})!/u,'Muy bien!'],
 ['accents left out',W("tambien|despues|aqui|asi|mama|papa(?= y| dice)|arbol(?!es)|lapiz(?!\\p{L})|numero(?!s?\\p{L})|musica|cancion|leccion|dias?(?<=dia|dias)|facil|dificil|publico|miercoles|sabado"),'el numero tres'],
 ['el agua, el águila',W("la (?:agua|águila|aula|hacha|ave|área|alma|hambre)"),'la agua'],
 ['no English words',W("worksheet|flashcards?|sight words?|kids|teacher"),'las flashcards'],
],
pt:[
 ['word of Portugal',W("autocarros?|comboios?|pequeno-almoço|casas? de banho|raparigas?|telemóve(?:l|is)|sumos?|factos?|equipas?|infantários?|rect[ao]s?|camisolas?|frigoríficos?|ecrãs?|desportos?|desportiv[oa]s?|miúd[oa]s|carrinhas?|autoclismo|dezass(?:eis|ete)|dezanove|quotidian[oa]s?|acç(?:ão|ões)|direcç\\p{L}+|óptim[oa]s?|bebé|puré|passadeiras?|peões|agrafador|afia|talho|sanita|giz de cera de cor|registos?|connosco|aquando|húmid[oa]s?|planeament[oa]|golos?|guarda-redes|gir[oa] demais"),'o autocarro'],
 ['um gelado (sorvete)',W("(?:um|o|dois|comer|quero) gelados?"),'quero gelado'],
 ['fazendo, not a fazer',/(?<!\p{L})(?:está|estou|estão|estava|estavam|estamos|ficou|andam?|continuam?) a \p{L}{2,}[aei]r(?!\p{L})/iu,'está a correr'],
 ['econômico, tênis (ô, ê before m, n)',/\p{L}*[óé][mn][aeiou]\p{L}*/iu,'económico'],
 ['tu, teu, vós',W("tu|teu|tua|teus|tuas|contigo|vós|vosso|vossa|tens|podes|fazes|queres|vês|sabes|escreve tu|faz tu"),'tu tens'],
 ['old spelling',W("idéias?|jibóias?|vôos?|enjôos?|lêem|vêem|crêem|pára(?= )|heróic[oa]s?|assembléias?|platéias?|européi[oa]s?|lingüiça|freqüent\\p{L}+|cinqüenta|tranqüil[oa]|pêlos?|pêra|auto-escola|bóia"),'uma idéia'],
 ['no à before a verb or a masculine word',W("à (?:partir|fazer|ler|escrever|jogar|brincar|contar|pé|lápis|cavalo|dois|três|quatro|ele|você|cada|todos|um)"),'à partir de'],
 ['accents left out',W("voce|nao|entao|tambem|ate(?= o| a| \\d)|agua|arvore|numero|silaba|musica|facil|dificil|sabado|mae|irmao|coracao|licao|atencao|cafe|sao(?= )"),'voce'],
 ['number style: R$ 2,50 and 1.000',/R\$ ?\d+\.\d{1,2}(?!\d)|R\$ ?\d{1,3},\d{3}(?!\d)|R\$\d/,'R$ 2.50'],
 ['reais, never euros; 192, 193, 190',/€|(?<!\p{L})euros?(?!\p{L})|(?:ligue|emergência|disque)[^.\d]{0,20}(?<!\d)(?:112|911)(?!\d)/iu,'ligue 112'],
 ['no English words',W("worksheet|flashcards?|sight words?|kids|teacher"),'os flashcards'],
],
da:[
 ['not Danish',/hver to (?:børn|elever)|(?<!\p{L})rækker (?:sig|dig)(?!\p{L})|ringer (?:det|et) tal|Kør butik|hold så mund|(?<!\p{L})musser(?!\p{L})|sejge|[Hh]vad for en/u,'hver to børn'],
 ['aa for å',W("paa|naar|gaar|ogsaa|maa"),'paa bordet'],
 ['Swedish or Norwegian',W("och|är|inte|från|ikke noe|noen|hva|gutt|jente|barnehage|fra om"),'noen'],
 ['number style: 2,50 and 1.000',/\d+\.\d{2} ?kr/,'2.50 kr'],
 ['crowns, never euros; 112',/€|(?<!\p{L})euro(?!\p{L}|kort)|(?:ring|telefon|tlf|nummer)[^.]{0,20}(?<!\d)1813(?!\d)/iu,'ring 1813'],
]};
const GOOD={it:['Lo zaino è sul banco. Qual è il più grande? È l’ape: un’ape e un albero.','Gli gnomi, gli zii e lo psicologo hanno perché sé stessi. Costa 2,50 €, sono 1.000 metri. Un po’ di pane, un’altra idea, un altro amico.','Il sole, il sasso, un sacco, i sassi, nella casa, della A e della E maiuscola.'],
 es:['¿Qué ves en el dibujo? ¡Muy bien! Encierra la vocal y colorea el papá.','Cuesta $2.50 y mide 1,000 m. El agua del lago, las águilas. Vale 5 pesos.','Cinco menos dos son tres. La papa está en la mesa. Son las seis; mi país es México. Letras móviles; las dieciséis tarjetas; de la A a la Z.'],
 pt:['Você está fazendo o número três. O ônibus é econômico. O suco está gelado.','Também há água até as 3 horas. Custa R$ 2,50; são 1.000 metros. Ligue 192.','Armazém, também, alguém; a menina do tênis tem um bebê. Vamos à escola a pé.'],
 da:['Hver gang to børn går på arket, koster det 2,50 kr. Ring 112.']};
if(process.argv[2]==='--prove'){let n=0,bad=0;for(const l in R)for(const [name,re,plant] of [...ALL,...R[l]]){n++;if(!re||!re.test(plant)){bad++;console.log('NOT CAUGHT',l,name,plant)}for(const g of GOOD[l])for(const s of g.split(/(?<=[.!?]) /))if(re&&re.test(s)){bad++;console.log('FALSE ALARM',l,name,'|',s.match(re)[0],'|',s)}}
 console.log(n+' rules, each with a planted fault; '+bad+' problem(s)');process.exit(bad?1:0)}
const loc=process.argv[2],A=process.argv.slice(3),okArg=(A.find(a=>a.startsWith('--ok='))||'').slice(5),OK=okArg?new RegExp(okArg,'iu'):null;if(!R[loc]){console.log('usage: textcheck.js <it|es|pt|da> <file or folder> …');process.exit(2)}
const F=[];const walk=f=>{const s=fs.statSync(f);if(s.isDirectory())for(const x of fs.readdirSync(f))walk(path.join(f,x));else if(/\.(md|txt|tsv|js|json)$/.test(f))F.push(f)};A.filter(a=>!a.startsWith('--')).forEach(walk);
let n=0,texts=0;const seen={};
for(const f of F){const t=fs.readFileSync(f,'utf8');const code=/\.(js|json)$/.test(f);t.split(/\r?\n/).forEach((line,i)=>{if(/textcheck-ok/.test(line))return;
 const parts=code?[...line.matchAll(/(["'`])((?:\\.|(?!\1).)*)\1/g)].map(m=>m[2]).filter(x=>/\p{L}{2,} \p{L}/u.test(x)):[line.replace(/https?:\S+|`[^`]*`/g,'')];
 for(const p of parts)for(const s of p.replace(/\\n/g,' ').split(/(?<=[.!?…»]) +(?=[\p{Lu}¿¡«])/u)){texts++;if(OK&&OK.test(s))continue;for(const [name,re] of [...ALL,...R[loc]]){const m=s.match(re);if(m){n++;(seen[name]=seen[name]||[]).push(path.basename(f)+':'+(i+1)+'  '+m[0].trim().slice(-40)+'  | '+s.trim().slice(0,110))}}}})}
for(const k in seen){console.log('!! '+k+' ('+seen[k].length+')');seen[k].slice(0,process.argv.includes('--all')?1e9:12).forEach(x=>console.log('   '+x))}
console.log(F.length+' files, '+texts+' sentences, '+n+' finding(s)');process.exit(n?1:0);

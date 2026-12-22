# YEAR-ADAPT · fr · Français: GS, CP, CE1, CE2

*2026-12-21. Lists: `frontend/content/units/lists/fr-literacy-k.json`, `-1`, `-2`, `-3`. Programme lines: ML.* = programme-2024-maternelle-langage, F.* = programme-2024-francais-cycle2. Nothing is written to defs. Kinds: existing = published in French; sibling = made native first (section 7); NEEDS = new page (section 6).*

## 1. Counts against the numbers

| Grade | Units | Weeks | Lessons | Existing | Sibling | NEEDS | Number asked |
|---|---|---|---|---|---|---|---|
| GS (grande section, band K) | 13 | 36 | 88 | 29 | 38 | 21 | 77 |
| CP (grade 1) | 14 | 36 | 112 | 34 | 25 | 53 | 78 |
| CE1 (grade 2) | 15 | 36 | 101 | 37 | 41 | 23 | 74 |
| CE2 (grade 3) | 15 | 36 | 98 | 3 | 68 | 27 | 74 |
| CP + CE1 + CE2 | | | 311 | | | | 226 |

Every one of the 258 lines (76 maternelle, 182 cycle 2) stands on at least one lesson. **Rulings proposed: none.** Lines of a social or practical kind (choosing a book, taking part in a debate, learning a text by heart) have a lesson whose page prepares or records the act.

The units of one period run side by side in class (code, comprehension, writing and language every day); the weeks give each unit its share of the period. Two séances a lesson.

Five existing lessons have a single published page and no tool or activity: K-350, K-230, G2-387, G2-343, G3-401. Like the sibling and NEEDS lessons with one page, each gets a hands-on routine in its teacher note (rule P3; draft-defs is then run with --routines, as for the German lists): imagier à deux voix, tri de lettres mobiles, memory scripte et cursive, jeu du portrait, copie sur ardoise.

## 2. Order of the sounds in CP

Taken stage for stage from `scripts/readers/scope.fr.js` (read on 2026-12-21), so a class can read the book of a stage after its lessons. If that file changes, change the CP units with it.

| Period | Reader stages | Lessons |
|---|---|---|
| P1 | 1-3 | a, i, o · u, é · l, r · s, m · f, e · ch, ou · v, j |
| P2 | 4-6 | n, p · t · d · on, om · b · an, am |
| P3 | 7-14 | c, k, qu · g, gu · è, ê, e de elle et mer · oi · eu, œu · b ou d (révision) · z, s, y · in, im, un · ain, ein · au, eau · en, em · ai, ei, h · c, ç · g, ge |
| P4 | 15-18 | er, ez, et · gn · ill · ail, eil, euil, ouil · ien, oin, ph · y, x, w, tion |
| P5 | all books | no new sound: the published pages with free vocabulary (read and do, true or false, cloze, word order, question words), grammar, first texts |

b and d are never taught in one lesson (native review of the readers, 2026-12-21): d comes with stage 5, b after "on, om" in stage 6; the page "b ou d ?" follows in P3, when both are firm.

Silent letters are printed grey as in the readers from the first card on; the lesson on them stands in P3. The programme asks 12 to 15 correspondences by the end of P1: the seven lessons give 15.

Places of the published pages (native review of fr-lit-1, 2026-12-21): a page whose words need the sounds of lesson N stands after lesson N. So the unit "Lire et construire des phrases" is in P5 and the last two sound units come one period earlier (P3, P4); every period keeps its number of lessons (17, 14, 28, 25, 25). In P3 the sentences are read on the new pages (Je lis avec…, Copier sans erreur, Ma voix suit la ponctuation) and G2-638. Read by the teacher, not alone: the consigne of G2-377, the words of G1-293, G1-300, G1-292, K-306, K-348 (P3), the first names of G1-352, G1-371, G1-372.

Spelling: the traditional spelling everywhere (boîte, maîtresse, goûter, s'il vous plaît), never mixed with the rectified one (boite, maitresse), which the 2024 programme prints; both are accepted in a pupil's work.

Other fixed choices: cursive lower case by movement families in GS, on Seyès lines from CP (order of G2-377), capitals in CE1; traditional spelling as on the rest of the French site; grammar terms of the 2024 programme (types: déclarative, interrogative, impérative; forms: négative, exclamative).

## 3. Units in order

### GS (grande section, band K)

#### 1. frk-lit-rentree-ecouter-parler · La rentrée : se présenter, écouter, parler · 6 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:all-about-me-personal#c-est-moi | K-323, K-342 | existing | C'est moi : mon prénom, mon âge, ce que j'aime | ML.M5.9 |
| 2 | K:write-my-name#mon-prenom | K-921 | sibling | Mon prénom : les lettres qui sont à moi | ML.M4.17 |
| 3 | K:greet-ask-and-tell#bonjour-je-m-appelle | K-922 | sibling | Bonjour, je m'appelle… : saluer, demander, répondre | ML.M5.10 |
| 4 | K:talk-rules#regles-de-parole | K-923 | sibling | Nos règles de parole au coin regroupement | ML.M4.11 |
| 5 | K:listening-to-noises#loto-sonore | K-903 | sibling | Loto sonore : quel bruit entends-tu ? | ML.M5.13 · ML.M4.12 |
| 6 | K:voice-that-fits#chuchoter-parler-chanter | K-930 | sibling | Chuchoter, parler, chanter : jouer avec sa voix | ML.M5.12 · ML.M4.12 |

#### 2. frk-lit-geste-graphisme · Le geste d'écriture : bien tenir son crayon, tracer des lignes · 4 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:sit-and-hold-the-pencil#je-m-installe-pour-ecrire | G1-964 | sibling | Je m'installe pour écrire : le dos, la feuille, la pince | ML.M5.28 · ML.M4.27 · ML.M4.28 · ML.M4.29 |
| 2 | K:pre-writing-strokes#lignes-droites-et-obliques | K-422, K-385 | existing | Verticales, horizontales, obliques | ML.M5.28 · ML.M4.29 |
| 3 | K:pre-writing-strokes#lignes-brisees | K-244, K-423 | existing | Lignes brisées : les montagnes en zigzag | ML.M5.28 · ML.M4.28 |
| 4 | K:pre-writing-strokes#vagues-et-ponts | K-245, K-431 | existing | Vagues et ponts, de gauche à droite | ML.M4.31 · ML.M4.28 |

#### 3. frk-lit-syllabes · Jouer avec les mots et les syllabes · 6 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:how-many-words#les-mots-de-la-phrase | K-911 | sibling | Combien de mots dans la phrase ? | ML.M5.31 |
| 2 | K:count-syllables#scander-et-compter | K-233 | existing | Je frappe et je compte les syllabes | ML.M4.14 · ML.M5.31 |
| 3 | K:count-syllables#classer-par-syllabes | K-234 | existing | Une, deux ou trois syllabes : je classe | ML.M4.14 · ML.M5.31 |
| 4 | K:long-and-short-words#mot-long-mot-court | K-904 | sibling | Mot long, mot court : le train et la coccinelle | ML.M5.31 · ML.M4.35 |
| 5 | K:same-syllable#la-meme-syllabe | fr-literacy-1 | NEEDS | La même syllabe au début, la même à la fin | ML.M5.14 |
| 6 | K:syllable-blend-take-away-swap#enlever-ajouter-inverser | K-912 | sibling | J'enlève, j'ajoute, j'inverse une syllabe | ML.M5.14 · ML.M4.15 |

#### 4. frk-lit-mots-categories · Des mots pour parler : catégories, contraires, intrus · 7 lessons, 2 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:word-picture-match#l-imagier-de-la-semaine | K-324, K-347 | existing | L'imagier de la semaine : dire et réemployer les mots | ML.M5.1 · ML.M4.1 |
| 2 | K:category-sort#ranger-par-categorie | K-042, K-235 | existing | Je range les mots par catégorie | ML.M5.2 · ML.M4.2 |
| 3 | K:category-sort#decouper-et-trier | K-240, K-264 | existing | Je découpe, je trie, je justifie | ML.M5.2 · ML.M4.2 |
| 4 | K:category-odd-one-out#chercher-l-intrus | K-043 | existing | Je cherche l'intrus et je dis pourquoi | ML.M5.2 |
| 5 | K:opposites#les-contraires | K-351 | existing | Les contraires en images | ML.M5.2 |
| 6 | K:act-out-verbs#mimer-les-verbes | K-935 | sibling | Marcher, ramper, bondir : je mime les verbes | ML.M5.1 · ML.M5.7 |
| 7 | K:bilingual-cards#un-mot-plusieurs-langues | K-350 | existing | Un mot, plusieurs langues : le jeu de cartes | ML.M4.20 |

#### 5. frk-lit-ecouter-des-histoires · Écouter et comprendre une histoire · 8 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:book-parts#je-decouvre-un-album | K-925 | sibling | Je découvre un album : titre, auteur, illustrateur | ML.M5.22 |
| 2 | K:left-to-right#de-gauche-a-droite | K-917 | sibling | De gauche à droite, de haut en bas | ML.M4.36 |
| 3 | K:story-who-where#qui-ou-quoi | K-742 | sibling | Qui ? Où ? Que se passe-t-il ? | ML.M4.25 · ML.M5.25 |
| 4 | K:story-that-repeats#le-conte-en-randonnee | fr-literacy-2 | NEEDS | Le conte en randonnée : qui arrive ensuite ? | ML.M4.26 |
| 5 | K:story-sequencing#dans-l-ordre | K-379 | existing | Je remets l'histoire dans l'ordre | ML.M5.25 |
| 6 | K:story-sequencing#d-abord-ensuite-enfin | K-381 | existing | D'abord, ensuite, enfin | ML.M5.25 · ML.M5.4 |
| 7 | K:character-feelings#que-ressent-le-personnage | fr-literacy-3 | NEEDS | Que ressent le personnage ? Que veut-il ? | ML.M5.26 · ML.M4.26 |
| 8 | K:story-questions#j-ecoute-et-je-reponds | G1-687 | sibling | J'écoute une histoire et je réponds | ML.M5.25 · ML.M5.13 |

#### 6. frk-lit-comptines-rimes · Comptines, rimes et mots bien prononcés · 7 lessons, 2 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:rhyme-and-beat-in-poems#dire-des-comptines | K-910 | sibling | Dire et frapper des comptines | ML.M4.16 · ML.M4.10 |
| 2 | K:rhyme#ca-rime-ou-pas | K-352 | existing | Ça rime ou pas ? | ML.M5.15 |
| 3 | K:rhyme#relier-les-rimes | K-232 | existing | Je relie les mots qui riment | ML.M5.15 |
| 4 | K:rhyme#memory-des-rimes | K-537 | sibling | Le memory des rimes | ML.M5.15 |
| 5 | K:same-or-different-words#pareil-ou-pas | K-914 | sibling | Poule ou boule ? Pareil ou pas pareil | ML.M5.21 · ML.M4.7 |
| 6 | K:say-close-sounds#consonnes-proches | fr-literacy-4 (f/v, s/z, p/b, t/d, k/g) | NEEDS | Bain ou pain, douche ou touche : des consonnes proches | ML.M4.7 · ML.M5.21 |
| 7 | K:say-close-sounds#s-ch-j-et-br-cr-bl | fr-literacy-4 (ch/s, ch/j, ch/z ; br, cr, bl, pl) | NEEDS | Chou, sou, joue ; bras, blé, plume : je prononce bien | ML.M5.6 · ML.M5.7 |

#### 7. frk-lit-alphabet-trois-ecritures · Les lettres : leur nom, leur son, leurs trois écritures · 7 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:letter-identification#retrouver-une-lettre | K-229, K-327 | existing | Je nomme et je retrouve une lettre | ML.M5.17 · ML.M4.17 |
| 2 | K:letter-case#capitales-et-minuscules | K-222 | existing | Capitales et minuscules | ML.M5.18 · ML.M4.18 |
| 3 | K:letter-case#trois-ecritures | fr-literacy-5 | NEEDS | Capitale, scripte, cursive : trois écritures, un seul mot | ML.M5.18 · ML.M4.18 |
| 4 | K:beginning-sounds#nom-et-son-de-la-lettre | K-317 | existing | Le nom de la lettre, le son de la lettre | ML.M5.20 · ML.M4.19 |
| 5 | K:letter-formation#ecrire-en-capitales | K-258, K-238 | existing | J'écris les lettres capitales dans le bon sens | ML.M4.30 |
| 6 | K:letter-identification#b-d-p-q | G1-726 | sibling | b, d, p, q : la cursive m'aide à ne pas confondre | ML.M5.19 |
| 7 | K:alphabet-order#la-frise-alphabetique | K-309, K-223 | existing | La frise alphabétique : je m'y repère | ML.M5.36 |

#### 8. frk-lit-ecrire-en-cursive · Écrire en cursive : des boucles aux premiers mots · 7 lessons, 4 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:pre-writing-strokes#boucles-et-spirales | K-246, K-424 | existing | Boucles et spirales : préparer la main | ML.M4.31 · ML.M5.28 |
| 2 | K:cursive-letters#les-boucles-e-l | fr-literacy-6 (e, l) | NEEDS | Les lettres à boucles : e et l | ML.M5.30 · ML.M4.31 |
| 3 | K:cursive-letters#les-pointes-i-u-t | fr-literacy-6 (i, u, t) | NEEDS | Les lettres à pointes : i, u, t | ML.M5.30 |
| 4 | K:cursive-letters#les-rondes-c-a-o-d | fr-literacy-6 (c, a, o, d) | NEEDS | Les lettres rondes : c, a, o, d | ML.M5.30 |
| 5 | K:cursive-letters#les-ponts-m-n-p | fr-literacy-6 (m, n, p) | NEEDS | Les lettres à ponts : m, n, p | ML.M5.30 |
| 6 | K:cursive-joins#attacher-deux-lettres | fr-literacy-7 (el, le, il, lu, ou, mi, ma) | NEEDS | J'attache deux lettres sans lever le crayon | ML.M5.29 · ML.M4.28 |
| 7 | K:cursive-joins#mon-prenom-en-cursive | fr-literacy-7 (mon prénom, ami, lune, moto, lilas) | NEEDS | Mon prénom et mes premiers mots en cursive | ML.M5.30 · ML.M5.37 |

#### 9. frk-lit-entendre-les-sons · Entendre les sons dans les mots · 8 lessons, 4 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:beginning-sounds#le-meme-premier-son | K-535 | sibling | Le même son au début ? | ML.M5.16 · ML.M4.13 |
| 2 | K:beginning-sounds#l-ou-r | K-328 | existing | l ou r, t ou d ? J'écoute la différence | ML.M5.16 · ML.M5.21 |
| 3 | K:say-close-sounds#a-ou-an-o-ou-on | fr-literacy-4 (a/an, o/on, é/in) | NEEDS | a ou an, o ou on, é ou in ? | ML.M4.6 · ML.M5.16 |
| 4 | K:digraphs-k#ou-ou-on | K-378 | existing | J'entends [ou] ou j'entends [on] | ML.M4.6 · ML.M5.16 |
| 5 | K:sound-position#je-l-entends-dans-le-mot | K-325 | existing | Je l'entends ou je ne l'entends pas | ML.M5.16 |
| 6 | K:sound-position#debut-milieu-fin | K-326 | existing | Au début, au milieu ou à la fin du mot ? | ML.M5.31 |
| 7 | K:push-the-sounds#fusionner-avec-des-jetons | K-916 | sibling | Des jetons pour les sons : j'assemble, je dis le mot | ML.M5.16 · ML.M4.33 |
| 8 | K:segment-phonemes#un-point-par-son | K-329, K-330 | existing | Un point pour chaque son | ML.M5.31 |

#### 10. frk-lit-dire-raconter · Dire, décrire, raconter : construire ses phrases · 7 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:tell-an-experience#je-raconte | K-927 | sibling | Je raconte ce que j'ai vécu | ML.M5.9 · ML.M5.4 |
| 2 | K:say-what-i-did#avant-pendant-apres | fr-literacy-8 | NEEDS | Ce que je vais faire, ce que je fais, ce que j'ai fait | ML.M4.8 · ML.M4.9 · ML.M5.8 |
| 3 | K:say-when#hier-aujourd-hui-demain | fr-literacy-9 | NEEDS | Hier, aujourd'hui, demain : le verbe change | ML.M5.4 · ML.M4.4 |
| 4 | K:say-who#il-elle-ils-elles | fr-literacy-10 | NEEDS | Il, elle, ils, elles, nous : qui fait quoi ? | ML.M5.3 · ML.M4.3 |
| 5 | K:articles#le-ou-la | K-288, K-348 | existing | Le ou la, un ou une : je parle bien | ML.M5.5 · ML.M4.5 |
| 6 | K:describe-and-say-more#devinettes | K-928 | sibling | Devinettes : je décris, tu trouves | ML.M5.9 · ML.M5.5 |
| 7 | K:make-the-sentence-longer#j-allonge-ma-phrase | K-937 | sibling | J'allonge ma phrase : parce que, pour, quand, qui | ML.M5.5 · ML.M4.5 |

#### 11. frk-lit-contes-et-personnages · Contes et personnages : le loup, l'ogre, la sorcière, le renard · 7 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:tale-characters#portraits-de-personnages | fr-literacy-11 | NEEDS | Le loup, l'ogre, la sorcière, le renard : leurs portraits | ML.M5.24 |
| 2 | K:predict-and-find-clues#que-va-t-il-se-passer | K-940 | sibling | Que va-t-il se passer ? Je fais une hypothèse | ML.M5.11 |
| 3 | K:retell-beginning-middle-end#je-raconte-le-conte | K-941 | sibling | Je raconte le conte : début, milieu, fin | ML.M5.25 · ML.M4.10 |
| 4 | K:characters-in-a-play#theatre-de-marottes | K-944 | sibling | Le théâtre de marottes | ML.M5.12 · ML.M5.26 |
| 5 | K:compare-two-stories#comparer-deux-contes | K-943 | sibling | Deux contes : ce qui est pareil, ce qui change | ML.M5.25 |
| 6 | K:same-tale-two-languages#la-meme-histoire-en-deux-langues | fr-literacy-12 | NEEDS | La même histoire en deux langues | ML.M4.21 |
| 7 | K:story-reminds-me-of#cette-histoire-me-rappelle | K-832 | sibling | Cette histoire me rappelle… | ML.M5.27 |

#### 12. frk-lit-a-quoi-servent-les-ecrits · À quoi servent les écrits ? · 6 lessons, 2 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:print-around-us#les-ecrits-autour-de-nous | K-905 | sibling | Les écrits autour de nous | ML.M4.22 |
| 2 | K:class-tools#les-outils-de-la-classe | fr-literacy-13 | NEEDS | Les outils de la classe : calendrier, étiquettes, frise | ML.M4.24 · ML.M4.37 |
| 3 | K:types-of-texts#album-poesie-documentaire | K-938 | sibling | Album, poésie ou documentaire ? | ML.M5.22 |
| 4 | K:text-layouts#reconnaitre-a-la-mise-en-page | fr-literacy-14 | NEEDS | Lettre, recette, conte : je les reconnais à leur mise en page | ML.M5.23 |
| 5 | K:numbered-steps-how-to#suivre-une-recette | K-947 | sibling | Je suis une recette pas à pas | ML.M5.23 · ML.M4.22 |
| 6 | K:ways-to-send-a-message#a-qui-j-ecris | K-739 | sibling | À qui écrit-on ? Pour dire quoi ? | ML.M4.23 · ML.M5.22 |

#### 13. frk-lit-premiers-ecrits · De la dictée à l'adulte aux premiers mots écrits · 8 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:dictate-a-story#je-dicte-tu-ecris | K-907 | sibling | Je dicte, tu écris : notre texte ne change plus | ML.M4.34 · ML.M4.32 · ML.M5.33 |
| 2 | K:spoken-written-words#un-mot-dit-un-mot-ecrit | K-918 | sibling | Un mot dit, un mot écrit | ML.M5.32 · ML.M4.33 · ML.M5.33 |
| 3 | K:cvc-build#j-ecris-moto-velo | fr-literacy-15 | NEEDS | J'écris moto, vélo, lavabo avec les lettres mobiles | ML.M5.35 · ML.M5.37 · ML.M5.32 |
| 4 | K:spell-first-words#je-memorise-un-mot | K-837 | sibling | Je regarde, je cache, j'écris, je vérifie | ML.M5.34 · ML.M5.37 |
| 5 | K:word-sentence-tracing#copier-en-capitales | K-310, K-315 | existing | Je copie des mots en capitales | ML.M4.30 |
| 6 | K:spaces-between-words#la-phrase-ecrite | G1-730 | sibling | La phrase écrite : majuscule, espaces, point | ML.M5.38 |
| 7 | K:small-moment-draw-write#mon-dessin-et-ma-phrase | K-920 | sibling | Mon dessin et ma phrase, jusqu'au bout | ML.M5.39 |
| 8 | K:choose-a-book-and-read#mon-livre-prefere | K-951 | sibling | Mon livre préféré de l'année | ML.M5.27 · ML.M5.10 |

### CP (grade 1)

#### 1. fr1-lit-bienvenue-au-cp · Bienvenue au CP : écouter, parler, entrer dans l'écrit · 5 lessons, 2 weeks (P1, sept.-oct.; weeks 1-2)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:talk-rules#regles-de-parole | G1-679 | sibling | Écouter, attendre son tour, donner son avis | F.CP.45 |
| 2 | K:spoken-written-words#lettre-mot-phrase | G1-685 | sibling | Une lettre, un mot, une phrase | F.CP.60 |
| 3 | K:vowels-consonants#voyelles-et-consonnes | K-230 | existing | Voyelles et consonnes | F.CP.25 |
| 4 | 1:syllables-split#les-syllabes-du-mot | G1-305 | existing | J'entends et je découpe les syllabes | F.CP.8 |
| 5 | K:story-questions#j-ecoute-une-histoire | G1-687 | sibling | J'écoute une histoire et je retiens l'essentiel | F.CP.41 · F.CP.14 |

#### 2. fr1-lit-premiers-sons · Les premiers sons : a, i, o, u, é, l, r, s, m, f, e, ch, ou, v, j · 11 lessons, 5 weeks (P1, sept.-oct.; weeks 3-7)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:letter-sound-intro#son-a-i-o | fr-literacy-16 + fr-literacy-17 (a, i, o) | NEEDS | Les sons « a », « i », « o » | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 2 | 1:letter-sound-intro#son-u-e-accent | fr-literacy-16 + fr-literacy-17 (u, é) | NEEDS | Les sons « u » et « é » | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 3 | 1:letter-sound-intro#son-l-r | fr-literacy-16 + fr-literacy-17 (l, r) | NEEDS | Les sons « l » et « r » : la, li, ra, ri | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 4 | 1:letter-sound-intro#son-s-m | fr-literacy-16 + fr-literacy-17 (s, m) | NEEDS | Les sons « s » et « m » : si, ami | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 5 | 1:letter-sound-intro#son-f-e | fr-literacy-16 + fr-literacy-17 (f, e) | NEEDS | Le son « f » et la lettre e : le, fil, lune | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 6 | 1:letter-sound-intro#son-ch-ou | fr-literacy-16 + fr-literacy-17 (ch, ou) | NEEDS | Les sons « ch » et « ou » : chou, roue | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 7 | 1:letter-sound-intro#son-v-j | fr-literacy-16 + fr-literacy-17 (v, j) | NEEDS | Les sons « v » et « j » : vélo, joue | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 8 | K:segment-phonemes#une-case-par-son | K-329 | existing | Un son, un jeton : je compte les sons du mot | F.CP.27 |
| 9 | K:sight-words-reading#premiers-mots-outils | fr-literacy-17 (v, j) | NEEDS | Mes premiers mots-outils dans des phrases | F.CP.5 |
| 10 | 1:dictation#dictee-de-syllabes | fr-literacy-18 (dictée de syllabes) | NEEDS | Dictée de syllabes et de petits mots | F.CP.29 · F.CP.27 |
| 11 | K:read-decodable-text#mon-premier-livre | K-628 | sibling | Je lis tout seul mon premier petit livre | F.CP.10 · F.CP.9 |

#### 3. fr1-lit-sons-n-p-t-d-b-on-an · De nouveaux sons : n, p, t, d, b, on, an · 9 lessons, 5 weeks (P2, nov.-déc.; weeks 8-12)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:letter-sound-intro#son-n-p | fr-literacy-16 + fr-literacy-17 (n, p) | NEEDS | Les sons « n » et « p » | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 2 | 1:letter-sound-intro#son-t | fr-literacy-16 + fr-literacy-17 (t) | NEEDS | Le son « t » | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 3 | 1:letter-sound-intro#son-d | fr-literacy-16 + fr-literacy-17 (d) | NEEDS | Le son « d » | F.CP.1 · F.CP.4 · F.CP.25 · F.CP.8 · F.CP.27 |
| 4 | 1:letter-sound-intro#son-on | fr-literacy-16 + fr-literacy-17 (on, om) | NEEDS | Le son « on » : on, om | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 5 | 1:letter-sound-intro#son-b | fr-literacy-16 + fr-literacy-17 (b) | NEEDS | Le son « b » | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 |
| 6 | 1:letter-sound-intro#son-an | fr-literacy-16 + fr-literacy-17 (an, am) | NEEDS | Le son « an » : an, am | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 7 | K:sight-words-reading#des-mots-outils-dans-un-texte | fr-literacy-17 (an, am) | NEEDS | Le mot du jour : des mots-outils dans un petit texte | F.CP.5 |
| 8 | K:read-decodable-text#je-lis-une-petite-histoire | fr-literacy-17 (b) | NEEDS | Je lis tout seul une petite histoire | F.CP.10 · F.CP.9 |
| 9 | K:read-decodable-text#un-livre-dechiffrable | K-628 | sibling | Je lis un petit livre et je le raconte | F.CP.10 · F.CP.9 |

#### 4. fr1-lit-cursive-et-copie · Écrire en cursive et copier · 5 lessons, 4 weeks (P2, nov.-déc.; weeks 10-13)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:cursive-writing#minuscules-cursives | G2-377 | existing | Les minuscules cursives sur les lignes Seyès | F.CP.25 |
| 2 | 2:cursive-writing#lettres-attachees-on-ou-ch | fr-literacy-16 (on, om) | NEEDS | J'écris les lettres attachées : on, ou, ch | F.CP.26 · F.CP.25 |
| 3 | 1:copy-words-and-sentences#copier-des-mots | fr-literacy-19 (des mots) | NEEDS | Copier un mot : je lis, je retiens, je cache, j'écris | F.CP.30 · F.CP.32 · F.CP.33 |
| 4 | 1:copy-words-and-sentences#copier-une-phrase | fr-literacy-19 (une phrase) | NEEDS | Copier une phrase par groupes de mots | F.CP.31 · F.CP.32 · F.CP.33 |
| 5 | K:spaces-between-words#l-espace-entre-les-mots | G1-730 | sibling | Un espace entre les mots | F.CP.60 |

#### 5. fr1-lit-sons-c-g-e-oi-eu-z · Encore des sons : c, qu, g, è, oi, eu, z · 10 lessons, 5 weeks (P3, janv.-févr.; weeks 13-17)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:letter-sound-intro#son-k | fr-literacy-16 + fr-literacy-17 (c, k, qu) | NEEDS | Le son « k » : c, k, qu | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 2 | 1:letter-sound-intro#son-g | fr-literacy-16 + fr-literacy-17 (g, gu) | NEEDS | Le son « g » : g, gu | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 3 | 1:letter-sound-intro#son-e-ouvert | fr-literacy-16 + fr-literacy-17 (è, ê, e de elle et mer) | NEEDS | Le son « è » : è, ê et le e de elle et de mer | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 4 | 1:letter-sound-intro#son-oi | fr-literacy-16 + fr-literacy-17 (oi) | NEEDS | Le son « oi » | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 5 | 1:letter-sound-intro#son-eu | fr-literacy-16 + fr-literacy-17 (eu, œu) | NEEDS | Le son « eu » : eu, œu | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 6 | 1:letter-sound-intro#son-b-ou-d | fr-literacy-16 + fr-literacy-17 (b ou d) | NEEDS | b ou d ? Je ne les confonds plus | F.CP.1 · F.CP.3 · F.CP.25 · F.CP.27 |
| 7 | 1:letter-sound-intro#son-z | fr-literacy-16 + fr-literacy-17 (z, s, y) | NEEDS | z et s entre deux voyelles : zoo, rose ; y : stylo | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 8 | 1:silent-final-letters#lettres-finales-muettes | fr-literacy-23 | NEEDS | chat, chaton : la lettre que je n'entends pas | F.CP.4 · F.CP.59 · F.CP.28 |
| 9 | 2:sentence-types#point-question-exclamation | G2-638 | sibling | Point, point d'interrogation, point d'exclamation | F.CP.62 · F.CP.12 |
| 10 | 1:read-with-punctuation#lire-la-ponctuation | fr-literacy-20 | NEEDS | Ma voix suit la ponctuation | F.CP.12 · F.CP.13 |

#### 6. fr1-lit-sons-in-au-en-ai-c-g-doux · Un son, plusieurs écritures : in, ain, au, eau, en, ai, ç, ge · 12 lessons, 5 weeks (P3, janv.-févr.; weeks 18-22)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:letter-sound-intro#son-in | fr-literacy-16 + fr-literacy-17 (in, im, un) | NEEDS | Le son « in » : in, im ; un | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 2 | 1:letter-sound-intro#son-ain-ein | fr-literacy-16 + fr-literacy-17 (ain, ein) | NEEDS | Encore « in » : ain, ein | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 3 | 1:letter-sound-intro#son-o-au-eau | fr-literacy-16 + fr-literacy-17 (au, eau) | NEEDS | Le son « o » : au, eau | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 4 | 1:letter-sound-intro#son-en-em | fr-literacy-16 + fr-literacy-17 (en, em) | NEEDS | Encore « an » : en, em | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 5 | 1:letter-sound-intro#son-ai-ei | fr-literacy-16 + fr-literacy-17 (ai, ei, h) | NEEDS | Le son « è » : ai, ei ; la lettre h | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 6 | 1:word-families-syllable-reading#lire-le-tableau-de-syllabes | G1-330, G1-306, G1-332 | existing | Je lis le tableau de syllabes | F.CP.2 · F.CP.8 |
| 7 | 1:letter-sound-intro#c-doux | fr-literacy-16 + fr-literacy-17 (c, ç) | NEEDS | c qui fait « s » et ç | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 8 | 1:letter-sound-intro#g-doux | fr-literacy-16 + fr-literacy-17 (g, ge) | NEEDS | g qui fait « j » et ge | F.CP.3 · F.CP.58 · F.CP.25 · F.CP.8 · F.CP.27 |
| 9 | 1:letters-that-change-sound#s-c-g-selon-la-lettre | fr-literacy-21 | NEEDS | s, c, g : je regarde les lettres d'à côté | F.CP.58 |
| 10 | 1:word-families-syllable-reading#syllabes-a-deux-consonnes | G1-333, G1-331 | existing | bra, cra, dra : deux consonnes qui se suivent | F.CP.2 · F.CP.8 |
| 11 | 1:accents#les-accents | fr-literacy-24 | NEEDS | Accent aigu, accent grave, accent circonflexe | F.CP.57 |
| 12 | 2:cursive-writing#attacher-les-lettres | G2-385, G2-386 | existing | J'attache les lettres : ou, on, ch, br | F.CP.26 |

#### 7. fr1-lit-nom-determinant-accords · Le nom et ses compagnons : masculin, féminin, singulier, pluriel · 7 lessons, 5 weeks (P3, janv.-févr.; weeks 18-22)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:word-classes#nom-ou-verbe | G1-293, G1-300 | existing | Nom, verbe ou adjectif ? | F.CP.64 · F.CP.50 |
| 2 | 1:articles#un-ou-une | G1-292 | existing | Masculin ou féminin : un ou une ? | F.CP.65 |
| 3 | K:articles#le-la-les-determinants | K-306, K-348 | existing | Le, la, un, une : les petits mots devant le nom | F.CP.64 · F.CP.61 |
| 4 | K:singular-plural#singulier-pluriel | K-287, K-314 | existing | Un chat, des chats : le s du pluriel | F.CP.66 |
| 5 | K:singular-plural#du-pluriel-au-singulier | K-313, K-316 | existing | Des fleurs, une fleur : retour au singulier | F.CP.66 |
| 6 | 1:agreement-chain#la-chaine-d-accords | fr-literacy-22 | NEEDS | Un petit chat, une petite souris, les petits chats | F.CP.67 · F.CP.61 |
| 7 | 1:pronouns#je-tu-il-elle | G1-352 | existing | Il, elle, ils, elles : les pronoms personnels | F.CP.64 |

#### 8. fr1-lit-sons-er-gn-ill-ail-ien · Les derniers sons : er, gn, ill, ail, ien, oin, ph, tion · 12 lessons, 5 weeks (P4, mars-avril; weeks 23-27)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:letter-sound-intro#son-er-ez-et | fr-literacy-16 + fr-literacy-17 (er, ez, et) | NEEDS | À la fin du mot : er, ez, et | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 2 | 1:letter-sound-intro#son-gn | fr-literacy-16 + fr-literacy-17 (gn) | NEEDS | Le son « gn » | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 3 | 1:letter-sound-intro#son-ill | fr-literacy-16 + fr-literacy-17 (ill) | NEEDS | ill : fille, bille, papillon | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 4 | 1:letter-sound-intro#son-ail-eil-euil | fr-literacy-16 + fr-literacy-17 (ail, eil, euil, ouil) | NEEDS | ail, eil, euil, ouil : portail, soleil, écureuil, grenouille | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 5 | 1:letter-sound-intro#son-ien-oin-ph | fr-literacy-16 + fr-literacy-17 (ien, oin, ph) | NEEDS | ien, oin, ph : chien, foin, phare | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 6 | 1:letter-sound-intro#y-x-w-tion | fr-literacy-16 + fr-literacy-17 (y, x, w, tion) | NEEDS | y, x, w, tion : crayon, taxi, kiwi, addition | F.CP.3 · F.CP.25 · F.CP.8 · F.CP.27 |
| 7 | K:segment-phonemes#un-son-plusieurs-lettres | K-318 | existing | Une case pour chaque son, parfois deux lettres | F.CP.27 |
| 8 | K:cvc-build#construire-le-mot | K-231, K-224 | existing | Je construis le mot, je complète le mot | F.CP.27 |
| 9 | 1:digraphs#ou-on-oi | G1-380, G1-392 | existing | ou, on ou oi ? | F.CP.3 |
| 10 | 1:syllables-split#mots-longs | G1-327, G1-326, G1-324 | existing | Je lis les mots longs, syllabe par syllabe | F.CP.2 · F.CP.8 · F.CP.27 |
| 11 | 1:repeated-reading#lire-de-plus-en-plus-vite | G1-786 | sibling | Trois lectures : je lis mieux, je lis plus vite | F.CP.6 · F.CP.7 · F.CP.11 |
| 12 | 1:dictation#dictee-de-mots | fr-literacy-18 (dictée de mots avec une lettre muette, puis une phrase) | NEEDS | Dictée de mots et d'une phrase | F.CP.28 · F.CP.29 · F.CP.56 |

#### 9. fr1-lit-comprendre-des-histoires · Comprendre une histoire lue ou entendue · 7 lessons, 5 weeks (P4, mars-avril; weeks 23-27)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:story-sequencing#que-se-passe-t-il-ensuite | G1-400, G1-402 | existing | Que se passe-t-il ensuite ? | F.CP.14 |
| 2 | 1:characters-setting-events#les-personnages | G1-734 | sibling | Les personnages : le rusé, le peureux, le courageux | F.CP.21 |
| 3 | 1:pronouns#qui-est-il | G1-371, G1-372 | existing | Il, elle, le renard : de qui parle-t-on ? | F.CP.16 · F.CP.64 |
| 4 | 1:clues-and-smart-guesses#lire-entre-les-lignes | G1-887 | sibling | Le texte ne le dit pas, mais je peux le deviner | F.CP.17 |
| 5 | 1:story-key-details#je-retourne-au-texte | G1-739 | sibling | Je lis dix lignes et je prouve ma réponse | F.CP.19 · F.CP.18 |
| 6 | 1:fix-up-strategies#un-mot-inconnu | G1-747 | sibling | Un mot que je ne connais pas : que faire ? | F.CP.15 |
| 7 | 1:connections-and-comments#je-pense-a-un-autre-livre | G1-886 | sibling | Cette histoire me fait penser à… | F.CP.23 |

#### 10. fr1-lit-vocabulaire · Des mots en familles, des mots contraires, des mots à deux sens · 8 lessons, 4 weeks (P4, mars-avril; weeks 28-31)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:words-by-category#ranger-et-justifier | G2-651 | sibling | Je range les mots et j'explique mon tri | F.CP.51 · F.CP.53 |
| 2 | 1:root-words#familles-de-mots | G1-397 | existing | Dent, dentiste, dentifrice : une famille de mots | F.CP.50 · F.CP.59 |
| 3 | 1:opposites#les-contraires | G1-307, G1-335 | existing | Les contraires | F.CP.52 |
| 4 | 1:synonyms#les-synonymes | G1-395 | existing | Deux mots pour dire la même chose | F.CP.52 |
| 5 | 1:shades-of-meaning#du-plus-faible-au-plus-fort | G1-396 | existing | Tiède, chaud, brûlant : je choisis le mot juste | F.CP.54 · F.CP.47 |
| 6 | 1:alphabetical-order#ordre-alphabetique | G1-262, G1-264 | existing | L'ordre alphabétique pour chercher dans le dictionnaire | F.CP.49 |
| 7 | K:two-meanings#mots-a-deux-sens | G2-652 | sibling | La souris, la glace : un mot, deux sens | F.CP.48 |
| 8 | 1:tu-or-vous#tu-ou-vous | fr-literacy-25 | NEEDS | Salut ou bonjour ? Tu ou vous ? | F.CP.46 · F.CP.55 |

#### 11. fr1-lit-lire-des-phrases · Lire et construire des phrases · 9 lessons, 5 weeks (P5, mai-juil.; weeks 28-32)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:word-sentence-tracing#le-mot-du-jour | K-388, K-391 | existing | Les mots-outils de l'année : je les lis, je les écris | F.CP.5 · F.CP.56 |
| 2 | K:sight-words-reading#les-petits-mots-d-un-coup-d-oeil | K-392, K-389 | existing | Les petits mots, d'un coup d'œil | F.CP.5 |
| 3 | 1:read-and-follow#lis-et-colorie | G1-251, G1-338 | existing | Je lis la phrase et je fais ce qu'elle dit | F.CP.2 · F.CP.19 |
| 4 | 1:read-and-follow#vrai-ou-faux | G1-341, G1-308 | existing | Vrai ou faux ? Je relis pour vérifier | F.CP.18 · F.CP.2 |
| 5 | 1:cloze#phrases-a-trous | G1-350, G1-368 | existing | Le mot qui manque | F.CP.2 |
| 6 | 1:unscramble-sentence#phrases-melangees | G1-282, G1-249 | existing | Je remets la phrase dans l'ordre | F.CP.60 · F.CP.35 |
| 7 | 1:question-words#qui-que-ou | G1-353, G1-373 | existing | Qui ? Que ? Où ? Je comprends la question | F.CP.62 |
| 8 | 2:read-cursive#lire-la-cursive | G2-387 | existing | Je lis un mot écrit en cursive | F.CP.25 |
| 9 | 1:spell-picture-words#dictee-muette | G1-258, G1-301 | existing | Dictée muette : j'écris le nom de l'image | F.CP.27 · F.CP.56 |

#### 12. fr1-lit-verbe-et-phrase · Le verbe et la phrase : être, avoir, ne… pas · 5 lessons, 3 weeks (P5, mai-juil.; weeks 32-34)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:who-does-the-action#qui-fait-quoi | fr-literacy-26 (le sujet et le verbe) | NEEDS | Qui fait quoi ? Le chat dort, les chats dorment | F.CP.68 · F.CP.61 |
| 2 | 1:who-does-the-action#le-verbe-change | fr-literacy-26 (hier, aujourd'hui, demain) | NEEDS | Hier, aujourd'hui, demain : le verbe change | F.CP.68 · F.CP.69 |
| 3 | 1:to-be-and-to-have#etre-au-present | fr-literacy-27 (être) | NEEDS | Le verbe être au présent | F.CP.70 · F.CP.69 |
| 4 | 1:to-be-and-to-have#avoir-au-present | fr-literacy-27 (avoir) | NEEDS | Le verbe avoir au présent | F.CP.70 · F.CP.69 |
| 5 | 1:negative-sentences#ne-pas-et-exclamation | fr-literacy-28 | NEEDS | Il pleut. Il ne pleut pas. Quelle pluie ! | F.CP.63 |

#### 13. fr1-lit-ecrire-ses-textes · Écrire ses premiers textes · 7 lessons, 4 weeks (P5, mai-juil.; weeks 33-36)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:write-a-sentence#une-phrase-pour-une-image | G1-708 | sibling | J'écris une phrase pour l'image | F.CP.35 · F.CP.36 |
| 2 | 1:write-about-myself#j-ecris-sur-moi | G1-740, K-342 | sibling | J'écris sur moi : je m'appelle, j'aime, je sais | F.CP.36 · F.CP.38 |
| 3 | K:all-about-me-personal#je-sais-faire | K-345 | existing | Ce que je sais faire, ce que je veux apprendre | F.CP.42 |
| 4 | 1:list-and-note#une-liste-un-mot | G1-741 | sibling | Une liste, un petit mot pour la maison | F.CP.36 · F.CP.34 |
| 5 | 1:write-in-the-style-of#a-la-facon-de | fr-literacy-29 | NEEDS | J'écris à la façon de… : une ritournelle de plus | F.CP.37 |
| 6 | 1:story-writing#mon-histoire-en-trois-images | G1-750 | sibling | Mon histoire en trois images | F.CP.38 · F.CP.39 |
| 7 | 1:revise-and-edit-checklist#je-relis-j-ameliore | G1-742 | sibling | Je relis, je corrige, j'améliore | F.CP.40 · F.CP.39 |

#### 14. fr1-lit-livres-poesie-parole · Livres, poésies et prise de parole · 5 lessons, 2 weeks (P5, mai-juil.; weeks 35-36)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:recite-poem#reciter-une-poesie | G1-692 | sibling | Je récite une poésie | F.CP.44 · F.CP.13 |
| 2 | 1:show-and-tell#quoi-de-neuf | G1-737 | sibling | Quoi de neuf ? Je présente un objet | F.CP.42 · F.CP.44 |
| 3 | 2:listen-and-comment#je-m-ecoute-je-progresse | G2-731 | sibling | Je m'écoute, je reformule, je progresse | F.CP.43 |
| 4 | 2:library-visit#a-la-bibliotheque | G2-663 | sibling | À la bibliothèque : je choisis mon livre | F.CP.24 · F.CP.22 |
| 5 | 2:reading-journal#mon-carnet-de-lecteur | G2-665 | sibling | Mon carnet de lecteur : les livres de l'année | F.CP.20 · F.CP.22 |

### CE1 (grade 2)

#### 1. fr2-lit-reviser-les-sons · Bien lire et bien écrire : un son, plusieurs écritures · 8 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:digraphs#le-son-ou-dans-les-phrases | G2-372 | existing | Je retrouve le son [ou] dans les phrases | F.CE1.1 |
| 2 | 2:one-sound-several-spellings#e-ferme-e-ouvert | fr-literacy-30 ([é] et [è]) | NEEDS | [é] ou [è] : é, er, ez ; è, ê, ai, ei, et | F.CE1.2 · F.CE1.3 · F.CE1.50 |
| 3 | 2:one-sound-several-spellings#o-et-in | fr-literacy-30 ([o] et [in]) | NEEDS | [o] et [in] : au, eau ; ain, ein, im | F.CE1.2 · F.CE1.3 |
| 4 | 2:one-sound-several-spellings#ail-eil-euil | fr-literacy-30 (ail, eil, euil, ouil) | NEEDS | ail ou aille, eil ou eille ? | F.CE1.2 · F.CE1.3 |
| 5 | 2:spelling-rules#m-devant-m-b-p | G2-315, G2-324 | existing | m devant m, b, p | F.CE1.49 · F.CE1.2 |
| 6 | 2:spelling-rules#s-ou-ss | G2-326, G2-325 | existing | Poison ou poisson : s ou ss ? | F.CE1.51 |
| 7 | 2:spelling-rules#c-cedille-g-ge-gu | fr-literacy-31 | NEEDS | c ou ç, g, ge ou gu ? | F.CE1.51 |
| 8 | 2:dictation#dictee-preparee-de-mots | fr-literacy-32 (dictée de mots) | NEEDS | Ma première dictée préparée | F.CE1.21 · F.CE1.49 |

#### 2. fr2-lit-phrase-et-ponctuation · La phrase : ponctuation, types et formes · 6 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:sentence-boundaries#majuscule-et-point | G2-274, G2-307 | existing | Où commence la phrase ? Où finit-elle ? | F.CE1.53 · F.CE1.54 |
| 2 | 2:sentence-boundaries#le-bon-signe-a-la-fin | G2-282, G2-311 | existing | Le bon signe à la fin | F.CE1.54 |
| 3 | 2:sentence-types#les-trois-types-de-phrases | G2-638 | sibling | Je raconte, je demande, j'ordonne : les types de phrases | F.CE1.54 |
| 4 | 2:question-words#ecrire-une-question | G2-356, G2-357 | existing | J'écris une question | F.CE1.54 |
| 5 | 2:negative-exclamative#forme-negative-et-exclamative | fr-literacy-33 | NEEDS | Forme négative, forme exclamative | F.CE1.55 |
| 6 | 1:unscramble-sentence#reconstruire-une-phrase | G1-283, G1-302 | existing | Je reconstruis la phrase et je change des mots | F.CE1.28 · F.CE1.53 |

#### 3. fr2-lit-lire-et-comprendre-des-recits · Lire et comprendre un récit · 7 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:predict-and-check#je-devine-je-verifie | G2-711 | sibling | Je devine, je lis, je vérifie | F.CE1.8 |
| 2 | 2:read-and-answer#lecture-et-questions | G2-254, G2-270 | existing | Je lis l'histoire et je réponds | F.CE1.8 · F.CE1.13 |
| 3 | 2:pronouns#de-qui-parle-t-on | G2-353, G2-355 | existing | Il, elle, ce coquin : de qui parle-t-on ? | F.CE1.10 |
| 4 | 2:questions-on-and-between-lines#ecrit-ou-a-deviner | G2-714 | sibling | C'est écrit ou c'est à deviner ? | F.CE1.11 |
| 5 | 3:check-statements-against-text#je-prouve-ma-reponse | G3-465 | sibling | Vrai, faux, on ne sait pas : je prouve ma réponse | F.CE1.12 |
| 6 | 2:hard-words-detective#un-mot-difficile | G2-712 | sibling | J'enquête sur un mot difficile | F.CE1.9 |
| 7 | 2:cloze-context#texte-a-trous | G2-350 | existing | Je complète l'histoire | F.CE1.8 · F.CE1.47 |

#### 4. fr2-lit-classes-de-mots · Les classes de mots · 7 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:word-classes#nom-verbe-adjectif | G2-275, G2-285 | existing | Nom, verbe ou adjectif ? | F.CE1.56 |
| 2 | 2:capitals-special-names#nom-commun-nom-propre | G2-726 | sibling | Nom commun, nom propre : la ville, Marseille | F.CE1.56 |
| 3 | 2:articles-definite-indefinite#les-determinants | G2-639 | sibling | Le, un, mon, ce, trois : les déterminants | F.CE1.56 · F.CE1.57 |
| 4 | 2:pronouns#son-sa-leur | G2-354 | existing | Son, sa ou leur ? | F.CE1.56 |
| 5 | 2:describe-precisely-with-adjectives#l-adjectif-precise | G2-983 | sibling | L'adjectif précise : un petit chat noir | F.CE1.57 · F.CE1.48 |
| 6 | 1:pronouns#pronoms-personnels-sujets | G1-371, G1-352 | existing | Je, tu, il, nous, vous, elles | F.CE1.56 · F.CE1.10 |
| 7 | 2:word-classes#je-classe-tous-les-mots | G2-286, G2-287 | existing | Je classe tous les mots de la phrase | F.CE1.56 |

#### 5. fr2-lit-verbe-au-present · Le verbe au présent : être, avoir, les verbes en -er · 7 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:verb-forms#trouver-le-verbe-et-l-infinitif | G2-338 | existing | Je trouve le verbe et son infinitif | F.CE1.59 |
| 2 | 2:verb-stem-ending#radical-et-terminaison | fr-literacy-34 | NEEDS | chant-e, chant-ons : radical et terminaison | F.CE1.59 |
| 3 | 2:verb-forms#present-des-verbes-en-er | G2-317, G2-334 | existing | Le présent des verbes en -er | F.CE1.60 |
| 4 | 2:verb-forms#etre-et-avoir-au-present | G2-336 | existing | Être et avoir au présent | F.CE1.60 |
| 5 | 2:verb-forms#la-bonne-terminaison | G2-337, G2-335 | existing | Je choisis la bonne terminaison dans la phrase | F.CE1.60 · F.CE1.58 |
| 6 | 3:subject#groupe-sujet-et-verbe | G3-661 | sibling | Qui est-ce qui ? Le groupe sujet et le verbe | F.CE1.53 · F.CE1.58 |
| 7 | 3:subject-verb-agreement#l-accord-du-verbe | fr-literacy-35 | NEEDS | Le chien aboie, les chiens aboient : le -nt du pluriel | F.CE1.22 · F.CE1.58 |

#### 6. fr2-lit-cursive-et-copie · Majuscules cursives et copie · 4 lessons, 1 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:cursive-writing#majuscules-cursives | G2-384 | existing | Les majuscules cursives par familles de gestes | F.CE1.20 · F.CE1.19 |
| 2 | 2:cursive-writing#de-la-scripte-a-la-cursive | G2-386, G2-377 | existing | De la scripte à la cursive | F.CE1.18 · F.CE1.19 |
| 3 | 2:copy-correctly#copier-par-groupes-de-mots | G2-642 | sibling | Copier par groupes de mots, sans erreur | F.CE1.24 · F.CE1.25 |
| 4 | 2:fair-copy#recopier-un-texte | G2-919 | sibling | Recopier un texte de dix lignes, bien présenté | F.CE1.26 · F.CE1.27 · F.CE1.23 |

#### 7. fr2-lit-accords-groupe-nominal · Le groupe nominal et ses accords · 7 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:noun-group-agreement#le-feminin | fr-literacy-36 (féminin) | NEEDS | Un voisin bavard, une voisine bavarde : le féminin | F.CE1.22 · F.CE1.57 |
| 2 | 2:noun-group-agreement#le-pluriel | fr-literacy-36 (pluriel) | NEEDS | Des ballons rouges : le s du pluriel partout | F.CE1.22 · F.CE1.57 |
| 3 | 2:spelling-rules#pluriel-en-x | G2-328, G2-327 | existing | Un bateau, des bateaux : le pluriel en -x | F.CE1.22 · F.CE1.49 |
| 4 | 2:plural-nouns#le-pluriel-dans-la-phrase | G2-349 | existing | J'écris les noms au pluriel dans la phrase | F.CE1.22 |
| 5 | 2:noun-group-agreement#la-chaine-d-accords | fr-literacy-36 (chaîne complète) | NEEDS | La chaîne d'accords : une fleur bleue, des fleurs bleues | F.CE1.57 · F.CE1.22 |
| 6 | 2:lengthen-to-spell#la-lettre-muette-a-la-fin | G2-643 | sibling | grand, grande : je trouve la lettre muette | F.CE1.52 |
| 7 | 2:dictation#dictee-de-phrases | fr-literacy-32 (dictée de phrases avec accords) | NEEDS | Dictée : j'accorde et j'explique mes accords | F.CE1.21 · F.CE1.22 |

#### 8. fr2-lit-familles-prefixes-suffixes · Familles de mots, préfixes et suffixes · 6 lessons, 2 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:root-words#le-radical-commun | G2-375, G2-359 | existing | Terre, terrain, terrasse : le radical commun | F.CE1.41 · F.CE1.46 |
| 2 | 2:compound-words#mot-simple-ou-mot-construit | G2-330, G2-332 | existing | Mot simple ou mot construit ? | F.CE1.41 · F.CE1.46 |
| 3 | 2:compound-words#les-suffixes | G2-316 | existing | Fleur, fleuriste : le suffixe fait un nouveau mot | F.CE1.46 |
| 4 | 2:prefixes#le-prefixe-du-contraire | G2-320 | existing | Possible, impossible : le préfixe du contraire | F.CE1.46 · F.CE1.41 |
| 5 | 2:prefixes#re-pre-sur | G2-376 | existing | Relire, prévoir, surcharger : le sens du préfixe | F.CE1.41 |
| 6 | 2:practise-learning-words#apprendre-ses-mots | G2-920 | sibling | J'apprends mes mots de la semaine | F.CE1.49 |

#### 9. fr2-lit-ecrire-a-partir-d-images · Écrire à partir d'images · 6 lessons, 2 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:describe-a-picture#trois-phrases-pour-une-image | G2-278, G2-299 | existing | Trois phrases pour une image | F.CE1.29 · F.CE1.28 |
| 2 | 2:describe-a-picture#a-toi-d-ecrire | G2-300 | existing | À toi d'écrire : la scène en détail | F.CE1.29 · F.CE1.47 |
| 3 | 2:retell-with-starters#d-abord-ensuite-enfin | G2-378 | existing | D'abord, ensuite, soudain, enfin : je relie mes phrases | F.CE1.30 |
| 4 | 1:joining-words#et-mais-parce-que | G1-594 | sibling | Et, mais, parce que : je relie deux idées | F.CE1.30 |
| 5 | 2:describe-a-character#le-portrait | G2-734 | sibling | Le portrait d'un personnage | F.CE1.29 · F.CE1.48 |
| 6 | 2:rewrite-with-a-constraint#reecrire-avec-une-contrainte | fr-literacy-37 | NEEDS | Je réécris le texte : elle au lieu de il | F.CE1.31 |

#### 10. fr2-lit-futur-et-imparfait · Hier, demain : l'imparfait et le futur · 7 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:past-tense-verbs#passe-present-futur | G3-261 | sibling | Passé, présent ou futur ? | F.CE1.58 · F.CE1.35 |
| 2 | 2:verb-tenses#imparfait-verbes-en-er | fr-literacy-38 (imparfait des verbes en -er) | NEEDS | L'imparfait des verbes en -er : je jouais | F.CE1.60 |
| 3 | 2:verb-tenses#imparfait-etre-avoir | fr-literacy-38 (imparfait de être et avoir) | NEEDS | J'étais, j'avais : être et avoir à l'imparfait | F.CE1.60 |
| 4 | 2:verb-tenses#futur-verbes-en-er | fr-literacy-38 (futur des verbes en -er) | NEEDS | Le futur des verbes en -er : je jouerai | F.CE1.60 |
| 5 | 2:verb-tenses#futur-etre-avoir | fr-literacy-38 (futur de être et avoir) | NEEDS | Je serai, j'aurai : être et avoir au futur | F.CE1.60 |
| 6 | 2:change-the-tense#changer-le-temps | fr-literacy-39 | NEEDS | Je change le temps de la phrase | F.CE1.58 · F.CE1.60 |
| 7 | 2:tell-an-event-orally#raconter-hier-et-demain | G2-728 | sibling | Je raconte hier, je raconte demain | F.CE1.35 |

#### 11. fr2-lit-lire-un-documentaire · Lire un documentaire et suivre un mode d'emploi · 7 lessons, 2 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:story-or-information#histoire-ou-documentaire | G2-887 | sibling | Histoire ou documentaire ? | F.CE1.15 |
| 2 | 2:text-features#titres-et-images | G2-660 | sibling | Les titres et les images m'aident à comprendre | F.CE1.13 · F.CE1.15 |
| 3 | 2:animal-fact-file#la-fiche-d-identite | G2-339, G2-340 | existing | La fiche d'identité d'un animal | F.CE1.13 |
| 4 | 2:mystery-animal#qui-suis-je | G2-343 | existing | Qui suis-je ? L'animal mystère | F.CE1.12 · F.CE1.11 |
| 5 | 2:compare-two-animals#comparer-deux-animaux | G2-342 | existing | Je compare deux animaux | F.CE1.12 |
| 6 | 2:steps-in-order#suivre-un-mode-d-emploi | G2-740 | sibling | Je lis et je suis un mode d'emploi | F.CE1.13 · F.CE1.6 |
| 7 | 2:listen-with-a-purpose#ecouter-pour-retenir | G2-656 | sibling | J'écoute un exposé et je retiens les informations | F.CE1.34 |

#### 12. fr2-lit-le-sens-des-mots · Le sens des mots · 8 lessons, 2 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:synonyms#les-synonymes | G2-358, G2-373 | existing | Les synonymes | F.CE1.48 |
| 2 | 2:synonyms~doing-stage#le-verbe-dire | G2-374 | existing | Chuchoter, crier, répondre : à la place de dire | F.CE1.48 · F.CE1.40 |
| 3 | 1:opposites#les-contraires | G1-336, G1-337 | existing | Les contraires, sans se tromper avec les synonymes | F.CE1.48 |
| 4 | 3:superordinate-words#mots-etiquettes | G3-442 | sibling | Fruit, pomme, reinette : du général au précis | F.CE1.43 |
| 5 | 3:word-fields#les-mots-d-un-meme-theme | G3-397 | existing | Un thème, des mots : aller, regarder | F.CE1.39 · F.CE1.40 |
| 6 | 3:literal-nonliteral#sens-propre-sens-figure | G3-970 | sibling | Donner sa langue au chat : le sens figuré | F.CE1.45 · F.CE1.39 |
| 7 | 3:dictionary-glossary#chercher-dans-le-dictionnaire | G3-772 | sibling | Je cherche un mot dans le dictionnaire | F.CE1.42 |
| 8 | 2:language-levels#familier-courant-soutenu | fr-literacy-40 | NEEDS | Bagnole, voiture, automobile : trois niveaux de langue | F.CE1.44 · F.CE1.38 |

#### 13. fr2-lit-passe-compose · Le passé composé · 4 lessons, 2 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:verb-tenses#un-temps-en-deux-mots | fr-literacy-38 (passé composé des verbes en -er) | NEEDS | J'ai joué, tu as joué : un temps en deux mots | F.CE1.60 |
| 2 | 2:verb-tenses#j-ai-ete-j-ai-eu | fr-literacy-38 (passé composé de être et avoir) | NEEDS | J'ai été, j'ai eu | F.CE1.60 |
| 3 | 2:change-the-tense#du-present-au-passe-compose | fr-literacy-39 | NEEDS | Aujourd'hui je joue, hier j'ai joué | F.CE1.60 · F.CE1.58 |
| 4 | 2:dictation#dictee-bilan | fr-literacy-32 (dictée bilan) | NEEDS | Dictée bilan : les mots, les accords, le verbe | F.CE1.21 · F.CE1.22 |

#### 14. fr2-lit-contes-fables-poesie · Contes, fables, poésies : lire à voix haute · 9 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:fairy-tale-features#il-etait-une-fois | G2-666 | sibling | Il était une fois : reconnaître un conte | F.CE1.15 · F.CE1.14 |
| 2 | 2:two-versions-of-a-tale#deux-versions-d-un-conte | G2-889 | sibling | Deux versions d'un même conte | F.CE1.17 |
| 3 | 2:poem-parts#vers-strophe-rime | G2-674 | sibling | Vers, strophe, rime : lire un poème | F.CE1.15 |
| 4 | 1:flash-words#mots-eclair | G1-967 | sibling | Mots éclair : je les lis d'un coup d'œil | F.CE1.4 |
| 5 | 2:reading-in-phrases#groupes-de-souffle | G2-653 | sibling | Je lis par groupes de souffle | F.CE1.6 |
| 6 | 2:partner-reading#lire-a-deux | G2-654 | sibling | Lire à deux : 70 mots par minute | F.CE1.5 |
| 7 | 2:read-aloud-with-marks#mettre-le-ton | G2-930 | sibling | Je mets le ton : lecture théâtralisée | F.CE1.7 |
| 8 | 2:reading-journal#carnet-de-lecteur | G2-665 | sibling | Mon carnet de lecteur : j'emprunte, je lis, je note | F.CE1.14 · F.CE1.16 |
| 9 | 2:self-text-world-connections#un-livre-et-moi | G2-876 | sibling | Ce livre, un autre livre et moi | F.CE1.17 |

#### 15. fr2-lit-ecrire-et-parler-pour-quelqu-un · Écrire et parler pour quelqu'un · 8 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:friendly-letter#ecrire-une-lettre | G2-673 | sibling | J'écris une lettre | F.CE1.33 · F.CE1.38 |
| 2 | 2:write-an-instruction#ecrire-une-recette | G2-741 | sibling | J'écris une recette | F.CE1.33 · F.CE1.30 |
| 3 | 2:plan-story-map#je-planifie-mon-recit | G2-735 | sibling | Je prépare mon récit | F.CE1.32 |
| 4 | 2:write-story-three-parts#j-ecris-mon-recit | G2-736 | sibling | J'écris mon récit en six phrases | F.CE1.33 |
| 5 | 2:revise-edit-story#je-revise-mon-texte | G2-670 | sibling | Je relis à voix haute et je corrige | F.CE1.32 |
| 6 | 2:discussion-roles#les-roles-dans-l-echange | G2-657 | sibling | Donneur de parole, gardien du temps : les rôles du débat | F.CE1.37 |
| 7 | 2:present-with-cue-cards#mon-expose | G2-662 | sibling | Je présente mon animal à la classe | F.CE1.35 · F.CE1.36 |
| 8 | 3:feedback-on-a-talk#je-m-evalue | G2-978 | sibling | J'évalue une présentation : un point fort, un conseil | F.CE1.36 |

### CE2 (grade 3)

#### 1. fr3-lit-lire-vite-et-avec-expression · Lire plus vite, avec les liaisons et l'expression · 6 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:spell-by-syllables#mots-longs | G2-873 | sibling | Je lis sans hésiter les mots longs | F.CE2.1 · F.CE2.3 |
| 2 | 2:silent-letters#lettres-muettes | G2-872 | sibling | Les lettres muettes : h, t, d, s, x, p | F.CE2.4 |
| 3 | 3:liaisons#les-liaisons | fr-literacy-41 | NEEDS | Les‿amis, un‿ours : je fais les liaisons | F.CE2.6 |
| 4 | 3:measure-reading-fluency#mesurer-sa-vitesse | G3-267 | sibling | Je mesure ma vitesse : vers 90 mots par minute | F.CE2.5 · F.CE2.2 |
| 5 | 3:read-aloud-in-tandem#lire-en-tandem | G3-268 | sibling | Lire en tandem : le lecteur et l'entraîneur | F.CE2.5 · F.CE2.2 |
| 6 | 3:prepare-reading-aloud#preparer-une-lecture-expressive | G3-686 | sibling | Je prépare une lecture expressive | F.CE2.7 · F.CE2.6 |

#### 2. fr3-lit-phrase-sujet-verbe-complements · La phrase simple : sujet, verbe, compléments · 6 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:sentence-parts#decouper-la-phrase | G3-659 | sibling | Je découpe et je déplace les groupes de la phrase | F.CE2.44 |
| 2 | 3:subject#le-groupe-sujet | G3-661 | sibling | Qui est-ce qui ? Le groupe sujet, même loin du verbe | F.CE2.44 · F.CE2.50 |
| 3 | 2:expansion-test#les-complements | G2-892 | sibling | Où ? Quand ? Quoi ? Les compléments enrichissent la phrase | F.CE2.44 |
| 4 | 2:sentence-types#types-de-phrases | G3-451 | sibling | Déclarative, interrogative, impérative | F.CE2.45 |
| 5 | 3:negative-and-exclamative#formes-de-phrases | fr-literacy-42 | NEEDS | Ne… jamais, ne… plus, ne… rien ; Quelle chance ! | F.CE2.46 |
| 6 | 3:dialogue-and-description#les-guillemets | G3-663 | sibling | Les guillemets : qui parle ? | F.CE2.48 |

#### 3. fr3-lit-comprendre-un-recit · Comprendre un récit de vingt lignes · 7 lessons, 2 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:characters-actions#dans-la-peau-du-personnage | G3-679 | sibling | Dans la peau du personnage : ce qu'il sent, ce qu'il pense | F.CE2.8 · F.CE2.12 |
| 2 | 3:who-is-it-chain#le-renard-il-ce-ruse | fr-literacy-43 | NEEDS | Le renard, il, l'animal, ce rusé : la chaîne des reprises | F.CE2.10 |
| 3 | 3:story-evidence#dans-le-texte-ou-entre-les-lignes | G3-738 | sibling | Dans le texte ou entre les lignes ? | F.CE2.12 · F.CE2.13 |
| 4 | 3:context-clues#comprendre-par-le-contexte | G3-973 | sibling | Le mot inconnu : la phrase m'aide | F.CE2.9 |
| 5 | 3:reread-to-self-correct#je-relis-je-corrige | G3-826 | sibling | Ça n'a pas de sens : je relis et je corrige | F.CE2.2 · F.CE2.13 |
| 6 | 3:choose-a-reading-strategy#ou-est-ce-que-ca-bloque | G3-466 | sibling | Où est-ce que ça bloque ? Je choisis ma stratégie | F.CE2.9 · F.CE2.13 |
| 7 | 3:central-message#la-morale-de-la-fable | G3-978 | sibling | La morale de la fable | F.CE2.14 · F.CE2.8 |

#### 4. fr3-lit-present-verbes-irreguliers · Le présent : faire, aller, dire, venir, voir, pouvoir, vouloir, prendre · 7 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:verb-forms#infinitif-etre-avoir | G2-338, G2-336, G2-317 | existing | Je révise : infinitif, être, avoir et verbes en -er | F.CE2.51 · F.CE2.52 |
| 2 | 3:look-up-base-form#infinitif-dans-le-dictionnaire | G3-666 | sibling | Ils vont, je viens : quel infinitif chercher ? | F.CE2.52 · F.CE2.31 |
| 3 | 3:third-group-verbs#present-faire-dire | fr-literacy-44 (présent de faire et dire) | NEEDS | Faire et dire au présent : vous faites, vous dites | F.CE2.51 |
| 4 | 3:third-group-verbs#present-aller-venir | fr-literacy-44 (présent de aller et venir) | NEEDS | Aller et venir au présent | F.CE2.51 |
| 5 | 3:third-group-verbs#present-voir-prendre | fr-literacy-44 (présent de voir et prendre) | NEEDS | Voir et prendre au présent | F.CE2.51 |
| 6 | 3:third-group-verbs#present-pouvoir-vouloir | fr-literacy-44 (présent de pouvoir et vouloir) | NEEDS | Pouvoir et vouloir au présent : je peux, tu veux | F.CE2.51 |
| 7 | 3:dictation#dictee-present | fr-literacy-45 (dictée avec verbes au présent) | NEEDS | Dictée préparée : les verbes au présent | F.CE2.19 · F.CE2.41 |

#### 5. fr3-lit-classes-de-mots-et-accords · Classes de mots et accords dans le groupe nominal · 6 lessons, 2 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:parts-of-speech#la-chasse-aux-mots | G3-743 | sibling | La chasse aux mots : sept classes, sept couleurs | F.CE2.47 |
| 2 | 3:adverbs#l-adverbe | fr-literacy-46 | NEEDS | Lentement, souvent, ici : l'adverbe | F.CE2.47 |
| 3 | 3:plural-nouns#des-journaux-des-bijoux | fr-literacy-47 (pluriels en -x, -aux, -eux) | NEEDS | Un journal, des journaux ; un bijou, des bijoux | F.CE2.49 · F.CE2.19 |
| 4 | 3:plural-nouns#les-feminins-difficiles | fr-literacy-47 (féminins des adjectifs et des noms) | NEEDS | heureux, heureuse ; vif, vive : les féminins difficiles | F.CE2.49 |
| 5 | 3:endings-that-agree#j-accorde-tout-le-groupe | G3-452 | sibling | J'accorde tout le groupe : ces grandes maisons blanches | F.CE2.49 |
| 6 | 3:proofread-own-text#je-traque-les-erreurs | G3-668 | sibling | Le détective des accords : je corrige un texte | F.CE2.49 · F.CE2.21 |

#### 6. fr3-lit-copier-et-presenter · Copier vite et bien, soigner la présentation · 5 lessons, 2 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:cursive-sentences#phrases-en-cursive | G3-401 | existing | Des phrases entières en cursive, avec les majuscules | F.CE2.18 |
| 2 | 3:check-my-handwriting#mon-ecriture-est-elle-lisible | G3-459 | sibling | Mon écriture est-elle lisible ? | F.CE2.18 |
| 3 | 3:copy-with-layout#copier-un-poeme-une-lettre | fr-literacy-48 | NEEDS | Copier un poème, une lettre, un tableau | F.CE2.20 |
| 4 | 3:frequent-words-by-heart#mots-invariables | G3-436 | sibling | Toujours, beaucoup, parce que : les mots invariables | F.CE2.41 · F.CE2.19 |
| 5 | 3:accents-in-closed-syllables#les-accents | fr-literacy-49 | NEEDS | Les accents : pourquoi pas d'accent dans belle ? | F.CE2.42 |

#### 7. fr3-lit-imparfait-et-futur · L'imparfait et le futur · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:past-tense-verbs#la-frise-du-temps | G3-261 | sibling | La frise du temps : passé, présent, futur | F.CE2.51 |
| 2 | 2:verb-tenses#imparfait-revision | fr-literacy-38 (imparfait) | NEEDS | L'imparfait : mêmes terminaisons pour tous les verbes | F.CE2.51 · F.CE2.52 |
| 3 | 3:third-group-verbs#imparfait-verbes-irreguliers | fr-literacy-44 (imparfait de faire, dire, voir, prendre) | NEEDS | Je faisais, nous prenions : l'imparfait des verbes irréguliers | F.CE2.51 |
| 4 | 2:verb-tenses#futur-revision | fr-literacy-38 (futur) | NEEDS | Le futur : -ai, -as, -a, -ons, -ez, -ont | F.CE2.51 |
| 5 | 3:third-group-verbs#futur-verbes-irreguliers | fr-literacy-44 (futur de aller, venir, pouvoir, voir) | NEEDS | J'irai, tu viendras : le futur des verbes irréguliers | F.CE2.51 |
| 6 | 3:transform-a-text#je-transpose-un-texte | fr-literacy-50 | NEEDS | Je transpose un texte : au futur, à l'imparfait, avec nous | F.CE2.51 · F.CE2.21 |

#### 8. fr3-lit-ecrire-un-recit · Écrire un récit · 7 lessons, 2 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:collect-ideas-before-writing#chercher-des-idees | G3-458 | sibling | Je cherche mes idées et mes mots | F.CE2.21 · F.CE2.37 |
| 2 | 3:plan-a-story#je-planifie | G3-698 | sibling | Le plan : début, problème, solution, fin | F.CE2.21 |
| 3 | 3:describe-the-setting#decrire-le-lieu | G3-745 | sibling | Je décris le lieu : ce qu'on voit, ce qu'on entend | F.CE2.21 · F.CE2.28 |
| 4 | 3:dialogue-and-description#faire-parler-les-personnages | G3-664 | sibling | Je fais parler mes personnages | F.CE2.48 · F.CE2.21 |
| 5 | 3:time-words-in-stories#soudain-puis-enfin | G3-977 | sibling | Soudain, pendant ce temps, enfin : je relie mes phrases | F.CE2.21 |
| 6 | 3:revise-a-story#je-revise-a-deux | G3-700, G3-701 | sibling | Je révise mon récit avec un camarade | F.CE2.21 |
| 7 | 3:final-copy#mettre-au-propre | G3-702 | sibling | Je mets au propre : titre, marge, paragraphes | F.CE2.21 · F.CE2.20 |

#### 9. fr3-lit-construire-des-mots · Construire des mots : radical, préfixe, suffixe · 6 lessons, 2 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:root-words-in-context#le-mot-de-la-famille | G3-399 | existing | Le bon mot de la famille dans la phrase | F.CE2.30 · F.CE2.36 |
| 2 | 3:prefix-stem-suffix#prefixe-radical-suffixe | G3-450 | sibling | Préfixe, radical, suffixe : je démonte le mot | F.CE2.36 · F.CE2.43 |
| 3 | 3:person-words#boulanger-dessinatrice | G3-398 | sibling | Danser, danseuse : les noms de métiers | F.CE2.36 |
| 4 | 3:noun-suffixes-ung-heit-keit#des-noms-avec-suffixes | G3-653 | sibling | Gentil, gentillesse : fabriquer un nom | F.CE2.36 · F.CE2.30 |
| 5 | 3:suffixes-able-ment-ness-ful-less#lavable-mangeable | G3-516 | sibling | Lavable, maisonnette : le sens du suffixe | F.CE2.30 |
| 6 | 3:derive-from-the-word-stem#ecrire-grace-a-la-famille | G3-446 | sibling | Dent, dentiste : la famille m'aide à écrire | F.CE2.43 · F.CE2.4 |

#### 10. fr3-lit-accord-sujet-verbe-homophones · L'accord du verbe et les petits mots qui se ressemblent · 7 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:subject-verb-agreement#le-verbe-et-son-sujet | fr-literacy-51 (un sujet, plusieurs sujets) | NEEDS | Léa et Karim jouent : j'accorde le verbe | F.CE2.50 |
| 2 | 3:subject-verb-agreement#le-sujet-se-cache | fr-literacy-51 (sujet éloigné ou pronom) | NEEDS | Le sujet se cache : je le cherche avant d'accorder | F.CE2.50 |
| 3 | 3:homophones#a-a-et-est | fr-literacy-52 (a ou à, et ou est) | NEEDS | a ou à ? et ou est ? | F.CE2.19 · F.CE2.41 |
| 4 | 3:homophones#son-sont-on-ont | fr-literacy-52 (son ou sont, on ou ont) | NEEDS | son ou sont ? on ou ont ? | F.CE2.19 · F.CE2.41 |
| 5 | 3:words-that-sound-alike#le-maire-la-mer-la-mere | G3-771 | sibling | La mer, la mère, le maire : le sens décide | F.CE2.41 · F.CE2.37 |
| 6 | 2:spell-frequent-words#mots-irreguliers | G2-921 | sibling | Monsieur, femme, longtemps : les mots à apprendre par cœur | F.CE2.41 |
| 7 | 3:dictation#dictee-accords | fr-literacy-45 (dictée avec accords) | NEEDS | Dictée : je raisonne sur les accords | F.CE2.19 |

#### 11. fr3-lit-lire-et-exposer · Lire pour apprendre et présenter un exposé · 8 lessons, 2 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:text-purposes#raconter-informer-dire-de-faire | G3-673 | sibling | Raconter, informer, dire de faire : trois sortes de textes | F.CE2.11 |
| 2 | 3:prior-knowledge#ce-que-je-sais-deja | G3-670 | sibling | Avant de lire : ce que je sais déjà | F.CE2.12 |
| 3 | 3:main-idea-key-details#trouver-l-essentiel | G3-672 | sibling | Je trouve l'essentiel de chaque paragraphe | F.CE2.14 · F.CE2.8 |
| 4 | 3:maps-diagrams-photos#texte-carte-schema | G3-975 | sibling | Je relie le texte, la carte et le schéma | F.CE2.13 |
| 5 | 3:listen-for-main-idea#ecouter-cinq-minutes | G3-976 | sibling | J'écoute cinq minutes et je relie les informations | F.CE2.22 |
| 6 | 3:take-notes-and-sort#prendre-des-notes | G3-974 | sibling | Je prends des notes et je les trie | F.CE2.21 · F.CE2.22 |
| 7 | 3:short-talk#je-prepare-mon-expose | G3-681 | sibling | Je prépare mon exposé | F.CE2.23 · F.CE2.24 |
| 8 | 3:write-a-fact-text#ecrire-un-documentaire | G3-766 | sibling | J'écris une page documentaire | F.CE2.21 |

#### 12. fr3-lit-jouer-avec-les-mots · Sens propre, sens figuré, niveaux de langue · 7 lessons, 2 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:literal-nonliteral#expressions-imagees | G3-576 | sibling | Avoir un cœur d'or : expliquer une expression | F.CE2.29 · F.CE2.38 · F.CE2.27 |
| 2 | 2:two-meanings-in-sentences#un-mot-plusieurs-sens | G2-724 | sibling | Une feuille, une pièce : la phrase donne le sens | F.CE2.37 · F.CE2.29 |
| 3 | 3:dictionary-glossary#l-article-de-dictionnaire | G3-665 | sibling | Je lis un article de dictionnaire | F.CE2.31 |
| 4 | 3:superordinate-words#du-general-au-precis | G3-442 | sibling | Outil, scie, scie sauteuse : du général au précis | F.CE2.33 · F.CE2.32 |
| 5 | 2:language-levels#changer-de-niveau-de-langue | fr-literacy-53 | NEEDS | Bouquin, livre, ouvrage : je change de niveau de langue | F.CE2.34 · F.CE2.39 · F.CE2.26 |
| 6 | 3:word-fluency#le-plus-de-mots-possible | fr-literacy-54 | NEEDS | Une minute, un thème : le plus de mots possible | F.CE2.40 · F.CE2.28 |
| 7 | 3:practise-with-a-word-card-file#mon-carnet-de-mots | G3-444 | sibling | Mon carnet de mots | F.CE2.35 · F.CE2.27 |

#### 13. fr3-lit-passe-compose · Le passé composé avec avoir et être · 4 lessons, 2 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:perfect-tense#avoir-ou-etre | G3-656 | sibling | Il a joué, il est venu : avoir ou être ? | F.CE2.51 |
| 2 | 3:third-group-verbs#j-ai-fait-j-ai-pris | fr-literacy-44 (passé composé avec avoir) | NEEDS | J'ai fait, j'ai dit, j'ai vu, j'ai pris | F.CE2.51 |
| 3 | 3:third-group-verbs#elle-est-allee | fr-literacy-44 (passé composé avec être) | NEEDS | Il est allé, elle est venue | F.CE2.51 |
| 4 | 3:write-a-report#raconter-la-sortie | G3-703 | sibling | Je raconte la sortie de classe au passé composé | F.CE2.21 · F.CE2.51 |

#### 14. fr3-lit-poesie-theatre-legendes · Poésie, théâtre, contes et légendes · 8 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:chapters-scenes-stanzas#recit-poeme-theatre | G3-684 | sibling | Récit, poème ou pièce de théâtre ? | F.CE2.8 |
| 2 | 3:poem-rhyme-simile-repetition#rimes-et-images | G3-685 | sibling | Rimes, répétitions, comparaisons | F.CE2.8 |
| 3 | 3:write-a-poem#j-ecris-un-poeme | G3-756 | sibling | J'écris un poème | F.CE2.21 |
| 4 | 3:perform-a-play#jouer-une-saynete | G3-689 | sibling | Je joue une saynète | F.CE2.7 · F.CE2.26 · F.CE2.24 |
| 5 | 3:kinds-of-traditional-tales#conte-fable-legende | G3-979 | sibling | Conte, fable ou légende ? | F.CE2.8 · F.CE2.15 |
| 6 | 3:tales-from-around-the-world#contes-d-ici-et-d-ailleurs | G3-752 | sibling | Contes d'ici et d'ailleurs | F.CE2.16 |
| 7 | 3:find-a-book-in-the-library#a-la-mediatheque | G3-269 | sibling | À la médiathèque : la cote, le rayon, le bibliothécaire | F.CE2.17 |
| 8 | 3:chapter-book-log#je-lis-un-roman | G3-982 | sibling | Je lis un roman : mon carnet de lecteur | F.CE2.15 · F.CE2.16 |

#### 15. fr3-lit-ecrire-pour-etre-lu-debattre · Écrire pour être lu, parler pour convaincre · 8 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:write-for-a-reader#a-qui-j-ecris | G3-704 | sibling | À qui j'écris ? Je pense à mon lecteur | F.CE2.21 · F.CE2.34 |
| 2 | 3:write-a-letter-or-invitation#ecrire-a-la-mairie | G3-457 | sibling | Une lettre à la mairie : demander poliment | F.CE2.21 · F.CE2.39 |
| 3 | 3:write-instructions#une-notice | G3-706 | sibling | J'écris une fiche de fabrication | F.CE2.21 |
| 4 | 3:book-review#critique-de-livre | G3-780 | sibling | Ma critique de livre | F.CE2.16 · F.CE2.21 |
| 5 | 3:opinion-and-reasons#un-avis-des-arguments | G3-694 | sibling | Un avis, des arguments | F.CE2.23 |
| 6 | 3:discussion-stay-on-topic#le-debat | G3-693 | sibling | Le débat : je tiens compte de ce qui a été dit | F.CE2.25 |
| 7 | 3:interview#mener-une-interview | G3-683 | sibling | Je mène une interview | F.CE2.23 · F.CE2.26 |
| 8 | 3:feedback-on-a-talk#garder-l-attention | G3-682 | sibling | Garder l'attention de son public | F.CE2.24 |

## 4. The English lessons

The English year has 378 lessons in K-3. 147 have their teaching move in the French year (same point, or the same page in another lesson); 231 are dropped.

### Kept (English point → French lesson)

| Grade | English points → French unit#lesson |
|---|---|
| K | K:rhyme → comptines-rimes#ca-rime-ou-pas; K:how-many-words → syllabes#les-mots-de-la-phrase; K:count-syllables → syllabes#scander-et-compter; K:syllable-blend-take-away-swap → syllabes#enlever-ajouter-inverser; K:beginning-sounds → alphabet-trois-ecritures#nom-et-son-de-la-lettre; K:sound-position → entendre-les-sons#je-l-entends-dans-le-mot; K:segment-phonemes → entendre-les-sons#un-point-par-son; K:cvc-build → premiers-ecrits#j-ecris-moto-velo; K:pre-writing-strokes → geste-graphisme#lignes-droites-et-obliques; K:letter-identification → alphabet-trois-ecritures#retrouver-une-lettre; K:letter-case → alphabet-trois-ecritures#capitales-et-minuscules; K:letter-formation → alphabet-trois-ecritures#ecrire-en-capitales; K:alphabet-order → alphabet-trois-ecritures#la-frise-alphabetique; K:word-sentence-tracing → premiers-ecrits#copier-en-capitales; K:all-about-me-personal → rentree-ecouter-parler#c-est-moi; K:book-parts → ecouter-des-histoires#je-decouvre-un-album; K:left-to-right → ecouter-des-histoires#de-gauche-a-droite; K:spoken-written-words → premiers-ecrits#un-mot-dit-un-mot-ecrit; K:spaces-between-words → premiers-ecrits#la-phrase-ecrite; K:word-picture-match → mots-categories#l-imagier-de-la-semaine; K:sight-words-reading → premiers-sons#premiers-mots-outils; K:spell-first-words → premiers-ecrits#je-memorise-un-mot; K:singular-plural → nom-determinant-accords#singulier-pluriel; K:articles → dire-raconter#le-ou-la; K:digraphs-k → entendre-les-sons#ou-ou-on; K:vowels-consonants → bienvenue-au-cp#voyelles-et-consonnes; K:read-decodable-text → premiers-sons#mon-premier-livre; K:category-sort → mots-categories#ranger-par-categorie; K:category-odd-one-out → mots-categories#chercher-l-intrus; K:opposites → mots-categories#les-contraires; K:two-meanings → vocabulaire#mots-a-deux-sens; K:story-sequencing → ecouter-des-histoires#dans-l-ordre; K:act-out-verbs → mots-categories#mimer-les-verbes; K:describe-and-say-more → dire-raconter#devinettes; K:story-who-where → ecouter-des-histoires#qui-ou-quoi; K:characters-in-a-play → contes-et-personnages#theatre-de-marottes; K:retell-beginning-middle-end → contes-et-personnages#je-raconte-le-conte; K:story-questions → ecouter-des-histoires#j-ecoute-et-je-reponds; K:predict-and-find-clues → contes-et-personnages#que-va-t-il-se-passer; K:compare-two-stories → contes-et-personnages#comparer-deux-contes; K:talk-rules → rentree-ecouter-parler#regles-de-parole; K:greet-ask-and-tell → rentree-ecouter-parler#bonjour-je-m-appelle; K:choose-a-book-and-read → premiers-ecrits#mon-livre-prefere; K:types-of-texts → a-quoi-servent-les-ecrits#album-poesie-documentaire; K:rhyme-and-beat-in-poems → comptines-rimes#dire-des-comptines; K:story-reminds-me-of → contes-et-personnages#cette-histoire-me-rappelle; K:make-the-sentence-longer → dire-raconter#j-allonge-ma-phrase; K:numbered-steps-how-to → a-quoi-servent-les-ecrits#suivre-une-recette; K:small-moment-draw-write → premiers-ecrits#mon-dessin-et-ma-phrase |
| 1 | 1:word-families-syllable-reading → sons-in-au-en-ai-c-g-doux#lire-le-tableau-de-syllabes; 1:spell-picture-words → lire-des-phrases#dictee-muette; 1:digraphs → sons-er-gn-ill-ail-ien#ou-on-oi; 1:read-and-follow → lire-des-phrases#lis-et-colorie; 1:cloze → lire-des-phrases#phrases-a-trous; 1:unscramble-sentence → lire-des-phrases#phrases-melangees; 1:question-words → lire-des-phrases#qui-que-ou; 1:story-sequencing → comprendre-des-histoires#que-se-passe-t-il-ensuite; 1:repeated-reading → sons-er-gn-ill-ail-ien#lire-de-plus-en-plus-vite; 1:story-key-details → comprendre-des-histoires#je-retourne-au-texte; 1:clues-and-smart-guesses → comprendre-des-histoires#lire-entre-les-lignes; 1:characters-setting-events → comprendre-des-histoires#les-personnages; 1:connections-and-comments → comprendre-des-histoires#je-pense-a-un-autre-livre; 1:story-or-information → lire-un-documentaire#histoire-ou-documentaire; 1:alphabetical-order → vocabulaire#ordre-alphabetique; 1:word-classes → nom-determinant-accords#nom-ou-verbe; 1:pronouns → nom-determinant-accords#je-tu-il-elle; 1:articles → nom-determinant-accords#un-ou-une; 1:joining-words → ecrire-a-partir-d-images#et-mais-parce-que; 1:revise-and-edit-checklist → ecrire-ses-textes#je-relis-j-ameliore; 2:friendly-letter → ecrire-et-parler-pour-quelqu-un#ecrire-une-lettre; 1:opposites → vocabulaire#les-contraires; 1:synonyms → vocabulaire#les-synonymes; 1:shades-of-meaning → vocabulaire#du-plus-faible-au-plus-fort; 1:words-by-category → vocabulaire#ranger-et-justifier; 1:root-words → vocabulaire#familles-de-mots; 2:compare-two-animals → lire-un-documentaire#comparer-deux-animaux; 1:syllables-split → bienvenue-au-cp#les-syllabes-du-mot |
| 2 | 2:digraphs → reviser-les-sons#le-son-ou-dans-les-phrases; 2:sentence-boundaries → phrase-et-ponctuation#majuscule-et-point; 2:word-classes → classes-de-mots#nom-verbe-adjectif; 2:plural-nouns → accords-groupe-nominal#le-pluriel-dans-la-phrase; 2:verb-forms → verbe-au-present#trouver-le-verbe-et-l-infinitif; 2:pronouns → lire-et-comprendre-des-recits#de-qui-parle-t-on; 2:question-words → phrase-et-ponctuation#ecrire-une-question; 2:silent-letters → lire-vite-et-avec-expression#lettres-muettes; 2:spell-by-syllables → lire-vite-et-avec-expression#mots-longs; 2:spelling-rules → reviser-les-sons#m-devant-m-b-p; 2:compound-words → familles-prefixes-suffixes#mot-simple-ou-mot-construit; 2:root-words → familles-prefixes-suffixes#le-radical-commun; 2:synonyms → le-sens-des-mots#les-synonymes; 2:synonyms~doing-stage → le-sens-des-mots#le-verbe-dire; 2:read-and-answer → lire-et-comprendre-des-recits#lecture-et-questions; 2:self-text-world-connections → contes-fables-poesie#un-livre-et-moi; 2:reading-journal → livres-poesie-parole#mon-carnet-de-lecteur; 2:cloze-context → lire-et-comprendre-des-recits#texte-a-trous; 2:cursive-writing → cursive-et-copie#minuscules-cursives; 2:describe-a-picture → ecrire-a-partir-d-images#trois-phrases-pour-une-image; 2:retell-with-starters → ecrire-a-partir-d-images#d-abord-ensuite-enfin; 2:revise-edit-story → ecrire-et-parler-pour-quelqu-un#je-revise-mon-texte; 2:mystery-animal → lire-un-documentaire#qui-suis-je; 2:text-features → lire-un-documentaire#titres-et-images; 2:steps-in-order → lire-un-documentaire#suivre-un-mode-d-emploi; 2:compare-two-animals → lire-un-documentaire#comparer-deux-animaux; 2:animal-fact-file → lire-un-documentaire#la-fiche-d-identite; 2:listen-and-comment → livres-poesie-parole#je-m-ecoute-je-progresse; 2:two-versions-of-a-tale → contes-fables-poesie#deux-versions-d-un-conte; 2:tell-an-event-orally → futur-et-imparfait#raconter-hier-et-demain; 2:discussion-roles → ecrire-et-parler-pour-quelqu-un#les-roles-dans-l-echange; 2:friendly-letter → ecrire-et-parler-pour-quelqu-un#ecrire-une-lettre; 2:capitals-special-names → classes-de-mots#nom-commun-nom-propre; 3:opinion-and-reasons → ecrire-pour-etre-lu-debattre#un-avis-des-arguments |
| 3 | 3:suffixes-able-ment-ness-ful-less → construire-des-mots#lavable-mangeable; 3:reread-to-self-correct → comprendre-un-recit#je-relis-je-corrige; 2:prefixes → familles-prefixes-suffixes#le-prefixe-du-contraire; 3:person-words → construire-des-mots#boulanger-dessinatrice; 3:root-words-in-context → construire-des-mots#le-mot-de-la-famille; 3:context-clues → comprendre-un-recit#comprendre-par-le-contexte; 3:word-fields → le-sens-des-mots#les-mots-d-un-meme-theme; 3:dictionary-glossary → le-sens-des-mots#chercher-dans-le-dictionnaire; 3:story-evidence → comprendre-un-recit#dans-le-texte-ou-entre-les-lignes; 3:central-message → comprendre-un-recit#la-morale-de-la-fable; 3:kinds-of-traditional-tales → poesie-theatre-legendes#conte-fable-legende; 3:characters-actions → comprendre-un-recit#dans-la-peau-du-personnage; 3:chapter-book-log → poesie-theatre-legendes#je-lis-un-roman; 3:prepare-reading-aloud → lire-vite-et-avec-expression#preparer-une-lecture-expressive; 3:discussion-stay-on-topic → ecrire-pour-etre-lu-debattre#le-debat; 3:main-idea-key-details → lire-et-exposer#trouver-l-essentiel; 3:maps-diagrams-photos → lire-et-exposer#texte-carte-schema; 3:listen-for-main-idea → lire-et-exposer#ecouter-cinq-minutes; 3:opinion-and-reasons → ecrire-pour-etre-lu-debattre#un-avis-des-arguments; 3:parts-of-speech → classes-de-mots-et-accords#la-chasse-aux-mots; 3:plural-nouns → classes-de-mots-et-accords#des-journaux-des-bijoux; 3:past-tense-verbs → futur-et-imparfait#passe-present-futur; 3:subject-verb-agreement → verbe-au-present#l-accord-du-verbe; 3:take-notes-and-sort → lire-et-exposer#prendre-des-notes; 3:interview → ecrire-pour-etre-lu-debattre#mener-une-interview; 3:short-talk → lire-et-exposer#je-prepare-mon-expose; 3:write-for-a-reader → ecrire-pour-etre-lu-debattre#a-qui-j-ecris; 3:homophones → accord-sujet-verbe-homophones#a-a-et-est; 3:cursive-sentences → copier-et-presenter#phrases-en-cursive; 3:plan-a-story → ecrire-un-recit#je-planifie; 3:dialogue-and-description → phrase-sujet-verbe-complements#les-guillemets; 3:time-words-in-stories → ecrire-un-recit#soudain-puis-enfin; 3:chapters-scenes-stanzas → poesie-theatre-legendes#recit-poeme-theatre; 3:literal-nonliteral → le-sens-des-mots#sens-propre-sens-figure |

### Dropped

| Reason | Taught in the French year by | English points |
|---|---|---|
| English sounds, letter patterns or sound work on English onsets and rimes; French has the CGP order and the syllable instead | GS syllabes + sons ; CP fiches de son ; CE1 un son, plusieurs écritures | K:onset-rime-blend, 1:phoneme-boxes, K:short-a-i, K:short-o-u-e, K:change-one-sound, K:words-one-letter-apart, K:spell-blend-words, 1:rhyming, 1:first-middle-last-sound, 1:add-change-take-away-a-sound, 1:ck-ng-wh, 1:blends-start, 1:blends-end, 1:silent-e, 1:long-or-short-vowel, 1:long-a-ai-ay, 1:long-e-ee-ea, 1:long-o-oa-ow, 1:syllable-vowel, 1:compound-and-two-part-words, 2:short-or-long-vowel, 2:add-take-away-change-sound, 2:vowel-teams-long-a-e-o, 2:vowel-sounds-oo-ou-ow-oi-oy, 2:bossy-r-ar-or, 2:er-ir-ur, 2:long-vowels-two-syllable-words, 3:closed-open-syllables, 3:syllable-types-e-team-le, 3:syllable-types-split-and-spell |
| English irregular words; the French irregular words have their own lessons | CP mots-outils, le mot du jour ; CE1 apprendre ses mots ; CE2 mots invariables, mots irréguliers | 1:tricky-words-said-was-of-could, 2:tricky-words-could-would-should, 3:tricky-words-enough-though-ocean |
| English spelling, affixes or typography (apostrophe s, un-, -ful, contractions, title capitals, comma before and); French builds words and marks them otherwise | CE1 et CE2 familles, préfixes, suffixes ; CP chaîne d'accords, lettres muettes | K:word-parts-s-un-less, 1:endings-s-ed-ing, 1:word-parts-un-re-ful-s-ed, 2:prefixes-un-re, 2:suffixes-ful-less-ly, 2:apostrophes, 3:adding-endings-spelling, 3:compound-contractions-abbreviations, 3:capitals-in-titles, 3:capitals-titles-holidays-places, 3:commas-in-addresses, 1:commas-dates-lists, 1:capitals-names-days-months |
| English grammar notion with no place in the French programme of this grade (possessive -'s, pronoun case, reflexive pronouns, collective and abstract nouns, modal certainty, comparatives in -er) | CP, CE1, CE2 classes de mots, accords, conjugaison | K:naming-and-action-words, K:pronouns-i-me-my, K:place-words, 1:verb-tense, 1:common-proper-possessive-nouns, 1:noun-verb-agreement, 1:prepositions, 2:join-with-and-or, 2:when-and-where-words, 2:collective-nouns, 2:reflexive-pronouns, 2:adjective-or-adverb, 3:shades-of-certainty, 3:abstract-nouns, 3:joining-words, 3:comparing-adjectives-adverbs, 3:prepositional-phrases, 3:possessive-nouns, 3:pronoun-cases |
| The complex sentence is a cycle 3 notion; cycle 2 studies the phrase simple | CE1 types et formes ; CE2 sujet, verbe, compléments | 3:simple-compound-complex, 3:how-sentences-connect |
| Same move already taught by a French lesson on the phrase | GS mots de la phrase ; CP phrases mélangées, ponctuation ; CE1 phrase et ponctuation | K:letter-or-word, K:capital-letter, K:period-or-question-mark, 1:complete-sentences, 2:asking-or-telling, 2:answer-in-a-complete-sentence, 3:complete-sentences-with-detail, 1:time-words |
| Manuscript printing: France teaches cursive from grande section | GS lettres cursives ; CP minuscules cursives | 1:print-every-letter, 1:finger-spaces-neat-printing |
| Same comprehension move already taught by a French lesson on stories | GS écouter des histoires, contes ; CP comprendre des histoires ; CE1 et CE2 récit | K:problem-and-solution, 1:retell-and-lesson, K:fix-up-tools, K:author-illustrator-story, K:pictures-and-words, K:new-word-in-a-story, K:real-life-word-connections, 1:purpose-and-prediction, 1:mind-pictures-and-fix-ups, 2:character-challenge, 1:who-tells-the-story, 1:compare-two-characters, 1:key-details-read-aloud, 1:ask-to-clear-it-up, 1:feeling-and-sense-words, 2:before-during-after-reading, 2:movie-in-my-mind, 2:fable-lesson, 2:what-the-picture-tells, 2:why-the-setting-matters, 2:character-voices, 3:purpose-predict-check, 3:mental-images-sketch, 3:major-minor-characters, 3:setting-shapes-plot, 3:connections-self-text-world, 3:read-mark-and-fix, 3:answer-with-evidence, 3:what-the-picture-adds, 2:repeated-reading, K:read-picture-book |
| Same genre work already taught with French texts | GS album, poésie ou documentaire ; CE1 contes et poésie ; CE2 récit, poème, théâtre, légendes | K:fairy-tale-fable-rhyme, 1:tales-fables-folktales-rhymes, 1:characters-and-setting-in-a-play, 2:rhyme-repeat-and-beat, 2:how-poems-look, 3:write-poems-with-craft, 3:rhyme-scheme-and-sound-devices, 3:voice-and-hyperbole, 3:comic-web-page-audiobook |
| Literary analysis above the cycle 2 programme (point of view, author's craft, message) | not taught in cycle 2 | 3:point-of-view, 3:first-or-third-person, 3:audience-purpose-message, 3:authors-tools, 3:two-books-one-author, 3:author-view-and-my-view, K:author-study |
| Informational-text standards of the US; the French lines on documentaires are few and are taught | GS documentaire ; CE1 lire un documentaire ; CE2 lire et exposer | K:fact-text-key-details, K:fact-text-main-topic, K:pictures-and-text, K:first-then, K:two-texts-one-topic, K:new-word-in-a-fact-text, K:author-illustrator-fact-book, K:authors-reasons, 1:info-text-key-details, 1:main-topic-key-details, 1:text-features, 1:connect-two-things, 1:time-order-or-describing, 1:word-meaning-in-a-text, 1:picture-or-words, 1:key-idea-from-pictures, 1:authors-point-and-reasons, 2:authors-purpose, 1:compare-two-texts, 2:main-topic-paragraphs, 2:diagram-and-text, 2:wh-questions-in-a-text, 2:bold-words-in-a-text, 2:text-structure-and-purpose, 2:reasons-support-a-point, 2:two-texts-important-points, 3:text-features-search-tools, 3:events-cause-effect, 3:domain-words-in-a-text, 3:text-structure-and-purpose, 3:two-texts-one-topic |
| Media and advertising: éducation aux médias, enseignement moral et civique, not français cycle 2 | à prévoir en EMC / questionner le monde | K:books-screens-sounds, K:posters-persuade, 1:parts-of-digital-texts, 2:ad-detective, 2:print-web-infographic, 3:record-your-story |
| Research project: in France it belongs to questionner le monde; the français part (notes, exposé) is taught | CE1 exposé ; CE2 notes, exposé, page documentaire | K:find-the-answer, K:class-research-plan, 1:research-card, 1:my-research-plan, 2:research-class-report, 2:research-questions-and-sources, 3:primary-secondary, 3:short-research-report, 3:paraphrase-and-works-cited, 3:class-survey |
| US opinion and informative writing standards; French asks for described, told and useful writings | CP écrire ses textes ; CE1 et CE2 récit, lettre, recette, critique | K:opinion-favorite-why, K:fact-draw-label-write, 1:opinion-and-reason, 1:all-about-a-topic, 1:class-how-to-book, 1:describe-with-a-drawing, 1:true-story-plan-and-draft, 2:true-story-plan-draft, 2:plan-informative-piece, 2:draft-facts-closing, 2:plan-an-opinion, 2:draft-an-opinion, 3:concluding-statement, 3:introduce-and-group, 3:facts-definitions-details, 3:linking-words |
| Same writing or revising move already taught | CP je relis, j'améliore ; CE1 je révise ; CE2 récit, mise au propre | K:authors-chair-add-detail, K:fix-the-spelling, 1:fix-spelling-and-publish, 2:publish-and-share, 2:story-beginning-ending, 3:revise-and-edit, 3:proofread-and-publish, 3:words-for-effect, 3:story-endings |
| Same oral move already taught | GS regrouper et raconter ; CP parole ; CE1 rôles ; CE2 débat, exposé | K:keep-a-conversation-going, K:follow-steps-in-order, K:ask-for-help, K:speak-clearly, 1:follow-oral-instructions, 1:ask-the-speaker, 1:meet-tell-share-feelings, 1:book-talk, 2:build-on-others-talk, 2:ask-to-clarify, 2:give-oral-instructions, 3:story-discussion, 3:discussion-rules, 3:give-and-follow-directions, 3:opinion-and-reason-in-talk, 3:spoken-and-written |
| Same vocabulary or dictionary move already taught with French words | GS mots et catégories ; CP ordre alphabétique ; CE1 sens des mots ; CE2 jouer avec les mots | K:picture-dictionary, K:why-read-why-write, 2:dictionary-and-glossary-meanings, 2:words-in-real-life, 1:real-life-word-connections, 2:check-spelling-in-a-dictionary, 2:formal-and-informal-english, 3:word-partners-in-a-text, 3:abc-order-third-letter, 3:words-for-real-people, 3:root-clue-to-new-word |

## 5. Added for France

Points that exist neither in the English year nor in the graph (new point ids, grade in front):

| New point | Lines |
|---|---|
| K:same-syllable | ML.M5.14 |
| K:story-that-repeats | ML.M4.26 |
| K:character-feelings | ML.M5.26 · ML.M4.26 |
| K:say-close-sounds | ML.M4.7 · ML.M5.21 · ML.M5.6 · ML.M5.7 · ML.M4.6 · ML.M5.16 |
| K:cursive-letters | ML.M5.30 · ML.M4.31 |
| K:cursive-joins | ML.M5.29 · ML.M4.28 · ML.M5.30 · ML.M5.37 |
| K:say-what-i-did | ML.M4.8 · ML.M4.9 · ML.M5.8 |
| K:say-when | ML.M5.4 · ML.M4.4 |
| K:say-who | ML.M5.3 · ML.M4.3 |
| K:tale-characters | ML.M5.24 |
| K:same-tale-two-languages | ML.M4.21 |
| K:class-tools | ML.M4.24 · ML.M4.37 |
| K:text-layouts | ML.M5.23 |
| 1:dictation | F.CP.29 · F.CP.27 · F.CP.28 · F.CP.56 |
| 1:copy-words-and-sentences | F.CP.30 · F.CP.32 · F.CP.33 · F.CP.31 |
| 1:silent-final-letters | F.CP.4 · F.CP.59 · F.CP.28 |
| 1:read-with-punctuation | F.CP.12 · F.CP.13 |
| 1:agreement-chain | F.CP.67 · F.CP.61 |
| 1:letters-that-change-sound | F.CP.58 |
| 1:accents | F.CP.57 |
| 1:tu-or-vous | F.CP.46 · F.CP.55 |
| 1:who-does-the-action | F.CP.68 · F.CP.61 · F.CP.69 |
| 1:to-be-and-to-have | F.CP.70 · F.CP.69 |
| 1:negative-sentences | F.CP.63 |
| 1:write-in-the-style-of | F.CP.37 |
| 2:one-sound-several-spellings | F.CE1.2 · F.CE1.3 · F.CE1.50 |
| 2:dictation | F.CE1.21 · F.CE1.49 · F.CE1.22 |
| 2:negative-exclamative | F.CE1.55 |
| 2:verb-stem-ending | F.CE1.59 |
| 2:noun-group-agreement | F.CE1.22 · F.CE1.57 |
| 2:rewrite-with-a-constraint | F.CE1.31 |
| 2:verb-tenses | F.CE1.60 · F.CE2.51 · F.CE2.52 |
| 2:change-the-tense | F.CE1.58 · F.CE1.60 |
| 2:language-levels | F.CE1.44 · F.CE1.38 · F.CE2.34 · F.CE2.39 · F.CE2.26 |
| 3:liaisons | F.CE2.6 |
| 3:negative-and-exclamative | F.CE2.46 |
| 3:who-is-it-chain | F.CE2.10 |
| 3:third-group-verbs | F.CE2.51 |
| 3:dictation | F.CE2.19 · F.CE2.41 |
| 3:adverbs | F.CE2.47 |
| 3:copy-with-layout | F.CE2.20 |
| 3:accents-in-closed-syllables | F.CE2.42 |
| 3:transform-a-text | F.CE2.51 · F.CE2.21 |
| 3:word-fluency | F.CE2.40 · F.CE2.28 |

## 6. NEEDS: new pages

One row = one worksheet type with easy, core and hard. A row used by several lessons is ONE type with units (sheets): give each lesson its unit with `prefer`. `like` names the nearest engine to start from.

Builders can work side by side: **batch A** GS (`fr-literacy-k`), **batch B** CP (`fr-literacy-1`; the two sound pages first, they carry 36 lessons), **batch C** CE1, **batch D** CE2. Batches C and D share the subject-verb point, the tense page and the language-level point: C builds them first.

### GS

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-literacy-1 | K | K:same-syllable | La même syllabe au début, la même à la fin | Dit le nom de l'image modèle, puis entoure, parmi trois images, celle qui a la même syllabe, et colorie la case qui dit où on l'entend. | Syllabe d'attaque, deux images à comparer : chapeau / chameau | Syllabe d'attaque ou finale annoncée : bateau / gâteau, lapin / lavabo | Trouver la syllabe commune et sa place : mouton / chaton, pantalon / ballon | chapeau, chameau, chaton, mouton, bateau, gâteau, lapin, lavabo, ballon, salon, pantalon, moto, domino, piano. Jamais deux réponses : aucune autre image de la ligne n'a la syllabe | K-535 | 1 | ML.M5.14 |
| fr-literacy-2 | K | K:story-that-repeats | Le conte en randonnée : qui arrive ensuite ? | Écoute un conte court où une galette ou une moufle rencontre un animal après l'autre, puis remet les rencontres dans l'ordre sur le chemin. | Trois rencontres, un trait vers la bonne place | Quatre rencontres à numéroter | Cinq rencontres ; dessiner celle qui manque et dire ce que veut le dernier animal (l'implicite) | Texte original à écrire pour l'adulte (90 à 130 mots, refrain répété) ; aucun texte d'éditeur. Animaux des bois et de la ferme : souris, grenouille, lapin, renard, ours | K-743, K-379 | 1 | ML.M4.26 |
| fr-literacy-3 | K | K:character-feelings | Que ressent le personnage ? Que veut-il ? | Écoute trois petits moments d'histoire et relie chaque personnage au visage qui montre ce qu'il ressent, puis choisit l'image de ce qu'il veut. | Joie, tristesse, colère | Joie, tristesse, colère, peur | Deux moments de la même histoire : le sentiment a changé ; surprise et fierté en plus | Phrases lues par l'adulte : « Inès a perdu son doudou dans la cour. » « Malo a réussi à nouer ses lacets. » Un seul visage possible par moment | G3-679, G1-734 | 1 | ML.M5.26 · ML.M4.26 |
| fr-literacy-4 | K | K:say-close-sounds | Je prononce bien : des sons qui se ressemblent | Dit le nom de chaque image, écoute sa bouche, et relie l'image au bon son (deux colonnes, un symbole et une image repère par son). | Deux sons, quatre images | Deux sons, six à huit images | Paires minimales à entourer après avoir écouté le mot : boule / poule | Fiches : f/v, s/z · p/b, t/d, k/g · a/an, o/on, é/in · ch/s, ch/j, ch/z · br, cr, bl, pl, sl. Mots : poule / boule, pain / bain, douche / touche, chat / champ, pot / pont, chou / joue, bras, crabe, blé, plume, slip | K-328 | 3 | ML.M4.7 · ML.M5.21 · ML.M5.6 · ML.M5.7 · ML.M4.6 · ML.M5.16 |
| fr-literacy-5 | K | K:letter-case | Capitale, scripte, cursive : trois écritures, un seul mot | Relie la même lettre, puis le même mot, dans les trois écritures. | Quatre lettres : capitale et scripte | Cinq lettres : capitale, scripte, cursive | Quatre mots courts dans les trois écritures, un mot voisin en trop | Lettres dont le tracé change beaucoup : a, b, e, f, g, r, s. Mots : lune, vélo, ami, robe ; intrus : lame, rose. Cursive : la police du type G2-377 en français | K-222 | 1 | ML.M5.18 · ML.M4.18 |
| fr-literacy-6 | K | K:cursive-letters | Les lettres cursives de GS : {FAMILLE} | Suit la lettre avec le doigt, la repasse sans lever le crayon, puis l'écrit entre deux lignes jusqu'au bout, puis sur la ligne vide. | Une lettre, grand interligne (environ 1 cm), repassage | Deux ou trois lettres de la famille, interligne moyen, repasser puis écrire | Toute la famille, modèle au début de ligne seulement | Quatre familles : e, l · i, u, t · c, a, o, d · m, n, p. Point de départ marqué, sens de la flèche, pas de lignes Seyès en GS | G2-377 (moteur cursif français) | 4 | ML.M5.30 · ML.M4.31 |
| fr-literacy-7 | K | K:cursive-joins | J'attache les lettres : {FAMILLE} | Repasse deux lettres attachées, les écrit d'un seul geste, puis écrit un petit mot. | el, le, il, lu | ou, mi, ma, no et les mots ami, lune | Son prénom d'après le modèle de l'adulte (ligne vide) et moto, lilas | Ne lever le crayon que là où le tracé français le demande (avant a, c, d, o) ; points et accents à la fin du mot | G2-385 | 2 | ML.M5.29 · ML.M4.28 · ML.M5.30 · ML.M5.37 |
| fr-literacy-8 | K | K:say-what-i-did | Ce que je vais faire, ce que je fais, ce que j'ai fait | Range trois images d'une activité (avant, pendant, après) et dit une phrase pour chacune ; l'adulte écrit la phrase du camarade. | Trois images, une activité | Deux activités mélangées | Il manque l'image « après » : la dessiner et raconter ce que le camarade a fait | Planter un haricot, faire une salade de fruits, construire une tour, peindre un masque. Phrases : « Je vais couper… », « Je coupe… », « J'ai coupé… » | K-381 | 1 | ML.M4.8 · ML.M4.9 · ML.M5.8 |
| fr-literacy-9 | K | K:say-when | Hier, aujourd'hui, demain : le verbe change | Écoute la phrase et pose le jeton sous hier, aujourd'hui ou demain ; puis dit la phrase pour l'image. | Passé ou maintenant, quatre images | Hier, aujourd'hui, demain, six images | Compléter à l'oral : « Hier il a sauté, aujourd'hui il… » | Verbes : sauter, manger, dessiner, dormir, prendre, faire (il a pris, il a fait : formes à entendre juste). Futur : « il va sauter » et « il sautera » | G1-595 | 1 | ML.M5.4 · ML.M4.4 |
| fr-literacy-10 | K | K:say-who | Il, elle, ils, elles, nous : qui fait quoi ? | Écoute la phrase et entoure l'image qui va avec le pronom entendu. | Il ou elle | Il, elle, ils, elles avec un indice sonore : il dort, ils dorment | Nous, vous, on : qui parle ? Dire la phrase de l'image | Seulement des verbes où l'on entend la différence au pluriel : dort / dorment, lit / lisent, boit / boivent, met / mettent | G1-352 sans lecture | 1 | ML.M5.3 · ML.M4.3 |
| fr-literacy-11 | K | K:tale-characters | Portraits de personnages : le loup, l'ogre, la sorcière, le renard | Écoute la devinette, entoure le personnage, puis relie chaque personnage à ce qu'on trouve toujours avec lui dans les contes. | Trois personnages, devinettes simples | Quatre personnages et leurs objets | Un personnage qui surprend : le loup gentil ; dire ce qui change | Loup, ogre, sorcière, renard, fée, princesse. Bottes de sept lieues, balai, baguette, forêt. Ton gai, rien d'effrayant. Demande des images : vœux ci-dessous | K-944 | 1 | ML.M5.24 |
| fr-literacy-12 | K | K:same-tale-two-languages | La même histoire en deux langues | Écoute le même petit conte en français et dans une autre langue, puis entoure les mots et les images qu'on retrouve dans les deux. | Relier les deux couvertures du même conte | Le titre et deux personnages en deux langues | Dessiner ce qui était pareil, dire un mot appris dans l'autre langue | Le Petit Chaperon rouge / Little Red Riding Hood / Caperucita Roja / Rotkäppchen / Cappuccetto Rosso. Une ligne vide pour une langue de la classe | K-943, K-350 | 1 | ML.M4.21 |
| fr-literacy-13 | K | K:class-tools | Les outils de la classe : calendrier, étiquettes, frise | Relie chaque question à l'affichage qui donne la réponse, puis va chercher un modèle dans la frise ou l'étiquette pour écrire. | Trois outils, trois questions | Quatre outils : date, prénoms, météo, lettres | Trouver le modèle et recopier le mot en capitales | « Quel jour sommes-nous ? » « Qui est absent ? » « Comment écrit-on A ? » « Où range-t-on les feutres ? » | K-905 | 1 | ML.M4.24 · ML.M4.37 |
| fr-literacy-14 | K | K:text-layouts | Lettre, recette, conte, documentaire : je les reconnais à leur mise en page | Regarde des textes en miniature (lignes grises, titres, images) et dit lequel est la lettre, la recette, le conte, le documentaire ou la notice. | Lettre ou recette | Lettre, recette, conte, documentaire | Remettre à leur place les parties : titre, liste des ingrédients, signature | Indices : date et signature ; liste et étapes numérotées ; « Il était une fois » ; photo légendée | K-938 | 1 | ML.M5.23 |
| fr-literacy-15 | K | K:cvc-build | J'écris moto, vélo, lavabo avec les lettres mobiles | Dit le mot, frappe les syllabes, puis colle ou écrit en capitales les lettres de chaque syllabe. | Une lettre manque dans chaque syllabe | Mot de deux syllabes, lettres à remettre | Mot de trois syllabes, sans modèle ; chercher une lettre dans la frise | Mots transparents seulement : vélo, moto, lama, judo, menu, tapis (s muet en gris) à éviter en facile ; lavabo, domino, tomate au niveau difficile (e muet en gris) | K-734 | 1 | ML.M5.35 · ML.M5.37 · ML.M5.32 |

### CP

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-literacy-16 | 1 | 1:letter-sound-intro | Fiche de son : {GRAPHÈME} | Écoute le son dans quatre mots illustrés, dit où il est, repère le graphème dans des mots en trois écritures et l'écrit en cursive sur les lignes Seyès. | J'entends, je vois : images et repérage | J'entends, je repère, j'écris le graphème et deux syllabes | Distinguer d'un son voisin, écrire trois mots dictés | 33 fiches : tableau « Ordre des sons du CP ». Un seul type, une fiche par leçon (champ prefer) | G1-311, G1-681 et suivants | 34 | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 · F.CP.4 · F.CP.3 · F.CP.58 |
| fr-literacy-17 | 1 | 1:letter-sound-intro | Je lis avec {GRAPHÈME} : syllabes, mots, phrases | Lit à voix haute le tableau de syllabes, puis les mots, puis une phrase entièrement déchiffrable ; encode deux mots sous une image. | Tableau de syllabes et trois mots | Syllabes, six mots, une phrase ; un mot à encoder | Un petit texte de trois à cinq phrases, une question dont la réponse est dans le texte | 33 fiches, mêmes unités que la fiche de son ; seulement des graphèmes déjà vus, lettres muettes en gris, mots-outils de la liste annoncés en haut | G1-306, G1-332 | 36 | F.CP.1 · F.CP.25 · F.CP.8 · F.CP.27 · F.CP.4 · F.CP.3 · F.CP.58 |
| fr-literacy-18 | 1 | 1:dictation | Dictée : {UNITÉ} | Écoute, répète, écrit en cursive, puis se relit et corrige au crayon vert avec le modèle replié en bas de page. | Syllabes dictées, premières lettres données | Mots dictés, une ligne par mot | Une phrase dictée avec majuscule et point | Unités : syllabes de la période 1 (li, ra, fou, ché) · mots avec lettre muette (chat, petit, grand, souris) · phrase de fin d'année. Texte du maître au verso | G1-723 | 2 | F.CP.29 · F.CP.27 · F.CP.28 · F.CP.56 |
| fr-literacy-19 | 1 | 1:copy-words-and-sentences | Copier sans erreur : {UNITÉ} | Lit le modèle, le découpe d'un trait, le cache, l'écrit en cursive, compare et coche. | Des syllabes et des mots | Des mots avec lettres muettes, une phrase courte | Trois phrases, copiées par groupes de mots | Mots : lune, vélo, petit, souris, maman. Phrase : « Le mouton dort dans le pré. » Modèle en scripte, copie en cursive | G2-642 | 2 | F.CP.30 · F.CP.32 · F.CP.33 · F.CP.31 |
| fr-literacy-20 | 1 | 1:read-with-punctuation | Ma voix suit la ponctuation | Colorie les points, les ? et les !, lit chaque phrase trois fois : elle descend, elle monte, elle s'exclame. | Trois phrases, point ou ? | Six phrases, . ? ! | Un petit dialogue à deux voix | « Tu viens ? » « Tu viens. » « Tu viens ! » ; phrases déchiffrables de la période 3 | G2-930 | 1 | F.CP.12 · F.CP.13 |
| fr-literacy-21 | 1 | 1:letters-that-change-sound | s, c, g : je regarde les lettres d'à côté | Regarde la lettre qui suit c ou g, ou celles qui entourent s, et range le mot dans la colonne de son bruit. | c : [k] ou [s] | g : [g] ou [j] ; s : [s] ou [z] | Compléter an / am, on / om, in / im devant m, b, p | canard, école, citron, cerise ; gare, légume, girafe, nuage ; salade, tasse, rose, valise ; lampe, tambour, pompier, timbre, sapin | G2-326 | 1 | F.CP.58 |
| fr-literacy-22 | 1 | 1:agreement-chain | La chaîne d'accords : un petit chat, des petits chats | Regarde l'image, choisit le déterminant et la forme du nom et de l'adjectif, puis relie d'un arc les lettres qui marquent l'accord. | Un / une avec petit, petite | Singulier et pluriel : le s sur le nom et l'adjectif | Écrire le groupe entier pour l'image | Adjectifs réguliers : petit, grand, noir, vert, joli, rond. Noms : chat, chatte, sac, robe, ballon, tortue | G2-349 | 1 | F.CP.67 · F.CP.61 |
| fr-literacy-23 | 1 | 1:silent-final-letters | chat, chaton : la lettre que je n'entends pas | Lit le mot, dit sa famille, trouve la lettre muette et l'écrit. | Griser la lettre muette de mots connus | Trouver la lettre avec un mot de la famille | Choisir entre d, t, s, p et écrire le mot | chat / chaton, dent / dentiste, grand / grande, petit / petite, gros / grosse, bras / brasser à éviter, lait / laitier, bond / bondir, galop / galoper, éclat / éclater | G2-643 | 1 | F.CP.4 · F.CP.59 · F.CP.28 |
| fr-literacy-24 | 1 | 1:accents | Accent aigu, accent grave, accent circonflexe | Nomme l'accent, colorie é, è, ê de trois couleurs, puis pose le bon accent. | Reconnaître et nommer | é ou è : compléter | é, è, ê, à, où : compléter et lire | vélo, école, bébé, poupée ; mère, chèvre, règle, rivière ; tête, fête, forêt, fenêtre. Sans accent en piège : belle, verte | G2-325 | 1 | F.CP.57 |
| fr-literacy-25 | 1 | 1:tu-or-vous | Salut ou bonjour ? Tu ou vous ? | Regarde à qui l'enfant parle et choisit ce qu'il dit. | Bonjour, salut, au revoir | Tu ou vous | Transformer une demande : « Passe la gomme ! » devient « Tu peux me passer la gomme, s'il te plaît ? » | Camarade, petite sœur, directrice, boulanger, voisine, médecin. Le maître ou la maîtresse : « tu » ou « vous » selon les écoles : ne pas l'employer | G3-696 | 1 | F.CP.46 · F.CP.55 |
| fr-literacy-26 | 1 | 1:who-does-the-action | Qui fait quoi ? Le verbe change | Entoure qui fait l'action, puis choisit la phrase qui va avec l'image et observe ce qui change dans le verbe. | Trouver qui fait l'action | Un ou plusieurs : le chat dort, les chats dorment | Hier, aujourd'hui, demain : trois phrases, le verbe souligné | dormir, chanter, jouer, sauter ; il chante / ils chantent : on n'entend pas, on voit | G1-781, G1-595 | 2 | F.CP.68 · F.CP.61 · F.CP.69 |
| fr-literacy-27 | 1 | 1:to-be-and-to-have | Être et avoir au présent : {VERBE} | Relie pronom et forme, puis complète des phrases avec l'image. | Je, tu, il, elle | Les six personnes | Être ou avoir ? Compléter un petit texte | Deux fiches : être · avoir. « Je suis en classe. » « Nous avons un chat. » Pas d'autre temps | G2-336 | 2 | F.CP.70 · F.CP.69 |
| fr-literacy-28 | 1 | 1:negative-sentences | Il pleut. Il ne pleut pas. Quelle pluie ! | Lit la phrase, regarde l'image, choisit la phrase vraie, puis écrit la phrase avec ne… pas. | Reconnaître la phrase négative | Encadrer le verbe avec ne et pas | Dire la même chose en s'exclamant : Quel… ! Comme… ! | « Le chat dort. » « Le chat ne dort pas. » « Il n'aime pas la soupe. » (n' au niveau difficile) | G1-341 | 1 | F.CP.63 |
| fr-literacy-29 | 1 | 1:write-in-the-style-of | J'écris à la façon de… : une ritournelle de plus | Lit une petite ritournelle, observe ce qui revient, puis écrit un couplet avec d'autres mots. | Changer un mot dans chaque vers | Écrire un vers de plus | Écrire un couplet entier, la banque de mots en aide | Texte original : « Dans ma maison il y a un chat, dans mon chat il y a… » ; ou « J'aime le lundi pour… ». Aucun texte d'auteur sous droits | G1-744 | 1 | F.CP.37 |

### CE1

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-literacy-30 | 2 | 2:one-sound-several-spellings | Un son, plusieurs écritures : {SON} | Classe des mots illustrés selon l'écriture du son, puis choisit la bonne écriture dans des phrases. | Deux écritures, colonnes avec modèle | Trois écritures | Compléter un petit texte, justifier par la place dans le mot ou la famille | [é] et [è] : école, marcher, nez ; règle, balai, reine, jouet · [o] et [in] : moto, taupe, bateau ; lapin, pain, ceinture, timbre · ail / aille, eil / eille, euil / euille : travail, paille, soleil, abeille, écureuil, feuille, fenouil, grenouille | G2-326, G2-324 | 3 | F.CE1.2 · F.CE1.3 · F.CE1.50 |
| fr-literacy-31 | 2 | 2:spelling-rules | Nouvelles règles pour G2-315, G2-324, G2-325, G2-326 : c ou ç, g / ge / gu | Comme sur les pages publiées : lit la règle, complète, entoure, trie. | c ou ç | g ou ge devant a, o | g, ge ou gu, six mots à écrire | garçon, leçon, glaçon, façade, balançoire, citron ; pigeon, plongeoir, orangeade, nageoire, girafe ; guitare, guêpe, bague, baguette | spelling-rules.fr.json (deux règles de plus, aucun numéro) | 1 | F.CE1.51 |
| fr-literacy-32 | 2 | 2:dictation | La dictée préparée : {UNITÉ} | Lit et prépare le texte, cache, écrit sous la dictée, puis relit trois fois : les mots, les accords, le verbe. | Dictée à trous | Six à huit mots et une phrase | Trois phrases, une flèche de l'adjectif au nom, du verbe au sujet | Mots · phrases avec accords (« Les petites filles jouent dans la grande cour. ») · bilan avec passé composé. Texte du maître et corrigé | G2-709 | 3 | F.CE1.21 · F.CE1.49 · F.CE1.22 |
| fr-literacy-33 | 2 | 2:negative-exclamative | Forme négative, forme exclamative | Reconnaît la forme de la phrase puis la transforme. | Encadrer le verbe avec ne… pas | Affirmative vers négative et retour | Vers la forme exclamative : « Ce gâteau est bon. » « Que ce gâteau est bon ! » | n' devant voyelle ; Quel, quelle, que, comme | G2-725 | 1 | F.CE1.55 |
| fr-literacy-34 | 2 | 2:verb-stem-ending | Radical et terminaison : chant-e, chant-ons | Coupe le verbe d'un trait entre radical et terminaison, colorie la terminaison, retrouve l'infinitif. | Trois formes d'un même verbe | Six formes, écrire l'infinitif | Reconstruire : radical + terminaison pour le pronom donné | chanter, parler, danser, regarder, laver, jouer, dessiner. Sans nageons ni lançons (réservés au CE2) | G2-330 | 1 | F.CE1.59 |
| fr-literacy-35 | 2 | 3:subject-verb-agreement | Le chien aboie, les chiens aboient : le -nt du pluriel | Trouve le sujet, dit s'il y en a un ou plusieurs, écrit -e ou -ent. | Relier sujet et verbe | Compléter la terminaison | Passer toute la phrase au pluriel : déterminant, nom, verbe | chanter, jouer, manger, voler, sauter, nager. « Les oiseaux chantent. » On n'entend pas -ent | G3-452 | 1 | F.CE1.22 · F.CE1.58 |
| fr-literacy-36 | 2 | 2:noun-group-agreement | Accorder le groupe nominal : {UNITÉ} | Observe le déterminant, écrit le nom et l'adjectif au bon genre et au bon nombre, relie les marques. | Une marque à ajouter : -e ou -s | Le groupe entier à compléter | Transformer : un voisin bavard, une voisine bavarde, des voisines bavardes | Trois fiches : féminin · pluriel · chaîne complète. Adjectifs : bavard, grand, petit, joli, bleu, rond, vert, lourd, court ; noms : voisin / voisine, ami / amie, marchand / marchande, fleur, ballon | G2-349 | 3 | F.CE1.22 · F.CE1.57 |
| fr-literacy-37 | 2 | 2:rewrite-with-a-constraint | Je réécris avec une contrainte | Lit un petit texte et le réécrit en suivant la consigne, puis entoure tout ce qui a changé. | Changer le personnage : Léo devient Léa | Il devient ils | Ajouter un personnage ou un lieu, sans changer la fin | Textes de 25 à 45 mots, verbes en -er, être, avoir au présent | G2-355 | 1 | F.CE1.31 |
| fr-literacy-38 | 2 | 2:verb-tenses | Conjuguer {VERBES} : {TEMPS} | Observe le verbe modèle, complète le tableau des six personnes, puis des phrases avec image. | Terminaisons à choisir | Tableau et trois phrases | Tableau vide, phrases, un intrus à trouver | Fiches : imparfait, futur, passé composé des verbes en -er · les mêmes temps de être et avoir. CE2 : deux fiches bilan (imparfait, futur) avec nager et lancer. Repères : hier, chaque été, demain, la semaine prochaine | G2-317, G2-334, G2-336 (verb-forms.fr.json, unités de temps en plus) | 8 | F.CE1.60 · F.CE2.51 · F.CE2.52 |
| fr-literacy-39 | 2 | 2:change-the-tense | Je change le temps de la phrase | Souligne le verbe, repère le mot de temps, réécrit la phrase au temps demandé. | Choisir le verbe qui va avec hier, maintenant, demain | Réécrire quatre phrases | Réécrire un petit texte de quatre phrases | Deux séries : imparfait / futur · présent / passé composé. Verbes en -er, être, avoir seulement | G2-337 | 2 | F.CE1.58 · F.CE1.60 |
| fr-literacy-40 | 2 | 2:language-levels | Familier, courant ou soutenu ? | Range les mots de même sens dans trois colonnes, puis choisit celui qui convient à la situation. | Familier ou courant | Les trois niveaux | Réécrire une phrase familière pour l'adresser à la directrice | bagnole / voiture / automobile ; bouquin / livre / ouvrage ; bosser / travailler / œuvrer ; pote / ami / compagnon ; rigoler / rire / se divertir à éviter (sens différent). Aucun mot grossier | G2-926 | 1 | F.CE1.44 · F.CE1.38 |

### CE2

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-literacy-41 | 3 | 3:liaisons | Je fais les liaisons | Marque d'un arc la liaison, dit quel son on entend ([z], [n], [t]), lit la phrase à voix haute. | Les, des, mes + voyelle | Un, mon, petit, ils, nous | Un texte à préparer ; les endroits sans liaison : et‑elle, les | héros, les | haricots | les amis, un ours, mon école, ils arrivent, petit enfant, deux heures ; h aspiré : les hiboux, les haricots, les héros | G2-930 | 1 | F.CE2.6 |
| fr-literacy-42 | 3 | 3:negative-and-exclamative | Ne… jamais, ne… plus, ne… rien ; Quelle chance ! | Transforme la phrase, choisit la négation qui a le bon sens, passe à la forme exclamative. | ne… pas, ne… plus | ne… jamais, ne… rien, ne… personne | Répondre à des questions par des phrases négatives ; Quel, que, comme | toujours / jamais, encore / plus, tout / rien, quelqu'un / personne | G3-451 | 1 | F.CE2.46 |
| fr-literacy-43 | 3 | 3:who-is-it-chain | Le renard, il, l'animal, ce rusé : la chaîne des reprises | Colorie de la même couleur tous les mots qui désignent le même personnage, puis répond : qui est « il » à la ligne 6 ? | Un personnage, pronoms sujets | Deux personnages, pronoms et noms de reprise | Deux personnages du même genre : le sens décide ; le, lui, leur en plus | Textes originaux de 80 à 140 mots ; le CE1 garde G2-353 et G2-355 | G2-353 | 1 | F.CE2.10 |
| fr-literacy-44 | 3 | 3:third-group-verbs | {VERBES} : {TEMPS} | Observe les formes, entoure ce qui change dans le radical, complète le tableau, puis des phrases. | Relier pronom et forme | Tableau et phrases | Texte à trous, plusieurs verbes mélangés, infinitif à retrouver | Fiches : présent de faire et dire · aller et venir · voir et prendre · pouvoir et vouloir ; imparfait de faire, dire, voir, prendre ; futur de aller, venir, pouvoir, voir ; passé composé avec avoir (fait, dit, vu, pris, pu, voulu) · avec être (allé, venu). Exactement les huit verbes du programme | G2-336 (tableau des personnes) | 8 | F.CE2.51 |
| fr-literacy-45 | 3 | 3:dictation | La dictée préparée au CE2 : {UNITÉ} | Prépare le texte, explique ses choix, écrit sous la dictée, relit avec la grille : mots, accords, verbes, accents. | Dictée à trous | Quatre phrases | Six à sept phrases, puis dictée négociée à deux | Verbes au présent · accords dans la phrase. Textes originaux : le marché, la classe verte, le jardin de l'école | G2-709 | 2 | F.CE2.19 · F.CE2.41 |
| fr-literacy-46 | 3 | 3:adverbs | L'adverbe : lentement, souvent, ici | Trouve le mot qui dit comment, quand ou où, vérifie qu'il ne change jamais, forme un adverbe en -ment. | Trier : comment, quand, où | lent, lente, lentement : former l'adverbe | Adjectif ou adverbe ? Choisir dans la phrase | lentement, doucement, calmement, rapidement, souvent, toujours, hier, demain, ici, dehors, trop, bien. Sans prudemment ni constamment | G2-869 | 1 | F.CE2.47 |
| fr-literacy-47 | 3 | 3:plural-nouns | Pluriels et féminins difficiles : {UNITÉ} | Range les mots selon leur marque, écrit le pluriel ou le féminin, l'emploie dans un groupe nominal. | Deux marques, modèle donné | Trois marques | Écrire le groupe nominal entier | Pluriels : bateaux, jeux, journaux, chevaux ; bijoux, cailloux, choux, genoux, hiboux, joujoux, poux ; mais des clous, des trous ; nez, souris, croix ne changent pas. Féminins : heureuse, vive, sportive, première, légère, belle, blanche, douce, longue | G2-328 | 2 | F.CE2.49 · F.CE2.19 |
| fr-literacy-48 | 3 | 3:copy-with-layout | Copier un poème, une lettre, un tableau | Observe la mise en page (retraits, lignes sautées, colonnes), copie en cursive sans erreur, compare avec la grille. | Une strophe de quatre vers | Une lettre courte : date, formule, signature | Dix lignes avec titre, liste et tableau, temps noté | Textes originaux ou du domaine public (La Fontaine : deux ou quatre vers cités exactement) | G3-401 | 1 | F.CE2.20 |
| fr-literacy-49 | 3 | 3:accents-in-closed-syllables | Pourquoi pas d'accent dans belle ? | Découpe le mot en syllabes, regarde la lettre après le e, décide : accent ou pas d'accent. | é ou è | è ou e devant deux consonnes : mère, merci, belle | Compléter un texte ; â, ê, î, ô et les mots à, là, où | chèvre, collègue, zèbre ; verre, terre, escargot, restaurant, assiette ; fenêtre, hôpital, pâte / patte | G2-315 | 1 | F.CE2.42 |
| fr-literacy-50 | 3 | 3:transform-a-text | Je transpose un texte | Réécrit un court texte à un autre temps ou à une autre personne et entoure toutes les modifications. | Une phrase après l'autre, verbe souligné | Je devient nous | Présent vers imparfait, mots de temps à changer aussi | Textes de 40 à 70 mots ; seulement les verbes du programme | G2-355 | 1 | F.CE2.51 · F.CE2.21 |
| fr-literacy-51 | 3 | 3:subject-verb-agreement | J'accorde le verbe avec son sujet : {UNITÉ} | Pose la question « qui est-ce qui ? », souligne le sujet en bleu, le verbe en rouge, écrit la terminaison. | Sujet juste avant le verbe | Deux sujets : Léa et Karim ; pronoms | Sujet éloigné du verbe : Les enfants de la voisine jouent | Deux fiches : un ou plusieurs sujets · le sujet se cache. Terminaisons -e / -ent, -t / -ent, est / sont, a / ont, va / vont | G3-452 | 2 | F.CE2.50 |
| fr-literacy-52 | 3 | 3:homophones | a ou à, et ou est, son ou sont, on ou ont | Essaie le mot témoin (avait, et puis, était, étaient, avaient, il), choisit, puis écrit. | Une paire, mot témoin écrit | Une paire, mot témoin à trouver | Deux paires mêlées dans un texte | Deux fiches : a / à et et / est · son / sont et on / ont | G3-759, G3-933 | 2 | F.CE2.19 · F.CE2.41 |
| fr-literacy-53 | 3 | 2:language-levels | Je change de niveau de langue | Lit deux scènes, dit qui parle à qui, réécrit la phrase pour l'autre situation, puis la joue. | Reconnaître le niveau | Réécrire : « T'as vu mon bouquin ? » | Écrire les répliques d'un jeu de rôles : à l'ami, à la bibliothécaire | bouquin / livre / ouvrage, gosse / enfant, boulot / travail / emploi, flotte / eau ; « T'as » / « As-tu », « Je sais pas » / « Je ne sais pas » | G2-926 | 1 | F.CE2.34 · F.CE2.39 · F.CE2.26 |
| fr-literacy-54 | 3 | 3:word-fluency | Une minute, un thème : le plus de mots possible | Écrit ou dit en une minute tous les mots d'un thème, compte, puis les range : noms, verbes, adjectifs. | Banque de départ de six mots | Thème donné, trois colonnes | Deux thèmes ; réemployer cinq mots dans un texte | La forêt, la mer, la cuisine, les émotions, le sport. Score comparé seulement à soi-même, une semaine plus tard | G1-608 | 1 | F.CE2.40 · F.CE2.28 |

### Units of the shared pages

| id | units |
|---|---|
| fr-literacy-4 | f/v, s/z, p/b, t/d, k/g · ch/s, ch/j, ch/z ; br, cr, bl, pl · a/an, o/on, é/in |
| fr-literacy-6 | e, l · i, u, t · c, a, o, d · m, n, p |
| fr-literacy-7 | el, le, il, lu, ou, mi, ma · mon prénom, ami, lune, moto, lilas |
| fr-literacy-16 | a, i, o · u, é · l, r · s, m · f, e · ch, ou · v, j · n, p · t · d · on, om · b · an, am · c, k, qu · g, gu · è, ê, e de elle et mer · oi · eu, œu · b ou d · z, s, y · in, im, un · ain, ein · au, eau · en, em · ai, ei, h · c, ç · g, ge · er, ez, et · gn · ill · ail, eil, euil, ouil · ien, oin, ph · y, x, w, tion |
| fr-literacy-17 | a, i, o · u, é · l, r · s, m · f, e · ch, ou · v, j · n, p · t · d · on, om · b · an, am · c, k, qu · g, gu · è, ê, e de elle et mer · oi · eu, œu · b ou d · z, s, y · in, im, un · ain, ein · au, eau · en, em · ai, ei, h · c, ç · g, ge · er, ez, et · gn · ill · ail, eil, euil, ouil · ien, oin, ph · y, x, w, tion |
| fr-literacy-18 | dictée de syllabes · dictée de mots avec une lettre muette, puis une phrase |
| fr-literacy-19 | des mots · une phrase |
| fr-literacy-26 | le sujet et le verbe · hier, aujourd'hui, demain |
| fr-literacy-27 | être · avoir |
| fr-literacy-30 | [é] et [è] · [o] et [in] · ail, eil, euil, ouil |
| fr-literacy-32 | dictée de mots · dictée de phrases avec accords · dictée bilan |
| fr-literacy-36 | féminin · pluriel · chaîne complète |
| fr-literacy-38 | imparfait des verbes en -er · imparfait de être et avoir · futur des verbes en -er · futur de être et avoir · passé composé des verbes en -er · passé composé de être et avoir · imparfait · futur |
| fr-literacy-44 | présent de faire et dire · présent de aller et venir · présent de voir et prendre · présent de pouvoir et vouloir · imparfait de faire, dire, voir, prendre · futur de aller, venir, pouvoir, voir · passé composé avec avoir · passé composé avec être |
| fr-literacy-45 | dictée avec verbes au présent · dictée avec accords |
| fr-literacy-47 | pluriels en -x, -aux, -eux · féminins des adjectifs et des noms |
| fr-literacy-51 | un sujet, plusieurs sujets · sujet éloigné ou pronom |
| fr-literacy-52 | a ou à, et ou est · son ou sont, on ou ont |

### Pictures to look for or draw

The French picture vocabulary has no entry found for: ogre, sorcière, fée, princesse, doudou, lacet, haricot, champ, douche, lavabo, wagon, poing, reine, roi, taupe, poulet, vent, feu, roue, ruche, savon, caillou, bijou, journal, trou, école, mur, mouche. The builder of a NEEDS page checks the live library first, then replaces the word where another word teaches the same, and draws only what a page cannot do without: the characters of the tales (GS), roue, feu, école, bijou, caillou, journal.

## 7. Sibling list: what must be native

For all of them: texts are written new in French, never translated; children of a French class (Inès, Malo, Léa, Karim, Jeanne, Noé, Awa); CP texts keep to the sounds taught by that week; French punctuation (space before : ; ? !, « »); audio script in French. Then, type by type:

| type | first lesson | what must be native |
|---|---|---|
| K-921 | frk rentree-ecouter-parler#mon-prenom | French names of the class; accents kept on capitals (É, È, Ï); cursive under the capitals |
| K-922 | frk rentree-ecouter-parler#bonjour-je-m-appelle | Bonjour / au revoir / je m'appelle, vouvoiement with adults in the last image |
| K-923 | frk rentree-ecouter-parler#regles-de-parole | The coin regroupement: lever le doigt, écouter, attendre |
| K-903 | frk rentree-ecouter-parler#loto-sonore | Sounds of a French street and home; no word to read |
| K-930 | frk rentree-ecouter-parler#chuchoter-parler-chanter | Voices: chuchoter, parler, chanter, crier dehors |
| G1-964 | frk geste-graphisme#je-m-installe-pour-ecrire | Tripod grip and sheet tilt for right and left handers, French wording la pince |
| K-911 | frk syllabes#les-mots-de-la-phrase | Sentences of 3 to 6 words, no élision in easy and core (l'ami counts as two words: hard, teacher note) |
| K-904 | frk syllabes#mot-long-mot-court | French long and short words: train, ours, lion / coccinelle, hippopotame, papillon; oral syllables only |
| K-912 | frk syllabes#enlever-ajouter-inverser | French words where the part left is itself a picture (parapluie, pluie); each one checked aloud against the vocabulary; adding and inverting done with clapped syllables |
| K-935 | frk mots-categories#mimer-les-verbes | marcher, ramper, bondir, voler, nager, galoper |
| K-925 | frk ecouter-des-histoires#je-decouvre-un-album | la couverture, le titre, l'auteur, l'illustratrice, le dos |
| K-917 | frk ecouter-des-histoires#de-gauche-a-droite | Direction of writing on a French sentence in cursive |
| K-742 | frk ecouter-des-histoires#qui-ou-quoi | An original story of 90 to 130 words read by the adult, French setting (marché, square, école) |
| G1-687 | frk ecouter-des-histoires#j-ecoute-et-je-reponds | Original story of 120 to 150 words, everyday French school life |
| K-910 | frk comptines-rimes#dire-des-comptines | Traditional comptines in the public domain, quoted exactly (Une souris verte, Am stram gram), source checked |
| K-537 | frk comptines-rimes#memory-des-rimes | French rhyme pairs by sound, not by spelling: lapin / sapin, mouton / bouton, chat / rat, lune / prune |
| K-914 | frk comptines-rimes#pareil-ou-pas | French minimal pairs: poule / boule, bain / main, chat / rat; the adult says both words |
| G1-726 | frk alphabet-trois-ecritures#b-d-p-q | b, d, p, q in script beside cursive, French words: bol, dos, pot, coq |
| K-535 | frk entendre-les-sons#le-meme-premier-son | French first sounds, not letters: cerise / souris yes, citron / canard no |
| K-916 | frk entendre-les-sons#fusionner-avec-des-jetons | French words of 2 to 4 sounds: feu, chat, roue, lune, moto; silent letters never counted |
| K-927 | frk dire-raconter#je-raconte | Hand of the story: qui, quand, où, quoi, ce que j'ai ressenti |
| K-928 | frk dire-raconter#devinettes | Riddles written in French, one right answer |
| K-937 | frk dire-raconter#j-allonge-ma-phrase | Joining words parce que, pour, quand, qui |
| K-940 | frk contes-et-personnages#que-va-t-il-se-passer | New story moments, one likely outcome each |
| K-941 | frk contes-et-personnages#je-raconte-le-conte | Les Trois Petits Cochons or Boucle d'or, retold in own words |
| K-944 | frk contes-et-personnages#theatre-de-marottes | Animals of the retold tale and their lines in French |
| K-943 | frk contes-et-personnages#comparer-deux-contes | Two tales known in France (Le Petit Chaperon rouge, Le Loup et les sept chevreaux), own retelling |
| K-832 | frk contes-et-personnages#cette-histoire-me-rappelle | Short original story, connections ça me rappelle |
| K-905 | frk a-quoi-servent-les-ecrits#les-ecrits-autour-de-nous | French signs and packaging words: BOULANGERIE, ÉCOLE, POSTE, LAIT; no brand |
| K-938 | frk a-quoi-servent-les-ecrits#album-poesie-documentaire | album, poésie, documentaire: three short original texts |
| K-947 | frk a-quoi-servent-les-ecrits#suivre-une-recette | A French class recipe: salade de fruits or gâteau au yaourt |
| K-739 | frk a-quoi-servent-les-ecrits#a-qui-j-ecris | lettre, carte postale, message, affiche; La Poste is not named, yellow letter box |
| K-907 | frk premiers-ecrits#je-dicte-tu-ecris | Dictée à l'adulte: the adult writes, rereads, the child checks nothing changed |
| K-918 | frk premiers-ecrits#un-mot-dit-un-mot-ecrit | French sentence with short words, one dot per written word |
| K-837 | frk premiers-ecrits#je-memorise-un-mot | French words with regular spelling: papa, moto, vélo, lune, and the first mots-outils |
| G1-730 | frk premiers-ecrits#la-phrase-ecrite | French sentence without spaces, no élision before the hard level |
| K-920 | frk premiers-ecrits#mon-dessin-et-ma-phrase | Sentence starts J'ai vu, J'ai fait, Je suis allé(e) |
| K-951 | frk premiers-ecrits#mon-livre-prefere | French titles invented, no publisher's title |
| G1-679 | fr1 bienvenue-au-cp#regles-de-parole | Règles: je lève la main, j'écoute, je donne mon avis |
| G1-685 | fr1 bienvenue-au-cp#lettre-mot-phrase | lettre, mot, phrase with French examples incl. a one-letter word (à, y) in hard |
| K-628 | fr1 premiers-sons#mon-premier-livre | Texts of the French reading series only (books.fr.js), one stage per unit, silent letters grey |
| G2-638 | fr1 sons-c-g-e-oi-eu-z#point-question-exclamation | French punctuation spacing before ? and !, est-ce que and intonation questions, statement, question and order |
| G1-734 | fr1 comprendre-des-histoires#les-personnages | Characters le rusé, le peureux, le courageux in an original tale |
| G1-887 | fr1 comprendre-des-histoires#lire-entre-les-lignes | Original texts of 40 to 60 words, one safe inference each |
| G1-739 | fr1 comprendre-des-histoires#je-retourne-au-texte | Original text of ten lines, decodable up to stage 14, questions in French order |
| G1-747 | fr1 comprendre-des-histoires#un-mot-inconnu | Strategies: déchiffrer la syllabe, relire la phrase, chercher la famille du mot; no first-letter guessing from the picture |
| G1-886 | fr1 comprendre-des-histoires#je-pense-a-un-autre-livre | ça me rappelle un livre, un film, ma vie |
| G2-651 | fr1 vocabulaire#ranger-et-justifier | French category words: fruits, meubles, vêtements, outils; one intruder only |
| G2-652 | fr1 vocabulaire#mots-a-deux-sens | French homonyms with two library pictures: souris, glace, feuille, avocat, plume only if both pictures exist |
| G1-786 | fr1 sons-er-gn-ill-ail-ien#lire-de-plus-en-plus-vite | A text of 60 to 80 words, targets 30 then 50 words a minute as in the programme |
| G1-708 | fr1 ecrire-ses-textes#une-phrase-pour-une-image | Word box with determiner, French capital and point |
| G1-740 | fr1 ecrire-ses-textes#j-ecris-sur-moi | Je m'appelle, j'ai … ans, j'aime, je sais |
| G1-741 | fr1 ecrire-ses-textes#une-liste-un-mot | French shopping words; note starting Maman, or Papa, ending with the name |
| G1-750 | fr1 ecrire-ses-textes#mon-histoire-en-trois-images | First, then, last in French: d'abord, puis, à la fin |
| G1-742 | fr1 ecrire-ses-textes#je-relis-j-ameliore | Missing point and capital, an adjective to add on the right side of the noun |
| G1-692 | fr1 livres-poesie-parole#reciter-une-poesie | A poem in the public domain or original, 6 to 8 lines, rhyme checked aloud |
| G1-737 | fr1 livres-poesie-parole#quoi-de-neuf | Quoi de neuf ?: c'est quoi, d'où ça vient, pourquoi je l'ai apporté |
| G2-731 | fr1 livres-poesie-parole#je-m-ecoute-je-progresse | J'ai bien aimé…, je te conseille…, je n'ai pas compris… |
| G2-663 | fr1 livres-poesie-parole#a-la-bibliotheque | Shelves of a French school library (BCD): albums, documentaires, contes, bandes dessinées, poésies |
| G2-665 | fr1 livres-poesie-parole#mon-carnet-de-lecteur | French date form, avis with j'ai aimé parce que |
| G2-711 | fr2 lire-et-comprendre-des-recits#je-devine-je-verifie | Original story with French title; je pense que… |
| G2-714 | fr2 lire-et-comprendre-des-recits#ecrit-ou-a-deviner | Original story, questions sur les lignes and entre les lignes |
| G3-465 | fr2 lire-et-comprendre-des-recits#je-prouve-ma-reponse | vrai, faux, le texte ne le dit pas, with the line that proves it |
| G2-712 | fr2 lire-et-comprendre-des-recits#un-mot-difficile | French words whose sense the text gives; family and context as clues |
| G2-726 | fr2 classes-de-mots#nom-commun-nom-propre | Capital only on proper names in French: days, months, languages and nationality adjectives have none |
| G2-639 | fr2 classes-de-mots#les-determinants | un, une, des, le, la, les, l', mon, ce, trois; no case; gender by noun |
| G2-983 | fr2 classes-de-mots#l-adjectif-precise | French adjective place and agreement; petit before, noir after the noun |
| G3-661 | fr2 verbe-au-present#groupe-sujet-et-verbe | Qui est-ce qui … ? and c'est … qui; groupe sujet, verbe |
| G2-642 | fr2 cursive-et-copie#copier-par-groupes-de-mots | Copy by word groups with silent endings and accents to check |
| G2-919 | fr2 cursive-et-copie#recopier-un-texte | Seyès presentation: date, title, indent, ten lines |
| G2-643 | fr2 accords-groupe-nominal#la-lettre-muette-a-la-fin | Feminine and family instead of plural: grand / grande, petit / petite, gros / grosse, long / longue |
| G2-920 | fr2 familles-prefixes-suffixes#apprendre-ses-mots | Weekly French words with a trap marked: accent, double consonant, silent letter |
| G1-594 | fr2 ecrire-a-partir-d-images#et-mais-parce-que | et, mais, parce que, donc; no comma before et |
| G2-734 | fr2 ecrire-a-partir-d-images#le-portrait | French portrait words: cheveux bouclés, taille, caractère |
| G3-261 | fr2 futur-et-imparfait#passe-present-futur | passé, présent, futur; hier, autrefois, maintenant, demain, bientôt |
| G2-728 | fr2 futur-et-imparfait#raconter-hier-et-demain | passé composé for yesterday, futur proche and futur simple for tomorrow |
| G2-887 | fr2 lire-un-documentaire#histoire-ou-documentaire | récit and documentaire on the same animal, own texts |
| G2-660 | fr2 lire-un-documentaire#titres-et-images | French documentary on an animal of France: hérisson, écureuil roux |
| G2-740 | fr2 lire-un-documentaire#suivre-un-mode-d-emploi | French imperative or infinitive, one form kept throughout |
| G2-656 | fr2 lire-un-documentaire#ecouter-pour-retenir | Talk of 90 seconds read by the teacher, facts checked |
| G3-442 | fr2 le-sens-des-mots#mots-etiquettes | fruit / pomme / reinette, meuble / siège / chaise, bateau / voilier |
| G3-970 | fr2 le-sens-des-mots#sens-propre-sens-figure | French expressions: donner sa langue au chat, avoir la tête dans les nuages, poser un lapin |
| G3-772 | fr2 le-sens-des-mots#chercher-dans-le-dictionnaire | French dictionary order (é = e), third letter, noun in the singular, verb in the infinitive, adjective in the masculine |
| G2-666 | fr2 contes-fables-poesie#il-etait-une-fois | Two tales of the French tradition retold; Il était une fois, Ils vécurent heureux |
| G2-889 | fr2 contes-fables-poesie#deux-versions-d-un-conte | Le Petit Chaperon rouge: Perrault and Grimm; Perrault's end told gently |
| G2-674 | fr2 contes-fables-poesie#vers-strophe-rime | vers, strophe, rime; poem original or public domain |
| G1-967 | fr2 contes-fables-poesie#mots-eclair | French frequent words: beaucoup, toujours, avec, dans, chez |
| G2-653 | fr2 contes-fables-poesie#groupes-de-souffle | Groupes de souffle, line end inside a group |
| G2-654 | fr2 contes-fables-poesie#lire-a-deux | French text of 70 words, target 70 words a minute as in the programme |
| G2-930 | fr2 contes-fables-poesie#mettre-le-ton | Theatre reading: two characters, French onomatopoeia (plouf, crac) |
| G2-876 | fr2 contes-fables-poesie#un-livre-et-moi | un autre livre, moi, le monde |
| G2-673 | fr2 ecrire-et-parler-pour-quelqu-un#ecrire-une-lettre | French letter: place and date at the right, Cher, Chère, Je t'embrasse, signature; address with code postal |
| G2-741 | fr2 ecrire-et-parler-pour-quelqu-un#ecrire-une-recette | A French recipe: crêpes of the Chandeleur; il faut, first the ingredients |
| G2-735 | fr2 ecrire-et-parler-pour-quelqu-un#je-planifie-mon-recit | personnage, lieu, problème, solution |
| G2-736 | fr2 ecrire-et-parler-pour-quelqu-un#j-ecris-mon-recit | Connecteurs un jour, soudain, alors, enfin; six sentences |
| G2-670 | fr2 ecrire-et-parler-pour-quelqu-un#je-revise-mon-texte | Sample text by a French child with one error of each kind |
| G2-657 | fr2 ecrire-et-parler-pour-quelqu-un#les-roles-dans-l-echange | donneur de parole, gardien du temps, reformulateur, secrétaire |
| G2-662 | fr2 ecrire-et-parler-pour-quelqu-un#mon-expose | Key words, not sentences; animals of the CE1 fiches |
| G2-978 | fr2 ecrire-et-parler-pour-quelqu-un#je-m-evalue | Un point fort, un conseil, polite tutoiement among children |
| G2-873 | fr3 lire-vite-et-avec-expression#mots-longs | French long words: extraordinaire, bibliothèque, champignon; French syllable cut |
| G2-872 | fr3 lire-vite-et-avec-expression#lettres-muettes | French silent letters: homme, petit, grand, tapis, croix, loup |
| G3-267 | fr3 lire-vite-et-avec-expression#mesurer-sa-vitesse | 90 words a minute at the end of CE2; no ranking of children |
| G3-268 | fr3 lire-vite-et-avec-expression#lire-en-tandem | lecteur and entraîneur, sentences for helpful feedback |
| G3-686 | fr3 lire-vite-et-avec-expression#preparer-une-lecture-expressive | French signs: pause, liaison arc, voice up or down |
| G3-659 | fr3 phrase-sujet-verbe-complements#decouper-la-phrase | Movable complements in French (time, place) and fixed subject and verb; c'est … qui; no verb-second rule |
| G2-892 | fr3 phrase-sujet-verbe-complements#les-complements | où, quand, comment, quoi; compléments, not adverbials of German order |
| G3-451 | fr3 phrase-sujet-verbe-complements#types-de-phrases | déclarative, interrogative (est-ce que, inversion), impérative; exclamative is a form, not a type |
| G3-663 | fr3 phrase-sujet-verbe-complements#les-guillemets | Guillemets « » with inner spaces, dash for each speaker |
| G3-679 | fr3 comprendre-un-recit#dans-la-peau-du-personnage | Original story, feelings beyond content and triste: vexé, rassuré, jaloux |
| G3-738 | fr3 comprendre-un-recit#dans-le-texte-ou-entre-les-lignes | Original text of 20 lines |
| G3-973 | fr3 comprendre-un-recit#comprendre-par-le-contexte | Context, family, prefix as French clues |
| G3-826 | fr3 comprendre-un-recit#je-relis-je-corrige | Error that breaks sense in French, not a spelling error |
| G3-466 | fr3 comprendre-un-recit#ou-est-ce-que-ca-bloque | un mot, une phrase, qui parle: strategy for each |
| G3-978 | fr3 comprendre-un-recit#la-morale-de-la-fable | La Fontaine quoted exactly (Le Corbeau et le Renard, Le Lièvre et la Tortue) with old words explained |
| G3-666 | fr3 present-verbes-irreguliers#infinitif-dans-le-dictionnaire | vont to aller, viens to venir, yeux to œil, belles to beau |
| G3-743 | fr3 classes-de-mots-et-accords#la-chasse-aux-mots | The seven classes of the programme: nom commun, nom propre, déterminant, adjectif, verbe, pronom personnel sujet, adverbe; printed colour legend |
| G3-452 | fr3 classes-de-mots-et-accords#j-accorde-tout-le-groupe | Determiner, noun and adjective endings -e, -s, -x; all agreements in one noun group |
| G3-668 | fr3 classes-de-mots-et-accords#je-traque-les-erreurs | Ten agreement and homophone errors of French, one correction each |
| G3-459 | fr3 copier-et-presenter#mon-ecriture-est-elle-lisible | French cursive proportions on Seyès: loops three spaces, d and t two |
| G3-436 | fr3 copier-et-presenter#mots-invariables | toujours, jamais, beaucoup, longtemps, aujourd'hui, parce que |
| G3-458 | fr3 ecrire-un-recit#chercher-des-idees | French themes: la classe de mer, le marché, la neige |
| G3-698 | fr3 ecrire-un-recit#je-planifie | début, problème, solution, fin |
| G3-745 | fr3 ecrire-un-recit#decrire-le-lieu | on voit, on entend, on sent; French place: port, forêt, marché |
| G3-664 | fr3 ecrire-un-recit#faire-parler-les-personnages | Incises: dit-il, demanda-t-elle, with dash or guillemets |
| G3-977 | fr3 ecrire-un-recit#soudain-puis-enfin | Instead of et puis: soudain, pendant ce temps, enfin |
| G3-700 | fr3 ecrire-un-recit#je-revise-a-deux | Grid of the French class: ponctuation, connecteurs, accords |
| G3-701 | fr3 ecrire-un-recit#je-revise-a-deux | Tutoiement, un compliment, une question, un conseil |
| G3-702 | fr3 ecrire-un-recit#mettre-au-propre | Titre, alinéa, paragraphes, Seyès margin |
| G3-450 | fr3 construire-des-mots#prefixe-radical-suffixe | préfixe, radical, suffixe: dé-coll-age, im-poss-ible |
| G3-398 | fr3 construire-des-mots#boulanger-dessinatrice | -eur / -euse, -teur / -trice, -ier / -ière, both forms everywhere |
| G3-653 | fr3 construire-des-mots#des-noms-avec-suffixes | gentil / gentillesse, propre / propreté, laver / lavage; article le or la |
| G3-516 | fr3 construire-des-mots#lavable-mangeable | -able, -ette, -age, -eur with their sense |
| G3-446 | fr3 construire-des-mots#ecrire-grace-a-la-famille | dent / dentiste, grain / graine, main / manuel, long / longueur instead of umlaut |
| G3-771 | fr3 accord-sujet-verbe-homophones#le-maire-la-mer-la-mere | mer / mère / maire, vert / verre / ver, sans / cent, pain / pin |
| G2-921 | fr3 accord-sujet-verbe-homophones#mots-irreguliers | monsieur, femme, longtemps, deuxième, automne |
| G3-673 | fr3 lire-et-exposer#raconter-informer-dire-de-faire | Règlement of a piscine, recette, article, all original |
| G3-670 | fr3 lire-et-exposer#ce-que-je-sais-deja | An animal of France, only true facts |
| G3-672 | fr3 lire-et-exposer#trouver-l-essentiel | Texte documentaire of 15 to 20 lines |
| G3-975 | fr3 lire-et-exposer#texte-carte-schema | Map of France with legend, small chart |
| G3-976 | fr3 lire-et-exposer#ecouter-cinq-minutes | Five minute talk read by the teacher, facts checked |
| G3-974 | fr3 lire-et-exposer#prendre-des-notes | Notes with French abbreviations not required; keywords only |
| G3-681 | fr3 lire-et-exposer#je-prepare-mon-expose | Exposé: introduction, trois parties, conclusion |
| G3-766 | fr3 lire-et-exposer#ecrire-un-documentaire | Own words, French subheadings |
| G3-576 | fr3 jouer-avec-les-mots#expressions-imagees | avoir un cœur d'or, avoir le bras long, tomber dans les pommes |
| G2-724 | fr3 jouer-avec-les-mots#un-mot-plusieurs-sens | feuille, pièce, carte, lettre, glace |
| G3-665 | fr3 jouer-avec-les-mots#l-article-de-dictionnaire | French entry: n. m., n. f., v., adj., definition, example |
| G3-444 | fr3 jouer-avec-les-mots#mon-carnet-de-mots | Carnet de mots: classe, définition, phrase, famille |
| G3-656 | fr3 passe-compose#avoir-ou-etre | avoir or être; the verbs of the programme only (allé, venu with être); agreement elle est allée seen, not demanded beyond it |
| G3-703 | fr3 passe-compose#raconter-la-sortie | School trip in France, passé composé |
| G3-684 | fr3 poesie-theatre-legendes#recit-poeme-theatre | récit, poème, théâtre with didascalies |
| G3-685 | fr3 poesie-theatre-legendes#rimes-et-images | rimes plates, croisées, embrassées by ear; comparison with comme |
| G3-756 | fr3 poesie-theatre-legendes#j-ecris-un-poeme | French poem with a repeated line, syllables not counted |
| G3-689 | fr3 poesie-theatre-legendes#jouer-une-saynete | Own scene after La Fontaine's Le Lion et le Rat, didascalies in italic |
| G3-979 | fr3 poesie-theatre-legendes#conte-fable-legende | French legends and fables (Mélusine or a regional legend), sources checked |
| G3-752 | fr3 poesie-theatre-legendes#contes-d-ici-et-d-ailleurs | Two retold tales of the public domain, countries named exactly |
| G3-269 | fr3 poesie-theatre-legendes#a-la-mediatheque | Cote of a French library (R DAH, 598 OIS), documentaires by number |
| G3-982 | fr3 poesie-theatre-legendes#je-lis-un-roman | French children's novel chosen by the class; no title imposed |
| G3-704 | fr3 ecrire-pour-etre-lu-debattre#a-qui-j-ecris | à un camarade, à la directrice, aux parents |
| G3-457 | fr3 ecrire-pour-etre-lu-debattre#ecrire-a-la-mairie | Madame la Maire, or Monsieur le Maire,; Je vous prie d'agréer replaced by a simple respectful ending |
| G3-706 | fr3 ecrire-pour-etre-lu-debattre#une-notice | Infinitive throughout; semer des radis or fabriquer un moulin |
| G3-780 | fr3 ecrire-pour-etre-lu-debattre#critique-de-livre | titre, auteur, résumé sans dévoiler la fin, avis |
| G3-694 | fr3 ecrire-pour-etre-lu-debattre#un-avis-des-arguments | je pense que, parce que, par exemple, donc |
| G3-693 | fr3 ecrire-pour-etre-lu-debattre#le-debat | je suis d'accord avec, je voudrais ajouter, contribution ladder in French |
| G3-683 | fr3 ecrire-pour-etre-lu-debattre#mener-une-interview | Questions with vouvoiement to an adult of the school |
| G3-682 | fr3 ecrire-pour-etre-lu-debattre#garder-l-attention | regard, voix, mots-clés, support visuel |

165 types.

## 8. Line check

Each line with the number of lessons that serve it.

- Maternelle 4 ans: 1 (1), 2 (2), 3 (1), 4 (1), 5 (2), 6 (2), 7 (2), 8 (1), 9 (1), 10 (2), 11 (1), 12 (2), 13 (1), 14 (2), 15 (1), 16 (1), 17 (2), 18 (2), 19 (1), 20 (1), 21 (1), 22 (2), 23 (1), 24 (1), 25 (1), 26 (2), 27 (1), 28 (4), 29 (2), 30 (2), 31 (3), 32 (1), 33 (2), 34 (1), 35 (1), 36 (1), 37 (1)
- Maternelle 5 ans: 1 (2), 2 (4), 3 (1), 4 (3), 5 (3), 6 (1), 7 (2), 8 (1), 9 (3), 10 (2), 11 (1), 12 (2), 13 (2), 14 (2), 15 (3), 16 (6), 17 (1), 18 (2), 19 (1), 20 (1), 21 (3), 22 (3), 23 (2), 24 (1), 25 (6), 26 (2), 27 (2), 28 (4), 29 (1), 30 (5), 31 (6), 32 (2), 33 (2), 34 (1), 35 (1), 36 (1), 37 (3), 38 (1), 39 (1)
- CP: 1 (12), 2 (5), 3 (23), 4 (2), 5 (3), 6 (1), 7 (1), 8 (35), 9 (3), 10 (3), 11 (1), 12 (2), 13 (2), 14 (2), 15 (1), 16 (1), 17 (1), 18 (2), 19 (2), 20 (1), 21 (1), 22 (2), 23 (1), 24 (1), 25 (37), 26 (2), 27 (38), 28 (2), 29 (2), 30 (1), 31 (1), 32 (2), 33 (2), 34 (1), 35 (2), 36 (3), 37 (1), 38 (2), 39 (2), 40 (1), 41 (1), 42 (2), 43 (1), 44 (2), 45 (1), 46 (1), 47 (1), 48 (1), 49 (1), 50 (2), 51 (1), 52 (2), 53 (1), 54 (1), 55 (1), 56 (3), 57 (1), 58 (7), 59 (2), 60 (3), 61 (3), 62 (2), 63 (1), 64 (4), 65 (1), 66 (2), 67 (1), 68 (2), 69 (3), 70 (2)
- CE1: 1 (1), 2 (4), 3 (3), 4 (1), 5 (1), 6 (2), 7 (1), 8 (3), 9 (1), 10 (2), 11 (2), 12 (3), 13 (4), 14 (2), 15 (4), 16 (1), 17 (2), 18 (1), 19 (2), 20 (1), 21 (3), 22 (8), 23 (1), 24 (1), 25 (1), 26 (1), 27 (1), 28 (2), 29 (3), 30 (3), 31 (1), 32 (2), 33 (3), 34 (1), 35 (3), 36 (2), 37 (1), 38 (2), 39 (2), 40 (2), 41 (4), 42 (1), 43 (1), 44 (1), 45 (1), 46 (4), 47 (2), 48 (5), 49 (4), 50 (1), 51 (2), 52 (1), 53 (3), 54 (4), 55 (1), 56 (6), 57 (5), 58 (6), 59 (2), 60 (11)
- CE2: 1 (1), 2 (3), 3 (1), 4 (2), 5 (2), 6 (2), 7 (2), 8 (6), 9 (2), 10 (1), 11 (1), 12 (3), 13 (4), 14 (2), 15 (2), 16 (3), 17 (1), 18 (2), 19 (6), 20 (2), 21 (17), 22 (2), 23 (3), 24 (3), 25 (1), 26 (3), 27 (2), 28 (2), 29 (2), 30 (3), 31 (2), 32 (1), 33 (1), 34 (2), 35 (1), 36 (4), 37 (3), 38 (1), 39 (2), 40 (1), 41 (6), 42 (1), 43 (2), 44 (3), 45 (1), 46 (1), 47 (2), 48 (2), 49 (4), 50 (3), 51 (15), 52 (3)

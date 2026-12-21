# YEAR-ADAPT · fr · L'espace et le temps, enseignement moral et civique: GS, CP, CE1, CE2

*2026-12-21. Subject `social`. Lists: `frontend/content/units/lists/fr-social-k.json`, `-1`, `-2`, `-3`. The sister report is YEAR-ADAPT.fr.science.md. Nothing is written to defs. Kinds: existing = published in French; sibling = made native first (section 7); NEEDS = new page (section 6).*

## 1. Counts against the numbers

| Grade | Units | Weeks | Lessons | Existing | Sibling | NEEDS |
|---|---|---|---|---|---|---|
| GS (grande section, band K) | 10 | 36 | 55 | 12 | 30 | 13 |
| CP (grade 1) | 10 | 36 | 57 | 13 | 23 | 21 |
| CE1 (grade 2) | 11 | 36 | 57 | 2 | 19 | 36 |
| CE2 (grade 3) | 12 | 36 | 66 | 0 | 25 | 41 |

Both subjects together: GS **116** lessons (asked: at least 80), CP, CE1 and CE2 **341** (asked: at least 300): CP 109, CE1 112, CE2 120.

Each subject fills the 36 school weeks of every grade by itself: P1 7, P2 7, P3 6, P4 6, P5 10. The two subjects run side by side. A lesson is one or two séances.

Most lessons have one page and no French tool or activity: each gets a hands-on routine in its teacher note (draft-defs then runs with `--routines`). In these subjects the routine is the real thing: the experiment, the walk, the map on the floor, the debate.

## 2. Rulings and choices

**Programmes.** Histoire-géographie cycle 2 (2026: HG.*), EMC cycle 2 (2024: EMC.*), EVAR (2025: EV.*), and for GS *acquérir les premiers repères* (2026: C1.5), *apprendre ensemble et vivre ensemble* (C1.0).

**Two lines without a lesson here:** C1.5.2.M5.1 and C1.5.2.M5.2 (position words) are taught by the live maths unit on space. **Ruling proposed for C1.5.2.M5.5** (using a page in the direction of writing): it is touched in the lesson on left and right, and really taught by the GS writing lessons of the French-language year; add the line to their crosswalk.

**EVAR.** The lessons keep the exactness and the reserve of the official text: correct names for the body in CP (vulve, pénis, testicules), no naked figure on a page, no scene of assault, never the child's fault, a trusted adult and the 119 always named. The teacher note of these lessons says that families are informed at the start of the year, that the lesson belongs to the school's EVAR programme and that a child who confides something is heard and reported by the official way (information préoccupante). In GS the word for the private parts is said by the adult; the page shows none.

**Laïcité.** Taught from CE1 on as freedom to believe, not to believe and to change, as the EMC text does. No page asks a child what the family believes. Galette, crêpes, carnaval appear in GS as customs of the school year.

**Families.** Portraits include one parent, two mothers, two fathers, adoptive, recomposed and foster families; no page asks a child to draw or present the own family without the choice.

**History.** Slavery in Rome is called an injustice; no battle is drawn with blood; Joan of Arc's death is one sentence without a picture. Dates follow the Repères of the 2026 text where it gives one; the others are general knowledge of the author and are looked up once more when the page is written. Figures of living politicians are never named.

**Figures to check when the page is drawn:** populations of the five agglomerations (Insee), of France, children out of school (Unesco).

**Subject names proposed (ui.fr.json).** `subject_social` is « Vivre ensemble » today, which hides history and geography. Proposal: « Histoire, géographie et EMC »; for GS the unit text says « Vivre ensemble, se repérer dans le temps et l'espace ».

**Search words** (docs/SEO/daily-system-demand/report.fr.md): titles start with the topic and the grade as teachers type them (« états de l'eau CE2 », « préhistoire CE2 », « circuit électrique CE1 », « vivant ou non vivant CP »), end with « Séquence »; slugs end with the grade.

## 3. Units in order

### GS (grande section, band K)

#### 1. frk-soc-vivre-ensemble-a-l-ecole · La rentrée : vivre ensemble à l'école · 6 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:class-rules#nos-regles-de-vie | K-712 | sibling | Nos règles de vie | C1.0.8 |
| 2 | K:school-helpers#qui-travaille-a-l-ecole | K-961 | sibling | Qui travaille à l'école ? | C1.0.1 |
| 3 | K:places-on-the-school-map#les-lieux-de-l-ecole | K-981 | sibling | Les lieux de l'école : qu'y fait-on ? | C1.0.1 · C1.5.2.M5.14 |
| 4 | K:take-turns-share#chacun-son-tour | K-713 | sibling | Chacun son tour, on partage | C1.0.8 · EV.M5.3.3 |
| 5 | K:put-materials-back#je-range-je-prends-soin | K-871 | sibling | Je range et je prends soin du matériel | C1.0.4 · C1.0.8 |
| 6 | K:children-conference#on-vote | K-966 | sibling | On choisit ensemble : le vote de la classe | C1.0.2 · C1.0.5 |

#### 2. frk-soc-le-jour-la-semaine · Ma journée, ma semaine, la date · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:day-night#le-jour-et-la-nuit | K-208 | existing | Le jour et la nuit | C1.5.1.M5.7 · C1.5.1.M4.1 |
| 2 | K:my-day#ma-journee | K-886 | sibling | Ma journée, du matin au soir | C1.5.1.M5.7 · C1.5.1.M5.10 |
| 3 | K:days-of-week#les-sept-jours | K-321, K-337 | existing | Les sept jours de la semaine | C1.5.1.M5.1 · C1.5.1.M4.3 |
| 4 | K:yesterday-today-tomorrow#hier-aujourd-hui-demain | fr-social-1 | NEEDS | Hier, aujourd'hui, demain | C1.5.1.M5.2 · C1.5.1.M5.1 |
| 5 | K:say-the-date#la-date-du-jour | fr-social-2 | NEEDS | La date : le jour, le nombre, le mois | C1.5.1.M5.3 · C1.5.1.M5.4 |

#### 3. frk-soc-mes-emotions-mes-amis · Mes émotions, mes amis · 6 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:feelings#je-nomme-mes-emotions | K-319, K-334 | existing | Joie, colère, peur, tristesse : je nomme mes émotions | EV.M5.1.1 · EV.M4.1.3 |
| 2 | K:feelings-and-what-helps#nous-ne-ressentons-pas-pareil | K-872 | sibling | Nous ne ressentons pas tous la même chose | EV.M5.1.2 · C1.0.10 |
| 3 | K:calm-down#retrouver-mon-calme | K-708 | sibling | Retrouver mon calme et demander de l'aide | C1.0.10 · EV.M5.1.3 |
| 4 | K:making-a-new-friend#aller-vers-l-autre | K-807 | sibling | Aller vers l'autre : « Tu veux jouer ? » | EV.M5.2.3 |
| 5 | K:friendship-and-other-feelings#c-est-quoi-un-ami | fr-social-3 | NEEDS | C'est quoi, un ami ? L'amitié, l'amour | EV.M5.2.1 · EV.M5.2.2 |
| 6 | K:kind-words#les-mots-qui-font-du-bien | K-709 | sibling | Les mots qui font du bien, les mots qui blessent | EV.M5.3.2 · C1.0.9 |

#### 4. frk-soc-me-reperer-dans-l-ecole · Se repérer dans la classe et dans l'école · 6 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:my-left-my-right#ma-gauche-ma-droite | fr-social-4 | NEEDS | Ma gauche, ma droite | C1.5.2.M5.3 · C1.5.2.M5.5 |
| 2 | K:birds-eye-view#vu-de-cote-vu-de-dessus | K-377 | existing | Vu de côté, vu de dessus | C1.5.2.M5.13 |
| 3 | K:birds-eye-view#le-plan-de-la-chambre | K-563, K-794 | sibling | De la maquette au plan : la chambre vue de dessus | C1.5.2.M5.9 · C1.5.2.M5.13 |
| 4 | K:treasure-map-for-a-friend#la-carte-au-tresor | K-183 | sibling | Une carte au trésor pour un camarade | C1.5.2.M5.13 · C1.5.2.M5.10 |
| 5 | K:arrow-code-paths#le-parcours-flechu | K-958 | sibling | Le parcours fléché | C1.5.2.M5.8 · C1.5.2.M5.11 |
| 6 | K:gym-course-on-paper#le-parcours-de-motricite | fr-social-5 | NEEDS | Notre parcours de motricité : je le fais, je le dessine, je le raconte | C1.5.2.M5.4 · C1.5.2.M5.8 · C1.5.2.M5.10 |

#### 5. frk-soc-l-annee-et-ses-saisons · Les saisons, les mois, la frise de l'année · 5 lessons, 4 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:seasons#les-quatre-saisons | K-322, K-338 | existing | Les quatre saisons | C1.5.1.M5.6 |
| 2 | K:seasons#la-roue-des-saisons | K-339, K-341 | existing | La roue des saisons | C1.5.1.M5.6 |
| 3 | K:weather-temperature#la-meteo-de-la-classe | K-364, K-365 | existing | La météo de la classe | C1.5.1.M5.6 · C1.6.2.M4.5 |
| 4 | K:months-and-birthdays#les-mois-et-les-anniversaires | fr-social-6 | NEEDS | Les mois et les anniversaires de la classe | C1.5.1.M5.5 · C1.5.1.M5.4 |
| 5 | K:school-year-frieze#la-frise-de-notre-annee | fr-social-7 | NEEDS | La frise de notre année : rentrée, photo, galette, carnaval | C1.5.1.M5.9 · C1.5.1.M5.10 |

#### 6. frk-soc-avant-apres-longtemps · Avant, après, longtemps · 5 lessons, 2 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:story-sequencing#l-histoire-dans-l-ordre | K-379, K-381 | existing | L'histoire dans l'ordre | C1.5.1.M5.7 · C1.5.1.M5.8 |
| 2 | K:already-done-when#ce-qui-etait-deja-fait | fr-social-8 | NEEDS | Avant de partir, il avait déjà… | C1.5.1.M5.8 · C1.5.1.M5.10 |
| 3 | K:long-or-short-time#avec-le-sablier | fr-social-9 | NEEDS | Long ou court ? Avec le sablier | C1.5.1.M5.12 · C1.5.1.M5.11 |
| 4 | K:long-ago-today#autrefois-aujourd-hui | K-716 | sibling | Autrefois et aujourd'hui | C1.5.1.M5.13 |
| 5 | K:very-long-ago#il-y-a-tres-longtemps | fr-social-10 | NEEDS | Il y a très, très longtemps : dinosaure, château, grand-mère, moi | C1.5.1.M5.13 |

#### 7. frk-soc-familles-et-differences · Ma famille, toi et moi · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:family#les-membres-de-la-famille | K-370, K-375 | existing | Les membres de la famille | C1.5.1.M5.13 · EV.M4.3.2 |
| 2 | K:many-kinds-of-families#toutes-sortes-de-familles | K-714 | sibling | Toutes sortes de familles | EV.M4.3.2 |
| 3 | K:me-and-a-friend#toi-et-moi | K-887 | sibling | Toi et moi : pareils et différents | EV.M5.3.1 · EV.M5.3.2 |
| 4 | K:girls-and-boys-alike#filles-et-garcons | fr-social-11 | NEEDS | Filles et garçons : ce qui est pareil, ce qui est différent | EV.M5.3.1 |
| 5 | K:everyone-learns-their-way#chacun-sa-facon | K-852 | sibling | Chacun sa façon d'apprendre | EV.M5.3.2 · EV.M5.3.3 · C1.0.7 |

#### 8. frk-soc-autour-de-l-ecole · Autour de l'école : la rue, le quartier, le village · 6 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:neighborhood-map#le-plan-du-quartier | K-723 | sibling | Le plan du quartier | C1.5.2.M5.14 · C1.5.2.M5.9 |
| 2 | K:homes-near-school#maison-immeuble-ferme | fr-social-12 | NEEDS | Maison, immeuble, ferme : où habite-t-on ? | C1.5.2.M5.16 |
| 3 | K:community-helpers#les-metiers-et-leurs-outils | K-213 | existing | Les métiers et leurs outils | C1.5.2.M5.14 · EV.M4.3.1 |
| 4 | K:road-safety#je-traverse-avec-un-adulte | K-374, K-369 | existing | Je traverse la rue avec un adulte | C1.6.2.M5.11 |
| 5 | K:school-way-practice#sur-le-chemin-de-l-ecole | K-977 | sibling | Sur le chemin de l'école : où traverser ? | C1.6.2.M5.11 · C1.5.2.M5.4 |
| 6 | K:safety-gear#casque-ceinture-rehausseur | K-803 | sibling | Casque, ceinture, rehausseur | C1.6.2.M5.11 |

#### 9. frk-soc-la-terre-de-loin · La Terre : mers, montagnes, pays chauds, pays froids · 5 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:land-and-water#la-terre-et-la-mer | K-980 | sibling | La terre et la mer sur le globe et le planisphère | C1.5.2.M5.6 |
| 2 | K:what-is-this-place-like#mer-montagne-campagne-ville | K-982 | sibling | Mer, montagne, campagne, ville | C1.5.2.M5.15 · C1.5.2.M5.7 |
| 3 | K:hot-cold-places#pays-chauds-pays-froids | K-724 | sibling | Régions chaudes, régions froides | C1.5.2.M5.6 · C1.5.2.M5.7 |
| 4 | K:transport-flying#sur-terre-sur-l-eau-dans-l-air | K-210 | existing | Voyager sur terre, sur l'eau, dans l'air | C1.5.2.M5.7 |
| 5 | K:near-and-far-in-a-picture#pres-et-loin | fr-social-13 | NEEDS | Près et loin : dessiner un paysage | C1.5.2.M5.12 |

#### 10. frk-soc-je-me-protege-je-coopere · Dire non, coopérer, demander de l'aide · 6 lessons, 6 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:space-bubble#ma-bulle | K-710 | sibling | Ma bulle : je demande avant | EV.M5.3.2 · EV.M4.2.6 |
| 2 | K:bullying-say-stop-help-tell#je-dis-stop | K-808 | sibling | Je dis stop, j'aide, j'en parle | EV.M4.2.7 · EV.M5.3.3 · C1.0.9 |
| 3 | K:trusted-adults#mes-adultes-de-confiance | K-707 | sibling | Mes adultes de confiance | EV.M4.2.2 · EV.M4.2.3 · EV.M4.2.5 |
| 4 | K:solve-a-toy-problem#un-jouet-pour-deux | K-873 | sibling | Un jouet pour deux : trouver une solution | C1.0.3 · EV.M5.1.3 · EV.M5.3.3 |
| 5 | K:helping-others#aider-les-autres | K-786 | sibling | Aider les autres : qui a besoin de quoi ? | EV.M5.3.3 · C1.0.9 |
| 6 | K:big-questions#l-atelier-philo | K-785 | sibling | L'atelier philo : grandir, c'est quoi ? | C1.0.5 · C1.0.6 |

### CP (grade 1)

#### 1. fr1-soc-devenir-eleve · Devenir élève : règles, droits et devoirs · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:rules-in-places#une-regle-pour-chaque-lieu | G1-653 | sibling | Classe, cour, cantine : une règle pour chaque lieu | EMC.CP.2.1 |
| 2 | 1:rights-and-duties-at-school#mes-droits-mes-devoirs | fr-social-14 | NEEDS | Mes droits, mes devoirs à l'école | EMC.CP.2.1 |
| 3 | 1:adults-at-school#les-adultes-de-l-ecole | fr-social-15 | NEEDS | Les adultes de l'école : qui fait quoi ? | EMC.CP.2.2 |
| 4 | 1:good-citizen#je-rends-service | G1-654 | sibling | Je rends service à la classe | EMC.CP.2.3 · EMC.CP.2.6 |
| 5 | K:keep-trying#je-me-trompe-j-essaie-encore | K-870 | sibling | Je me trompe, j'essaie encore | EMC.CP.2.4 · EMC.CP.1.3 |

#### 2. fr1-soc-ma-classe-mon-ecole · Ma classe, mon école : se repérer et lire un plan · 6 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:where-in-the-classroom#ou-est-ce-dans-la-classe | G1-852 | sibling | Où est-ce dans la classe ? | HG.CP.G1.5 · HG.CP.G1.1 |
| 2 | K:birds-eye-view#de-face-de-cote-de-dessus | K-783 | sibling | De face, de côté, de dessus | HG.CP.G1.10 · HG.CP.G1.2 |
| 3 | K:birds-eye-view#le-plan-de-la-classe | G2-678 | sibling | Le plan de la classe | HG.CP.G1.2 · HG.CP.G1.6 |
| 4 | 1:compare-two-classroom-plans#deux-classes-deux-plans | fr-social-16 | NEEDS | Deux classes, deux plans : je compare | HG.CP.G1.6 |
| 5 | 1:rooms-of-the-school#les-lieux-de-l-ecole-sur-le-plan | fr-social-17 | NEEDS | Les lieux de l'école sur le plan | HG.CP.G1.3 · HG.CP.G1.7 · HG.CP.G1.8 |
| 6 | 1:map-key#je-suis-le-plan | G1-528, G1-379 | existing | Je me déplace en suivant le plan | HG.CP.G1.7 · HG.CP.G1.2 |

#### 3. fr1-soc-jours-et-calendrier · Les jours, la semaine, le calendrier · 6 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:day-and-night#pourquoi-fait-il-nuit | G2-368 | existing | Pourquoi fait-il nuit ? Le globe et la lampe | HG.CP.H1.2 · HG.CP.H1.1 |
| 2 | 1:days-months-seasons#hier-aujourd-hui-demain | G1-319, G1-322 | existing | Hier, aujourd'hui, demain : les jours de la semaine | HG.CP.H2.5 · HG.CP.H3.3 |
| 3 | 1:days-months-seasons#les-douze-mois | G1-320, G1-321 | existing | Les douze mois de l'année | HG.CP.H2.4 · HG.CP.H2.1 |
| 4 | 2:calendar#je-lis-le-calendrier | G2-296 | existing | Je lis le calendrier du mois | HG.CP.H2.6 · HG.CP.H2.1 |
| 5 | 1:many-kinds-of-calendars#ephemeride-roue-emploi-du-temps | fr-social-18 | NEEDS | Éphéméride, roue des jours, emploi du temps | HG.CP.H2.6 |
| 6 | 1:class-events-on-the-calendar#les-evenements-de-la-classe | fr-social-19 | NEEDS | Les évènements de la classe sur le calendrier | HG.CP.H3.3 |

#### 4. fr1-soc-droits-et-republique · Droits de l'enfant, drapeau et Marseillaise · 4 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:rights-of-every-child#j-ai-des-droits | K-751 | sibling | J'ai des droits, comme tous les enfants | EMC.CP.2.7 |
| 2 | 1:french-flag#bleu-blanc-rouge | fr-social-20 | NEEDS | Bleu, blanc, rouge : le drapeau français | EMC.CP.4.1 |
| 3 | 1:la-marseillaise#j-ecoute-la-marseillaise | fr-social-21 | NEEDS | J'écoute et je reconnais La Marseillaise | EMC.CP.4.2 |
| 4 | 1:remembrance-days#le-11-novembre-le-14-juillet | fr-social-22 | NEEDS | Le 11 novembre, le 14 juillet : se souvenir, faire la fête | HG.CP.H3.3 · EMC.CP.4.1 |

#### 5. fr1-soc-saisons-et-temps-qui-passe · Les saisons et les outils pour mesurer le temps · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:days-months-seasons~season-wheel#la-roue-des-saisons | G1-323 | existing | La roue des saisons | HG.CP.H1.3 · HG.CP.H2.2 |
| 2 | 1:seasons-where-i-live#les-saisons-la-ou-je-vis | fr-social-23 | NEEDS | Les saisons là où je vis : à Lille, à Saint-Denis de La Réunion | HG.CP.H1.3 · HG.CP.H1.1 |
| 3 | 1:shadow-through-day#mon-ombre-dans-la-journee | G1-634 | sibling | Mon ombre au fil de la journée | HG.CP.H1.1 |
| 4 | 1:time-comes-back-time-goes-on#la-roue-et-la-frise | fr-social-24 | NEEDS | La roue et la frise : le temps qui revient, le temps qui passe | HG.CP.H2.2 · HG.CP.H3.2 |
| 5 | 1:tools-that-measure-time#sablier-pendule-montre-reveil | fr-social-25 | NEEDS | Sablier, pendule, montre, réveil | HG.CP.H2.3 · HG.CP.H2.7 |
| 6 | 1:before-after-same-time#avant-apres-en-meme-temps | fr-social-26 | NEEDS | Avant, après, en même temps | HG.CP.H3.1 |

#### 6. fr1-soc-ma-vie-ma-famille · Ma vie, ma famille, les générations · 7 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:my-day#la-frise-de-ma-journee | G1-755 | sibling | La frise de ma journée | HG.CP.H3.5 · HG.CP.H2.4 |
| 2 | 1:my-timeline#la-frise-de-ma-vie | G1-802 | sibling | La frise de ma vie, de ma naissance au CP | HG.CP.H3.5 · HG.CP.H3.2 |
| 3 | 1:family-generations#les-generations | G1-385, G1-386 | existing | Les générations et l'arbre généalogique | HG.CP.H3.4 · EV.CP.3.1 |
| 4 | 1:family-ties-many-families#des-familles-differentes | fr-social-27 | NEEDS | Des familles différentes, des liens forts | EV.CP.3.1 · EV.CP.3.2 |
| 5 | 1:family-generations#ceux-qui-comptent-pour-moi | G1-387 | existing | Ceux qui comptent pour moi | EV.CP.3.3 |
| 6 | 1:ask-someone-older#quand-tu-etais-petite | G1-657 | sibling | « Quand tu étais petite… » : j'interroge une personne âgée | HG.CP.H3.2 · HG.CP.H3.4 |
| 7 | 1:school-play-long-ago#l-ecole-d-autrefois | G1-658 | sibling | L'école et les jeux d'autrefois | HG.CP.H3.2 |

#### 7. fr1-soc-emotions-et-confiance · Mes émotions, ma confiance, nos disputes · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:six-emotions#six-emotions | fr-social-28 | NEEDS | Joie, tristesse, peur, colère, dégoût, surprise | EMC.CP.1.1 · EV.CP.2.1 |
| 2 | 1:big-feelings-and-stress#quand-l-emotion-est-trop-forte | G1-835 | sibling | Quand l'émotion est trop forte | EMC.CP.1.2 · EV.CP.2.1 |
| 3 | K:i-can#mes-reussites | K-705 | sibling | Mes réussites, ce que je sais faire | EMC.CP.1.3 · EMC.CP.1.4 · EV.CP.1.5 |
| 4 | 1:clear-message#le-message-clair | fr-social-29 | NEEDS | Le message clair | EV.CP.2.2 · EMC.CP.1.2 |
| 5 | 1:make-friends-solve-conflicts#se-disputer-se-reconcilier | G1-836 | sibling | Se disputer, se réconcilier | EV.CP.2.3 |

#### 8. fr1-soc-quartier-et-chemin-de-l-ecole · Autour de l'école : le quartier et le bon chemin · 7 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:explore-the-neighbourhood#la-promenade-dans-le-quartier | G1-778 | sibling | La promenade dans le quartier : je relève ce que je vois | HG.CP.G1.4 |
| 2 | 1:our-town-places#les-lieux-de-la-commune | G1-959 | sibling | Mairie, poste, stade : les lieux de la commune | HG.CP.G1.4 |
| 3 | 1:my-way-to-school-map#mon-trajet | G1-777 | sibling | Mon trajet de la maison à l'école | HG.CP.G1.9 · EMC.CP.2.5 |
| 4 | 1:map-key#je-decris-le-chemin | G1-529 | existing | Je décris le chemin : tout droit, à gauche, à droite | HG.CP.G1.9 |
| 5 | K:road-safety#ou-traverser | G1-767 | sibling | Où traverser ? Endroits sûrs, endroits dangereux | EMC.CP.2.5 |
| 6 | 1:road-signs#les-panneaux-du-pieton | G1-384 | existing | Les panneaux que je rencontre | EMC.CP.2.5 |
| 7 | 1:be-seen-in-the-dark#etre-vu | G1-758 | sibling | Être vu quand il fait sombre | EMC.CP.2.5 |

#### 9. fr1-soc-mon-corps-est-a-moi · Mon corps est à moi : l'intimité et le respect · 4 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:my-body-belongs-to-me#les-mots-justes-pour-mon-corps | G1-953 | sibling | Les mots justes pour mon corps | EV.CP.1.1 · EMC.CP.3.1 |
| 2 | 1:bodies-of-girls-and-boys#filles-et-garcons | fr-social-30 | NEEDS | Filles et garçons : points communs et différences | EV.CP.1.2 |
| 3 | 1:my-privacy#mon-intimite | fr-social-31 | NEEDS | Mon intimité : mon corps, mes pensées, mes écrits | EV.CP.1.3 · EV.CP.1.4 · EMC.CP.3.3 |
| 4 | 1:say-no-go-tell#dire-non-partir-en-parler | G1-651 | sibling | Dire non, partir, en parler | EMC.CP.3.1 · EV.CP.1.4 |

#### 10. fr1-soc-le-monde · Du globe au planisphère : continents et océans · 7 lessons, 6 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:globe-toss#plus-de-mer-ou-plus-de-terre | G2-590 | sibling | Plus de mer ou plus de terre ? | HG.CP.G2.1 |
| 2 | 1:from-globe-to-planisphere#du-globe-au-planisphere | fr-social-32 | NEEDS | Du globe au planisphère | HG.CP.G2.2 · HG.CP.G2.4 · HG.CP.G2.6 |
| 3 | 2:continents#les-continents | G2-370 | existing | Les continents | HG.CP.G2.5 |
| 4 | 3:continents-oceans#continents-et-oceans | G3-396 | existing | Continents et océans sur la carte | HG.CP.G2.1 · HG.CP.G2.5 |
| 5 | 2:cardinal-directions#nord-sud-est-ouest | G2-369 | existing | Nord, sud, est, ouest | HG.CP.G2.4 |
| 6 | 1:find-france-on-the-map#ou-est-la-france | fr-social-33 | NEEDS | Où est la France ? En Europe et outre-mer | HG.CP.G2.7 |
| 7 | 1:the-world-is-peopled#la-ou-vivent-beaucoup-d-humains | fr-social-34 | NEEDS | Là où vivent beaucoup d'êtres humains | HG.CP.G2.3 · HG.CP.G2.8 |

### CE1 (grade 2)

#### 1. fr2-soc-respecter-les-autres · Respecter les autres : politesse, écoute, entraide · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:polite-words#les-mots-de-la-civilite | fr-social-35 | NEEDS | Les mots de la civilité | EMC.CE1.2.1 |
| 2 | 2:class-agreement#la-charte-de-la-classe | G2-614 | sibling | La charte de la classe : nos droits, nos devoirs | EMC.CE1.2.1 · EV.CE1.2.5 |
| 3 | 2:reading-feelings-clues#lire-les-emotions-des-autres | G2-809 | sibling | Lire les émotions des autres | EMC.CE1.1.1 · EMC.CE1.1.2 |
| 4 | 2:in-your-shoes#a-ta-place | fr-social-36 | NEEDS | À ta place, je me sentirais… | EMC.CE1.1.2 · EMC.CE1.1.3 |
| 5 | 2:choose-and-say-why#je-choisis-et-je-dis-pourquoi | fr-social-37 | NEEDS | Je choisis et je dis pourquoi | EMC.CE1.2.3 |

#### 2. fr2-soc-passe-proche-passe-lointain · Du passé proche au passé lointain · 4 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:near-past-far-past#hier-autrefois-il-y-a-longtemps | fr-social-38 | NEEDS | Hier, autrefois, il y a très longtemps | HG.CE1.H1.1 · HG.CE1.H1.2 |
| 2 | 2:technology-then-now#telephone-transports-jeux | G2-830 | sibling | Téléphone, transports, jeux : du temps de mes arrière-grands-parents | HG.CE1.H1.1 |
| 3 | 2:year-decade-century-millennium#annee-decennie-siecle-millenaire | fr-social-39 | NEEDS | Année, décennie, siècle, millénaire | HG.CE1.H1.2 |
| 4 | 2:make-a-timeline#lire-une-frise | G2-912 | sibling | Lire et compléter une frise chronologique | HG.CE1.H1.3 |

#### 3. fr2-soc-symboles-de-la-republique · Les symboles et les principes de la République · 5 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:symbols-of-the-republic#marianne-drapeau-devise-14-juillet | fr-social-40 | NEEDS | Marianne, le drapeau, la devise, l'hymne, le 14 juillet | EMC.CE1.3.1 |
| 2 | 2:liberty-equality-fraternity#liberte-egalite-fraternite | fr-social-41 | NEEDS | Liberté, Égalité, Fraternité : trois mots, des exemples | EMC.CE1.3.3 · EMC.CE1.1.5 |
| 3 | 2:sing-la-marseillaise#le-premier-couplet | fr-social-42 | NEEDS | La Marseillaise : le premier couplet et le refrain | EMC.CE1.3.2 |
| 4 | 2:freedom-of-conscience#croire-ou-ne-pas-croire | fr-social-43 | NEEDS | Croire, ne pas croire : la laïcité à l'école | EMC.CE1.3.4 |
| 5 | 2:french-language-of-the-republic#le-francais-langue-de-la-republique | fr-social-44 | NEEDS | Le français, langue de la République | EMC.CE1.3.5 |

#### 4. fr2-soc-grandes-periodes-1 · La grande frise de l'histoire : de la Préhistoire au Moyen Âge · 4 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:five-periods-of-history#les-cinq-periodes | fr-social-45 | NEEDS | Les cinq grandes périodes sur la frise | HG.CE1.H2.1 · HG.CE1.H2.4 |
| 2 | 2:figures-of-history#la-prehistoire-les-artistes-des-grottes | fr-social-46 (Préhistoire) | NEEDS | La Préhistoire : Lucy et les artistes des grottes | HG.CE1.H2.2 · HG.CE1.H2.3 |
| 3 | 2:figures-of-history#l-antiquite-cleopatre-vercingetorix | fr-social-46 (Antiquité) | NEEDS | L'Antiquité : Cléopâtre et Vercingétorix | HG.CE1.H2.2 · HG.CE1.H2.3 |
| 4 | 2:figures-of-history#le-moyen-age-charlemagne-jeanne-d-arc | fr-social-46 (Moyen Âge) | NEEDS | Le Moyen Âge : Charlemagne et Jeanne d'Arc | HG.CE1.H2.2 · HG.CE1.H2.3 |

#### 5. fr2-soc-grandes-periodes-2 · La grande frise : des Temps modernes à nos jours · 4 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:figures-of-history#les-temps-modernes-leonard-louis-xiv | fr-social-46 (Temps modernes) | NEEDS | Les Temps modernes : Léonard de Vinci et Louis XIV | HG.CE1.H2.2 · HG.CE1.H2.3 |
| 2 | 2:figures-of-history#l-epoque-contemporaine-marie-curie | fr-social-46 (Époque contemporaine) | NEEDS | L'époque contemporaine : Louis Pasteur et Marie Curie | HG.CE1.H2.2 · HG.CE1.H2.3 |
| 3 | 2:who-lived-when#qui-a-vecu-quand | fr-social-47 | NEEDS | Qui a vécu quand ? Les figures sur la frise | HG.CE1.H2.3 · HG.CE1.H2.1 |
| 4 | 2:inventions-on-the-frieze#l-ecriture-l-imprimerie-le-train | fr-social-48 | NEEDS | L'écriture, l'imprimerie, le train : avant ou après ? | HG.CE1.H2.1 · HG.CE1.H1.3 |

#### 6. fr2-soc-ville-et-campagne · Villes et campagnes du monde · 5 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:city-suburb-town#ville-ou-village | G2-679 | sibling | Ville ou village ? | HG.CE1.G1.6 · HG.CE1.G1.3 |
| 2 | 2:read-a-landscape#premier-plan-arriere-plan | fr-social-49 | NEEDS | Lire un paysage : premier plan, arrière-plan | HG.CE1.G2.9 · HG.CE1.G1.3 |
| 3 | 2:where-the-world-lives#les-grands-foyers-de-peuplement | fr-social-50 | NEEDS | Les grands foyers de peuplement | HG.CE1.G1.1 · HG.CE1.G1.4 |
| 4 | 2:big-cities-of-the-world#une-grande-ville-par-continent | fr-social-51 | NEEDS | Une grande ville par continent | HG.CE1.G1.2 · HG.CE1.G1.5 |
| 5 | 2:cardinal-directions#avec-la-rose-des-vents | G2-371 | existing | Se repérer sur une carte avec la rose des vents | HG.CE1.G1.4 |

#### 7. fr2-soc-traces-du-passe · Les traces du passé : une enquête · 7 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:kinds-of-traces#objet-ecrit-image-monument | fr-social-52 | NEEDS | Objet, écrit, image, monument, témoignage : quelle trace ? | HG.CE1.H3.1 · HG.CE1.H3.4 |
| 2 | 2:who-studies-the-past#archeologue-historienne-archiviste | fr-social-53 | NEEDS | Archéologue, historienne, archiviste : qui fait quoi ? | HG.CE1.H3.3 |
| 3 | 2:dig-layer-by-layer#la-fouille | fr-social-54 | NEEDS | La fouille : plus c'est profond, plus c'est ancien | HG.CE1.H3.2 · HG.CE1.H3.1 |
| 4 | 3:fossils#les-fossiles | G3-600 | sibling | Les fossiles racontent | HG.CE1.H3.4 |
| 5 | 2:old-photo-questions#une-vieille-photo-de-classe | G2-625 | sibling | Une vieille photo de classe | HG.CE1.H3.2 · HG.CE1.H3.4 |
| 6 | 2:famous-buildings#chateau-rempart-moulin | G2-901 | sibling | Château fort, rempart, moulin : à quoi servaient-ils ? | HG.CE1.H3.4 |
| 7 | 3:what-our-place-remembers#ce-que-ma-commune-raconte | G3-201 | sibling | Monument aux morts, plaque, nom de rue : ce que ma commune raconte | HG.CE1.H3.4 · EMC.CE1.3.1 |

#### 8. fr2-soc-climats-et-vegetation · Zones chaudes, tempérées et froides · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:weather-or-climate#meteo-ou-climat | fr-social-55 | NEEDS | Météo ou climat ? | HG.CE1.G2.1 |
| 2 | 2:three-climate-zones#les-trois-zones | fr-social-56 | NEEDS | Tropicale, tempérée, froide : les trois zones | HG.CE1.G2.1 · HG.CE1.G2.6 · HG.CE1.G2.7 |
| 3 | 2:france-in-three-zones#la-france-sous-trois-climats | fr-social-57 | NEEDS | La France sous trois climats | HG.CE1.G2.6 · HG.CE1.G2.7 |
| 4 | 2:forest-savanna-meadow-desert#foret-prairie-savane-desert | fr-social-58 | NEEDS | Forêt, prairie, savane, désert | HG.CE1.G2.2 · HG.CE1.G2.8 · HG.CE1.G2.6 |
| 5 | 2:places-and-ways-of-life#vivre-dans-des-milieux-differents | G2-777 | sibling | Vivre dans des milieux différents | HG.CE1.G2.5 |

#### 9. fr2-soc-reliefs-et-fleuves · Montagnes, plaines, fleuves et déserts · 4 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:mountain-plain-plateau-valley#montagne-plaine-plateau-vallee | fr-social-59 | NEEDS | Montagne, plaine, plateau, vallée | HG.CE1.G2.3 · HG.CE1.G2.6 |
| 2 | 2:landform-model#la-maquette-du-paysage | G2-588 | sibling | La maquette du paysage | HG.CE1.G2.3 · HG.CE1.G2.9 |
| 3 | 2:river-or-tributary#fleuve-ou-riviere | fr-social-60 | NEEDS | Fleuve ou rivière ? De la source à la mer | HG.CE1.G2.4 |
| 4 | 2:mountains-rivers-deserts-of-the-world#les-alpes-le-nil-le-sahara | fr-social-61 | NEEDS | Les Alpes, le Nil, le Sahara sur le planisphère | HG.CE1.G2.7 |

#### 10. fr2-soc-egaux-et-amis · Différents, égaux, amis · 8 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:every-body-is-unique#chaque-corps-est-unique | fr-social-62 | NEEDS | Chaque corps est unique et change en grandissant | EV.CE1.1.1 · EV.CE1.1.2 · EV.CE1.1.3 |
| 2 | 2:a-place-of-my-own#mon-espace-a-moi | fr-social-63 | NEEDS | Mon espace à moi : protéger son intimité | EV.CE1.1.4 |
| 3 | 2:my-coat-of-arms#mon-blason | fr-social-64 | NEEDS | Mon blason : mes qualités, mes goûts, mes projets | EV.CE1.1.5 |
| 4 | 2:friendship-love-affection#amitie-amour-affection | fr-social-65 | NEEDS | Amitié, amour, affection | EV.CE1.2.1 · EV.CE1.2.4 |
| 5 | 2:good-friends-fix-a-friendship#une-belle-amitie | G2-810 | sibling | Ce qui fait une belle amitié | EV.CE1.2.2 · EV.CE1.2.3 |
| 6 | 2:equal-worth#tous-egaux | G2-748 | sibling | Différents et égaux : que faire devant une injustice ? | EMC.CE1.1.4 · EMC.CE1.1.5 · EV.CE1.3.4 |
| 7 | 2:spot-a-stereotype#des-jouets-pour-tout-le-monde | fr-social-66 | NEEDS | Des jouets pour tout le monde : repérer un stéréotype | EV.CE1.3.1 · EV.CE1.3.2 · EV.CE1.3.3 |
| 8 | 2:reporting-or-tattling#moquerie-ou-harcelement | G2-817 | sibling | Moquerie ou harcèlement ? En parler, ce n'est pas rapporter | EMC.CE1.1.4 · EV.CE1.3.4 |

#### 11. fr2-soc-reperer-le-danger · Repérer le danger, donner l'alerte · 6 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:remove-accident-sources#les-pieges-de-la-maison | G2-416 | sibling | Les pièges de la maison et de l'école | EMC.CE1.2.2 |
| 2 | 2:emergency-call#donner-l-alerte | G2-686 | sibling | 15, 17, 18, 112, 114 : donner l'alerte | EMC.CE1.2.2 |
| 3 | 2:road-signs#quel-panneau-convient | G2-360, G2-361 | existing | Quel panneau convient ? | EMC.CE1.2.2 |
| 4 | 2:safe-by-bus#en-car-en-securite | G2-680 | sibling | En car et en bus, en sécurité | EMC.CE1.2.2 |
| 5 | 2:strangers-and-unsafe-situations#une-situation-bizarre | G2-813 | sibling | Une situation me met mal à l'aise : que faire ? | EMC.CE1.2.2 |
| 6 | 2:ad-detective#le-detective-de-la-publicite | G2-677 | sibling | Le détective de la publicité | EV.CE1.3.5 |

### CE2 (grade 3)

#### 1. fr3-soc-prehistoire · La Préhistoire : Paléolithique et Néolithique · 7 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:timeline-thousands-of-years#avant-et-apres-jesus-christ | G3-232 | sibling | Avant et après Jésus-Christ : lire les dates | HG.CE2.H1.2 |
| 2 | 3:paleolithic-hunter-gatherers#chasseurs-cueilleurs-et-nomades | fr-social-67 | NEEDS | Chasseurs-cueilleurs et nomades au Paléolithique | HG.CE2.H1.1 · HG.CE2.H1.3 |
| 3 | 3:fire-and-stone-tools#le-feu-et-les-outils | fr-social-68 | NEEDS | Le feu et les outils de pierre | HG.CE2.H1.3 |
| 4 | 3:read-a-cave-painting#lire-une-peinture-de-grotte | fr-social-69 | NEEDS | Lascaux, Chauvet : lire une peinture de grotte | HG.CE2.H1.4 |
| 5 | 3:first-farmers#les-premiers-paysans | fr-social-70 | NEEDS | Les premiers paysans : villages, champs, troupeaux | HG.CE2.H1.2 |
| 6 | 3:stone-age#paleolithique-ou-neolithique | G3-734 | sibling | Paléolithique ou Néolithique ? Je compare | HG.CE2.H1.5 |
| 7 | 3:otzi-and-first-metals#otzi | fr-social-71 | NEEDS | Ötzi, l'homme des glaces, et les premiers métaux | HG.CE2.H1.2 |

#### 2. fr3-soc-ou-vit-on-en-france · Où vit-on en France ? · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:mountains-of-france#les-montagnes-de-france | fr-social-72 | NEEDS | Les montagnes de France | HG.CE2.G1.4 |
| 2 | 3:rivers-of-france#les-grands-fleuves-de-france | fr-social-73 | NEEDS | Garonne, Loire, Seine, Rhône, Rhin, Maroni | HG.CE2.G1.4 |
| 3 | 3:five-biggest-cities-of-france#les-cinq-plus-grandes-agglomerations | fr-social-74 | NEEDS | Les cinq plus grandes agglomérations | HG.CE2.G1.3 |
| 4 | 3:overseas-france#la-france-d-outre-mer | fr-social-75 | NEEDS | La France d'outre-mer | HG.CE2.G1.1 · HG.CE2.G1.4 |
| 5 | 3:many-or-few-people-in-france#beaucoup-ou-peu-d-habitants | fr-social-76 | NEEDS | Beaucoup ou peu d'habitants ? | HG.CE2.G1.1 · HG.CE2.G1.2 |

#### 3. fr3-soc-president-maire-devise · Le président, le maire et la devise · 5 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:president-of-the-republic#le-president-de-la-republique | fr-social-77 | NEEDS | Le président de la République | EMC.CE2.2.1 |
| 2 | 3:mayor-and-council#le-maire-et-le-conseil-municipal | G3-415 | sibling | Le maire et le conseil municipal | EMC.CE2.2.2 |
| 3 | 3:at-the-town-hall#a-la-mairie | fr-social-78 | NEEDS | À la mairie : état civil, école, environnement | EMC.CE2.2.2 · EMC.CE2.1.2 |
| 4 | 3:ways-to-decide#elire-un-delegue | G3-709 | sibling | Élire une déléguée, un délégué | EMC.CE2.1.1 · EMC.CE2.2.1 |
| 5 | 3:the-three-words-together#trois-mots-qui-vont-ensemble | fr-social-79 | NEEDS | Liberté, Égalité, Fraternité : trois mots qui vont ensemble | EMC.CE2.2.3 |

#### 4. fr3-soc-vivre-a-rome · Vivre à Rome · 4 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:daily-life-in-rome#se-loger-se-nourrir-se-divertir | fr-social-80 | NEEDS | Se loger, se nourrir, se déplacer, se divertir | HG.CE2.H2.1 |
| 2 | 3:monuments-of-rome#forum-thermes-aqueduc | fr-social-81 | NEEDS | Forum, thermes, amphithéâtre, aqueduc : à quoi ça sert ? | HG.CE2.H2.5 |
| 3 | 3:roman-society#citoyens-femmes-esclaves | fr-social-82 | NEEDS | Citoyens, femmes, étrangers, esclaves : une société inégale | HG.CE2.H2.2 |
| 4 | 3:map-of-the-roman-empire#la-carte-de-l-empire | fr-social-83 | NEEDS | La carte de l'Empire romain | HG.CE2.H2.3 · HG.CE2.H2.6 · HG.CE2.H2.7 |

#### 5. fr3-soc-gaule-romaine · La Gaule romaine · 4 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:alesia-caesar-augustus#alesia-de-cesar-a-auguste | fr-social-84 | NEEDS | Alésia, 52 av. J.-C. : de César à Auguste | HG.CE2.H2.7 · HG.CE2.H2.8 |
| 2 | 3:towns-of-roman-gaul#une-ville-de-la-gaule-romaine | fr-social-85 | NEEDS | Une ville et une villa de la Gaule romaine | HG.CE2.H2.4 |
| 3 | 3:gaulish-roman-or-both#gaulois-romain-ou-les-deux | fr-social-86 | NEEDS | Gaulois, romain ou les deux ? | HG.CE2.H2.8 |
| 4 | 3:site-visit-sheet#ma-fiche-de-visite | fr-social-87 | NEEDS | Ma fiche de visite : un site près de chez nous | HG.CE2.H2.4 · HG.CE2.H1.4 |

#### 6. fr3-soc-se-loger-en-france · Se loger en France · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:where-people-live-landscapes#le-centre-ville-historique | fr-social-88 (Centre-ville) | NEEDS | Le centre-ville historique | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 2 | 3:where-people-live-landscapes#grand-ensemble-et-quartier-recent | fr-social-88 (Grand ensemble et quartier récent) | NEEDS | Le grand ensemble et le quartier récent | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 3 | 3:where-people-live-landscapes#le-lotissement-pavillonnaire | fr-social-88 (Lotissement) | NEEDS | Le lotissement pavillonnaire | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 4 | 3:where-people-live-landscapes#le-village | fr-social-88 (Village) | NEEDS | Le village | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 5 | 3:compare-two-neighbourhoods#deux-quartiers-deux-paysages | fr-social-89 | NEEDS | Deux quartiers, deux paysages : je compare avec le mien | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 6 | 3:our-district#notre-quartier-sur-le-plan | G3-413 | sibling | Notre quartier sur le plan | HG.CE2.G2.2 |

#### 7. fr3-soc-premiers-capetiens · Le royaume de France : les Capétiens · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:hugues-capet-987#987-hugues-capet | fr-social-90 | NEEDS | 987 : Hugues Capet devient roi | HG.CE2.H3.1 · HG.CE2.H3.6 |
| 2 | 3:coronation-at-reims#le-sacre-a-reims | fr-social-91 | NEEDS | Le sacre à Reims | HG.CE2.H3.4 · HG.CE2.H3.2 |
| 3 | 3:royal-lands-on-three-maps#le-domaine-royal-grandit | fr-social-92 | NEEDS | Le domaine royal grandit : trois cartes | HG.CE2.H3.3 · HG.CE2.H3.1 |
| 4 | 3:figures-of-the-kingdom#philippe-auguste | fr-social-93 (Philippe Auguste) | NEEDS | Philippe Auguste, un roi bâtisseur | HG.CE2.H3.6 · HG.CE2.H3.5 |
| 5 | 3:figures-of-the-kingdom#alienor-et-blanche | fr-social-93 (Aliénor d'Aquitaine et Blanche de Castille) | NEEDS | Aliénor d'Aquitaine et Blanche de Castille | HG.CE2.H3.6 |

#### 8. fr3-soc-travailler-en-france · Travailler en France · 6 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:work-landscapes#le-paysage-agricole | fr-social-94 (Paysage agricole) | NEEDS | Champs, vignes, élevages : le paysage agricole | HG.CE2.G3.1 · HG.CE2.G3.2 |
| 2 | 3:grain-to-bread#du-ble-au-pain | G3-716 | sibling | Du blé au pain : du champ à la boulangerie | HG.CE2.G3.1 |
| 3 | 3:work-landscapes#le-paysage-industriel | fr-social-94 (Paysage industriel) | NEEDS | Usine et port : le paysage industriel | HG.CE2.G3.1 · HG.CE2.G3.2 |
| 4 | 3:work-landscapes#zone-commerciale-et-quartier-d-affaires | fr-social-94 (Commerces et bureaux) | NEEDS | Zone commerciale et quartier d'affaires | HG.CE2.G3.1 · HG.CE2.G3.2 |
| 5 | 3:work-landscapes#la-station-touristique | fr-social-94 (Station touristique) | NEEDS | À la mer, à la montagne : la station touristique | HG.CE2.G3.1 · HG.CE2.G3.2 |
| 6 | 3:jobs-for-everyone#tous-les-metiers-pour-tous | G3-429 | sibling | Tous les métiers, pour les femmes et les hommes | HG.CE2.G3.1 · EV.CE2.3.3 |

#### 9. fr3-soc-roi-et-guerre-de-cent-ans · Le roi affirme son autorité : Capétiens et Valois · 5 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:how-the-king-ruled#impots-monnaie-justice-armee | fr-social-95 | NEEDS | Impôts, monnaie, justice, armée : comment le roi gouverne | HG.CE2.H3.2 · HG.CE2.H3.5 |
| 2 | 3:hundred-years-war#la-guerre-de-cent-ans | fr-social-96 | NEEDS | La guerre de Cent Ans | HG.CE2.H3.1 |
| 3 | 3:figures-of-the-kingdom#jeanne-d-arc-et-charles-vii | fr-social-93 (Jeanne d'Arc et Charles VII) | NEEDS | Jeanne d'Arc et Charles VII | HG.CE2.H3.6 · HG.CE2.H3.1 |
| 4 | 3:capetians-and-valois-frieze#capetiens-et-valois-sur-la-frise | fr-social-97 | NEEDS | Capétiens et Valois sur la frise | HG.CE2.H3.6 |
| 5 | 3:history-in-media#les-chevaliers-au-cinema | G3-418 | sibling | Les chevaliers au cinéma : vrai ou inventé ? | HG.CE2.H3.6 |

#### 10. fr3-soc-bien-commun · Le bien commun : agir pour tout le monde · 6 lessons, 2 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:majority-decides-vote#la-majorite-et-les-autres | G2-747 | sibling | La majorité décide : et les autres ? | EMC.CE2.1.1 |
| 2 | 3:see-a-question-differently#une-question-plusieurs-avis | G3-789 | sibling | Une question, plusieurs avis : l'intérêt de tous | EMC.CE2.1.1 · EMC.CE2.1.3 |
| 3 | 3:who-helps-in-society#qui-est-au-service-de-tous | G3-238 | sibling | Pompiers, police, hôpital, école : au service de tous | EMC.CE2.1.2 · EMC.CE2.1.3 |
| 4 | 3:nonprofits-civic-groups#les-associations | G3-898 | sibling | Les associations : s'engager ensemble | EMC.CE2.1.2 |
| 5 | 3:school-for-every-child#l-ecole-pour-tous | fr-social-98 | NEEDS | L'école pour toutes et tous : hier, aujourd'hui, ailleurs | EMC.CE2.1.3 · EV.CE2.3.1 |
| 6 | 3:news-five-questions#qui-quoi-ou-quand-pourquoi | G3-241 | sibling | Qui, quoi, où, quand, pourquoi : une information | EMC.CE2.1.3 |

#### 11. fr3-soc-mes-droits-mon-corps · Mes droits, mon corps, mon accord · 8 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:strengths-and-supports#mes-forces-mes-appuis | G3-802 | sibling | Mes forces, mes appuis | EV.CE2.1.2 · EV.CE2.1.1 |
| 2 | 3:parts-of-wellness#etre-en-bonne-sante | G3-803 | sibling | Être en bonne santé : le corps, la tête, les autres | EV.CE2.1.1 · EV.CE2.1.3 |
| 3 | 3:childrens-rights#la-convention-des-droits-de-l-enfant | G3-708 | sibling | La Convention internationale des droits de l'enfant | EV.CE2.3.1 · EV.CE2.3.2 |
| 4 | 3:consent-yes-no-not-sure#oui-non-je-ne-sais-pas | fr-social-99 | NEEDS | Oui, non, je ne sais pas : le consentement | EV.CE2.2.1 · EV.CE2.2.2 |
| 5 | 3:good-and-bad-secrets#bon-secret-mauvais-secret | G3-728 | sibling | Bon secret, mauvais secret : j'en parle | EV.CE2.2.3 · EV.CE2.2.5 |
| 6 | 3:who-can-help#a-qui-demander-de-l-aide | G3-608 | sibling | À qui demander de l'aide ? | EV.CE2.2.4 · EV.CE2.1.4 · EV.CE2.2.5 |
| 7 | 3:support-and-acceptance#chacun-a-sa-place | G3-878 | sibling | Chacune, chacun a sa place dans le groupe | EV.CE2.3.3 · EV.CE2.2.6 |
| 8 | 3:respond-to-bullying#cible-auteur-temoin | G3-969 | sibling | Cible, auteur, témoin : agir contre le harcèlement | EV.CE2.2.5 · EV.CE2.2.6 |

#### 12. fr3-soc-en-securite · À vélo, à la maison : prévenir et porter secours · 5 lessons, 2 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:safe-bicycle#un-velo-bien-equipe | G3-731 | sibling | Un vélo bien équipé | EMC.CE2.1.3 |
| 2 | 3:cycling-signs-and-rules#les-panneaux-du-cycliste | G3-214 | sibling | Les panneaux et les règles du cycliste | EMC.CE2.1.3 |
| 3 | 3:anticipate-traffic-dangers#prevoir-le-danger | G3-732 | sibling | Prévoir le danger : l'angle mort, la portière | EMC.CE2.1.3 |
| 4 | 3:first-aid-small-injuries#les-premiers-gestes | G3-887 | sibling | Les premiers gestes pour une petite blessure | EMC.CE2.1.3 |
| 5 | 3:fire-escape-plan#en-cas-d-incendie | G3-607 | sibling | En cas d'incendie : sortir ou se protéger | EMC.CE2.1.3 |

## 4. The English lessons

The English year has 170 lessons in social studies (K-3). 36 have their teaching move in the French year (same point, or the same page in another lesson, in either subject); 134 are dropped.

### Kept (English point → French lesson)

| Grade | English points → French unit#lesson |
|---|---|
| K | K:class-rules → frk-soc-vivre-ensemble-a-l-ecole#nos-regles-de-vie; K:take-turns-share → frk-soc-vivre-ensemble-a-l-ecole#chacun-son-tour; K:school-helpers → frk-soc-vivre-ensemble-a-l-ecole#qui-travaille-a-l-ecole; K:birds-eye-view → fr1-soc-ma-classe-mon-ecole#de-face-de-cote-de-dessus; K:places-on-the-school-map → frk-soc-vivre-ensemble-a-l-ecole#les-lieux-de-l-ecole; K:family → frk-soc-familles-et-differences#les-membres-de-la-famille; K:many-kinds-of-families → frk-soc-familles-et-differences#toutes-sortes-de-familles; K:long-ago-today → frk-soc-avant-apres-longtemps#autrefois-aujourd-hui; 1:ask-someone-older → fr1-soc-ma-vie-ma-famille#quand-tu-etais-petite; K:community-helpers → frk-soc-autour-de-l-ecole#les-metiers-et-leurs-outils; K:land-and-water → frk-soc-la-terre-de-loin#la-terre-et-la-mer; K:what-is-this-place-like → frk-soc-la-terre-de-loin#mer-montagne-campagne-ville; K:neighborhood-map → frk-soc-autour-de-l-ecole#le-plan-du-quartier; K:transport-flying → frk-soc-la-terre-de-loin#sur-terre-sur-l-eau-dans-l-air; K:hot-cold-places → frk-soc-la-terre-de-loin#pays-chauds-pays-froids |
| 1 | 1:rules-in-places → fr1-soc-devenir-eleve#une-regle-pour-chaque-lieu; 1:good-citizen → fr1-soc-devenir-eleve#je-rends-service; 1:family-generations → fr1-soc-ma-vie-ma-famille#les-generations; 1:my-timeline → frk-sci-mon-corps-bouge#de-bebe-a-six-ans; 1:ask-someone-older → fr1-soc-ma-vie-ma-famille#quand-tu-etais-petite; 1:school-play-long-ago → fr1-soc-ma-vie-ma-famille#l-ecole-d-autrefois; 1:map-key → fr2-sci-objets-et-robot#le-programme-a-corriger; 1:where-in-the-classroom → fr1-soc-ma-classe-mon-ecole#ou-est-ce-dans-la-classe; 1:city-suburb-town → fr2-soc-ville-et-campagne#ville-ou-village; 1:caring-for-places → fr1-sci-proteger-l-environnement#notre-cour-notre-affaire |
| 2 | 2:class-agreement → fr2-soc-respecter-les-autres#la-charte-de-la-classe; 2:cardinal-directions → fr1-soc-le-monde#nord-sud-est-ouest; 2:continents → fr1-soc-le-monde#les-continents; 2:places-and-ways-of-life → fr2-soc-climats-et-vegetation#vivre-dans-des-milieux-differents; 2:old-photo-questions → fr2-soc-traces-du-passe#une-vieille-photo-de-classe; 2:make-a-timeline → fr2-soc-passe-proche-passe-lointain#lire-une-frise; 2:technology-then-now → fr2-soc-passe-proche-passe-lointain#telephone-transports-jeux |
| 3 | 3:nonprofits-civic-groups → fr3-soc-bien-commun#les-associations; 3:see-a-question-differently → fr3-soc-bien-commun#une-question-plusieurs-avis; 3:continents-oceans → fr1-soc-le-monde#continents-et-oceans; 3:ways-to-decide → fr3-soc-president-maire-devise#elire-un-delegue |

### Dropped

| Reason | Taught in the French year by | English points |
|---|---|---|
| Symboles, serments, fêtes et figures des États-Unis ou du Texas | la République française : CP droits-et-republique, CE1 symboles-de-la-republique, CE2 president-maire-devise | K:our-flag, K:the-two-pledges, K:patriotic-holidays, K:helped-shape-texas, K:martin-luther-king, 1:washington-lincoln, 1:us-symbols, 1:symbols-of-texas-and-the-us, 1:the-two-pledges, 1:anthems-mottoes-customs, 1:houston-and-washington, 1:fourth-of-july, 1:people-made-fairer, 1:folktales-and-legends, 1:texas-us-map-globe, 2:why-we-celebrate, 2:landmarks, 2:the-two-pledges, 2:patriotic-songs, 2:symbols-of-freedom, 2:individualism-and-inventiveness, 2:marshall-rangel-roosevelt, 2:good-citizens-in-history, 2:capitals-and-neighbors, 3:heroes, 3:community-builders, 3:why-communities-formed, 3:writers-artists-heritage, 3:questions-about-change-makers |
| Institutions américaines : gouverneur, trois pouvoirs, constitution des États-Unis, impôt et services | CE2 président, maire, mairie ; les pouvoirs sont au programme du cycle 3 | 1:leaders-jobs, 2:levels-of-government, 2:mayor-governor-president, 2:government-services, 2:who-does-what-in-town, 2:service-to-community, 2:community-laws, 3:civic-virtues, 3:constitution, 3:deciding-together, 3:changing-laws, 3:levels-of-government, 3:three-branches, 3:taxes-services, 3:consent-of-the-governed, 3:community-problem, 3:citizens-take-part, 3:working-together-benefits-challenges |
| Économie et argent personnel : aucune ligne de cycle 2 (questionner le monde, histoire-géographie, EMC) | les prix et la monnaie en mathématiques ; les métiers en CE2 travailler-en-france | K:wants-needs, K:how-needs-and-wants-are-met, K:choosing-one-thing, K:goods-and-services, K:income-or-gift, 1:jobs-earning-money, 1:how-families-meet-needs, 1:goods-services-near-far, 1:many-jobs-one-good, 1:prices-market, 1:choices-when-we-buy, 1:saving-goal, 1:spend-save-give, 2:made-here-sold-there, 2:why-countries-trade, 2:producers-consumers, 2:resource-to-product, 2:cost-to-make, 2:what-banks-do, 2:earn-spend-save, 2:saving-deposits-withdrawals, 2:spend-save-borrow, 2:class-market, 2:where-it-comes-from, 2:tools-and-skills, 3:economic-resources, 3:benefits-and-costs, 3:supply-demand-scarcity, 3:scarcity-price-spending, 3:incentives, 3:workers-specialize, 3:work-income-credit, 3:barter-or-money, 3:budget, 3:savings-plans-decisions, 3:profit-at-the-fair, 3:business-founders, 3:communities-meet-needs, 3:people-goods-ideas-move, 2:how-things-move |
| Roches, érosion, catastrophes, relevés météo détaillés : cycle 3 ou programme américain | météo et climats en CP et CE1 ; reliefs et fleuves en CE1 ; le sol vivant en CE2 | 1:landforms-water-weather, 2:disaster-ready, 3:why-climates-differ, 2:reduce-reuse-recycle-replant |
| Hérédité, variation, évolution, démarche de l'ingénieur, scientifiques du programme américain : pas au cycle 2 | Pasteur et Marie Curie en CE1 ; les démarches dans chaque séquence de sciences | 3:breakthroughs, 1:inventions-changed-family-life |
| Même compétence sociale, portée par une autre leçon de l'année française | GS je-me-protege-je-coopere, CP emotions-et-confiance et mon-corps-est-a-moi, CE1 egaux-et-amis et reperer-le-danger, CE2 mes-droits-mon-corps | K:fair-for-everyone, K:solve-it-in-six-steps, K:class-vote, K:helpers-who-keep-rules, 1:class-meeting, 2:class-vote-tally |
| Traditions familiales : l'école ne demande à aucun enfant de présenter la religion ou les fêtes de sa famille | les coutumes de l'école sur la frise de GS, la laïcité en CE1 | K:family-traditions, 1:family-celebrations-traditions, 2:winter-traditions, 3:cultural-celebrations |
| Géographie et histoire locales américaines, critique de sources du cycle 3 | paysages, plans et traces du passé français en CP, CE1 et CE2 | 1:old-postcard-clues, 1:work-fits-land, 2:map-key-route, 2:places-change, 2:people-change-the-land, 2:two-accounts, 2:why-town-changed, 2:past-present-future, 2:family-relationships, 3:map-scale, 3:grid-map, 3:where-people-live, 3:towns-near-resources, 3:living-with-the-land, 3:adapt-or-modify, 3:map-and-photos, 3:primary-secondary, 3:double-timeline, 3:timeline-decades, 3:then-and-now, 3:cause-effect-history, 3:who-made-a-source, 3:two-sources-one-event, 3:three-sources-ask-answer, 3:claim-about-the-past |

## 5. Added for France: new teaching points

Points that are not in the graph yet (new ids, grade in front). Titles: the French title of the page in section 6.

| New point | Lines |
|---|---|
| K:yesterday-today-tomorrow | C1.5.1.M5.2 · C1.5.1.M5.1 |
| K:say-the-date | C1.5.1.M5.3 · C1.5.1.M5.4 |
| K:friendship-and-other-feelings | EV.M5.2.1 · EV.M5.2.2 |
| K:my-left-my-right | C1.5.2.M5.3 · C1.5.2.M5.5 |
| K:gym-course-on-paper | C1.5.2.M5.4 · C1.5.2.M5.8 · C1.5.2.M5.10 |
| K:months-and-birthdays | C1.5.1.M5.5 · C1.5.1.M5.4 |
| K:school-year-frieze | C1.5.1.M5.9 · C1.5.1.M5.10 |
| K:already-done-when | C1.5.1.M5.8 · C1.5.1.M5.10 |
| K:long-or-short-time | C1.5.1.M5.12 · C1.5.1.M5.11 |
| K:very-long-ago | C1.5.1.M5.13 |
| K:girls-and-boys-alike | EV.M5.3.1 |
| K:homes-near-school | C1.5.2.M5.16 |
| K:near-and-far-in-a-picture | C1.5.2.M5.12 |
| 1:rights-and-duties-at-school | EMC.CP.2.1 |
| 1:adults-at-school | EMC.CP.2.2 |
| 1:compare-two-classroom-plans | HG.CP.G1.6 |
| 1:rooms-of-the-school | HG.CP.G1.3 · HG.CP.G1.7 · HG.CP.G1.8 |
| 1:many-kinds-of-calendars | HG.CP.H2.6 |
| 1:class-events-on-the-calendar | HG.CP.H3.3 |
| 1:french-flag | EMC.CP.4.1 |
| 1:la-marseillaise | EMC.CP.4.2 |
| 1:remembrance-days | HG.CP.H3.3 · EMC.CP.4.1 |
| 1:seasons-where-i-live | HG.CP.H1.3 · HG.CP.H1.1 |
| 1:time-comes-back-time-goes-on | HG.CP.H2.2 · HG.CP.H3.2 |
| 1:tools-that-measure-time | HG.CP.H2.3 · HG.CP.H2.7 |
| 1:before-after-same-time | HG.CP.H3.1 |
| 1:family-ties-many-families | EV.CP.3.1 · EV.CP.3.2 |
| 1:six-emotions | EMC.CP.1.1 · EV.CP.2.1 |
| 1:clear-message | EV.CP.2.2 · EMC.CP.1.2 |
| 1:bodies-of-girls-and-boys | EV.CP.1.2 |
| 1:my-privacy | EV.CP.1.3 · EV.CP.1.4 · EMC.CP.3.3 |
| 1:from-globe-to-planisphere | HG.CP.G2.2 · HG.CP.G2.4 · HG.CP.G2.6 |
| 1:find-france-on-the-map | HG.CP.G2.7 |
| 1:the-world-is-peopled | HG.CP.G2.3 · HG.CP.G2.8 |
| 2:polite-words | EMC.CE1.2.1 |
| 2:in-your-shoes | EMC.CE1.1.2 · EMC.CE1.1.3 |
| 2:choose-and-say-why | EMC.CE1.2.3 |
| 2:near-past-far-past | HG.CE1.H1.1 · HG.CE1.H1.2 |
| 2:year-decade-century-millennium | HG.CE1.H1.2 |
| 2:symbols-of-the-republic | EMC.CE1.3.1 |
| 2:liberty-equality-fraternity | EMC.CE1.3.3 · EMC.CE1.1.5 |
| 2:sing-la-marseillaise | EMC.CE1.3.2 |
| 2:freedom-of-conscience | EMC.CE1.3.4 |
| 2:french-language-of-the-republic | EMC.CE1.3.5 |
| 2:five-periods-of-history | HG.CE1.H2.1 · HG.CE1.H2.4 |
| 2:figures-of-history | HG.CE1.H2.2 · HG.CE1.H2.3 |
| 2:who-lived-when | HG.CE1.H2.3 · HG.CE1.H2.1 |
| 2:inventions-on-the-frieze | HG.CE1.H2.1 · HG.CE1.H1.3 |
| 2:read-a-landscape | HG.CE1.G2.9 · HG.CE1.G1.3 |
| 2:where-the-world-lives | HG.CE1.G1.1 · HG.CE1.G1.4 |
| 2:big-cities-of-the-world | HG.CE1.G1.2 · HG.CE1.G1.5 |
| 2:kinds-of-traces | HG.CE1.H3.1 · HG.CE1.H3.4 |
| 2:who-studies-the-past | HG.CE1.H3.3 |
| 2:dig-layer-by-layer | HG.CE1.H3.2 · HG.CE1.H3.1 |
| 2:weather-or-climate | HG.CE1.G2.1 |
| 2:three-climate-zones | HG.CE1.G2.1 · HG.CE1.G2.6 · HG.CE1.G2.7 |
| 2:france-in-three-zones | HG.CE1.G2.6 · HG.CE1.G2.7 |
| 2:forest-savanna-meadow-desert | HG.CE1.G2.2 · HG.CE1.G2.8 · HG.CE1.G2.6 |
| 2:mountain-plain-plateau-valley | HG.CE1.G2.3 · HG.CE1.G2.6 |
| 2:river-or-tributary | HG.CE1.G2.4 |
| 2:mountains-rivers-deserts-of-the-world | HG.CE1.G2.7 |
| 2:every-body-is-unique | EV.CE1.1.1 · EV.CE1.1.2 · EV.CE1.1.3 |
| 2:a-place-of-my-own | EV.CE1.1.4 |
| 2:my-coat-of-arms | EV.CE1.1.5 |
| 2:friendship-love-affection | EV.CE1.2.1 · EV.CE1.2.4 |
| 2:spot-a-stereotype | EV.CE1.3.1 · EV.CE1.3.2 · EV.CE1.3.3 |
| 3:paleolithic-hunter-gatherers | HG.CE2.H1.1 · HG.CE2.H1.3 |
| 3:fire-and-stone-tools | HG.CE2.H1.3 |
| 3:read-a-cave-painting | HG.CE2.H1.4 |
| 3:first-farmers | HG.CE2.H1.2 |
| 3:otzi-and-first-metals | HG.CE2.H1.2 |
| 3:mountains-of-france | HG.CE2.G1.4 |
| 3:rivers-of-france | HG.CE2.G1.4 |
| 3:five-biggest-cities-of-france | HG.CE2.G1.3 |
| 3:overseas-france | HG.CE2.G1.1 · HG.CE2.G1.4 |
| 3:many-or-few-people-in-france | HG.CE2.G1.1 · HG.CE2.G1.2 |
| 3:president-of-the-republic | EMC.CE2.2.1 |
| 3:at-the-town-hall | EMC.CE2.2.2 · EMC.CE2.1.2 |
| 3:the-three-words-together | EMC.CE2.2.3 |
| 3:daily-life-in-rome | HG.CE2.H2.1 |
| 3:monuments-of-rome | HG.CE2.H2.5 |
| 3:roman-society | HG.CE2.H2.2 |
| 3:map-of-the-roman-empire | HG.CE2.H2.3 · HG.CE2.H2.6 · HG.CE2.H2.7 |
| 3:alesia-caesar-augustus | HG.CE2.H2.7 · HG.CE2.H2.8 |
| 3:towns-of-roman-gaul | HG.CE2.H2.4 |
| 3:gaulish-roman-or-both | HG.CE2.H2.8 |
| 3:site-visit-sheet | HG.CE2.H2.4 · HG.CE2.H1.4 |
| 3:where-people-live-landscapes | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 3:compare-two-neighbourhoods | HG.CE2.G2.1 · HG.CE2.G2.2 |
| 3:hugues-capet-987 | HG.CE2.H3.1 · HG.CE2.H3.6 |
| 3:coronation-at-reims | HG.CE2.H3.4 · HG.CE2.H3.2 |
| 3:royal-lands-on-three-maps | HG.CE2.H3.3 · HG.CE2.H3.1 |
| 3:figures-of-the-kingdom | HG.CE2.H3.6 · HG.CE2.H3.5 · HG.CE2.H3.1 |
| 3:work-landscapes | HG.CE2.G3.1 · HG.CE2.G3.2 |
| 3:how-the-king-ruled | HG.CE2.H3.2 · HG.CE2.H3.5 |
| 3:hundred-years-war | HG.CE2.H3.1 |
| 3:capetians-and-valois-frieze | HG.CE2.H3.6 |
| 3:school-for-every-child | EMC.CE2.1.3 · EV.CE2.3.1 |
| 3:consent-yes-no-not-sure | EV.CE2.2.1 · EV.CE2.2.2 |

### Crosswalk rows to add for points that exist

`teaches`, unless the lead judges `extends`. Only rows that are missing today (via `shared-put.js`).

| Point | Lines |
|---|---|
| K:places-on-the-school-map | C1.5.2.M5.14 |
| K:children-conference | C1.0.5 |
| K:day-night | C1.5.1.M5.7 · C1.5.1.M4.1 |
| K:my-day | C1.5.1.M5.7 · C1.5.1.M5.10 |
| K:calm-down | EV.M5.1.3 |
| K:birds-eye-view | C1.5.2.M5.9 · HG.CP.G1.6 |
| K:treasure-map-for-a-friend | C1.5.2.M5.10 |
| K:weather-temperature | C1.5.1.M5.6 · C1.6.2.M4.5 |
| K:story-sequencing | C1.5.1.M5.7 |
| K:family | C1.5.1.M5.13 · EV.M4.3.2 |
| K:me-and-a-friend | EV.M5.3.1 · EV.M5.3.2 |
| K:everyone-learns-their-way | EV.M5.3.3 · C1.0.7 |
| K:community-helpers | EV.M4.3.1 |
| K:school-way-practice | C1.5.2.M5.4 |
| K:hot-cold-places | C1.5.2.M5.6 · C1.5.2.M5.7 |
| K:transport-flying | C1.5.2.M5.7 |
| K:space-bubble | EV.M5.3.2 · EV.M4.2.6 |
| K:bullying-say-stop-help-tell | EV.M5.3.3 |
| K:trusted-adults | EV.M4.2.5 |
| K:solve-a-toy-problem | EV.M5.1.3 |
| K:big-questions | C1.0.6 |
| 1:good-citizen | EMC.CP.2.3 · EMC.CP.2.6 |
| 1:where-in-the-classroom | HG.CP.G1.5 · HG.CP.G1.1 |
| 1:map-key | HG.CP.G1.9 |
| 1:days-months-seasons | HG.CP.H2.1 |
| 1:shadow-through-day | HG.CP.H1.1 |
| 1:my-day | HG.CP.H3.5 · HG.CP.H2.4 |
| 1:my-timeline | HG.CP.H3.5 · HG.CP.H3.2 |
| 1:family-generations | EV.CP.3.3 |
| 1:ask-someone-older | HG.CP.H3.2 · HG.CP.H3.4 |
| 1:school-play-long-ago | HG.CP.H3.2 |
| 1:explore-the-neighbourhood | HG.CP.G1.4 |
| 1:our-town-places | HG.CP.G1.4 |
| 1:my-way-to-school-map | HG.CP.G1.9 |
| 1:say-no-go-tell | EMC.CP.3.1 · EV.CP.1.4 |
| 1:city-suburb-town | HG.CE1.G1.6 · HG.CE1.G1.3 |
| 2:day-and-night | HG.CP.H1.1 |
| 2:calendar | HG.CP.H2.1 |
| 2:globe-toss | HG.CP.G2.1 |
| 2:cardinal-directions | HG.CP.G2.4 · HG.CE1.G1.4 |
| 2:class-agreement | EMC.CE1.2.1 · EV.CE1.2.5 |
| 2:technology-then-now | HG.CE1.H1.1 |
| 2:make-a-timeline | HG.CE1.H1.3 |
| 2:old-photo-questions | HG.CE1.H3.2 · HG.CE1.H3.4 |
| 2:famous-buildings | HG.CE1.H3.4 |
| 2:places-and-ways-of-life | HG.CE1.G2.5 |
| 2:landform-model | HG.CE1.G2.3 · HG.CE1.G2.9 |
| 2:good-friends-fix-a-friendship | EV.CE1.2.3 |
| 2:equal-worth | EV.CE1.3.4 |
| 2:reporting-or-tattling | EMC.CE1.1.4 · EV.CE1.3.4 |
| 2:emergency-call | EMC.CE1.2.2 |
| 2:safe-by-bus | EMC.CE1.2.2 |
| 2:ad-detective | EV.CE1.3.5 |
| 3:fossils | HG.CE1.H3.4 |
| 3:what-our-place-remembers | HG.CE1.H3.4 · EMC.CE1.3.1 |
| 3:timeline-thousands-of-years | HG.CE2.H1.2 |
| 3:stone-age | HG.CE2.H1.5 |
| 3:ways-to-decide | EMC.CE2.1.1 · EMC.CE2.2.1 |
| 3:our-district | HG.CE2.G2.2 |
| 3:grain-to-bread | HG.CE2.G3.1 |
| 3:jobs-for-everyone | HG.CE2.G3.1 · EV.CE2.3.3 |
| 3:history-in-media | HG.CE2.H3.6 |
| 3:see-a-question-differently | EMC.CE2.1.1 |
| 3:who-helps-in-society | EMC.CE2.1.3 |
| 3:news-five-questions | EMC.CE2.1.3 |
| 3:strengths-and-supports | EV.CE2.1.1 |
| 3:parts-of-wellness | EV.CE2.1.1 |
| 3:support-and-acceptance | EV.CE2.2.6 |
| 3:respond-to-bullying | EV.CE2.2.6 |
| 3:safe-bicycle | EMC.CE2.1.3 |
| 3:cycling-signs-and-rules | EMC.CE2.1.3 |
| 3:anticipate-traffic-dangers | EMC.CE2.1.3 |
| 3:first-aid-small-injuries | EMC.CE2.1.3 |
| 3:fire-escape-plan | EMC.CE2.1.3 |

## 6. NEEDS: new pages

One row = one worksheet type with easy, core and hard. A row used by several lessons is ONE type with units (sheets): give each lesson its unit with `prefer`. `like` names the nearest engine to start from. The four bands are four batches: a type belongs to the band that uses it first, so four builders never touch the same type.

For every page: French texts written new, children of a French class (Inès, Malo, Léa, Karim, Jeanne, Noé, Awa), one right answer per row, picture and word agree, GS and early CP read by the adult.

### GS (grande section, band K): 13 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-social-1 | K | K:yesterday-today-tomorrow | Hier, aujourd'hui, demain | Pose l'image du jour sur la bande de trois cases, puis place une image de ce qui a été fait hier et de ce qui est prévu demain. | Deux cases : aujourd'hui, demain | Trois cases, six images de la vie de la classe | Le jour change d'une case : tout se décale ; dire la phrase entière au passé, au présent, au futur | « Hier, nous sommes allés à la bibliothèque. Aujourd'hui, nous peignons. Demain, nous aurons sport. » Attention au lundi : hier, c'était dimanche, à la maison | G1-319 | hier-aujourd-hui-demain | C1.5.1.M5.2 · C1.5.1.M5.1 |
| fr-social-2 | K | K:say-the-date | La date du jour | Lit les trois morceaux de la date avec l'adulte, les remet dans l'ordre et entoure le nombre du jour sur la page du mois. | Le jour et le nombre | Le jour, le nombre, le mois : « jeudi 6 novembre » | Trouver la date de demain et celle d'hier ; une fois le changement de mois | Les jours et les mois s'écrivent sans majuscule. « Le premier », puis « deux, trois… ». La semaine commence le lundi. Page de mois vide, à remplir pour l'année en cours : aucune année imprimée | K-321 | la-date-du-jour | C1.5.1.M5.3 · C1.5.1.M5.4 |
| fr-social-3 | K | K:friendship-and-other-feelings | L'amitié, l'amour, et d'autres sentiments | Écoute quatre petits moments lus par l'adulte et choisit l'image qui montre le lien : des amis qui jouent, une maman et son bébé, deux adultes amoureux, un enfant et son chat. | Deux moments, deux images | Quatre moments, quatre images, un trait pour chacun | Compléter à l'oral : « Un ami, c'est quelqu'un qui… » et dessiner un ami en train de faire quelque chose avec moi | On peut aimer beaucoup de personnes, de façons différentes. L'amitié ne dépend ni d'être fille ou garçon, ni de se ressembler. Ne pas dire que des enfants sont « amoureux » : une amitié se respecte et ne se moque pas. Aucun enfant n'est obligé de nommer son ami en public | K-872 | c-est-quoi-un-ami | EV.M5.2.1 · EV.M5.2.2 |
| fr-social-4 | K | K:my-left-my-right | Ma gauche, ma droite | Trace le contour de ses deux mains, marque sa gauche avec une gommette, puis suit des consignes sur la page et sur soi. | Lever, montrer, colorier : sa main gauche, sa main droite | Placer six images à gauche ou à droite de l'enfant dessiné de dos | Trouver sur la page le haut, le bas, la gauche ; mettre un point vert là où l'on commence à écrire et une flèche dans le sens de l'écriture | L'enfant dessiné est toujours de dos : même gauche que l'élève. La main droite d'une personne vue de face n'est pas au programme de GS. Gaucher ou droitier : les deux sont bien. En France, on écrit de gauche à droite, de haut en bas | K-064 | ma-gauche-ma-droite | C1.5.2.M5.3 · C1.5.2.M5.5 |
| fr-social-5 | K | K:gym-course-on-paper | Notre parcours de motricité | Fait le parcours en vrai, colle les images du matériel dans l'ordre, trace le chemin et raconte le parcours à un camarade absent. | Trois éléments dans l'ordre | Cinq éléments, avec le mot : sur, sous, dans, entre, autour | Changer un élément du plan, puis refaire le parcours d'après le nouveau plan | Matériel d'une salle de motricité : banc, tunnel, cerceaux, plots, tapis, poutre basse. Phrases : « Je passe sous…, je marche sur…, je saute dans…, je tourne autour de… » | K-958 | le-parcours-de-motricite | C1.5.2.M5.4 · C1.5.2.M5.8 · C1.5.2.M5.10 |
| fr-social-6 | K | K:months-and-birthdays | Les mois et les anniversaires | Écoute la comptine des mois, remet les étiquettes dans l'ordre sur le train de l'année et accroche les prénoms au mois de l'anniversaire. | Le mois en cours, celui d'avant, celui d'après | Le train de douze wagons avec six étiquettes à placer | Lire le train : quel mois a le plus d'anniversaires, lequel n'en a pas ? | Janvier à décembre, sans majuscule. Le train commence en janvier ; une flèche montre septembre, le mois de la rentrée. Les prénoms sont écrits par la classe ; un enfant dont on ne fête pas l'anniversaire place son prénom comme les autres | G1-320 | les-mois-et-les-anniversaires | C1.5.1.M5.5 · C1.5.1.M5.4 |
| fr-social-7 | K | K:school-year-frieze | La frise de notre année | Colle au fur et à mesure une image pour chaque moment de la classe, sur une bande de septembre à juillet, puis raconte l'année dans l'ordre. | Quatre moments : rentrée, automne, neige ou pluie, kermesse | Huit moments, avec la galette, le carnaval, le potager, la sortie | Un moment est mal placé : le trouver et dire pourquoi | Images neutres : cartable, photo de classe, feuilles, galette des rois, crêpes, carnaval, semis, kermesse. La galette et le carnaval sont des coutumes de l'école, sans contenu religieux ; cases vides pour les fêtes et les sorties propres à la classe. Aucun mois fixé pour le carnaval : la date change | K-339 | la-frise-de-notre-annee | C1.5.1.M5.9 · C1.5.1.M5.10 |
| fr-social-8 | K | K:already-done-when | Avant de partir, il avait déjà… | Regarde l'image de la fin (l'enfant est dehors, prêt) et entoure ce qui était déjà fait avant. | Une image de fin, deux images au choix | Trois histoires de quatre images à ordonner, la fin est donnée en premier | Raconter en commençant par la fin : « Avant, il avait déjà… » | Histoires : partir à l'école (habillé, chaussures lacées, cartable), manger une compote (pommes lavées, coupées, cuites), le bouquet dans le vase (fleurs cueillies, vase rempli). Un seul ordre possible | K-379 | ce-qui-etait-deja-fait | C1.5.1.M5.8 · C1.5.1.M5.10 |
| fr-social-9 | K | K:long-or-short-time | Long ou court ? Avec le sablier | Fait une action pendant que le sablier coule et note : fini avant le sablier, ou après ; range ensuite deux actions de la plus courte à la plus longue. | Mettre son manteau, faire dix sauts : avant ou après la fin du sable ? | Quatre actions avec le même sablier | Comparer deux actions commencées en même temps, puis trois images : quelques secondes, une matinée, des semaines | Sablier d'une minute, ou trois minutes pour le brossage. On compare avec le même sablier. Exemples du long : une graine qui pousse prend des jours, un gâteau qui cuit prend moins d'une heure. L'attente paraît longue : c'est normal d'en parler | G2-884 | avec-le-sablier | C1.5.1.M5.12 · C1.5.1.M5.11 |
| fr-social-10 | K | K:very-long-ago | Il y a très, très longtemps | Place les images sur un long chemin, du plus lointain à maintenant : les dinosaures, un château fort, grand-mère enfant, moi. | Trois images : dinosaure, grand-mère petite, moi | Quatre images, avec le château fort | Cinq images avec la grotte peinte ; répondre par oui ou non : un enfant a-t-il pu voir un dinosaure vivant ? | Aucun être humain n'a vu de dinosaure vivant, sauf les oiseaux, leurs descendants (dit par l'adulte). Ordre : dinosaures, peintures de grottes, château fort, grand-mère enfant, aujourd'hui. Pas de nombres d'années en GS | K-716 | il-y-a-tres-longtemps | C1.5.1.M5.13 |
| fr-social-11 | K | K:girls-and-boys-alike | Filles et garçons | Écoute un album, puis range des images dans deux cercles qui se croisent : les filles, les garçons, tout le monde. | Huit activités et objets : tout va dans tout le monde | Ajouter ce que font les corps : respirer, courir, grandir, pleurer | Compléter : « Je suis unique parce que… » et dessiner ce qui me distingue, moi | Point de départ : un album choisi par l'école. Jeux, couleurs, coiffures, vêtements, métiers, émotions : pour tout le monde. La différence de corps est nommée par l'adulte avec les mots du programme et sans image du corps nu sur la page : le garçon a un pénis et des testicules, la fille a une vulve. Ton simple, réservé ; prévenir les familles comme le prévoit le programme | K-887 | filles-et-garcons | EV.M5.3.1 |
| fr-social-12 | K | K:homes-near-school | Maison, immeuble, ferme | Regarde des photos dessinées de rues, relie chaque habitation à son paysage, puis dessine une habitation vue près de l'école. | Deux paysages : ville, campagne ; quatre habitations | Trois paysages : ville, village, campagne ; six habitations | Un mot en plus : volets, balcon, toit de tuiles ou d'ardoises ; deviner où l'on est | Immeuble, maison de ville, pavillon, ferme, chalet, péniche ; caravane. Toits de tuiles rouges plutôt au sud, d'ardoises plutôt dans l'ouest et le nord. On ne demande à aucun enfant de décrire son logement | K-723 | maison-immeuble-ferme | C1.5.2.M5.16 |
| fr-social-13 | K | K:near-and-far-in-a-picture | Près et loin | Observe un paysage, trouve les deux arbres de même taille en vrai, voit que l'arbre lointain est dessiné plus petit et plus haut, puis complète le dessin. | Coller le grand mouton devant, le petit mouton au loin | Placer six images sur un paysage à trois bandes | Dessiner son propre paysage : devant, au milieu, au loin | Mots : devant, au milieu, au loin, plus près, plus loin. Un objet lointain paraît petit, il n'a pas rapetissé | K-377 | pres-et-loin | C1.5.2.M5.12 |

### CP (grade 1): 21 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-social-14 | 1 | 1:rights-and-duties-at-school | Mes droits, mes devoirs à l'école | Relie chaque droit au devoir qui va avec, puis illustre une paire pour l'affiche de la classe. | Trois paires en images | Cinq paires de phrases courtes | Trier douze phrases : droit, devoir, ni l'un ni l'autre ; écrire une paire à soi | Paires : j'ai le droit d'être écouté, j'écoute les autres ; d'apprendre, je laisse les autres apprendre ; d'utiliser le matériel, j'en prends soin ; d'être en sécurité, je ne mets personne en danger ; de me tromper, je ne me moque pas | G1-653 | mes-droits-mes-devoirs | EMC.CP.2.1 |
| fr-social-15 | 1 | 1:adults-at-school | Les adultes de l'école | Relie chaque adulte à son rôle et choisit vers qui aller dans quatre situations. | Quatre adultes, quatre outils ou lieux | Six adultes et quatre situations | Compléter une fiche d'interview d'un adulte de son école | Professeure ou professeur des écoles, directrice ou directeur, AESH (aide un ou plusieurs élèves en situation de handicap), animatrice ou animateur du périscolaire, personnel de la cantine, personnel d'entretien, infirmière ou infirmier scolaire. Femmes et hommes dans tous les rôles. Une école primaire est publique et laïque ou privée : rester général | K-961 | les-adultes-de-l-ecole | EMC.CP.2.2 |
| fr-social-16 | 1 | 1:compare-two-classroom-plans | Deux classes, deux plans | Compare les plans de deux salles de classe et note ce qui est pareil, ce qui est différent. | Quatre différences à entourer | Tableau : nombre de tables, forme des rangées, place du tableau, des fenêtres | Placer sur un plan vide les meubles d'après cinq phrases | Même légende sur les deux plans : table, chaise, tableau, porte, fenêtre, armoire, coin lecture. Tables en rangées ou en îlots. Phrases avec au fond, devant, à gauche, à droite, près de | G2-678 | deux-classes-deux-plans | HG.CP.G1.6 |
| fr-social-17 | 1 | 1:rooms-of-the-school | Les lieux de l'école sur le plan | Lit la légende, trouve les lieux sur le plan de l'école, trace le chemin du portail à la classe et dit ce que l'on fait dans chaque lieu. | Quatre lieux, chemin en pointillé | Sept lieux et deux chemins à tracer | Un chemin est écrit avec une erreur : la corriger ; coder le trajet avec des flèches | Lieux : portail, cour, préau, classe, cantine, bibliothèque, toilettes, bureau de la direction, gymnase. Plan vu de dessus avec légende de couleurs. Mots : traverser, longer, tourner à gauche, à droite | K-812 | les-lieux-de-l-ecole-sur-le-plan | HG.CP.G1.3 · HG.CP.G1.7 · HG.CP.G1.8 |
| fr-social-18 | 1 | 1:many-kinds-of-calendars | Éphéméride, roue des jours, emploi du temps | Reconnaît chaque outil du temps, dit à quoi il sert et répond avec le bon outil. | Relier trois outils à leur nom | Quatre questions : quel outil, quelle réponse ? | Compléter l'emploi du temps d'une semaine avec l'horloge du matin et de l'après-midi | Éphéméride : une feuille par jour. Roue des jours : lundi à dimanche, elle recommence. Calendrier mensuel. Emploi du temps : lundi, mardi, jeudi, vendredi, mercredi vide ou matin selon l'école. Aucune année imprimée | G2-296 | ephemeride-roue-emploi-du-temps | HG.CP.H2.6 |
| fr-social-19 | 1 | 1:class-events-on-the-calendar | Les évènements de la classe | Place les évènements de la classe sur un calendrier, puis dit combien de jours les séparent d'aujourd'hui. | Trois évènements avec leur date | Cinq évènements et le mot : hier, avant-hier, demain, après-demain, la semaine prochaine | Deux mois : trouver le dernier évènement passé et le prochain, compter les jours | Évènements : bibliothèque, anniversaire, sortie, spectacle, piscine, vacances. Page de mois à remplir par la classe et page modèle avec un mois de trente jours qui commence un lundi | G2-297 | les-evenements-de-la-classe | HG.CP.H3.3 |
| fr-social-20 | 1 | 1:french-flag | Le drapeau français | Reconnaît le drapeau, colorie les trois bandes dans l'ordre et repère où on le voit. | Colorier : bleu près de la hampe, blanc, rouge | Trouver le drapeau français parmi six drapeaux voisins et le compléter | Entourer les lieux et les moments : mairie, école, 14 juillet, match, cérémonie ; dire ce qu'il représente | Trois bandes verticales de même largeur : bleu, blanc, rouge. Bleu et rouge : couleurs de Paris ; blanc : couleur du roi ; réunies au moment de la Révolution, à partir de 1789. Voisins : Italie, Belgique, Irlande, Roumanie, Pays-Bas. L'emblème de la République selon la Constitution | G2-624 | bleu-blanc-rouge | EMC.CP.4.1 |
| fr-social-21 | 1 | 1:la-marseillaise | J'écoute La Marseillaise | Écoute l'hymne joué, dit ce qu'il ressent, coche où et quand on l'entend et l'attitude que l'on prend. | Trois images : où l'entend-on ? | Quatre moments vrais ou faux, puis le nom de l'hymne à écrire | Remettre dans l'ordre trois images de son histoire ; deviner le lien entre le nom et la ville | Écrite à Strasbourg en avril 1792 par Rouget de Lisle ; chantée par des volontaires de Marseille arrivés à Paris en été 1792, d'où son nom ; hymne national. On l'écoute debout, sans parler. Texte et mélodie du domaine public. Au CP on reconnaît, on ne récite pas | G2-624 | j-ecoute-la-marseillaise | EMC.CP.4.2 |
| fr-social-22 | 1 | 1:remembrance-days | Le 11 novembre, le 14 juillet | Relie deux dates à leur image, place les dates dans l'année et dit : on se souvient, on fait la fête. | Deux dates, deux images | Trois dates avec le 8 mai, à placer sur la bande des mois | Regarder un monument aux morts dessiné, trouver les noms, la date, la gerbe et dire pourquoi la commune se rassemble | 11 novembre : fin des combats de la Première Guerre mondiale en 1918, on rend hommage à tous les soldats morts pour la France. 8 mai : fin de la Seconde Guerre mondiale en Europe, 1945. 14 juillet : fête nationale, défilé, bal, feu d'artifice. Le bleuet est la fleur du souvenir. Aucune image de combat | G2-831 | le-11-novembre-le-14-juillet | HG.CP.H3.3 · EMC.CP.4.1 |
| fr-social-23 | 1 | 1:seasons-where-i-live | Les saisons là où je vis | Compare la même date dans deux lieux de France, relie vêtements, arbres et activités, puis dessine la saison là où il vit. | Lille : quatre saisons, quatre images | Lille et Saint-Denis de La Réunion en janvier et en juillet | Compléter un tableau pour sa commune ; repérer une image impossible | Métropole : quatre saisons. La Réunion : saison chaude et humide de novembre à avril, saison plus fraîche et sèche de mai à octobre ; en janvier il y fait chaud. Températures non demandées. Prénoms d'enfants des deux lieux | G1-323 | les-saisons-la-ou-je-vis | HG.CP.H1.3 · HG.CP.H1.1 |
| fr-social-24 | 1 | 1:time-comes-back-time-goes-on | La roue et la frise | Range les évènements : ceux qui reviennent (sur la roue), ceux qui n'arrivent qu'une fois (sur la frise). | Six images | Dix phrases ou images | Placer sur la même page une année (roue) et trois années de sa vie (frise), puis expliquer la différence | Reviennent : lundi, l'automne, le 14 juillet, la nuit, mon anniversaire. Une seule fois : ma naissance, ma première dent tombée, mon premier jour au CP. L'anniversaire revient, la naissance non | G1-323 | la-roue-et-la-frise | HG.CP.H2.2 · HG.CP.H3.2 |
| fr-social-25 | 1 | 1:tools-that-measure-time | Les outils qui mesurent le temps | Nomme les outils, dit s'ils donnent l'heure ou mesurent une durée, puis essaie le sablier et la montre sur une même action. | Quatre outils à relier à leur nom | Six outils à classer : donne l'heure, mesure une durée | Choisir l'outil pour quatre situations et mesurer une chanson avec deux outils | Donnent l'heure : montre, horloge, pendule, réveil, cadran solaire (quand il y a du soleil). Mesurent une durée : sablier, chronomètre, minuteur. Une montre à aiguilles a une petite aiguille pour les heures | G1-148 | sablier-pendule-montre-reveil | HG.CP.H2.3 · HG.CP.H2.7 |
| fr-social-26 | 1 | 1:before-after-same-time | Avant, après, en même temps | Lit deux bandes parallèles (deux enfants, une matinée) et dit ce qui arrive avant, après, en même temps. | Une bande de quatre images : avant, après | Deux bandes de quatre images, cinq questions | Compléter la seconde bande d'après trois phrases avec pendant que | « Pendant qu'Awa se brosse les dents, Noé s'habille. » Mots : avant, après, en même temps, pendant que. Bandes alignées sur les mêmes heures | G1-400 | avant-apres-en-meme-temps | HG.CP.H3.1 |
| fr-social-27 | 1 | 1:family-ties-many-families | Des familles différentes | Écoute et lit de courts portraits de familles, relie chaque portrait à son dessin et dit ce qui est commun à toutes. | Trois portraits lus par l'adulte | Six portraits de deux phrases | Compléter : une famille, c'est… ; trouver les liens de parenté : cousin, tante, demi-frère, grand-père | Portraits : un papa et une maman ; un seul parent ; deux mamans ou deux papas ; famille recomposée ; enfant adopté ; enfant qui vit avec ses grands-parents ou en famille d'accueil ; un couple sans enfant. En commun : s'aimer, se soutenir, se protéger. Une famille n'est jamais dite normale ou incomplète. Aucun enfant ne présente la sienne s'il ne le veut pas | K-714 | des-familles-differentes | EV.CP.3.1 · EV.CP.3.2 |
| fr-social-28 | 1 | 1:six-emotions | Six émotions | Relie visage, mot et situation pour six émotions, puis repère dans son corps ce que fait l'émotion. | Quatre émotions | Six émotions, six situations | Même situation, deux enfants, deux émotions ; compléter « Je ressens… quand… » | Joie, tristesse, peur, colère, dégoût, surprise. Situations : le chien aboie tout à coup ; mon dessin est déchiré ; une odeur de lait tourné ; on m'offre une chanson. En moyen, chaque situation est lue avec l'indice du corps, pour une seule réponse. Toutes les émotions sont permises, pas tous les gestes | K-334 | six-emotions | EMC.CP.1.1 · EV.CP.2.1 |
| fr-social-29 | 1 | 1:clear-message | Le message clair | Lit une petite dispute et remet les trois morceaux du message clair dans l'ordre, puis dit son propre message à un camarade. | Trois étiquettes images et phrases : quand tu…, je me sens…, je voudrais… | Deux disputes, choisir la phrase qui convient dans chaque morceau | Écrire un message clair entier et la réponse de l'autre : « J'ai compris que… » | « Quand tu prends ma trousse sans demander, je suis en colère. Je voudrais que tu me demandes. Est-ce que tu as compris ? » On parle de ce qui s'est passé, on n'insulte pas. Le message clair sert aux petites disputes : pour des coups, des menaces ou des moqueries répétées, on va voir un adulte | G2-808 | le-message-clair | EV.CP.2.2 · EMC.CP.1.2 |
| fr-social-30 | 1 | 1:bodies-of-girls-and-boys | Filles et garçons : points communs, différences | Relie les mots du corps à la silhouette, puis trie ce qui est commun à tous et ce qui est différent. | Douze parties du corps communes à retrouver | Tri : commun ou différent, dix étiquettes | Vrai ou faux sur les goûts, les sports, les émotions, les métiers, et corriger la phrase fausse | Mots scientifiques du programme : vulve, pénis, testicules, fesses, tous les autres sont communs. Dessin schématique, simple, en silhouette claire, pris dans une planche de corps d'enfant neutre ; l'adulte lit. Goûts, qualités, métiers : ni de fille ni de garçon | K-887 | filles-et-garcons | EV.CP.1.2 |
| fr-social-31 | 1 | 1:my-privacy | Mon intimité | Trie des situations : je peux le partager avec tout le monde, je le garde pour moi ou pour quelqu'un de confiance ; dit à la porte quel mot employer. | Quatre images : porte des toilettes, cabine, maillot de bain, classe | Huit situations sur le corps, les pensées, les écrits | Que dire, que faire ? Quatre petites scènes à compléter : frapper, attendre, demander, refuser | Le corps : on ferme la porte, on se change à l'abri des regards. Les pensées : je choisis à qui je les dis. Les écrits : journal, dessin, lettre. Exception importante : si quelqu'un me fait du mal ou me demande de me taire, j'en parle à un adulte de confiance. Un médecin explique et un adulte de confiance est présent | G1-650 | mon-intimite | EV.CP.1.3 · EV.CP.1.4 · EMC.CP.3.3 |
| fr-social-32 | 1 | 1:from-globe-to-planisphere | Du globe au planisphère | Compare globe et planisphère, colorie les mers en bleu et retrouve une même terre sur les deux. | Terre ou mer sur le globe, puis sur le planisphère | Relier quatre continents vus sur le globe à leur forme sur le planisphère | Dire ce que montre chaque objet : le globe tourne et est rond comme la Terre, le planisphère montre tout à la fois | Le globe a la forme de la Terre ; le planisphère est plat et déforme un peu les terres. Planisphère muet centré sur l'Atlantique, tracé exact des côtes ; nord en haut par habitude | K-980 | du-globe-au-planisphere | HG.CP.G2.2 · HG.CP.G2.4 · HG.CP.G2.6 |
| fr-social-33 | 1 | 1:find-france-on-the-map | Où est la France ? | Colorie la France sur le planisphère et le continent où elle se trouve, puis relie les terres d'outre-mer à leur océan. | La France en Europe | France, Europe, océan Atlantique ; trois pays voisins au choix | Placer Guadeloupe, Martinique, Guyane, La Réunion, Mayotte | Voisins de la métropole : Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne, Andorre. Guadeloupe et Martinique : îles des Antilles (Atlantique) ; Guyane : Amérique du Sud ; La Réunion et Mayotte : océan Indien | G2-370 | ou-est-la-france | HG.CP.G2.7 |
| fr-social-34 | 1 | 1:the-world-is-peopled | Là où vivent beaucoup d'êtres humains | Lit un planisphère où un point représente beaucoup d'habitants et entoure les espaces pleins, puis les espaces presque vides. | Beaucoup ou peu ? Quatre lieux | Six lieux à classer et un continent très peuplé à colorier | Expliquer les vides avec un indice : froid, sec, haute montagne, forêt dense | Environ huit milliards d'êtres humains. Très peuplés : l'est de la Chine, l'Inde, l'Europe, le nord-est des États-Unis, les bords du golfe de Guinée, la vallée du Nil. Presque vides : Antarctique, Sahara, Groenland, nord du Canada. L'Asie est le continent le plus peuplé | G3-606 | la-ou-vivent-beaucoup-d-humains | HG.CP.G2.3 · HG.CP.G2.8 |

### CE1 (grade 2): 32 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-social-35 | 2 | 2:polite-words | Les mots de la civilité | Lit des situations à l'école, choisit les mots polis et les adapte à la personne : tu ou vous. | Bonjour, merci, s'il te plaît, pardon, au revoir : cinq situations | Dire tu ou vous : huit phrases à compléter | Récrire une demande brusque en demande polie, de deux façons | « Bonjour madame, est-ce que je peux… s'il vous plaît ? » Vous à un adulte de l'école ou à un inconnu, tu à un camarade ; dans certaines écoles, on dit tu à la maîtresse : l'adulte le précise. Tenir la porte, laisser passer, s'excuser. La politesse n'est pas la même partout : aucune façon de saluer n'est ridicule | G2-811 | les-mots-de-la-civilite | EMC.CE1.2.1 |
| fr-social-36 | 2 | 2:in-your-shoes | À ta place, je me sentirais… | Lit une petite scène du point de vue de deux enfants, note ce que chacun ressent et choisit un geste d'aide. | Une scène, deux visages à choisir | Trois scènes, deux points de vue, un geste | Écrire deux phrases : « À la place de Malo, je me sentirais… Je pourrais… » | Scènes : un nouveau que personne n'invite ; une blague qui fait rire tout le monde sauf un ; un camarade qui perd la partie. Comprendre l'autre, ce n'est pas ressentir la même chose que lui. Prénoms : Inès, Malo, Léa, Karim, Jeanne, Noé, Awa | G2-809 | a-ta-place | EMC.CE1.1.2 · EMC.CE1.1.3 |
| fr-social-37 | 2 | 2:choose-and-say-why | Je choisis et je dis pourquoi | Lit une question avec deux réponses possibles, choisit, coche ses raisons et écoute la raison d'un autre. | Choisir et entourer une raison | Choisir et écrire « parce que » | Écrire une raison pour chaque choix, même celui que je ne prends pas ; dire si j'ai changé d'avis | Questions : rendre un jouet trouvé ou le garder ? Dire à un ami que son jeu me déplaît ou se taire ? Jouer dehors ou finir la maquette de l'équipe ? Une raison n'est pas « parce que c'est comme ça ». Pas de corrigé unique sauf le jouet trouvé : on le rend | G3-789 | je-choisis-et-je-dis-pourquoi | EMC.CE1.2.3 |
| fr-social-38 | 2 | 2:near-past-far-past | Hier, autrefois, il y a longtemps | Trie des images et des phrases : passé proche, passé lointain, puis complète avec le bon mot. | Huit images, deux colonnes | Dix phrases et les mots hier, l'an dernier, autrefois, jadis | Classer du plus proche au plus lointain, écrire deux phrases à l'imparfait | Passé proche : hier, la semaine dernière, l'année du CP, quand mes parents étaient enfants (des gens s'en souviennent). Passé lointain : au temps des châteaux forts, des Gaulois, des grottes peintes. Repère : quelqu'un de vivant peut-il le raconter ? | K-716 | hier-autrefois-il-y-a-longtemps | HG.CE1.H1.1 · HG.CE1.H1.2 |
| fr-social-39 | 2 | 2:year-decade-century-millennium | Année, décennie, siècle, millénaire | Relie chaque durée au nombre d'années, la montre sur une bande et range des durées. | Relier : 10 ans, 100 ans, 1 000 ans | Compléter : dans un siècle il y a dix décennies ; ranger cinq durées | Dire si l'évènement a duré ou s'est passé il y a un an, une décennie, un siècle, un millénaire | 1 décennie = 10 ans ; 1 siècle = 100 ans ; 1 millénaire = 1 000 ans. Bande : un petit carreau vaut dix ans. Exemples : l'enfance, une décennie environ ; la tour Eiffel (1889) a plus d'un siècle. Les siècles en chiffres romains sont pour le CE2 | G3-733 | annee-decennie-siecle-millenaire | HG.CE1.H1.2 |
| fr-social-40 | 2 | 2:symbols-of-the-republic | Les symboles de la République | Relie chaque symbole à son image et à son nom, puis les cherche sur la façade d'une mairie. | Marianne, drapeau, devise | Cinq symboles : Marianne, drapeau, devise, La Marseillaise, 14 juillet | Jeu des indices : « Je porte un bonnet phrygien… » ; écrire une devinette | Marianne : visage de femme à bonnet phrygien, représente la République ; buste dans les mairies, timbres. Devise au fronton des mairies et des écoles. 14 juillet : souvenir de la prise de la Bastille en 1789 et de la fête de la Fédération en 1790 ; fête nationale depuis 1880. Marianne dessinée pour nous, sans copier un buste ou un logo officiel | G2-624 | marianne-drapeau-devise-14-juillet | EMC.CE1.3.1 |
| fr-social-41 | 2 | 2:liberty-equality-fraternity | Liberté, Égalité, Fraternité | Relie chaque mot à des scènes de la vie de l'école, puis complète l'affiche de la devise. | Une scène par mot | Six scènes, trois mots | Écrire un exemple vécu pour un des trois mots ; dire où la liberté de l'un s'arrête | Liberté : choisir, dire ce que je pense, sans faire de mal aux autres. Égalité : les mêmes droits pour tous, filles et garçons. Fraternité : aider, accueillir. Un seul mot par scène, dit par la phrase sous l'image : « Tous les élèves peuvent s'inscrire. » Accents sur les capitales | G2-684 | liberte-egalite-fraternite | EMC.CE1.3.3 · EMC.CE1.1.5 |
| fr-social-42 | 2 | 2:sing-la-marseillaise | Le premier couplet et le refrain | Écoute, lit le texte, relie les mots difficiles à leur sens et remet les vers dans l'ordre pour l'apprendre. | Le refrain et trois mots expliqués | Premier couplet et refrain, six mots | Compléter les mots effacés et expliquer pourquoi ce chant parle de se défendre | Texte exact : Allons enfants de la Patrie / Le jour de gloire est arrivé ! / Contre nous de la tyrannie / L'étendard sanglant est levé (bis) / Entendez-vous dans les campagnes / Mugir ces féroces soldats ? / Ils viennent jusque dans vos bras / Égorger vos fils, vos compagnes ! Refrain : Aux armes, citoyens, / Formez vos bataillons, / Marchons, marchons ! / Qu'un sang impur / Abreuve nos sillons ! Patrie, tyrannie, étendard, mugir, bataillon, sillon. Contexte dit avec calme : en 1792, le pays craint l'invasion. Aucune image de guerre | G2-624 | le-premier-couplet | EMC.CE1.3.2 |
| fr-social-43 | 2 | 2:freedom-of-conscience | Croire ou ne pas croire : la laïcité | Lit cinq phrases de la vie de l'école et décide si elles respectent chacun, puis complète la règle avec les mots croire, ne pas croire, changer, respecter. | Vrai ou faux, quatre phrases lues | Six situations et la règle à compléter | Relier trois phrases simplifiées de la Charte à une situation et expliquer | Chacun est libre de croire, de ne pas croire et de changer d'avis. À l'école publique, les adultes ne disent pas leur religion ni leurs opinions politiques ; on apprend les mêmes choses à tous. Personne n'est obligé de dire ce que croit sa famille. La Charte de la laïcité à l'École date de 2013. Aucun dessin de croyant caricatural, aucune religion mise en avant ou de côté ; en école privée, l'adulte adapte | G2-684 | croire-ou-ne-pas-croire | EMC.CE1.3.4 |
| fr-social-44 | 2 | 2:french-language-of-the-republic | Le français, langue de la République | Trouve où sert la langue commune, relie des bonjours à leur langue et complète la phrase de la Constitution. | Quatre lieux où l'on emploie le français | Lieux, phrase à compléter, six bonjours à relier | Trouver des mots français venus d'ailleurs et dire à quoi sert une langue commune | Constitution, article 2 : « La langue de la République est le français. » Les langues régionales font partie du patrimoine : breton (demat), basque (kaixo), alsacien, corse, créole, occitan (adiu). Mots venus d'ailleurs : pyjama (hindi), piano (italien), sucre (arabe), week-end (anglais). Parler une autre langue à la maison est une richesse | G2-832 | le-francais-langue-de-la-republique | EMC.CE1.3.5 |
| fr-social-45 | 2 | 2:five-periods-of-history | Les cinq grandes périodes | Place les cinq étiquettes sur la frise dans l'ordre, colorie chaque période et relie une image à chacune. | Trois périodes à placer, deux déjà là | Cinq périodes et cinq images | Les dates limites à placer et une question : quelle période est la plus longue ? | Préhistoire (de 3 millions d'années à 3000 av. J.-C.), Antiquité (jusqu'en 476), Moyen Âge (476-1492), Temps modernes (1492-1789), époque contemporaine (depuis 1789). La frise n'est pas à l'échelle pour la Préhistoire : le dire par une coupure. Images : grotte peinte, temple, château fort, caravelle, train | G2-912 | les-cinq-periodes | HG.CE1.H2.1 · HG.CE1.H2.4 |
| fr-social-46 | 2 | 2:figures-of-history | Des figures de l'histoire | Lit deux courts portraits, relie chaque personnage à sa période, à une image et à ce qu'il a fait. Cinq fiches, une par période. | Texte lu par l'adulte, trois traits à tracer | Deux portraits de quatre phrases et un tableau à compléter | Écrire la carte d'identité d'un personnage et une question à lui poser | Préhistoire : Lucy (environ 3,2 millions d'années, Éthiopie, trouvée en 1974), les artistes de Lascaux et de Chauvet (sans nom connu, femmes ou hommes). Antiquité : Cléopâtre (reine d'Égypte, morte en 30 av. J.-C.), Vercingétorix (chef arverne, vaincu à Alésia en 52 av. J.-C.). Moyen Âge : Charlemagne (empereur en 800), Jeanne d'Arc (délivre Orléans en 1429). Temps modernes : Léonard de Vinci (1452-1519, finit sa vie à Amboise), Louis XIV (1638-1715, fait agrandir Versailles). Époque contemporaine : Louis Pasteur (vaccin contre la rage, 1885), Marie Curie (prix Nobel de physique 1903, de chimie 1911). Pas de récit de supplice | G2-831 | la-prehistoire-les-artistes-des-grottes, l-antiquite-cleopatre-vercingetorix, le-moyen-age-charlemagne-jeanne-d-arc, les-temps-modernes-leonard-louis-xiv, l-epoque-contemporaine-marie-curie | HG.CE1.H2.2 · HG.CE1.H2.3 |
| fr-social-47 | 2 | 2:who-lived-when | Qui a vécu quand ? | Place dix vignettes de personnages sur la frise et répond : avant, après, à la même époque. | Cinq vignettes, une par période | Dix vignettes et quatre questions | Trois rencontres : possible ou impossible ? Expliquer avec la frise | Vignettes de la page des figures. Rencontres : Cléopâtre et Vercingétorix ont vécu à la même époque ; Marie Curie a pu rencontrer Pasteur (il meurt en 1895) ; Jeanne d'Arc et Louis XIV, impossible | G2-912 | qui-a-vecu-quand | HG.CE1.H2.3 · HG.CE1.H2.1 |
| fr-social-48 | 2 | 2:inventions-on-the-frieze | L'écriture, l'imprimerie, le train | Range six inventions sur la frise, puis dit ce que chacune a changé dans la vie des gens. | Trois inventions dans l'ordre | Six inventions avec leur date | Associer chaque invention à une vie avant et une vie après, écrire une phrase | Écriture (vers 3300 av. J.-C., Mésopotamie), imprimerie à caractères mobiles de Gutenberg (vers 1450), photographie (vers 1827), chemin de fer de voyageurs en France (vers 1830), téléphone (1876), Web (vers 1990). L'imprimerie existait déjà en Chine sous une autre forme | G2-912 | l-ecriture-l-imprimerie-le-train | HG.CE1.H2.1 · HG.CE1.H1.3 |
| fr-social-49 | 2 | 2:read-a-landscape | Lire un paysage | Observe un grand dessin de paysage, colorie le premier plan, le second plan et l'arrière-plan, nomme les éléments et complète une description. | Deux plans et quatre mots | Trois plans, huit mots, texte à trous | Faire un croquis avec légende, puis comparer ville et campagne | Éléments naturels : rivière, colline, forêt. Construits : route, pont, immeuble, champ, clocher. Mots : au premier plan, au second plan, à l'arrière-plan, naturel, aménagé | G2-589 | premier-plan-arriere-plan | HG.CE1.G2.9 · HG.CE1.G1.3 |
| fr-social-50 | 2 | 2:where-the-world-lives | Les grands foyers de peuplement | Colorie les grands foyers sur le planisphère muet, écrit leur nom et répond à des questions de position. | Trois foyers à colorier | Cinq foyers et leur continent | Croiser avec une carte des villes : que remarques-tu près des côtes et des fleuves ? | Asie de l'Est (Chine, Japon, Corée), Asie du Sud (Inde, Pakistan, Bangladesh), Europe ; foyers plus petits : golfe de Guinée, nord-est de l'Amérique du Nord, sud-est du Brésil. Plus de la moitié des humains vit en ville | G3-606 | les-grands-foyers-de-peuplement | HG.CE1.G1.1 · HG.CE1.G1.4 |
| fr-social-51 | 2 | 2:big-cities-of-the-world | Une grande ville par continent | Relie chaque ville à sa photo dessinée et à son point sur le planisphère, puis la situe par rapport à la mer ou à un fleuve. | Trois villes | Six villes, continent et image | Présenter une ville en quatre lignes : continent, pays, langue, un lieu | Paris (Europe, sur la Seine), Tokyo (Asie, au bord du Pacifique), Lagos (Afrique, au bord de l'Atlantique), New York (Amérique du Nord, au bord de l'Atlantique), São Paulo (Amérique du Sud, Brésil), Sydney (Océanie, au bord du Pacifique). Antarctique : aucune ville, des bases scientifiques. Lagos n'est pas une capitale ; ni New York, ni São Paulo, ni Sydney | G3-396 | une-grande-ville-par-continent | HG.CE1.G1.2 · HG.CE1.G1.5 |
| fr-social-52 | 2 | 2:kinds-of-traces | Quelle trace du passé ? | Range des traces du passé en cinq familles et dit ce que chacune peut apprendre. | Trois familles : objet, image, monument | Cinq familles : objet, écrit, image, monument, témoignage | Que peut-on savoir, que ne peut-on pas savoir avec cette seule trace ? | Silex, pièce de monnaie, lampe à huile ; lettre, registre de l'école ; photo, tableau, grotte peinte ; pont, église, rempart ; récit d'une arrière-grand-mère. Une grotte peinte est rangée avec les images. Une trace vraie, une copie : on se méfie | G3-201 | objet-ecrit-image-monument | HG.CE1.H3.1 · HG.CE1.H3.4 |
| fr-social-53 | 2 | 2:who-studies-the-past | Archéologue, historienne, archiviste | Relie chaque métier à son lieu de travail, à ses outils et à la question à laquelle il répond. | Trois métiers, trois outils | Quatre métiers : outils, lieu, travail | Une découverte sous le parking : dans quel ordre interviennent-ils ? | Archéologue : truelle, pinceau, fouille, carnet. Historien, historienne : textes, comparaison des sources, écriture. Archiviste : classe et protège les documents. Conservateur, conservatrice de musée : protège et présente les objets. Femmes et hommes dans chaque métier. L'archéologue n'étudie pas les dinosaures : c'est le travail du paléontologue | K-213 | archeologue-historienne-archiviste | HG.CE1.H3.3 |
| fr-social-54 | 2 | 2:dig-layer-by-layer | La fouille, couche par couche | Lit la coupe d'une fouille, numérote les couches de la plus ancienne à la plus récente et relie les objets à leur couche. | Trois couches, trois objets | Quatre couches, six objets et une conclusion | Tenir la fiche de fouille : profondeur, objet, matière, hypothèse | De haut en bas : une bille et une pièce récente, un carreau de poêle, un pot du Moyen Âge, une pièce romaine, un silex taillé. En général, plus c'est profond, plus c'est ancien. On note l'endroit avant de sortir l'objet ; si l'on trouve un objet ancien, on prévient la mairie | G3-600 | la-fouille | HG.CE1.H3.2 · HG.CE1.H3.1 |
| fr-social-55 | 2 | 2:weather-or-climate | Météo ou climat ? | Trie des phrases : le temps qu'il fait aujourd'hui, ou le temps habituel d'une région. | Six phrases, deux colonnes | Dix phrases et les définitions à compléter | Lire deux petits diagrammes de températures et choisir la bonne région | Météo : « Il pleut ce matin à Brest. » Climat : « À Cayenne, il fait chaud toute l'année. » Le climat se mesure sur trente ans. Un jour de neige ne change pas le climat | G1-362 | meteo-ou-climat | HG.CE1.G2.1 |
| fr-social-56 | 2 | 2:three-climate-zones | Les trois zones climatiques | Colorie les zones sur le planisphère en suivant la légende et relie chaque zone à un paysage et à une tenue. | Trois couleurs, trois paysages | Zones, noms, équateur et pôles | Déduire la zone de six lieux d'après leur place, expliquer le rôle du Soleil | Zone tropicale ou chaude autour de l'équateur, deux zones tempérées, deux zones froides autour des pôles. Légende : rouge, vert, bleu. Plus on s'éloigne de l'équateur, plus il fait froid, en général ; en montagne aussi. Ne pas dire que l'équateur est plus près du Soleil : ses rayons y arrivent plus droit | G3-396 | les-trois-zones | HG.CE1.G2.1 · HG.CE1.G2.6 · HG.CE1.G2.7 |
| fr-social-57 | 2 | 2:france-in-three-zones | La France sous trois climats | Place des territoires français dans les zones et relie chacun à un paysage et à la saison qu'il y fait en janvier. | Métropole, Guadeloupe, terre Adélie | Six territoires et leur zone | Préparer la valise de deux voyages en janvier et justifier | Zone tempérée : France métropolitaine, Saint-Pierre-et-Miquelon (hivers froids). Zone tropicale : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Polynésie française, Nouvelle-Calédonie. Zone froide : terre Adélie en Antarctique, où vivent des scientifiques et des manchots. En janvier, c'est l'été en terre Adélie, mais il y fait froid | G3-396 | la-france-sous-trois-climats | HG.CE1.G2.6 · HG.CE1.G2.7 |
| fr-social-58 | 2 | 2:forest-savanna-meadow-desert | Forêt, prairie, savane, désert | Relie chaque végétation à sa description, aux animaux et à la zone climatique, puis la colorie sur le planisphère. | Quatre images, quatre noms | Un tableau : plantes, eau, exemple dans le monde | Trouver l'intrus dans trois paysages et expliquer par l'eau et la chaleur | Forêt dense : chaud et humide toute l'année, Amazonie, bassin du Congo, Indonésie. Savane : hautes herbes et arbres espacés, saison sèche, Afrique. Prairie : herbes, climat tempéré. Désert : très peu de pluie, Sahara (chaud), Antarctique (froid). Un désert n'est pas toujours chaud | G2-585 | foret-prairie-savane-desert | HG.CE1.G2.2 · HG.CE1.G2.8 · HG.CE1.G2.6 |
| fr-social-59 | 2 | 2:mountain-plain-plateau-valley | Montagne, plaine, plateau, vallée | Nomme les reliefs sur un bloc-diagramme, relie les définitions et complète une phrase pour son lieu de vie. | Quatre mots sur le dessin | Quatre définitions et un paysage à légender | Lire un profil : trouver le sommet, le plateau, la vallée et dessiner la route la plus facile | Montagne : relief élevé, pentes fortes, sommet. Plaine : étendue basse et presque plate. Plateau : étendue presque plate, en hauteur, où les rivières creusent des vallées. Vallée : creusée par un cours d'eau ou un glacier. Exemples : Alpes, plaine d'Alsace, plateau de Langres, vallée de la Loire | G2-588 | montagne-plaine-plateau-vallee | HG.CE1.G2.3 · HG.CE1.G2.6 |
| fr-social-60 | 2 | 2:river-or-tributary | Fleuve ou rivière ? | Suit l'eau de la source à la mer, légende le dessin et décide si chaque cours d'eau est un fleuve ou une rivière. | Source, fleuve, mer : trois mots | Source, ruisseau, affluent, confluent, embouchure ; trois cours d'eau à classer | Lire une petite carte et écrire la règle avec ses mots | Fleuve : se jette dans la mer ou l'océan. Rivière : se jette dans un autre cours d'eau. Loire, Seine : fleuves. Marne : rivière, se jette dans la Seine. Allier : se jette dans la Loire. La longueur ne compte pas : il existe de petits fleuves côtiers | G2-589 | fleuve-ou-riviere | HG.CE1.G2.4 |
| fr-social-61 | 2 | 2:mountains-rivers-deserts-of-the-world | Montagnes, fleuves et déserts du monde | Place les noms sur le planisphère et complète une légende à trois symboles. | Quatre noms : Alpes, Himalaya, Nil, Sahara | Huit noms et leur continent | Onze noms et des devinettes à écrire | Montagnes : Alpes, Atlas, Himalaya, Andes, Rocheuses. Fleuves : Nil, Amazone, Mississippi. Déserts : Sahara, Antarctique (désert froid). Everest : 8 849 m, le plus haut sommet. Symboles : triangle brun, trait bleu, surface jaune | G3-396 | les-alpes-le-nil-le-sahara | HG.CE1.G2.7 |
| fr-social-62 | 2 | 2:every-body-is-unique | Chaque corps est unique | Compare des enfants du même âge dessinés avec respect, relève ce qui change en grandissant et écrit ce que son corps sait faire. | Bébé, enfant, adulte : trois changements | Ce qui change, ce qui reste : dix étiquettes | Écrire deux phrases à la première personne et corriger une moquerie en phrase respectueuse | Changent : taille, dents, cheveux, force. Restent : couleur des yeux, empreintes, les cicatrices souvent. Dessins : tailles, couleurs de peau, cheveux, lunettes, fauteuil roulant, appareil auditif. Pas de comparaison de poids, pas de puberté au CE1 | G1-802 | chaque-corps-est-unique | EV.CE1.1.1 · EV.CE1.1.2 · EV.CE1.1.3 |
| fr-social-63 | 2 | 2:a-place-of-my-own | Mon espace à moi | Relie des situations aux gestes qui protègent l'intimité et dessine l'endroit ou la boîte où il garde ce qui est à lui. | Quatre situations en images | Six situations : que faire ? | Écrire la petite affiche de sa porte et une règle pour les photos | Frapper et attendre la réponse ; se changer à l'abri ; ne pas lire le carnet d'un autre ; demander avant de prendre ou de montrer une photo. Chacun n'a pas une chambre à soi : un tiroir, une boîte, un coin suffisent. Un secret qui rend mal se dit à un adulte de confiance | G1-650 | mon-espace-a-moi | EV.CE1.1.4 |
| fr-social-64 | 2 | 2:my-coat-of-arms | Mon blason | Remplit les quatre parties de son blason avec dessins et mots, puis le présente s'il le souhaite. | Quatre dessins : j'aime, je sais faire, je voudrais, mon mot | Dessins et phrases ; une qualité donnée par un camarade | Écrire une devise personnelle et citer un effort dont on est fier | Banque de qualités : curieux, patiente, drôle, attentif, courageuse, généreux, calme, créative. Mots donnés au féminin et au masculin. La qualité donnée par un camarade est relue par l'adulte. Aucune comparaison | K-705 | mon-blason | EV.CE1.1.5 |
| fr-social-65 | 2 | 2:friendship-love-affection | Amitié, amour, affection | Lit de courtes scènes et choisit le mot juste pour la relation, puis complète ce qui est commun : respecter, écouter, faire confiance. | Trois scènes, trois mots | Six scènes avec camaraderie, amitié, amour, affection, lien familial | Expliquer qu'une relation peut changer et que l'on peut dire non dans toutes les relations | Camarade : on partage la classe. Ami : on se choisit et on se fait confiance. Affection : grand-mère, voisin. Amour : deux adultes qui s'aiment ; l'amour des parents. L'amitié ne dépend pas du sexe, de l'apparence, de la santé, du handicap. Personne n'a à deviner qui aime qui dans la classe | G2-810 | amitie-amour-affection | EV.CE1.2.1 · EV.CE1.2.4 |
| fr-social-66 | 2 | 2:spot-a-stereotype | Des jouets pour tout le monde | Lit des phrases, repère celles qui enferment les filles ou les garçons, et les récrit pour tout le monde. | Huit jouets : pour qui ? Pour tout le monde | Six phrases : stéréotype ou non, et un exemple contraire | Analyser une page de catalogue inventée : couleurs, places, mots ; proposer une autre page | « Les filles n'aiment pas les camions. » « Les garçons ne pleurent pas. » Un stéréotype : une idée toute faite sur un groupe. Contre-exemples : Jeanne joue au football, Karim danse, une grutière, un sage-femme. On critique la phrase, pas la personne | G3-429 | des-jouets-pour-tout-le-monde | EV.CE1.3.1 · EV.CE1.3.2 · EV.CE1.3.3 |

### CE2 (grade 3): 33 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-social-67 | 3 | 3:paleolithic-hunter-gatherers | Chasseurs-cueilleurs et nomades | Lit un court texte et une scène de campement, relève ce que mangent, portent et utilisent les humains et explique le mot nomade. | Entourer dans la scène : tente, feu, vêtement, chasse, cueillette | Tableau : se nourrir, se loger, s'habiller, se déplacer | Écrire la journée d'un enfant du campement avec six mots | Paléolithique : de 3 millions d'années environ à 10 000 av. J.-C. Nomades : ils se déplacent avec les saisons et le gibier. Tentes de peaux, abris au pied des rochers ; ils ne vivaient pas au fond des grottes. Renne, cheval, poisson, baies. Homme de Tautavel (environ 450 000 ans, Pyrénées-Orientales) ; Homo sapiens arrive en Europe il y a environ 45 000 ans. Ni dinosaures ni massues | G3-734 | chasseurs-cueilleurs-et-nomades | HG.CE2.H1.1 · HG.CE2.H1.3 |
| fr-social-68 | 3 | 3:fire-and-stone-tools | Le feu et les outils de pierre | Relie chaque outil à son usage, lit comment on obtient du feu et dit ce que le feu a changé. | Trois outils, trois usages | Cinq outils et quatre effets du feu | Ranger les outils du plus ancien au plus récent ; que nous apprend un foyer trouvé en fouille ? | Galet taillé (le plus ancien), biface, pointe de silex, harpon et aiguille à chas en os (fin du Paléolithique). Feu maîtrisé il y a environ 400 000 ans : chaleur, lumière, cuisson, protection, réunion. Étincelles : silex contre marcassite ; ou friction du bois. Ne pas dire : deux silex l'un contre l'autre | G3-734 | le-feu-et-les-outils | HG.CE2.H1.3 |
| fr-social-69 | 3 | 3:read-a-cave-painting | Lire une peinture de grotte | Décrit une peinture redessinée, nomme les animaux, les couleurs, les techniques et sépare ce que l'on sait de ce que l'on suppose. | Trois animaux à reconnaître, main négative | Fiche de l'œuvre : lieu, âge, sujet, couleurs, outils | Ce que l'on sait, ce que l'on ignore ; créer sa frise avec trois couleurs | Lascaux (Dordogne), environ 20 000 ans, découverte en 1940 : taureaux, chevaux, cerfs. Chauvet (Ardèche), environ 36 000 ans, découverte en 1994 : lions, rhinocéros, ours. Ocre rouge et jaune, noir de charbon ou de manganèse ; doigts, tampons, souffle. On visite des copies pour protéger les grottes. Dessins faits par nous, dans le style, sans photo | K-741 | lire-une-peinture-de-grotte | HG.CE2.H1.4 |
| fr-social-70 | 3 | 3:first-farmers | Les premiers paysans | Compare deux scènes, complète la chaîne cultiver, stocker, rester, et relie les objets nouveaux à leur usage. | Avant, après : cinq différences | Texte à trous : agriculture, élevage, sédentaire, village, poterie | Expliquer pourquoi stocker du grain change la vie ; dire un avantage et un danger | Agriculture et élevage : vers 10 000 à 9 000 av. J.-C. au Proche-Orient (Croissant fertile), vers 5 800 av. J.-C. sur la côte méditerranéenne de la France. Blé, orge, lentille ; chèvre, mouton, bœuf, porc. Maisons de bois et de terre, poterie, hache polie, meule, tissage. Mégalithes de Carnac. Le changement a duré des milliers d'années | G3-734 | les-premiers-paysans | HG.CE2.H1.2 |
| fr-social-71 | 3 | 3:otzi-and-first-metals | Ötzi, l'homme des glaces | Lit l'enquête, relie chaque indice à ce qu'il apprend et complète le portrait d'Ötzi. | Quatre objets à relier à leur usage | Six indices, six conclusions | Trier : prouvé, probable, inventé ; situer Ötzi par rapport à l'écriture | Trouvé en 1991 dans un glacier des Alpes, à la frontière entre l'Italie et l'Autriche. Mort vers 3200 av. J.-C., à environ 45 ans. Hache à lame de cuivre, arc, carquois, bonnet de fourrure, chaussures garnies d'herbe. Montrer ses objets et un dessin de l'homme vivant, jamais le corps. Le cuivre d'abord, le bronze ensuite | G3-600 | otzi | HG.CE2.H1.2 |
| fr-social-72 | 3 | 3:mountains-of-france | Les montagnes de France | Place les noms des massifs sur la carte muette, colorie selon la hauteur et répond à trois questions. | Alpes, Pyrénées, Massif central | Six massifs et un massif d'outre-mer | Ranger les sommets par altitude et distinguer montagnes jeunes et anciennes d'après la forme | Alpes (mont Blanc, environ 4 806 m), Pyrénées (Vignemale, 3 298 m côté français), Massif central (puy de Sancy, 1 886 m), Jura (crêt de la Neige, 1 720 m), Vosges (Grand Ballon, 1 424 m), Corse (monte Cinto, 2 706 m), La Réunion (piton des Neiges, 3 071 m). Contour exact, Corse comprise | G3-396 | les-montagnes-de-france | HG.CE2.G1.4 |
| fr-social-73 | 3 | 3:rivers-of-france | Les grands fleuves de France | Trace les fleuves en bleu de la source à l'embouchure, écrit leur nom et la mer ou l'océan où ils se jettent. | Seine, Loire, Rhône, Garonne | Avec le Rhin et une ville par fleuve | Avec le Maroni ; fiche d'un fleuve : source, longueur, villes, embouchure | Seine : Paris, Rouen, Manche. Loire : le plus long de France, environ 1 000 km, Orléans, Tours, Nantes, Atlantique. Garonne : Toulouse, Bordeaux, estuaire de la Gironde, Atlantique. Rhône : vient de Suisse, Lyon, Avignon, delta de Camargue, Méditerranée. Rhin : frontière avec l'Allemagne, Strasbourg, mer du Nord aux Pays-Bas. Maroni : frontière entre la Guyane et le Suriname, Atlantique | G2-589 | les-grands-fleuves-de-france | HG.CE2.G1.4 |
| fr-social-74 | 3 | 3:five-biggest-cities-of-france | Les cinq plus grandes agglomérations | Place les cinq points sur la carte, complète le graphique des populations et situe sa propre agglomération. | Cinq noms à relier à cinq points | Carte et tableau à ranger du plus au moins peuplé | Mesurer avec l'échelle la distance entre deux villes et rédiger trois phrases | Agglomérations (unités urbaines, Insee, valeurs arrondies) : Paris environ 11 millions, Lyon 1,7 million, Marseille-Aix-en-Provence 1,6 million, Lille et Toulouse un peu plus de 1 million chacune. Agglomération : une ville et ses banlieues. Chiffres à vérifier dans la dernière publication de l'Insee au moment de dessiner | G3-606 | les-cinq-plus-grandes-agglomerations | HG.CE2.G1.3 |
| fr-social-75 | 3 | 3:overseas-france | La France d'outre-mer | Relie chaque territoire à son océan et à une image, puis le place sur le planisphère. | Cinq départements et régions d'outre-mer | Neuf territoires et trois océans | Fiche d'un territoire : lieu, climat, capitale, un paysage ; calculer l'heure là-bas | Guadeloupe (Basse-Terre), Martinique (Fort-de-France), Guyane (Cayenne, en Amérique du Sud, pas une île), La Réunion (Saint-Denis), Mayotte (Mamoudzou), Nouvelle-Calédonie, Polynésie française, Saint-Pierre-et-Miquelon, Wallis-et-Futuna, Saint-Martin, Saint-Barthélemy. Environ 2,8 millions d'habitants en tout. On ne montre pas que des plages : villes, écoles, forêt, ports | G3-396 | la-france-d-outre-mer | HG.CE2.G1.1 · HG.CE2.G1.4 |
| fr-social-76 | 3 | 3:many-or-few-people-in-france | Beaucoup ou peu d'habitants ? | Lit la carte des densités de la France, entoure les espaces très peuplés, colorie les moins peuplés et cherche une raison. | Beaucoup, peu : quatre lieux | Sept lieux et la légende à compléter | Expliquer par le relief, les fleuves, les côtes et les villes ; Guyane et Martinique comparées | La France compte environ 69 millions d'habitants. Forte densité : région parisienne, Nord, vallée du Rhône, littoraux, Alsace, grandes villes. Faible : Massif central, Alpes du Sud, Pyrénées, intérieur de la Corse, forêt guyanaise. Densité : nombre d'habitants pour 1 km². Une carte dessinée : quatre teintes, du clair au foncé | G3-606 | beaucoup-ou-peu-d-habitants | HG.CE2.G1.1 · HG.CE2.G1.2 |
| fr-social-77 | 3 | 3:president-of-the-republic | Le président de la République | Lit un court texte, complète la fiche de la fonction et remet les étapes de l'élection dans l'ordre. | Trois images : voter, compter, diriger | Fiche : élu par qui, pour combien d'années, où, pour quoi faire | Vrai ou faux avec correction ; comparer président et roi | Élu pour cinq ans, au suffrage universel direct, par les citoyennes et citoyens français de 18 ans et plus inscrits sur les listes électorales, en un ou deux tours. Palais de l'Élysée, à Paris. Représente la France, veille au respect de la Constitution, chef des armées, nomme le Premier ministre. Fonction ouverte aux femmes et aux hommes. Aucun nom de personne ni de parti sur la page | G3-415 | le-president-de-la-republique | EMC.CE2.2.1 |
| fr-social-78 | 3 | 3:at-the-town-hall | À la mairie | Relie chaque besoin d'un habitant au bon service et suit une demande de la classe jusqu'au conseil municipal. | Quatre besoins, quatre guichets | Huit besoins, trois domaines : état civil, école, environnement | Écrire une lettre courte au maire avec la formule de politesse | État civil : déclarer une naissance, se marier, demander une carte d'identité. École : bâtiments de l'école maternelle et élémentaire, cantine. Environnement : parcs, propreté, déchets (souvent avec l'intercommunalité). Le collège dépend du département, le lycée de la région. Le maire est aussi officier d'état civil | G3-415 | a-la-mairie | EMC.CE2.2.2 · EMC.CE2.1.2 |
| fr-social-79 | 3 | 3:the-three-words-together | Trois mots qui vont ensemble | Lit trois situations où un mot de la devise manque, trouve lequel et réécrit la situation pour que les trois soient là. | Une situation, trois mots | Trois situations à réparer | Écrire un petit texte : pourquoi la liberté sans l'égalité ne suffit pas | Situations : une équipe où seuls les grands choisissent (égalité) ; un club où l'on n'a pas le droit de donner son avis (liberté) ; un nouveau que personne n'aide (fraternité). Un seul mot manque dans chaque texte, les deux autres sont cités | G3-789 | trois-mots-qui-vont-ensemble | EMC.CE2.2.3 |
| fr-social-80 | 3 | 3:daily-life-in-rome | Vivre à Rome | Lit quatre courts textes et images, remplit un tableau et compare avec sa propre vie. | Quatre images et quatre titres | Tableau : se loger, se nourrir, se déplacer, se divertir | Écrire la journée de Marcus ou de Julia, enfants d'un immeuble de Rome | Se loger : insula, immeuble de plusieurs étages aux petits logements ; domus, grande maison des riches avec atrium. Manger : pain, bouillie, olives, légumes, fromage, peu de viande. Se déplacer : à pied, en litière, charrettes. Se divertir : jeux au cirque (courses de chars), théâtre, amphithéâtre, thermes. Vers l'an 100, Rome a environ un million d'habitants. Ni tomates ni pommes de terre | G3-735 | se-loger-se-nourrir-se-divertir | HG.CE2.H2.1 |
| fr-social-81 | 3 | 3:monuments-of-rome | Forum, thermes, amphithéâtre, aqueduc | Associe le monument, son plan ou son dessin et sa fonction, puis place les noms sur le plan d'une ville romaine. | Quatre monuments, quatre fonctions | Sept monuments et un plan à légender | Suivre l'eau de l'aqueduc jusqu'aux fontaines et expliquer la pente ; choisir où bâtir | Forum : place du marché, de la justice et de la politique. Thermes : bains publics, bon marché. Amphithéâtre : combats de gladiateurs, forme ovale. Théâtre : demi-cercle. Cirque : courses de chars. Aqueduc : apporte l'eau en pente douce. Temple : pour honorer les dieux. L'amphithéâtre est ovale, jamais rond | G2-901 | forum-thermes-aqueduc | HG.CE2.H2.5 |
| fr-social-82 | 3 | 3:roman-society | Une société inégale | Lit quatre petits portraits, dit ce que chacun peut faire ou ne peut pas faire et complète un tableau de droits. | Quatre portraits, oui ou non à trois questions | Tableau : voter, posséder, choisir son travail, être libre | Comparer avec les droits d'aujourd'hui ; que veut dire affranchi ? | Citoyen : homme libre, vote sous la République romaine. Femme libre : peut posséder des biens, ne vote pas. Étranger libre : travaille et commerce, moins de droits. Esclave : appartient à un maître, travaille sans être payé ; peut être affranchi. Dire clairement que l'esclavage est une injustice ; aucune image de violence, aucune scène à jouer | G3-734 | citoyens-femmes-esclaves | HG.CE2.H2.2 |
| fr-social-83 | 3 | 3:map-of-the-roman-empire | La carte de l'Empire romain | Colorie l'Empire autour de la Méditerranée, place Rome et trois provinces et ordonne trois dates. | Rome, la mer Méditerranée, la Gaule | Cinq provinces, routes et légende | Trouver trois pays d'aujourd'hui sur le territoire de l'Empire ; la République devient l'Empire : qui décide ? | Rome est d'abord une cité, puis une République ; Auguste, premier empereur, de 27 av. J.-C. à 14 ap. J.-C. Vers 117, l'Empire fait le tour de la Méditerranée : Gaule, Hispanie, Italie, Grèce, Égypte, Afrique, Bretagne (sud de la Grande-Bretagne). Les Romains disent notre mer. Fin de l'Empire d'Occident : 476 | G3-396 | la-carte-de-l-empire | HG.CE2.H2.3 · HG.CE2.H2.6 · HG.CE2.H2.7 |
| fr-social-84 | 3 | 3:alesia-caesar-augustus | Alésia, de César à Auguste | Lit le récit, replace quatre moments dans l'ordre et complète la fiche de l'évènement. | Quatre images à ordonner | Récit à trous et fiche : quand, où, qui, quoi | Pourquoi se méfier d'un récit écrit par le vainqueur ? Répondre avec un extrait simplifié | Peuples gaulois nombreux, sans roi unique. Le sud de la Gaule est romain depuis 120 av. J.-C. environ. César commence la guerre en 58 av. J.-C. Vercingétorix, chef arverne, réunit beaucoup de peuples, gagne à Gergovie puis se rend à Alésia en 52 av. J.-C. après un siège. Site : Alise-Sainte-Reine, Bourgogne. Auguste, empereur, organise la Gaule en provinces. Source : César, La Guerre des Gaules. Pas de moustaches ni de casques à ailes de fantaisie | G2-831 | alesia-de-cesar-a-auguste | HG.CE2.H2.7 · HG.CE2.H2.8 |
| fr-social-85 | 3 | 3:towns-of-roman-gaul | Une ville et une villa de la Gaule romaine | Légende le dessin d'une ville gallo-romaine et celui d'une villa, puis relie des vestiges à la ville où on les voit. | Six mots sur la ville | Ville et villa : à quoi sert chaque partie ? | Être guide : écrire quatre phrases pour la visite d'un monument | Lugdunum (Lyon), fondée en 43 av. J.-C., grande ville des Gaules. Vestiges : pont du Gard (aqueduc), arènes et Maison carrée de Nîmes, théâtre d'Orange, arènes d'Arles, théâtre romain de Lyon. Villa : domaine agricole avec maison du maître, granges, pressoir, champs, travail d'esclaves et de paysans. Voie romaine pavée, bornes | G2-901 | une-ville-de-la-gaule-romaine | HG.CE2.H2.4 |
| fr-social-86 | 3 | 3:gaulish-roman-or-both | Gaulois, romain ou les deux ? | Trie des objets, des mots et des habitudes, puis décrit une famille gallo-romaine. | Six images, deux colonnes | Dix étiquettes, trois colonnes | Expliquer le mot gallo-romain avec deux exemples ; mots français venus du gaulois et du latin | Gaulois : tonneau, braies, cervoise, maison de bois et de torchis, forge habile. Romain : thermes, toge, latin, chauffage par le sol, théâtre. Les deux : un dieu gaulois avec un nom romain, une maison gallo-romaine, un potier de Gaule qui signe en latin. Mots gaulois : chêne, char, alouette, mouton. Latin : école, table, fenêtre | G3-734 | gaulois-romain-ou-les-deux | HG.CE2.H2.8 |
| fr-social-87 | 3 | 3:site-visit-sheet | Ma fiche de visite | Prépare trois questions, observe un site ou un objet de musée, dessine un détail et complète la fiche. | Dessin, nom, une chose apprise | Fiche : lieu, époque, matière, usage, question sans réponse | Rédiger un panneau de quatre lignes pour les visiteurs | Sert pour une grotte ornée, un musée, un site gallo-romain, un château ; aussi en visite virtuelle. Règles : on ne touche pas, on ne ramasse rien. La période est choisie sur une petite frise | G3-201 | ma-fiche-de-visite | HG.CE2.H2.4 · HG.CE2.H1.4 |
| fr-social-88 | 3 | 3:where-people-live-landscapes | Se loger en France : lire un paysage | Lit une grande vue dessinée, colorie les plans selon la légende, relève les formes d'habitat et complète une description. Quatre fiches, un paysage par fiche. | Six mots à placer, trois couleurs | Croquis à légender et texte à trous : bâtiments, rues, services, espaces verts | Croquis fait par l'élève et deux phrases : pour qui ce lieu est pratique, ce qui manque | Centre-ville : immeubles serrés, rues étroites, monuments, commerces. Grand ensemble (années 1950 à 1970) : tours et barres, espaces communs, école ; quartier récent : immeubles bas, pistes cyclables, toits végétalisés. Lotissement : maisons semblables avec jardin, rues en boucle, voiture utile. Village : église ou place, maisons anciennes, champs autour. Aucun jugement sur ceux qui y vivent : partout des écoles, des fêtes, des voisins | G2-589 | le-centre-ville-historique, grand-ensemble-et-quartier-recent, le-lotissement-pavillonnaire, le-village | HG.CE2.G2.1 · HG.CE2.G2.2 |
| fr-social-89 | 3 | 3:compare-two-neighbourhoods | Deux quartiers, deux paysages | Compare deux paysages avec les mêmes critères, puis décrit celui où il habite. | Cinq différences et une ressemblance | Tableau à quatre critères | Texte de six lignes : mon quartier, ce que j'y aime, ce que je changerais pour tous | Critères : hauteur des bâtiments, espace entre eux, commerces et services, transports, nature. Mots : tandis que, alors que, plus, moins. L'élève décrit le quartier, jamais son logement | G2-589 | deux-quartiers-deux-paysages | HG.CE2.G2.1 · HG.CE2.G2.2 |
| fr-social-90 | 3 | 3:hugues-capet-987 | 987 : Hugues Capet devient roi | Lit le récit, remet les évènements en ordre et explique la différence entre être élu par les grands et hériter. | Trois images et une date | Texte à trous et fiche de l'évènement | Comparer l'élection d'un roi par quelques seigneurs avec l'élection du président | Louis V, dernier roi carolingien, meurt en 987 sans enfant. Les grands du royaume, réunis à Senlis, choisissent Hugues Capet, qui est sacré la même année. Il fait sacrer son fils Robert de son vivant : la couronne reste dans la famille. Les Capétiens directs règnent jusqu'en 1328. Son domaine est petit : autour de Paris et d'Orléans | G2-831 | 987-hugues-capet | HG.CE2.H3.1 · HG.CE2.H3.6 |
| fr-social-91 | 3 | 3:coronation-at-reims | Le sacre à Reims | Observe le dessin du sacre, relie les objets à leur sens et ordonne les moments de la cérémonie. | Quatre objets : couronne, sceptre, main de justice, manteau | Objets, sens et quatre moments | Expliquer ce que le sacre apporte au roi ; pourquoi Charles VII voulait-il être sacré à Reims ? | Presque tous les rois capétiens sont sacrés dans la cathédrale de Reims, par l'archevêque. Serment, onction d'huile, remise des objets, couronnement. Couronne : pouvoir. Sceptre : commander. Main de justice : juger. Manteau bleu à fleurs de lys. À l'époque, on croit que le roi reçoit son pouvoir de Dieu : expliqué comme un fait d'histoire | G2-901 | le-sacre-a-reims | HG.CE2.H3.4 · HG.CE2.H3.2 |
| fr-social-92 | 3 | 3:royal-lands-on-three-maps | Le domaine royal grandit | Colorie le domaine royal sur trois cartes, compare et dit comment il a grandi. | Trois cartes à ranger de la plus petite à la plus grande étendue | Colorier, dater et compléter trois phrases | Croiser carte et frise : mariage, guerre, héritage, achat | Trois cartes simplifiées : 987, 1223 (mort de Philippe Auguste), 1328. Domaine royal : terres où le roi commande directement. Royaume : tout le territoire, avec des seigneurs vassaux. Philippe Auguste prend la Normandie en 1204. Tracés à reprendre d'un atlas historique sûr, sans copier la carte | G3-606 | le-domaine-royal-grandit | HG.CE2.H3.3 · HG.CE2.H3.1 |
| fr-social-93 | 3 | 3:figures-of-the-kingdom | Rois et reines du royaume de France | Lit un portrait, complète la fiche du personnage et le place sur la frise. Trois fiches. | Portrait lu par l'adulte, trois informations | Fiche complète et une question d'explication | Comparer deux personnages : naissance, pouvoir, actions ; écrire une question d'historien | Philippe Auguste (roi de 1180 à 1223) : mur de Paris, tour du Louvre, rues pavées, Bouvines 1214. Aliénor d'Aquitaine (vers 1124-1204) : duchesse d'Aquitaine, reine de France puis reine d'Angleterre ; Blanche de Castille (1188-1252) : gouverne pour son fils Louis IX, trop jeune. Jeanne d'Arc (vers 1412-1431) : jeune fille de Domrémy, aide à délivrer Orléans en 1429 et conduit Charles VII au sacre de Reims ; prise, jugée, condamnée à mort à Rouen, dit en une phrase sans image | G2-831 | philippe-auguste, alienor-et-blanche, jeanne-d-arc-et-charles-vii | HG.CE2.H3.6 · HG.CE2.H3.5 · HG.CE2.H3.1 |
| fr-social-94 | 3 | 3:work-landscapes | Travailler en France : lire un paysage | Lit une grande vue dessinée, repère ce que l'on produit ou vend, les métiers et les transports, et complète croquis et légende. Quatre fiches. | Six mots à placer, trois métiers à relier | Croquis à légender, texte à trous | Croquis de l'élève et un avantage, un problème pour les habitants | Agricole : champs de blé, vignes, élevage, silo, tracteur. Industriel : usine, entrepôts, quai, grues, rails. Commerces et bureaux : hypermarché, parking, rond-point ; tours de bureaux, gare, restaurants. Tourisme : plage, port de plaisance, hôtels ; remontées mécaniques, chalets, saisonniers. Femmes et hommes dans tous les métiers. Aucune enseigne réelle | G2-589 | le-paysage-agricole, le-paysage-industriel, zone-commerciale-et-quartier-d-affaires, la-station-touristique | HG.CE2.G3.1 · HG.CE2.G3.2 |
| fr-social-95 | 3 | 3:how-the-king-ruled | Comment le roi gouverne | Relie chaque moyen du pouvoir à une scène et à ce qu'il permet, puis complète le schéma du royaume. | Quatre scènes, quatre mots | Schéma : impôts, monnaie, justice, armée, officiers du roi | Expliquer pourquoi la monnaie du roi remplace peu à peu celle des seigneurs ; comparer avec aujourd'hui | Impôts : paient l'armée et les officiers. Monnaie : franc à cheval, 1360, frappé au nom du roi Jean le Bon ; écu de Saint Louis. Justice : Louis IX, on peut faire appel au roi ; Parlement de Paris. Armée permanente sous Charles VII, 1445. Baillis et sénéchaux : envoyés du roi. Pièces redessinées | G3-415 | impots-monnaie-justice-armee | HG.CE2.H3.2 · HG.CE2.H3.5 |
| fr-social-96 | 3 | 3:hundred-years-war | La guerre de Cent Ans | Lit le récit, place les dates sur la frise et dit qui se bat, pourquoi et comment cela finit. | Trois dates, trois images | Frise et texte à trous | A-t-elle duré cent ans sans arrêt ? Calculer et répondre ; ce que vivent les paysans | De 1337 à 1453 : 116 ans, avec de longues trêves. Le roi d'Angleterre réclame la couronne de France. Azincourt 1415 : défaite française. Orléans 1429. Castillon 1453 : fin ; les Anglais ne gardent que Calais. Peste noire à partir de 1347, citée par l'adulte. Aucune scène de bataille sanglante | G2-912 | la-guerre-de-cent-ans | HG.CE2.H3.1 |
| fr-social-97 | 3 | 3:capetians-and-valois-frieze | Capétiens et Valois sur la frise | Place rois, reines et évènements sur la frise de 987 à 1492 et colorie les deux dynasties. | Six étiquettes | Dix étiquettes et la date de 1328 | Lire un arbre généalogique simple et expliquer pourquoi les Valois succèdent aux Capétiens directs | Capétiens directs 987-1328 : Hugues Capet, Philippe Auguste, Louis VIII, Louis IX, Philippe le Bel. Valois à partir de 1328 : Philippe VI, Jean le Bon, Charles V, Charles VI, Charles VII, Louis XI. Les Valois sont une branche cadette : Philippe VI est le cousin des derniers rois. Les filles sont écartées de la couronne : le dire et le questionner | G2-912 | capetiens-et-valois-sur-la-frise | HG.CE2.H3.6 |
| fr-social-98 | 3 | 3:school-for-every-child | L'école pour toutes et tous | Lit trois témoignages, place trois dates et complète : pourquoi aller à l'école est un droit. | Hier, aujourd'hui : quatre images | Trois dates et trois témoignages | Lire un nombre et une carte simple : des enfants sans école ; proposer deux raisons et une solution | Lois Ferry : école publique gratuite en 1881, instruction obligatoire et école publique laïque en 1882. Aujourd'hui, instruction obligatoire de 3 à 16 ans, filles et garçons ensemble, élèves en situation de handicap accueillis (loi de 2005). Dans le monde, plus de 250 millions d'enfants et de jeunes ne vont pas à l'école (Unesco). Convention des droits de l'enfant, article 28 | G3-708 | l-ecole-pour-tous | EMC.CE2.1.3 · EV.CE2.3.1 |
| fr-social-99 | 3 | 3:consent-yes-no-not-sure | Oui, non, je ne sais pas | Lit des scènes de la vie d'enfants, décide si l'autre est d'accord et choisit la phrase à dire. | Quatre scènes en images : oui ou non ? | Huit scènes : oui, non, il hésite ; que faire ? | Le changement d'avis : écrire le dialogue avec une demande, un refus respecté, une autre idée | Scènes : prêter un vélo, faire un câlin, prendre une photo, chatouiller, lire un message, jouer à la bagarre. Seul un oui clair est un oui ; se taire, hésiter, céder parce que l'on a peur n'est pas être d'accord ; on peut changer d'avis. Un enfant n'est jamais responsable du geste d'un adulte ou d'un plus grand. Adulte de confiance, 119 (Allô enfance en danger, gratuit, jour et nuit). Aucune scène sexualisée | G3-801 | oui-non-je-ne-sais-pas | EV.CE2.2.1 · EV.CE2.2.2 |

### Units of the shared pages

| id | units |
|---|---|
| fr-social-46 | Préhistoire · Antiquité · Moyen Âge · Temps modernes · Époque contemporaine |
| fr-social-88 | Centre-ville · Grand ensemble et quartier récent · Lotissement · Village |
| fr-social-93 | Philippe Auguste · Aliénor d'Aquitaine et Blanche de Castille · Jeanne d'Arc et Charles VII |
| fr-social-94 | Paysage agricole · Paysage industriel · Commerces et bureaux · Station touristique |

### Pictures and maps the pages share

Draw once, use often: a blank planisphere and a blank outline of France with Corsica and the overseas insets (exact coastlines from an open data source, licence noted), a history frieze with the five periods, Marianne and the French flag drawn by us, a town hall façade, one large landscape per sheet of *se loger* and *travailler* in the same style, a French school plan and classroom plan, six emotion faces, portraits of the figures drawn from documented likenesses. Look in the live library first.

## 7. Sibling list: what must be native

For all of them: texts written new in French, never translated; French names, French punctuation (space before : ; ? !, « »), French audio script; grade words of the French school. Then, type by type:

| type | first lesson | what must be native |
|---|---|---|
| K-712 | frk-soc-vivre-ensemble-a-l-ecole#nos-regles-de-vie | règles de maternelle : je range, je lève la main, je marche dans le couloir |
| K-961 | frk-soc-vivre-ensemble-a-l-ecole#qui-travaille-a-l-ecole | maîtresse, maître, ATSEM, directrice, directeur, personnel de cantine, gardien ; pas « Kita » |
| K-981 | frk-soc-vivre-ensemble-a-l-ecole#les-lieux-de-l-ecole | plan d'une école maternelle : classe, salle de motricité, dortoir, cour, préau, toilettes, cantine |
| K-713 | frk-soc-vivre-ensemble-a-l-ecole#chacun-son-tour | tour de vélo, toboggan, pinceaux ; « à toi, à moi » |
| K-871 | frk-soc-vivre-ensemble-a-l-ecole#je-range-je-prends-soin | bouchons des feutres, pinceaux rincés, livres à l'endroit |
| K-966 | frk-soc-vivre-ensemble-a-l-ecole#on-vote | vote avec gommettes, trois choix ; « le plus de points » |
| K-886 | frk-soc-le-jour-la-semaine#ma-journee | matin, après-midi, nuit ; prénom français ; école, cantine, sieste |
| K-872 | frk-soc-mes-emotions-mes-amis#nous-ne-ressentons-pas-pareil | émotions et ce qui aide ; même situation, réactions différentes |
| K-708 | frk-soc-mes-emotions-mes-amis#retrouver-mon-calme | respirer, coin calme, doudou, parler ; « j'ai besoin d'aide » |
| K-807 | frk-soc-mes-emotions-mes-amis#aller-vers-l-autre | « Tu veux jouer avec nous ? » ; un non se respecte |
| K-709 | frk-soc-mes-emotions-mes-amis#les-mots-qui-font-du-bien | mots doux, mots qui blessent, mains douces |
| K-563 | frk-soc-me-reperer-dans-l-ecole#le-plan-de-la-chambre | lit, table, tapis, armoire vus de côté puis de dessus ; chambre neutre |
| K-794 | frk-soc-me-reperer-dans-l-ecole#le-plan-de-la-chambre | chambre vue de dessus, trésor sous un meuble ; prépositions sous, sur, derrière |
| K-183 | frk-soc-me-reperer-dans-l-ecole#la-carte-au-tresor | repères : arbre, banc, bac à sable ; croix rouge |
| K-958 | frk-soc-me-reperer-dans-l-ecole#le-parcours-flechu | flèches haut, bas, droite, gauche ; abeille et fleur |
| K-716 | frk-soc-avant-apres-longtemps#autrefois-aujourd-hui | lampe à huile, lavoir, téléphone à cadran, plume et encrier et leur équivalent d'aujourd'hui |
| K-714 | frk-soc-familles-et-differences#toutes-sortes-de-familles | familles diverses (deux parents, un parent, deux mamans, deux papas, recomposée, d'accueil) ; dessiner qui l'on veut ; aucun texte sur « la vraie famille » |
| K-887 | frk-soc-familles-et-differences#toi-et-moi | yeux, cheveux, goûts, taille ; « pareil, différent » |
| K-852 | frk-soc-familles-et-differences#chacun-sa-facon | lunettes, fauteuil, appareil auditif, langue des signes, temps en plus ; respect |
| K-723 | frk-soc-autour-de-l-ecole#le-plan-du-quartier | plan simple : école, maisons, boulangerie, parc, mairie ; façades françaises |
| K-977 | frk-soc-autour-de-l-ecole#sur-le-chemin-de-l-ecole | circulation à droite, passage piéton, main de l'adulte ; feu piéton français (bonhomme rouge, vert) |
| K-803 | frk-soc-autour-de-l-ecole#casque-ceinture-rehausseur | casque obligatoire à vélo avant 12 ans ; ceinture ; siège ou rehausseur adapté (jusqu'à 10 ans environ) ; gilet |
| K-980 | frk-soc-la-terre-de-loin#la-terre-et-la-mer | globe et planisphère, bleu et terres ; Europe et France repérées |
| K-982 | frk-soc-la-terre-de-loin#mer-montagne-campagne-ville | plage, village de montagne, champs, rue de ville ; paysages de France |
| K-724 | frk-soc-la-terre-de-loin#pays-chauds-pays-froids | banquise, désert, forêt tropicale ; manchot au pôle Sud, ours blanc au pôle Nord : jamais ensemble |
| K-710 | frk-soc-je-me-protege-je-coopere#ma-bulle | « Est-ce que je peux te faire un câlin ? » ; bulle ; non accepté |
| K-808 | frk-soc-je-me-protege-je-coopere#je-dis-stop | « Stop, je n'aime pas ça » ; aider, prévenir la maîtresse ou le maître |
| K-707 | frk-soc-je-me-protege-je-coopere#mes-adultes-de-confiance | papa, maman, grand-parent, maîtresse, voisine : chacun choisit ; en avoir plusieurs |
| K-873 | frk-soc-je-me-protege-je-coopere#un-jouet-pour-deux | un vélo pour deux : tour de rôle, jouer ensemble, sablier |
| K-786 | frk-soc-je-me-protege-je-coopere#aider-les-autres | aider à enfiler un manteau, porter, consoler ; demander avant d'aider |
| K-785 | frk-soc-je-me-protege-je-coopere#l-atelier-philo | questions ouvertes pour la GS ; pas de bonne réponse ; bâton de parole |
| G1-653 | fr1-soc-devenir-eleve#une-regle-pour-chaque-lieu | classe, cour, cantine, bibliothèque, couloir, rue ; règles au présent : « Je marche. » |
| G1-654 | fr1-soc-devenir-eleve#je-rends-service | vocabulaire : aider, partager, dire la vérité ; prénoms français ; pas de « good citizen » ni de vote |
| K-870 | fr1-soc-devenir-eleve#je-me-trompe-j-essaie-encore | « Je n'y arrive pas encore » ; exemples de la maternelle et du CP ; ton encourageant |
| G1-852 | fr1-soc-ma-classe-mon-ecole#ou-est-ce-dans-la-classe | à gauche de, à droite de, à côté de ; plan d'une classe française ; vu de dessus |
| K-783 | fr1-soc-ma-classe-mon-ecole#de-face-de-cote-de-dessus | cartable, tasse, table, ballon ; de face, de côté, de dessus |
| G2-678 | fr1-soc-ma-classe-mon-ecole#le-plan-de-la-classe | plan de classe : tables, armoire, porte, fenêtres, bureau de la maîtresse ou du maître ; légende ; niveau CP |
| K-751 | fr1-soc-droits-et-republique#j-ai-des-droits | CIDE du 20 novembre 1989 : être soigné, aller à l'école, jouer, avoir un nom ; besoin, droit ou envie |
| G1-634 | fr1-soc-saisons-et-temps-qui-passe#mon-ombre-dans-la-journee | cadran d'ombre heure française d'été ou d'hiver ; ombre la plus courte vers 13 h ou 14 h à l'heure légale, jamais « à midi » |
| G1-755 | fr1-soc-ma-vie-ma-famille#la-frise-de-ma-journee | matin, midi, après-midi, soir ; déjeuner à la cantine, goûter, dîner ; heure en 24 heures non demandée |
| G1-802 | fr1-soc-ma-vie-ma-famille#la-frise-de-ma-vie | naissance, marche, petite section, dent tombée, CP ; aucun parcours présenté comme normal |
| G1-657 | fr1-soc-ma-vie-ma-famille#quand-tu-etais-petite | questions prêtes : école, jeux, repas ; « une personne âgée que je connais » ; vous ou tu |
| G1-658 | fr1-soc-ma-vie-ma-famille#l-ecole-d-autrefois | plume et encrier, ardoise, blouse, poêle, marelle, billes, osselets ; vers 1950 ; écoles de filles et de garçons |
| G1-835 | fr1-soc-emotions-et-confiance#quand-l-emotion-est-trop-forte | « quand l'émotion est trop forte » : respirer, en parler, s'éloigner ; le mot stress reste secondaire |
| K-705 | fr1-soc-emotions-et-confiance#mes-reussites | « je sais, j'apprends » ; cadre de la famille remplacé par « qui m'aide » |
| G1-836 | fr1-soc-emotions-et-confiance#se-disputer-se-reconcilier | dispute, excuse, réconciliation ; phrases d'enfants ; lien vers le message clair |
| G1-778 | fr1-soc-quartier-et-chemin-de-l-ecole#la-promenade-dans-le-quartier | rue, boulangerie, mairie, boîte aux lettres jaune, arrêt de bus, école ; tableau de relevé |
| G1-959 | fr1-soc-quartier-et-chemin-de-l-ecole#les-lieux-de-la-commune | mairie, poste, stade, gymnase, médiathèque, gare, caserne ; « commune » |
| G1-777 | fr1-soc-quartier-et-chemin-de-l-ecole#mon-trajet | trajet, repères, point rouge, point vert ; passage piéton français ; aucune adresse demandée |
| G1-767 | fr1-soc-quartier-et-chemin-de-l-ecole#ou-traverser | passage piéton, feu, entre deux voitures, virage ; circulation à droite : regarder à gauche, à droite, puis à gauche |
| G1-758 | fr1-soc-quartier-et-chemin-de-l-ecole#etre-vu | bandes réfléchissantes, gilet jaune, vêtements clairs ; phares ; hiver |
| G1-953 | fr1-soc-mon-corps-est-a-moi#les-mots-justes-pour-mon-corps | mots du programme : vulve, pénis, testicules, fesses, poitrine et toutes les autres parties ; silhouette claire, ton scientifique ; relecture de la direction conseillée |
| G1-651 | fr1-soc-mon-corps-est-a-moi#dire-non-partir-en-parler | dire non, partir, en parler ; adultes de confiance ; 119 ; l'enfant n'est jamais coupable |
| G2-590 | fr1-soc-le-monde#plus-de-mer-ou-plus-de-terre | ballon globe, « mer » ou « terre » ; bâtonnets de comptage français |
| G2-614 | fr2-soc-respecter-les-autres#la-charte-de-la-classe | règle de classe, droits et devoirs ; débat réglé ; « mon avis, son avis » |
| G2-809 | fr2-soc-respecter-les-autres#lire-les-emotions-des-autres | indices du visage, du corps, de la voix ; prénoms français |
| G2-830 | fr2-soc-passe-proche-passe-lointain#telephone-transports-jeux | catégories : communiquer, se déplacer, jouer ; téléphone à cadran, minitel facultatif, train à vapeur, toupie ; dates françaises |
| G2-912 | fr2-soc-passe-proche-passe-lointain#lire-une-frise | frise d'une commune ou d'une famille française ; dates sur l'axe à l'échelle ; sans histoire allemande |
| G2-679 | fr2-soc-ville-et-campagne#ville-ou-village | village et ville : mairie, école, ferme, métro, champs ; ne pas opposer |
| G3-600 | fr2-soc-traces-du-passe#les-fossiles | ammonite, trilobite, fougère, poisson ; lieux de France : falaises des Vaches Noires, Digne ; « la mer était là » ; le ramassage est réglementé |
| G2-625 | fr2-soc-traces-du-passe#une-vieille-photo-de-classe | photo dessinée d'une classe française vers 1930 ; je vois, je pense, je me demande |
| G2-901 | fr2-soc-traces-du-passe#chateau-rempart-moulin | château fort, rempart, donjon, moulin à vent, lavoir ; fonctions |
| G3-201 | fr2-soc-traces-du-passe#ce-que-ma-commune-raconte | monument aux morts, plaque, nom de rue : Jean Jaurès, Louise Michel, 8-Mai-1945 ; noms choisis pour leur rôle établi |
| G2-777 | fr2-soc-climats-et-vegetation#vivre-dans-des-milieux-differents | Groenland, Sahara, Amazonie, Himalaya, grande ville ; vie d'aujourd'hui, sans cliché ; « Inuits », jamais « Esquimaux » |
| G2-588 | fr2-soc-reliefs-et-fleuves#la-maquette-du-paysage | montagne, vallée, plaine, colline, plateau ; pâte à modeler ; vue de côté, vue de dessus |
| G2-810 | fr2-soc-egaux-et-amis#une-belle-amitie | confiance, écoute, excuse ; aucun nom d'élève |
| G2-748 | fr2-soc-egaux-et-amis#tous-egaux | discrimination expliquée avec des faits d'enfants ; origine, handicap, sexe, religion cités avec respect ; que faire : aider, prévenir un adulte |
| G2-817 | fr2-soc-egaux-et-amis#moquerie-ou-harcelement | rapporter ou alerter ; harcèlement : répété, volontaire ; pHARe ; numéro 3018 |
| G2-416 | fr2-soc-reperer-le-danger#les-pieges-de-la-maison | tapis, fils, escalier, sac dans l'allée ; qui agit : moi, un adulte |
| G2-686 | fr2-soc-reperer-le-danger#donner-l-alerte | 15 Samu, 17 police et gendarmerie, 18 pompiers, 112 Europe, 114 par SMS pour les personnes sourdes ; protéger, alerter, secourir ; qui, où, quoi ; ne pas raccrocher le premier |
| G2-680 | fr2-soc-reperer-le-danger#en-car-en-securite | car scolaire et bus : attendre loin du bord, ceinture dans le car, ne pas traverser devant ni derrière l'arrêt ; circulation à droite |
| G2-813 | fr2-soc-reperer-le-danger#une-situation-bizarre | « une situation bizarre » plutôt que « l'inconnu » : la personne peut être connue ; règle : je demande, je dis non, j'en parle ; sans faire peur |
| G2-677 | fr2-soc-reperer-le-danger#le-detective-de-la-publicite | publicité inventée ; promesse vraie ou exagérée ; repérer le stéréotype dans l'image ; aucune marque |
| G3-232 | fr3-soc-prehistoire#avant-et-apres-jesus-christ | av. J.-C., apr. J.-C. ; repères français : Alésia 52 av. J.-C., Lascaux, 476, 800 ; pas d'an zéro ; frise à l'échelle avec coupure pour la Préhistoire |
| G3-734 | fr3-soc-prehistoire#paleolithique-ou-neolithique | Paléolithique, Néolithique en France : tentes, abris sous roche, polissoir, village sur pilotis des lacs alpins, Carnac ; aucun lieu allemand |
| G3-415 | fr3-soc-president-maire-devise#le-maire-et-le-conseil-municipal | conseil municipal élu pour six ans par les habitants inscrits (Français et citoyens de l'Union européenne) ; il élit le maire et les adjoints ; pas de Bürgermeister ni de vote direct du maire |
| G3-709 | fr3-soc-president-maire-devise#elire-un-delegue | bulletin, enveloppe, isoloir, urne, dépouillement, majorité absolue ; « A voté ! » ; délégués de classe au conseil d'élèves |
| G3-413 | fr3-soc-se-loger-en-france#notre-quartier-sur-le-plan | quartier français : légende, école, mairie, arrêt de tramway, parc ; échelle simple |
| G3-716 | fr3-soc-travailler-en-france#du-ble-au-pain | blé, moisson, moulin, farine, pétrin, four ; boulangerie artisanale et usine ; baguette (savoir-faire au patrimoine de l'Unesco en 2022) |
| G3-429 | fr3-soc-travailler-en-france#tous-les-metiers-pour-tous | grutière, sage-femme (homme ou femme), infirmier, pompière, mécanicienne ; noms féminins et masculins corrects |
| G3-418 | fr3-soc-roi-et-guerre-de-cent-ans#les-chevaliers-au-cinema | chevalier : adoubement, armure lourde mais mobile, château ; sans titre de film réel |
| G2-747 | fr3-soc-bien-commun#la-majorite-et-les-autres | majorité, minorité, vote blanc non demandé ; tableau en bâtons français ; ceux qui ont perdu gardent la parole |
| G3-789 | fr3-soc-bien-commun#une-question-plusieurs-avis | question d'une commune : une place, parking ou jardin ; avis de quatre habitants ; intérêt particulier, intérêt collectif |
| G3-238 | fr3-soc-bien-commun#qui-est-au-service-de-tous | pompiers 18, police et gendarmerie 17, Samu 15, école, mairie ; services publics |
| G3-898 | fr3-soc-bien-commun#les-associations | association loi de 1901, bénévole ; exemples inventés : club de sport, aide alimentaire, protection des oiseaux ; aucun nom réel |
| G3-241 | fr3-soc-bien-commun#qui-quoi-ou-quand-pourquoi | article de cinq lignes ; qui, quoi, où, quand, pourquoi ; source ; journal de l'école |
| G3-802 | fr3-soc-mes-droits-mon-corps#mes-forces-mes-appuis | qualités, personnes, lieux ; formulations pour toute situation de famille |
| G3-803 | fr3-soc-mes-droits-mon-corps#etre-en-bonne-sante | santé physique, mentale, sociale ; « je me sens bien dans mon corps, dans ma tête, avec les autres » |
| G3-708 | fr3-soc-mes-droits-mon-corps#la-convention-des-droits-de-l-enfant | articles simplifiés de la CIDE : nom, école, santé, vie privée (16), protection (19), expression ; 54 articles, 20 novembre 1989 |
| G3-728 | fr3-soc-mes-droits-mon-corps#bon-secret-mauvais-secret | bon secret (surprise), mauvais secret (il rend mal, on m'interdit d'en parler) ; copier le 119 ; jamais la faute de l'enfant |
| G3-608 | fr3-soc-mes-droits-mon-corps#a-qui-demander-de-l-aide | adultes et numéros : 119, 3018, infirmière scolaire, directrice ; que dire |
| G3-878 | fr3-soc-mes-droits-mon-corps#chacun-a-sa-place | accueillir, inclure, handicap, langue, goûts ; prénoms variés |
| G3-969 | fr3-soc-mes-droits-mon-corps#cible-auteur-temoin | auteur, cible, témoin (mots du programme pHARe) ; 3018 ; ne pas répondre, garder les preuves, prévenir un adulte |
| G3-731 | fr3-soc-en-securite#un-velo-bien-equipe | équipement obligatoire en France : deux freins, feux avant (jaune ou blanc) et arrière (rouge), catadioptres, avertisseur ; casque obligatoire avant 12 ans ; gilet la nuit hors agglomération |
| G3-214 | fr3-soc-en-securite#les-panneaux-du-cycliste | panneaux français : stop, cédez le passage, sens interdit, piste cyclable, zone 30 ; priorité à droite ; trottoir permis avant 8 ans |
| G3-732 | fr3-soc-en-securite#prevoir-le-danger | angle mort du bus et du camion, portière, sortie de garage ; circulation à droite |
| G3-887 | fr3-soc-en-securite#les-premiers-gestes | écorchure (eau et savon), coup (froid), saignement (appuyer), brûlure (eau tempérée 15 à 25 °C, dix à vingt minutes), nez (tête penchée en avant) ; formation APS |
| G3-607 | fr3-soc-en-securite#en-cas-d-incendie | feu dans le logement : sortir, fermer la porte ; fumée dans l'escalier : rester, porte fermée, linge mouillé, se montrer à la fenêtre ; 18 ou 112 ; un appartement n'a pas deux sorties par pièce ; dessin d'un logement inventé, pas celui de l'élève |

98 types.

## 8. Line check

Each registered line with the number of lessons that serve it, both subjects counted.

- Apprendre et vivre ensemble: C1.0.1 (2), C1.0.2 (1), C1.0.3 (1), C1.0.4 (1), C1.0.5 (2), C1.0.6 (1), C1.0.7 (1), C1.0.8 (3), C1.0.9 (3), C1.0.10 (2)
- Le temps (5 ans): C1.5.1.M5.1 (2), C1.5.1.M5.2 (1), C1.5.1.M5.3 (1), C1.5.1.M5.4 (2), C1.5.1.M5.5 (1), C1.5.1.M5.6 (6), C1.5.1.M5.7 (5), C1.5.1.M5.8 (2), C1.5.1.M5.9 (1), C1.5.1.M5.10 (3), C1.5.1.M5.11 (1), C1.5.1.M5.12 (1), C1.5.1.M5.13 (3)
- L'espace (5 ans): C1.5.2.M5.1 (live maths), C1.5.2.M5.2 (live maths), C1.5.2.M5.3 (1), C1.5.2.M5.4 (2), C1.5.2.M5.5 (1), C1.5.2.M5.6 (2), C1.5.2.M5.7 (3), C1.5.2.M5.8 (2), C1.5.2.M5.9 (2), C1.5.2.M5.10 (2), C1.5.2.M5.11 (1), C1.5.2.M5.12 (1), C1.5.2.M5.13 (3), C1.5.2.M5.14 (3), C1.5.2.M5.15 (2), C1.5.2.M5.16 (1)
- EVAR grande section: EV.M5.1.1 (1), EV.M5.1.2 (1), EV.M5.1.3 (2), EV.M5.2.1 (1), EV.M5.2.2 (1), EV.M5.2.3 (1), EV.M5.3.1 (2), EV.M5.3.2 (4), EV.M5.3.3 (5)
- EVAR CP: EV.CP.1.1 (1), EV.CP.1.2 (1), EV.CP.1.3 (1), EV.CP.1.4 (2), EV.CP.1.5 (1), EV.CP.2.1 (2), EV.CP.2.2 (1), EV.CP.2.3 (1), EV.CP.3.1 (2), EV.CP.3.2 (1), EV.CP.3.3 (1)
- EMC CP: EMC.CP.1.1 (1), EMC.CP.1.2 (2), EMC.CP.1.3 (2), EMC.CP.1.4 (1), EMC.CP.2.1 (2), EMC.CP.2.2 (1), EMC.CP.2.3 (1), EMC.CP.2.4 (1), EMC.CP.2.5 (7), EMC.CP.2.6 (4), EMC.CP.2.7 (1), EMC.CP.3.1 (2), EMC.CP.3.2 (2), EMC.CP.3.3 (1), EMC.CP.4.1 (2), EMC.CP.4.2 (1)
- Histoire-géographie CP: HG.CP.H1.1 (3), HG.CP.H1.2 (1), HG.CP.H1.3 (3), HG.CP.H2.1 (2), HG.CP.H2.2 (2), HG.CP.H2.3 (1), HG.CP.H2.4 (2), HG.CP.H2.5 (1), HG.CP.H2.6 (2), HG.CP.H2.7 (1), HG.CP.H3.1 (1), HG.CP.H3.2 (4), HG.CP.H3.3 (3), HG.CP.H3.4 (2), HG.CP.H3.5 (2), HG.CP.G1.1 (1), HG.CP.G1.2 (3), HG.CP.G1.3 (1), HG.CP.G1.4 (3), HG.CP.G1.5 (1), HG.CP.G1.6 (2), HG.CP.G1.7 (2), HG.CP.G1.8 (1), HG.CP.G1.9 (2), HG.CP.G1.10 (1), HG.CP.G2.1 (2), HG.CP.G2.2 (1), HG.CP.G2.3 (1), HG.CP.G2.4 (2), HG.CP.G2.5 (2), HG.CP.G2.6 (1), HG.CP.G2.7 (1), HG.CP.G2.8 (1)
- EVAR CE1: EV.CE1.1.1 (1), EV.CE1.1.2 (1), EV.CE1.1.3 (1), EV.CE1.1.4 (1), EV.CE1.1.5 (1), EV.CE1.2.1 (1), EV.CE1.2.2 (1), EV.CE1.2.3 (1), EV.CE1.2.4 (1), EV.CE1.2.5 (1), EV.CE1.3.1 (1), EV.CE1.3.2 (1), EV.CE1.3.3 (1), EV.CE1.3.4 (2), EV.CE1.3.5 (1)
- EMC CE1: EMC.CE1.1.1 (1), EMC.CE1.1.2 (2), EMC.CE1.1.3 (1), EMC.CE1.1.4 (2), EMC.CE1.1.5 (2), EMC.CE1.2.1 (2), EMC.CE1.2.2 (7), EMC.CE1.2.3 (1), EMC.CE1.3.1 (2), EMC.CE1.3.2 (1), EMC.CE1.3.3 (1), EMC.CE1.3.4 (1), EMC.CE1.3.5 (1)
- Histoire-géographie CE1: HG.CE1.H1.1 (2), HG.CE1.H1.2 (2), HG.CE1.H1.3 (2), HG.CE1.H2.1 (3), HG.CE1.H2.2 (5), HG.CE1.H2.3 (6), HG.CE1.H2.4 (1), HG.CE1.H3.1 (2), HG.CE1.H3.2 (2), HG.CE1.H3.3 (1), HG.CE1.H3.4 (5), HG.CE1.G1.1 (1), HG.CE1.G1.2 (1), HG.CE1.G1.3 (2), HG.CE1.G1.4 (2), HG.CE1.G1.5 (1), HG.CE1.G1.6 (1), HG.CE1.G2.1 (2), HG.CE1.G2.2 (1), HG.CE1.G2.3 (2), HG.CE1.G2.4 (1), HG.CE1.G2.5 (1), HG.CE1.G2.6 (4), HG.CE1.G2.7 (3), HG.CE1.G2.8 (1), HG.CE1.G2.9 (2)
- EVAR CE2: EV.CE2.1.1 (2), EV.CE2.1.2 (1), EV.CE2.1.3 (1), EV.CE2.1.4 (1), EV.CE2.2.1 (1), EV.CE2.2.2 (1), EV.CE2.2.3 (1), EV.CE2.2.4 (1), EV.CE2.2.5 (3), EV.CE2.2.6 (2), EV.CE2.3.1 (2), EV.CE2.3.2 (1), EV.CE2.3.3 (2)
- EMC CE2: EMC.CE2.1.1 (5), EMC.CE2.1.2 (3), EMC.CE2.1.3 (14), EMC.CE2.2.1 (2), EMC.CE2.2.2 (3), EMC.CE2.2.3 (1)
- Histoire-géographie CE2: HG.CE2.H1.1 (1), HG.CE2.H1.2 (3), HG.CE2.H1.3 (2), HG.CE2.H1.4 (2), HG.CE2.H1.5 (1), HG.CE2.H2.1 (1), HG.CE2.H2.2 (1), HG.CE2.H2.3 (1), HG.CE2.H2.4 (2), HG.CE2.H2.5 (1), HG.CE2.H2.6 (1), HG.CE2.H2.7 (2), HG.CE2.H2.8 (2), HG.CE2.H3.1 (4), HG.CE2.H3.2 (2), HG.CE2.H3.3 (1), HG.CE2.H3.4 (1), HG.CE2.H3.5 (2), HG.CE2.H3.6 (6), HG.CE2.G1.1 (2), HG.CE2.G1.2 (1), HG.CE2.G1.3 (1), HG.CE2.G1.4 (3), HG.CE2.G2.1 (5), HG.CE2.G2.2 (6), HG.CE2.G3.1 (6), HG.CE2.G3.2 (4)

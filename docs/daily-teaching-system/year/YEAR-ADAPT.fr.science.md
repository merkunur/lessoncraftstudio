# YEAR-ADAPT · fr · Questionner le monde : le vivant, la matière, les objets: GS, CP, CE1, CE2

*2026-12-21. Subject `science`. Lists: `frontend/content/units/lists/fr-science-k.json`, `-1`, `-2`, `-3`. The sister report is YEAR-ADAPT.fr.social.md. Nothing is written to defs. Kinds: existing = published in French; sibling = made native first (section 7); NEEDS = new page (section 6).*

## 1. Counts against the numbers

| Grade | Units | Weeks | Lessons | Existing | Sibling | NEEDS |
|---|---|---|---|---|---|---|
| GS (grande section, band K) | 11 | 36 | 61 | 14 | 36 | 11 |
| CP (grade 1) | 10 | 36 | 52 | 15 | 20 | 17 |
| CE1 (grade 2) | 10 | 36 | 55 | 8 | 23 | 24 |
| CE2 (grade 3) | 10 | 36 | 54 | 5 | 27 | 22 |

Both subjects together: GS **116** lessons (asked: at least 80), CP, CE1 and CE2 **341** (asked: at least 300): CP 109, CE1 112, CE2 120.

Each subject fills the 36 school weeks of every grade by itself: P1 7, P2 7, P3 6, P4 6, P5 10. The two subjects run side by side. A lesson is one or two séances.

Most lessons have one page and no French tool or activity: each gets a hands-on routine in its teacher note (draft-defs then runs with `--routines`). In these subjects the routine is the real thing: the experiment, the walk, the map on the floor, the debate.

## 2. Rulings and choices

**Which programme.** The registry (`scripts/curricula/build-fr.js`) holds the 2020 cycle 2 text (QM.*). A new programme, *Sciences et technologie, cycle 2*, was published in 2026: in force in CP since September 2026, in CE1 and CE2 from September 2027. The first file was a scan; the July version has its text: https://bulletin-officiel-dsfr.education.gouv.fr/sites/default/files/2026-07/ensel650_annexe1ok.pdf. The year is planned on the new text, so it stays right next year, and it keeps every line of the 2020 text. `ST.*` in a list is the id of a goal of the new text (section 9). **Registered 2026-12-22** (`scripts/curricula/sciences-fr.js`): 77 goals, same ids, linked to the lessons through these lists.

**Kept from the 2020 text only, in CE2:** evaporation, condensation, water vapour, the water cycle. **In the maths year:** ST.CE1.M1 (weighing) is taught by the live unit fr2-longueurs-masses. ST.CE2.M1 (converting g and kg) is NOT taught yet: fr3-grandeurs-monnaie only reads scales; it needs a lesson with point `3:weights-benchmarks-weighing` (pages exist in German) in that unit.

**Rulings for registered lines: none.** Every line of C1.6 (5 ans), QM.1, QM.2 and QM.3 has at least one lesson.

**Where a theme sits.** Body, hygiene, food, sleep and dangers at home are in `science`; emotions, respect, privacy, families, road safety and emergency calls of CP to CE2 are in `social`. In GS the dangers and the emergency number stay in `science`, because the maternelle text puts them under *la matière et les objets*.

**Health tone.** As the programme asks: positive, no guilt, no remark on weight or on a family's table. K-203 (aliments sains et moins sains) is therefore not placed. K-204 and K-209 stand together, sorted by place of life.

**Subject names proposed (ui.fr.json).** `subject_science` is « Sciences » today. Proposal: « Questionner le monde : sciences » now, « Sciences et technologie » from September 2027, when the new programme covers the whole cycle; for GS the unit text says « Explorer le monde ».

**Search words** (docs/SEO/daily-system-demand/report.fr.md): titles start with the topic and the grade as teachers type them (« états de l'eau CE2 », « préhistoire CE2 », « circuit électrique CE1 », « vivant ou non vivant CP »), end with « Séquence »; slugs end with the grade.

## 3. Units in order

### GS (grande section, band K)

#### 1. frk-sci-automne-petites-betes · L'automne : feuilles, fruits et petites bêtes · 6 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:autumn-finds-sort#promenade-d-automne | K-745 | sibling | Promenade d'automne : feuille, graine ou fruit ? | C1.6.1.M5.1 |
| 2 | K:our-tree-through-the-year#l-arbre-de-la-cour | K-962 | sibling | L'arbre de la cour, une saison après l'autre | C1.5.1.M5.6 · C1.6.1.M5.1 |
| 3 | K:fruit-vegetable#fruits-et-legumes-du-marche | K-202 | existing | Fruits et légumes du marché | C1.6.1.M5.1 |
| 4 | K:harvest-festival#ou-ca-pousse | K-964 | sibling | Où ça pousse ? Sous la terre, sur la plante, sur l'arbre | C1.6.1.M5.1 |
| 5 | K:garden-minibeasts#petites-betes-combien-de-pattes | K-973 | sibling | Les petites bêtes : combien de pattes ? | C1.6.1.M5.1 |
| 6 | K:animals-prepare-for-winter#se-preparer-pour-l-hiver | K-963 | sibling | Les animaux se préparent pour l'hiver | C1.6.1.M5.3 · C1.5.1.M5.6 |

#### 2. frk-sci-mon-corps-bouge · Mon corps bouge : articulations et mouvement · 6 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:human-body#les-parties-de-mon-corps | K-354, K-361 | existing | Les parties de mon corps | C1.6.1.M5.5 · C1.6.1.M4.5 |
| 2 | K:human-body#il-manque-une-partie | K-362, K-363 | existing | Il manque une partie ! Le bonhomme à compléter | C1.6.1.M5.6 · C1.6.1.M4.5 |
| 3 | K:joints-where-i-bend#ou-mon-corps-se-plie | fr-science-1 | NEEDS | Où mon corps se plie : cou, coude, poignet, genou, cheville | C1.6.1.M5.5 |
| 4 | K:body-in-motion#le-pantin-qui-bouge | fr-science-2 | NEEDS | Le pantin articulé : je cours, je saute, je m'assois | C1.6.1.M5.6 |
| 5 | K:five-senses#mes-cinq-sens | K-355 | existing | Mes cinq sens | C1.6.1.M4.6 |
| 6 | 1:my-timeline#de-bebe-a-six-ans | G1-756 | sibling | De bébé à six ans : comme j'ai grandi ! | C1.6.1.M5.7 |

#### 3. frk-sci-des-objets-pour-faire · Des objets pour faire : outils, montages, recettes · 7 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:what-things-are-for#a-quoi-sert-cet-objet | K-748 | sibling | À quoi sert cet objet ? Qu'est-ce qui bouge ? | C1.6.2.M5.1 |
| 2 | K:build-towers-bridges#tours-et-ponts | K-749 | sibling | Tours et ponts : que ça tienne debout ! | C1.6.2.M5.2 |
| 3 | K:follow-a-build-sheet#le-moulin-a-vent | fr-science-3 | NEEDS | Suivre une fiche technique : le moulin à vent | C1.6.2.M5.4 |
| 4 | P:baking-steps#les-sables-dans-l-ordre | K-987 | sibling | Les sablés : la recette dans l'ordre | C1.6.2.M5.4 · C1.5.1.M5.7 |
| 5 | K:build-instruments#fabriquer-un-instrument | K-784 | sibling | Fabriquer un instrument de musique | C1.6.2.M5.2 · C1.6.2.M5.4 |
| 6 | K:give-the-steps#je-donne-les-consignes | fr-science-4 | NEEDS | Je donne les consignes, mon camarade les suit | C1.6.2.M5.5 |
| 7 | K:electricity-detectives#les-detectives-de-l-electricite | K-975 | sibling | Les détectives de l'électricité | C1.6.2.M5.6 · C1.6.2.M5.10 |

#### 4. frk-sci-prendre-soin-de-moi · Prendre soin de moi : me laver, manger, dormir · 6 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:hygiene-habits#je-me-lave-les-mains | K-382, K-380 | existing | Je me lave les mains : les gestes dans l'ordre | C1.6.1.M4.8 |
| 2 | K:germ-busters#stop-aux-microbes | K-711 | sibling | Stop aux microbes : tousser dans son coude | C1.6.1.M4.8 · C1.6.2.M5.11 |
| 3 | K:tooth-brushing#les-dents-matin-et-soir | K-968 | sibling | Je me brosse les dents, matin et soir | C1.6.1.M4.8 |
| 4 | K:foods-that-help-me-grow#gouter-de-tout | K-853 | sibling | Goûter de tout pour bien grandir | C1.6.1.M4.8 · C1.6.1.M5.7 |
| 5 | K:shared-meal#je-mets-la-table | K-969 | sibling | Je mets la table pour le goûter | C1.6.2.M5.4 |
| 6 | K:sleep-play#dormir-jouer-se-reposer | K-706 | sibling | Dormir, jouer, se reposer | C1.6.1.M4.8 |

#### 5. frk-sci-hiver-eau-et-glace · L'hiver : l'eau, la neige et la glace · 5 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:seasons#s-habiller-en-hiver | K-207, K-340 | existing | Vêtements d'été, vêtements d'hiver | C1.5.1.M5.6 |
| 2 | K:snow-ice-melt#ou-la-glace-fond-elle | K-747 | sibling | Où la glace fond-elle le plus vite ? | C1.6.2.M4.5 · C1.6.2.M5.7 |
| 3 | K:water-liquid-or-solid#eau-liquide-ou-glace | fr-science-5 | NEEDS | L'eau autour de moi : liquide ou solide ? | C1.6.2.M5.7 |
| 4 | K:what-dissolves#sucre-sel-sable | fr-science-6 | NEEDS | Sucre, sel, sable, riz : qu'est-ce qui se dissout ? | C1.6.2.M5.9 |
| 5 | K:make-shade#proteger-le-glacon | K-704 | sibling | Protéger un glaçon du soleil | C1.6.2.M5.2 |

#### 6. frk-sci-air-ombre-aimants · L'air, les ombres et les aimants · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:wind-watch#le-vent-c-est-de-l-air | K-688 | sibling | Le vent, c'est de l'air qui bouge | C1.6.2.M5.8 · C1.6.2.M4.6 |
| 2 | K:air-is-there#l-air-est-la | fr-science-7 | NEEDS | L'air est là : le sac, la paille, le ballon | C1.6.2.M5.8 |
| 3 | K:flashlight-shadows#jeux-d-ombres | K-967 | sibling | Jeux d'ombres avec une lampe de poche | C1.6.2.M5.2 |
| 4 | K:see-through-or-not#transparent-ou-opaque | fr-science-8 | NEEDS | Je vois à travers ? Transparent ou opaque | C1.6.2.M5.2 |
| 5 | K:magnets-push-and-pull#attire-par-l-aimant | K-897 | sibling | Attiré par l'aimant ou non ? | C1.6.2.M5.2 |
| 6 | K:keeps-water-out#un-manteau-pour-l-ours | fr-science-9 | NEEDS | Imperméable ou non ? Un manteau de pluie pour l'ours | C1.6.2.M5.2 · C1.6.2.M5.1 |

#### 7. frk-sci-flotte-ou-coule · Flotte ou coule ? Construire un bateau · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:sink-float#je-teste-dans-l-eau | K-384 | existing | Je teste : ce qui flotte, ce qui coule | C1.6.2.M5.3 |
| 2 | K:one-material-sinks-or-floats#tout-en-bois-tout-en-metal | fr-science-10 | NEEDS | Tout en bois, tout en métal : même matière, même résultat | C1.6.2.M5.3 |
| 3 | K:boat-plan#je-dessine-mon-bateau | K-699 | sibling | Je dessine mon bateau avant de le construire | C1.6.2.M5.2 |
| 4 | K:boat-compare#le-bateau-qui-porte-le-plus | K-974 | sibling | Quel bateau porte le plus de billes ? | C1.6.2.M5.2 |
| 5 | K:ramp-to-target#la-balle-et-la-pente | K-697 | sibling | La balle et la pente : atteindre la cible | C1.6.2.M5.1 · C1.6.2.M5.2 |

#### 8. frk-sci-jardin-de-la-classe · Le jardin de la classe : semer, arroser, observer · 4 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:seed-journal#mon-carnet-de-la-graine | K-702 | sibling | Mon carnet de la graine de haricot | C1.6.1.M5.2 · C1.5.1.M5.7 |
| 2 | K:plant-needs#de-quoi-la-plante-a-besoin | K-376 | existing | De quoi une plante a-t-elle besoin ? | C1.6.1.M5.3 |
| 3 | 1:plant-parts#racine-tige-feuille-fleur | G1-376 | existing | Racine, tige, feuille, fleur | C1.6.1.M5.1 |
| 4 | K:kita-garden#semer-arroser-recolter | K-972 | sibling | Semer, arroser, récolter : à qui le tour ? | C1.6.1.M5.4 · C1.6.1.M5.3 |

#### 9. frk-sci-attention-danger · Attention, danger ! À la maison et dehors · 4 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:sharp-and-dangerous-things#ca-pique-ca-coupe-ca-brule | K-902 | sibling | Ça pique, ça coupe, ça brûle : j'appelle un adulte | C1.6.2.M5.6 |
| 2 | K:keep-away-from-harmful-things#produits-et-medicaments | K-806 | sibling | Produits ménagers, médicaments : je n'y touche pas | C1.6.2.M5.6 · C1.6.2.M5.11 |
| 3 | K:safe-places-to-play#un-endroit-sur-pour-jouer | K-804 | sibling | Un endroit sûr pour jouer | C1.6.2.M5.11 |
| 4 | K:emergency-112#j-appelle-les-secours | K-970 | sibling | J'appelle les secours : le 15, le 18, le 112 | C1.6.2.M5.11 |

#### 10. frk-sci-les-animaux · Les animaux : leur corps, leurs petits, leurs besoins · 7 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:animal-classes-coverings#poils-plumes-ecailles | G1-205 | existing | Poils, plumes ou écailles ? | C1.6.1.M5.1 |
| 2 | K:animal-groups-homes#maison-ferme-nature | K-204, K-209 | existing | À la maison, à la ferme, dans la nature | C1.6.1.M5.1 · C1.6.1.M5.3 |
| 3 | K:animal-babies#les-petits-des-animaux | K-205 | existing | Les animaux et leurs petits | C1.6.1.M5.2 |
| 4 | P:caterpillar-to-butterfly#de-l-oeuf-au-papillon | K-996 | sibling | De l'œuf au papillon | C1.6.1.M5.2 |
| 5 | K:animal-food#que-mangent-ils | K-691 | sibling | Que mangent les animaux ? | C1.6.1.M5.3 |
| 6 | K:animal-groups-homes#nid-terrier-ruche | K-383 | existing | Le nid, le terrier, la ruche | C1.6.1.M5.3 |
| 7 | K:caring-for-animals#l-elevage-de-la-classe | K-971 | sibling | Je prends soin de l'élevage de la classe | C1.6.1.M5.3 · C1.6.1.M4.4 |

#### 11. frk-sci-proteger-la-nature · Prendre soin de la nature, près de l'école · 5 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | P:forest-bingo#le-bingo-de-la-nature | K-998 | sibling | Le bingo de la nature | C1.6.1.M5.1 · C1.5.2.M5.15 |
| 2 | K:recycling#le-tri-des-dechets | K-357, K-366 | existing | Le tri des déchets : dans quelle poubelle ? | C1.6.2.M5.10 |
| 3 | K:good-for-tomorrow#bon-pour-la-planete | K-778 | sibling | Les bons gestes : l'eau, la lumière, les déchets | C1.6.2.M5.10 |
| 4 | K:repair-not-throw-away#reparer-au-lieu-de-jeter | K-976 | sibling | Réparer au lieu de jeter | C1.6.2.M5.10 |
| 5 | K:home-for-minibeasts#un-abri-pour-les-petites-betes | fr-science-11 | NEEDS | Un abri pour les petites bêtes de la cour | C1.6.1.M5.4 · C1.6.2.M5.4 |

### CP (grade 1)

#### 1. fr1-sci-corps-sante · Mon corps : articulations, mouvement, bonnes habitudes · 7 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:body-parts#les-parties-du-corps | G1-356 | existing | Les parties du corps | QM.2.C11 · ST.CP.S2 |
| 2 | 1:joints-and-bones#articulations-et-os | fr-science-12 | NEEDS | Cou, coude, genou : les articulations et quelques os | QM.2.C11 · ST.CP.S2 |
| 3 | 1:bend-or-turn#plier-ou-tourner | fr-science-13 | NEEDS | Plier ou tourner : deux façons de bouger | QM.2.C11 · ST.CP.S3 |
| 4 | 1:daily-rhythm#le-rythme-de-ma-journee | fr-science-14 | NEEDS | Le rythme de ma journée : bouger, réfléchir, me reposer, dormir | QM.2.C20 · QM.2.C15 · ST.CP.S4 |
| 5 | 1:healthy-habits#des-mains-et-des-dents-propres | G1-404, G1-403 | existing | Des mains propres, des dents propres | QM.2.A2 · QM.2.C15 · EMC.CP.3.2 · ST.CP.S5 |
| 6 | 1:media-in-my-day#les-ecrans-dans-ma-journee | G1-958 | sibling | Les écrans dans ma journée | QM.2.A2 · QM.2.C20 · ST.CP.S5 |
| 7 | 1:healthy-habits#ma-semaine-de-bonnes-habitudes | G1-405 | existing | Ma semaine de bonnes habitudes | QM.2.C15 · QM.2.C20 · EMC.CP.3.2 · ST.CP.S5 |

#### 2. fr1-sci-nature-autour-de-l-ecole · Dehors ! Les êtres vivants autour de l'école · 7 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:draw-what-you-observe#mon-dessin-d-observation | fr-science-15 | NEEDS | Mon premier dessin d'observation : une petite bête | QM.2.A1 · ST.CP.V2 |
| 2 | 1:tree-leaves-fruits#a-chaque-arbre-sa-feuille | G1-764 | sibling | À chaque arbre sa feuille et son fruit | QM.2.A1 · QM.2.C7 · ST.CP.V2 |
| 3 | 1:tree-parts#feuillu-ou-conifere | G1-754 | sibling | L'arbre : ses parties, feuillu ou conifère | QM.2.A1 · ST.CP.V2 |
| 4 | 1:mushrooms-look-never-taste#les-champignons | G1-769 | sibling | Les champignons : je regarde, je ne goûte pas | QM.2.C1 · EMC.CP.2.5 · ST.CP.V2 |
| 5 | 1:habitats-needs#qui-vit-ou | G1-202, G1-398 | existing | Qui vit où ? Les milieux de vie | QM.2.C7 · QM.2.C6 · ST.CP.V2 |
| 6 | 1:living-things-on-a-plan#la-cour-et-ses-habitants | fr-science-16 | NEEDS | Le plan de la cour et de ses habitants | QM.2.C10 · HG.CP.G1.4 · ST.CP.V3 |
| 7 | 1:feel-nature#assis-dans-la-nature | fr-science-17 (Fiche CP) | NEEDS | Assis dans la nature : ce que je vois, ce que je ressens | QM.2.C10 · ST.CP.V6 |

#### 3. fr1-sci-vivant-ou-non · Vivant, non vivant ou fabriqué par un être vivant ? · 5 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:living-nonliving#vivant-ou-non-vivant | K-201 | existing | Vivant ou non vivant ? | QM.2.C1 · ST.CP.V1 |
| 2 | 1:signs-of-life#les-signes-de-la-vie | fr-science-18 | NEEDS | Naître, se nourrir, grandir : les signes de la vie | QM.2.A1 · QM.2.C1 · ST.CP.V1 |
| 3 | 1:living-nonliving-or-made-by-living#trois-boites-pour-trier | fr-science-19 | NEEDS | Trois boîtes pour trier : vivant, non vivant, élaboré par le vivant | QM.2.C1 · ST.CP.V1 |
| 4 | 1:terrarium-living-nonliving#dans-le-terrarium | G1-876 | sibling | Dans le terrarium des escargots | QM.2.C1 · QM.2.C10 · ST.CP.V1 |
| 5 | 1:animal-products#ce-que-donnent-les-animaux | G1-751 | sibling | Lait, œuf, laine, miel : de quel animal ? | QM.2.C1 · QM.2.C16 · ST.CP.V1 · ST.CP.S1 |

#### 4. fr1-sci-temperature · Chaud ou froid ? Lire la température · 4 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:thermometer-celsius#je-lis-le-thermometre | G2-902 | sibling | Je lis le thermomètre | QM.1.C1 · ST.CP.M3 |
| 2 | 1:temperature-log#notre-releve-de-temperature | fr-science-20 | NEEDS | Notre relevé : dans la classe, dans la cour | QM.1.C1 · ST.CP.M3 |
| 3 | 1:weather#le-temps-qu-il-fait | G1-362, G1-363 | existing | Le temps qu'il fait, le temps qu'il fera | QM.1.C2 · ST.CP.M3 |
| 4 | 1:weather-through-the-seasons#le-temps-au-fil-de-l-annee | G1-162 | sibling | Le temps au fil de l'année | HG.CP.H1.3 · QM.1.C2 · ST.CP.M3 |

#### 5. fr1-sci-eau-et-masses · L'eau dans la nature, le lourd et le léger · 4 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:water-in-nature#pluie-neige-glace-riviere | fr-science-21 | NEEDS | Pluie, neige, banquise, rivière : eau liquide ou eau solide ? | QM.1.A1 · QM.1.C2 · QM.1.C6 · ST.CP.M4 |
| 2 | 1:big-is-not-heavy#gros-et-leger-petit-et-lourd | fr-science-22 | NEEDS | Gros et léger, petit et lourd | QM.1.C4 · ST.CP.M1 · ST.CP.M2 |
| 3 | 1:balance-heavier-lighter#la-balance-penche | fr-science-23 | NEEDS | La balance penche : du plus léger au plus lourd | QM.1.C4 · ST.CP.M1 · ST.CP.M2 |
| 4 | 1:sink-float#flotte-ou-coule | G1-399, G1-408 | existing | Flotte ou coule ? Je prévois, je vérifie | QM.1.C3 · ST.CP.M1 |

#### 6. fr1-sci-objets-techniques · Les objets techniques : une réponse à un besoin · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | K:natural-made#naturel-ou-fabrique | K-214 | existing | Naturel ou fabriqué ? | QM.3.C1 · QM.2.C1 · ST.CP.O1 |
| 2 | 1:technical-object-or-not#objet-technique-ou-non | fr-science-24 | NEEDS | Objet technique ou non ? | QM.3.C1 · QM.3.A1 · ST.CP.O1 |
| 3 | 1:materials-recycling#de-quelle-matiere | G1-364 | existing | De quelle matière est chaque objet ? | QM.3.C1 · QM.1.C4 · ST.CP.O1 |
| 4 | 2:describe-materials#lisse-rugueux-mou-dur | G2-584 | sibling | Lisse, rugueux, mou, dur : je décris les matières | QM.1.C4 · ST.CP.O1 |
| 5 | 1:raw-material-to-object#de-la-laine-au-pull | fr-science-25 | NEEDS | De la laine au pull, de l'argile à la tuile | QM.3.A1 · QM.2.C1 · ST.CP.O1 |
| 6 | 1:a-need-an-object#un-besoin-un-objet | fr-science-26 | NEEDS | Un besoin, un objet : m'habiller, m'éclairer, me déplacer | QM.3.C2 · QM.3.A1 · ST.CP.O2 |

#### 7. fr1-sci-printemps-semer · Le printemps : fleurs, graines et semis · 4 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:spring-flowers#les-premieres-fleurs | G1-765 | sibling | Les premières fleurs du printemps | QM.2.A1 · ST.CP.V2 |
| 2 | 1:sow-and-plant#semer-au-jardin-de-l-ecole | G1-955 | sibling | Semer au jardin de l'école : outils et étapes | QM.2.C2 · QM.3.C2 · ST.CP.V7 |
| 3 | 1:life-cycles#de-la-graine-a-la-plante | G1-388 | existing | De la graine à la plante | QM.2.C2 · QM.2.C3 · ST.CP.V1 |
| 4 | 1:seedlings-and-parent#jeune-plante-plante-adulte | G1-641 | sibling | Jeune plante, plante adulte | QM.2.C2 · ST.CP.V1 |

#### 8. fr1-sci-nos-aliments · Nos aliments : familles et origine · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:food-groups#les-familles-d-aliments | G1-207 | existing | Les familles d'aliments | QM.2.C16 · ST.CP.S1 |
| 2 | 1:where-food-comes-from#animal-vegetal-mineral | fr-science-27 | NEEDS | Origine animale, végétale ou minérale ? | QM.2.C16 · QM.2.C1 · ST.CP.S1 |
| 3 | K:fruit-vegetable#le-calendrier-des-recoltes | G1-763 | sibling | Cerise, courge, pomme : en quelle saison ? | QM.2.C16 · ST.CP.S1 |
| 4 | 1:healthy-lunchbox#mon-gouter-varie | G1-954 | sibling | Mon goûter : je varie | QM.2.C15 · QM.2.C18 · ST.CP.S5 |
| 5 | 1:common-food-allergies#allergique-et-alors | G1-834 | sibling | Allergique ? Je fais attention à mon camarade | QM.2.A2 · EMC.CP.2.5 · ST.CP.S5 |

#### 9. fr1-sci-animaux · Les animaux : les ranger, les nourrir, les respecter · 6 lessons, 6 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:animal-classes-coverings#je-range-les-animaux | G1-201 | existing | Je range les animaux | QM.2.A1 · ST.CP.V2 |
| 2 | 1:animal-parents#les-parents-et-leurs-petits | G1-638 | sibling | Les parents prennent soin de leurs petits | QM.2.C2 · QM.2.C6 · ST.CP.V1 |
| 3 | 1:life-cycles#que-se-passe-t-il-ensuite | G1-203, G1-390 | existing | De l'œuf à la poule : que se passe-t-il ensuite ? | QM.2.C3 · QM.2.C2 · ST.CP.V1 |
| 4 | 1:habitats-needs#ce-dont-un-animal-a-besoin | G1-407 | existing | Ce dont un animal a besoin | QM.2.C6 · QM.2.C4 · ST.CP.V1 |
| 5 | 1:pet-care#prendre-soin-d-un-animal | G1-761 | sibling | Prendre soin d'un animal, chaque jour | QM.2.C10 · EMC.CP.2.6 · ST.CP.V1 |
| 6 | 1:dog-cat-body-language#comprendre-le-chien-et-le-chat | G1-768 | sibling | Comprendre le chien et le chat | EMC.CP.2.5 · QM.2.A1 · ST.CP.V1 |

#### 10. fr1-sci-proteger-l-environnement · Des gestes pour l'environnement de l'école · 4 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:before-and-after-people#ce-que-les-humains-changent | fr-science-28 | NEEDS | Avant, après : ce que les humains ont changé | QM.2.C10 · QM.2.C6 · ST.CP.V4 |
| 2 | 1:materials-recycling#je-trie-a-la-maison | G1-365 | existing | Je trie : trois emballages de la maison | QM.2.C10 · ST.CP.V5 |
| 3 | 2:save-water-energy#eau-lumiere-piles | G2-694 | sibling | L'eau, la lumière, les piles : j'économise | QM.3.C1 · EMC.CP.2.6 · ST.CP.V5 |
| 4 | 1:caring-for-places#notre-cour-notre-affaire | G2-695 | sibling | Notre cour, notre affaire : ce que nous pouvons faire | EMC.CP.2.6 · QM.2.C10 · ST.CP.V7 |

### CE1 (grade 2)

#### 1. fr2-sci-grandir-et-dents · Je grandis : taille, pointure et dents · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:measure-my-growth#ma-taille-mon-pied-ma-main | fr-science-29 | NEEDS | Ma taille, mon pied, ma main : je mesure, je compare | QM.2.C12 · QM.2.C13 · ST.CE1.S3 |
| 2 | 2:shoe-sizes-of-the-class#les-pointures-de-la-classe | fr-science-30 | NEEDS | Les pointures de la classe : tous différents | QM.2.C13 · ST.CE1.S4 |
| 3 | 2:milk-teeth-and-adult-teeth#dents-de-lait-dents-definitives | fr-science-31 | NEEDS | Dents de lait, dents définitives | QM.2.C14 · ST.CE1.S5 |
| 4 | 2:inside-a-tooth#a-l-interieur-d-une-dent | fr-science-32 | NEEDS | À l'intérieur d'une dent : émail, pulpe, racine | QM.2.C14 · ST.CE1.S5 |
| 5 | 1:healthy-habits#bien-brosser-ses-dents | G1-752 | sibling | Bien se brosser les dents : toutes les faces, deux minutes | QM.2.C15 · QM.2.A2 · ST.CE1.S6 |

#### 2. fr2-sci-nature-au-fil-des-saisons · La nature près de l'école, saison après saison · 7 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:who-lives-here-each-season#notre-releve-des-saisons | fr-science-33 | NEEDS | Notre relevé : qui vit ici en automne, en hiver, au printemps ? | QM.2.C7 · QM.2.C10 · ST.CE1.V5 |
| 2 | 2:small-animals-in-the-grass#les-petites-betes-de-l-herbe | G2-743 | sibling | Les petites bêtes de l'herbe | QM.2.C7 · ST.CE1.V6 |
| 3 | 2:woodlouse-choice#sec-ou-humide | fr-science-34 | NEEDS | Sec ou humide ? Le choix du cloporte | QM.2.C6 · ST.CE1.V6 |
| 4 | 1:animal-tracks#qui-est-passe-par-la | G1-772 | sibling | Qui est passé par là ? Traces et indices | QM.2.C4 · QM.2.C7 · ST.CE1.V3 |
| 5 | 1:migrating-birds#partir-ou-rester | G1-952 | sibling | Partir ou rester : l'hirondelle et le rouge-gorge | QM.2.C6 · ST.CE1.V5 |
| 6 | K:seasons#les-animaux-en-hiver | G1-753 | sibling | Dormir, hiberner, chercher : les animaux en hiver | QM.2.C6 · ST.CE1.V5 |
| 7 | 1:winter-birds#a-la-mangeoire | G1-957 | sibling | À la mangeoire : reconnaître et compter les oiseaux | QM.2.C7 · QM.2.C10 · ST.CE1.V8 |

#### 3. fr2-sci-regimes-relations-sens · Se nourrir, sentir, s'entraider : la vie des animaux · 7 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 1:habitats-needs#herbivore-carnivore-omnivore | G1-206 | existing | Herbivore, carnivore, omnivore | QM.2.C4 · ST.CE1.V3 |
| 2 | 2:body-parts-food-water-air#un-corps-pour-se-nourrir | G2-857 | sibling | Bec, trompe, dents : un corps pour se nourrir | QM.2.C4 · QM.2.A1 · ST.CE1.V3 |
| 3 | 2:animal-senses#les-sens-des-animaux | fr-science-35 | NEEDS | Œil, oreille, antenne, moustaches : les sens des animaux | QM.2.A1 · ST.CE1.V4 |
| 4 | 1:five-senses#et-moi-mes-organes-des-sens | G1-360, G1-361 | existing | Et moi ? Mes organes des sens | QM.2.A1 · ST.CE1.V4 |
| 5 | 2:relations-between-living-things#manger-s-abriter-se-proteger-voyager | fr-science-36 | NEEDS | Manger, s'abriter, se protéger, voyager : qui a besoin de qui ? | QM.2.C6 · QM.2.C8 · ST.CE1.V7 |
| 6 | 2:be-a-pollinator#l-abeille-et-la-fleur | G2-601 | sibling | L'abeille et la fleur | QM.2.C6 · ST.CE1.V7 |
| 7 | 2:habitats-adaptations#adapte-a-son-milieu | G2-380 | existing | Adapté à son milieu | QM.2.C6 · QM.2.C7 · ST.CE1.V6 |

#### 4. fr2-sci-glace-et-eau · Fondre, geler : l'eau change d'état · 5 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:ice-melt-fastest#ou-le-glacon-fond-il | G2-595 | sibling | Où le glaçon fond-il le plus vite ? | QM.1.A1 · QM.1.C5 · ST.CE1.M2 |
| 2 | 2:melt-freeze-back#fondre-puis-geler | G2-596 | sibling | Fondre puis geler : fusion et solidification | QM.1.A1 · QM.1.C5 · ST.CE1.M2 · ST.CE1.M3 |
| 3 | 2:freeze-and-weigh#meme-masse-plus-de-place | fr-science-37 | NEEDS | L'eau qui gèle : même masse, plus de place | QM.1.C1 · ST.CE1.M4 · ST.CE1.M5 |
| 4 | 2:changes-cannot-undo#revenir-en-arriere | G2-597 | sibling | Peut-on revenir en arrière ? Le beurre, l'œuf, le pain | QM.1.C5 · ST.CE1.M2 |
| 5 | 2:dissolving#qui-se-dissout | G2-691 | sibling | Sucre, sel, sable, huile : qui se dissout dans l'eau ? | QM.1.C3 · QM.1.C4 · ST.CE1.M2 |

#### 5. fr2-sci-l-air-existe · L'air existe : des expériences pour le prouver · 4 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:air-takes-space#le-verre-retourne | G2-682 | sibling | Le verre retourné : l'air prend de la place | QM.1.C7 · QM.1.C3 · ST.CE1.M6 |
| 2 | 2:pour-and-squeeze-air#transvaser-l-air | fr-science-38 | NEEDS | Transvaser l'air, le comprimer dans une seringue | QM.1.C7 · QM.1.C3 · ST.CE1.M6 |
| 3 | 2:wind-is-moving-air#la-girouette | fr-science-39 | NEEDS | Le vent, un déplacement d'air : je fabrique une girouette | QM.1.C7 · QM.3.C3 · ST.CE1.M6 |
| 4 | 2:clean-air#l-air-que-je-respire | G2-900 | sibling | L'air que je respire : propre ou pollué ? | QM.1.C7 · QM.2.A2 · ST.CE1.V10 |

#### 6. fr2-sci-circuit-electrique · Allumer une ampoule : le circuit électrique · 6 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:with-or-without-electricity#avec-ou-sans-electricite | fr-science-40 | NEEDS | Avec ou sans électricité : qu'est-ce que ça change ? | QM.3.C1 · QM.3.A1 · ST.CE1.O2 |
| 2 | 2:battery-or-socket#pile-ou-prise | fr-science-41 | NEEDS | Pile, batterie ou prise de courant ? | QM.3.C5 · QM.3.C9 · ST.CE1.O2 |
| 3 | 2:close-the-circuit#l-ampoule-s-allume-t-elle | fr-science-42 | NEEDS | L'ampoule s'allume-t-elle ? Circuit ouvert, circuit fermé | QM.3.A2 · QM.3.C6 · QM.3.C8 · ST.CE1.M7 |
| 4 | 2:conductor-or-insulator#conducteur-ou-isolant | fr-science-43 | NEEDS | Conducteur ou isolant ? Je teste | QM.3.C4 · QM.3.C7 · ST.CE1.M8 |
| 5 | 2:light-up-a-model#le-lampadaire-de-la-maquette | fr-science-44 | NEEDS | Le lampadaire de la maquette | QM.3.A2 · QM.3.C3 · ST.CE1.O3 |
| 6 | 3:electricity-safety#les-dangers-de-l-electricite | G3-724 | sibling | Les dangers de l'électricité à la maison | QM.3.C9 · EMC.CE1.2.2 · ST.CE1.O2 |

#### 7. fr2-sci-les-plantes · Les plantes : leurs besoins, leurs organes · 5 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:plants-light-water#avec-ou-sans-lumiere | G2-903 | sibling | Avec ou sans eau, avec ou sans lumière : l'expérience | QM.2.C5 · QM.2.C2 · ST.CE1.V1 |
| 2 | 1:draw-what-you-observe#ma-plantule-legendee | fr-science-45 | NEEDS | Ma plantule : un dessin d'observation légendé | QM.2.A1 · QM.2.C2 · ST.CE1.V2 |
| 3 | 2:plant-parts#le-role-de-chaque-partie | G2-364 | existing | Racine, tige, feuille : le rôle de chaque partie | QM.2.C5 · QM.2.A1 · ST.CE1.V2 |
| 4 | 2:plant-parts#les-parties-que-l-on-mange | G2-363 | existing | Carotte, poireau, salade : quelle partie mange-t-on ? | QM.2.C16 · ST.CE1.V2 |
| 5 | 2:meadow-plants#les-plantes-du-chemin | G2-696 | sibling | Pissenlit, trèfle, coquelicot : les plantes du chemin | QM.2.A1 · QM.2.C7 · ST.CE1.V6 |

#### 8. fr2-sci-objets-et-robot · Comment c'est fait ? Objets, montages et robot · 6 lessons, 3 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:parts-of-an-object#le-casque-et-le-manteau | fr-science-46 | NEEDS | Le casque, le manteau : chaque partie a son rôle | QM.3.C1 · QM.3.A1 · ST.CE1.O1 |
| 2 | 2:best-material#le-bon-materiau | G2-585 | sibling | Le bon matériau pour le bon objet | QM.3.A1 · QM.1.C4 · ST.CE1.O1 |
| 3 | 2:tool-safety#bien-utiliser-les-outils | G2-699 | sibling | Bien utiliser les outils, sans se blesser | QM.3.C2 · QM.3.C9 · ST.CE1.O1 |
| 4 | 2:build-to-plan#suivre-un-schema-de-montage | G2-702 | sibling | Suivre un schéma de montage | QM.3.C3 · ST.CE1.O3 |
| 5 | 2:robot-step-by-step#avance-pivote | fr-science-47 | NEEDS | Avance, pivote : je programme le robot | QM.3.A3 · ST.CE1.O4 |
| 6 | 1:map-key#le-programme-a-corriger | G2-505 | existing | Le programme à corriger | QM.3.A3 · ST.CE1.O4 |

#### 9. fr2-sci-bien-manger-se-concentrer · Bien manger, bien bouger, rester attentif · 6 lessons, 5 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:what-food-gives-us#ce-que-les-aliments-apportent | fr-science-48 | NEEDS | Énergie, eau, minéraux : ce que les aliments apportent | QM.2.C17 · QM.2.C16 · ST.CE1.S1 |
| 2 | 2:balanced-menu#le-menu-de-la-cantine | fr-science-49 | NEEDS | Le menu de la cantine : équilibré sur la semaine ? | QM.2.C18 · QM.2.C15 · ST.CE1.S2 |
| 3 | 2:healthy-habits-why#pourquoi-ces-habitudes | G2-379 | existing | Dormir, bouger, se laver : pourquoi ? | QM.2.A2 · QM.2.C15 · QM.2.C19 · ST.CE1.S6 |
| 4 | 2:germs-and-vaccines#microbes-et-vaccins | G2-800 | sibling | Les microbes, le lavage des mains, les vaccins | QM.2.A2 · ST.CE1.S6 |
| 5 | 2:sun-heat-cold#soleil-canicule-grand-froid | G2-612 | sibling | Soleil, canicule, grand froid : je me protège | QM.2.A2 · EMC.CE1.2.2 · ST.CE1.S6 |
| 6 | 2:my-attention#garder-mon-attention | fr-science-50 | NEEDS | Mon attention : ce qui m'aide, ce qui me distrait | QM.2.A2 · ST.CE1.S7 |

#### 10. fr2-sci-agir-pour-la-nature · Agir pour la nature, près de l'école · 4 lessons, 5 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:avoid-waste#un-gouter-sans-dechets | G2-693 | sibling | Un goûter sans déchets | QM.2.C10 · ST.CE1.V10 |
| 2 | 2:materials#l-intrus-du-tri | G2-348 | existing | L'intrus du tri : quelle matière ? | QM.1.C4 · QM.3.C1 · ST.CE1.V10 |
| 3 | 2:our-class-acts-for-nature#notre-action-pour-la-nature | fr-science-51 | NEEDS | Notre action : un nichoir, une haie, un coin de fleurs | QM.2.C10 · QM.2.C6 · ST.CE1.V8 · ST.CE1.V10 |
| 4 | 1:feel-nature#mon-carnet-de-nature | fr-science-17 (Fiche CE1) | NEEDS | Mon carnet de nature : ce que je vois, ce que je ressens | QM.2.C10 · ST.CE1.V9 |

### CE2 (grade 3)

#### 1. fr3-sci-solides-liquides-eau · Solides, liquides et voyage de l'eau · 7 lessons, 4 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:solid-or-liquid#solide-ou-liquide | fr-science-52 | NEEDS | Solide ou liquide ? Le miel, le sable, la farine | QM.1.C4 · QM.1.A1 · ST.CE2.M5 |
| 2 | 3:level-water#la-surface-de-l-eau | fr-science-53 | NEEDS | La surface de l'eau au repos est toujours horizontale | QM.1.C4 · QM.1.C3 · ST.CE2.M5 |
| 3 | 3:changes-of-state#glace-eau-vapeur | G3-719 | sibling | Glace, eau, vapeur : les changements d'état | QM.1.A1 · QM.1.C5 · QM.1.C6 · ST.CE2.M5 |
| 4 | 2:evaporation-diary#ou-va-l-eau-de-la-flaque | G2-744 | sibling | Où va l'eau de la flaque ? | QM.1.C5 · QM.1.A2 · ST.CE2.M5 |
| 5 | 3:water-cycle#le-cycle-de-l-eau | G3-385 | existing | Le cycle de l'eau | QM.1.C2 · QM.1.C6 · QM.1.A2 · ST.CE2.V10 |
| 6 | 2:filter-water#filtrer-une-eau-trouble | G2-745 | sibling | Filtrer une eau trouble | QM.1.C3 · ST.CE2.V10 |
| 7 | 3:save-water#l-eau-est-precieuse | G3-721 | sibling | L'eau est précieuse : combien de litres ? | EMC.CE2.2.2 · EMC.CE2.1.3 · ST.CE2.V13 |

#### 2. fr3-sci-classer-le-vivant · Classer les êtres vivants, explorer le sol · 5 lessons, 3 weeks (P1, sept.-oct.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:living-thing-id-card#la-fiche-d-identite | fr-science-54 | NEEDS | La fiche d'identité d'un être vivant | QM.2.A1 · QM.2.C7 · ST.CE2.V1 |
| 2 | 3:sort-by-what-they-have#qui-a-quoi | fr-science-55 | NEEDS | Qui a quoi ? Ranger les animaux selon leurs attributs | QM.2.A1 · QM.2.C1 · ST.CE2.V1 |
| 3 | 3:identify-meadow-plants#une-cle-pour-trouver-la-plante | G3-213 | sibling | Une clé pour trouver le nom d'une plante | QM.2.A1 · ST.CE2.V7 |
| 4 | 3:life-in-the-soil#le-sol-est-vivant | fr-science-56 | NEEDS | Le sol est vivant : vers, cloportes, mille-pattes | QM.2.C7 · QM.2.C8 · ST.CE2.V9 |
| 5 | 3:what-becomes-of-a-dead-leaf#que-devient-la-feuille-morte | fr-science-57 | NEEDS | Que devient la feuille morte ? | QM.2.C8 · QM.2.C6 · ST.CE2.V9 |

#### 3. fr3-sci-milieux-et-chaines · Forêt, mare, bord de mer : qui mange qui ? · 6 lessons, 4 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 2:habitats-adaptations#les-etages-de-la-foret | G3-712 | sibling | Les étages de la forêt | QM.2.C7 · ST.CE2.V7 |
| 2 | 3:life-in-a-lake#la-vie-dans-la-mare | G3-224 | sibling | La vie dans la mare et l'étang | QM.2.C7 · QM.2.C8 · ST.CE2.V7 |
| 3 | 3:life-by-the-sea#l-estran | G3-225 | sibling | Au bord de la mer : la vie de l'estran | QM.2.C7 · ST.CE2.V7 |
| 4 | 2:food-chains#la-chaine-alimentaire | G2-698 | sibling | Qui mange qui ? La chaîne alimentaire | QM.2.C8 · QM.2.C9 · ST.CE2.V8 |
| 5 | 3:forest-food-web#le-reseau-de-la-foret | G3-713 | sibling | Le réseau alimentaire de la forêt | QM.2.C9 · QM.2.C6 · ST.CE2.V8 · ST.CE2.V10 |
| 6 | 3:camouflage#se-cacher | G3-598 | sibling | Se cacher pour manger ou ne pas être mangé | QM.2.C6 · QM.2.C9 · ST.CE2.V7 |

#### 4. fr3-sci-bouger · Bouger : les animaux et moi · 6 lessons, 3 weeks (P2, nov.-déc.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:organs-that-move-animals#aile-patte-nageoire | fr-science-58 | NEEDS | Aile, patte, nageoire : marcher, sauter, voler, nager | QM.2.A1 · QM.2.C6 · ST.CE2.V5 |
| 2 | 3:shape-fits-the-place#des-formes-qui-se-ressemblent | fr-science-59 | NEEDS | Des formes qui se ressemblent pour un même milieu | QM.2.C6 · ST.CE2.V6 |
| 3 | 3:skeleton-muscles#les-os-et-les-muscles | G3-215 | sibling | Les os et les muscles | QM.2.C11 · ST.CE2.S1 |
| 4 | 3:model-of-an-arm#le-bras-articule | fr-science-60 | NEEDS | Le bras articulé : biceps et triceps | QM.2.C11 · QM.3.C3 · ST.CE2.S1 |
| 5 | 3:measure-pulse#mon-pouls-apres-l-effort | G3-216 | sibling | Mon pouls au repos et après l'effort | QM.2.C19 · ST.CE2.S2 · ST.CE2.S3 |
| 6 | 3:breaths-per-minute#inspirer-expirer | fr-science-61 | NEEDS | Inspirer, expirer : combien de fois par minute ? | QM.2.C19 · QM.1.C7 · ST.CE2.S3 |

#### 5. fr3-sci-corps-cerveau-bien-etre · Mon cerveau, mon sommeil, mon bien-être · 4 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:your-growing-brain#mon-cerveau-apprend | G3-873 | sibling | Mon cerveau apprend | QM.2.A2 · ST.CE2.S5 |
| 2 | 3:ways-to-learn-well#mes-methodes-pour-apprendre | fr-science-62 | NEEDS | Relire, se tester, recommencer : mes méthodes | QM.2.A2 · ST.CE2.S5 |
| 3 | 3:sleep-screens-play#sommeil-ecrans-sport | G3-604 | sibling | Sommeil, écrans, sport : ma semaine | QM.2.C15 · QM.2.C19 · QM.2.C20 · ST.CE2.S4 |
| 4 | 3:read-the-label#lire-une-etiquette | G3-419 | sibling | Lire une étiquette : sucres et allergènes | QM.2.C18 · QM.2.C17 · ST.CE2.S4 |

#### 6. fr3-sci-mesurer-et-experimenter · Mesurer pour comprendre : volumes et durées · 3 lessons, 3 weeks (P3, janv.-févr.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:same-volume-new-shape#meme-volume-autre-forme | fr-science-63 | NEEDS | Même volume, autre forme : on transvase | QM.1.C4 · QM.1.C1 · ST.CE2.M2 · ST.CE2.M3 · ST.CE2.M5 |
| 2 | 3:build-an-hourglass#fabriquer-un-sablier | fr-science-64 | NEEDS | Fabriquer un sablier : qu'est-ce qui change la durée ? | QM.3.C3 · ST.CE2.M4 |
| 3 | 3:investigation#mon-compte-rendu-d-experience | G3-400 | existing | Mon compte rendu d'expérience | QM.1.C3 · ST.CE2.M5 |

#### 7. fr3-sci-naitre-grandir · Naître, grandir, se transformer · 7 lessons, 6 weeks (P4, mars-avril)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:flower-parts#les-parties-de-la-fleur | G3-392 | existing | Les parties de la fleur | QM.2.C2 · QM.2.A1 · ST.CE2.V2 |
| 2 | 3:from-seed-to-fruit#de-la-graine-au-fruit | fr-science-65 | NEEDS | De la graine au fruit : la frise de la plante | QM.2.C2 · QM.2.C3 · ST.CE2.V2 |
| 3 | 2:seeds-on-the-move#le-voyage-des-graines | G2-600 | sibling | Le voyage des graines | QM.2.C2 · QM.2.C6 · ST.CE2.V2 |
| 4 | 3:graph-a-growing-plant#mesurer-la-croissance | fr-science-66 | NEEDS | Mesurer la croissance d'un haricot | QM.2.C2 · ST.CE2.V3 |
| 5 | 2:life-cycles#la-metamorphose | G2-366, G2-365 | existing | La métamorphose | QM.2.C3 · QM.2.C2 · ST.CE2.V4 |
| 6 | 3:life-cycles-compare#papillon-et-grenouille | G3-393 | existing | Le papillon et la grenouille : larve et adulte | QM.2.C3 · QM.2.C2 · ST.CE2.V4 |
| 7 | 3:moult-or-steady-growth#avec-ou-sans-mue | fr-science-67 | NEEDS | Grandir par bonds ou peu à peu : avec ou sans mue | QM.2.C2 · QM.2.C3 · ST.CE2.V4 |

#### 8. fr3-sci-objets-demonter-programmer · Démonter, assembler, programmer · 7 lessons, 4 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:take-apart-put-together#le-stylo-et-la-pince-a-linge | fr-science-68 | NEEDS | Le stylo, la pince à linge : démonter, remonter | QM.3.A1 · QM.3.C3 · ST.CE2.O4 · ST.CE2.O5 |
| 2 | 3:one-need-many-objects#un-besoin-plusieurs-objets | fr-science-69 | NEEDS | Un besoin, plusieurs objets : lampes et cordes à sauter | QM.3.C1 · QM.3.A1 · ST.CE2.O6 |
| 3 | 3:how-a-device-works#la-sonnette-et-la-lampe-torche | G3-428 | sibling | La sonnette de vélo, la lampe torche : comment ça marche ? | QM.3.A1 · QM.3.C6 · ST.CE2.O5 |
| 4 | 3:levers-spin-and-gears#leviers-et-engrenages | G3-203 | sibling | Leviers et engrenages : l'essoreuse, le casse-noix | QM.3.A1 · ST.CE2.O5 |
| 5 | 3:paper-profiles#un-pont-de-papier | G3-421 | sibling | Un pont de papier solide : plier, rouler | QM.3.C3 · QM.3.A1 · ST.CE2.O6 |
| 6 | 3:program-a-sequence#quel-programme-pour-ce-trajet | G3-210 | sibling | Quel programme pour ce trajet ? | QM.3.A3 · ST.CE2.O7 |
| 7 | 3:controlled-by-a-program#commande-par-un-programme | G3-222 | sibling | Commandé par un programme : lave-linge, feu, portail | QM.3.A3 · QM.3.C2 · ST.CE2.O7 |

#### 9. fr3-sci-numerique · L'ordinateur : écrire, chercher, se protéger · 4 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:computer-in-out-store#les-elements-de-l-ordinateur | G3-221 | sibling | Clavier, processeur, écran : les éléments de l'ordinateur | QM.3.C10 · QM.3.A3 · ST.CE2.O1 |
| 2 | 3:type-correct-save#saisir-corriger-enregistrer | fr-science-70 | NEEDS | Saisir, corriger, enregistrer un texte | QM.3.C11 · QM.3.A3 · ST.CE2.O2 |
| 3 | 3:search-with-key-words#chercher-avec-des-mots-cles | fr-science-71 | NEEDS | Chercher avec des mots-clés, vérifier la source | QM.3.A3 · EMC.CE2.1.3 · ST.CE2.O3 |
| 4 | 3:media-safety#ce-que-je-ne-donne-pas-en-ligne | G3-711 | sibling | Ce que je ne donne pas en ligne | QM.3.A3 · EMC.CE2.1.3 · ST.CE2.O3 |

#### 10. fr3-sci-agir-environnement · Les humains et l'environnement : comprendre et agir · 5 lessons, 3 weeks (P5, mai-juil.)

| # | point | pages | kind | title | line |
|---|---|---|---|---|---|
| 1 | 3:effects-of-what-people-do#effets-positifs-effets-negatifs | fr-science-72 | NEEDS | Une haie, une route : effets positifs, effets négatifs | QM.2.C6 · EMC.CE2.1.3 · ST.CE2.V10 |
| 2 | 3:water-pollution#dans-l-evier-ou-a-la-dechetterie | G3-886 | sibling | Dans l'évier ou à la déchetterie ? | EMC.CE2.1.3 · QM.2.C6 · ST.CE2.V10 |
| 3 | 3:weigh-food-waste#le-gaspillage-a-la-cantine | G3-227 | sibling | Le gaspillage à la cantine : on pèse | EMC.CE2.1.1 · QM.2.C16 · ST.CE2.V11 |
| 4 | 3:class-environment-plan#notre-projet-pour-l-environnement | G3-228 | sibling | Notre projet pour l'environnement | EMC.CE2.1.1 · QM.2.C10 · ST.CE2.V11 · ST.CE2.V13 |
| 5 | 1:feel-nature#un-lieu-que-j-aime | fr-science-17 (Fiche CE2) | NEEDS | Un lieu de nature que j'aime | QM.2.C10 · ST.CE2.V12 |

## 4. The English lessons

The English year has 305 lessons in science and health (K-3). 102 have their teaching move in the French year (same point, or the same page in another lesson, in either subject); 203 are dropped.

### Kept (English point → French lesson)

| Grade | English points → French unit#lesson |
|---|---|
| K | K:five-senses → frk-sci-mon-corps-bouge#mes-cinq-sens; K:human-body → frk-sci-mon-corps-bouge#les-parties-de-mon-corps; K:living-nonliving → fr1-sci-vivant-ou-non#vivant-ou-non-vivant; K:weather-temperature → frk-soc-l-annee-et-ses-saisons#la-meteo-de-la-classe; K:wind-watch → frk-sci-air-ombre-aimants#le-vent-c-est-de-l-air; K:seasons → fr2-sci-nature-au-fil-des-saisons#les-animaux-en-hiver; K:animal-groups-homes → frk-sci-les-animaux#maison-ferme-nature; K:animal-food → frk-sci-les-animaux#que-mangent-ils; K:ramp-to-target → frk-sci-flotte-ou-coule#la-balle-et-la-pente; K:magnets-push-and-pull → frk-sci-air-ombre-aimants#attire-par-l-aimant; K:sink-float → frk-sci-flotte-ou-coule#je-teste-dans-l-eau; K:boat-plan → frk-sci-flotte-ou-coule#je-dessine-mon-bateau; K:boat-compare → frk-sci-flotte-ou-coule#le-bateau-qui-porte-le-plus; K:plant-needs → frk-sci-jardin-de-la-classe#de-quoi-la-plante-a-besoin; K:seed-journal → frk-sci-jardin-de-la-classe#mon-carnet-de-la-graine; K:fruit-vegetable → fr1-sci-nos-aliments#le-calendrier-des-recoltes; K:animal-babies → frk-sci-les-animaux#les-petits-des-animaux; K:day-night → frk-soc-le-jour-la-semaine#le-jour-et-la-nuit; K:make-shade → frk-sci-hiver-eau-et-glace#proteger-le-glacon; K:natural-made → fr1-sci-objets-techniques#naturel-ou-fabrique; K:recycling → frk-sci-proteger-la-nature#le-tri-des-dechets; K:feelings → frk-soc-mes-emotions-mes-amis#je-nomme-mes-emotions; K:calm-down → frk-soc-mes-emotions-mes-amis#retrouver-mon-calme; K:i-can → fr1-soc-emotions-et-confiance#mes-reussites; K:kind-words → frk-soc-mes-emotions-mes-amis#les-mots-qui-font-du-bien; K:everyone-learns-their-way → frk-soc-familles-et-differences#chacun-sa-facon; K:making-a-new-friend → frk-soc-mes-emotions-mes-amis#aller-vers-l-autre; K:space-bubble → frk-soc-je-me-protege-je-coopere#ma-bulle; K:hygiene-habits → frk-sci-prendre-soin-de-moi#je-me-lave-les-mains; K:germ-busters → frk-sci-prendre-soin-de-moi#stop-aux-microbes; K:foods-that-help-me-grow → frk-sci-prendre-soin-de-moi#gouter-de-tout; K:sleep-play → frk-sci-prendre-soin-de-moi#dormir-jouer-se-reposer; K:trusted-adults → frk-soc-je-me-protege-je-coopere#mes-adultes-de-confiance; 1:say-no-go-tell → fr1-soc-mon-corps-est-a-moi#dire-non-partir-en-parler; K:road-safety → fr1-soc-quartier-et-chemin-de-l-ecole#ou-traverser; K:safety-gear → frk-soc-autour-de-l-ecole#casque-ceinture-rehausseur; K:safe-places-to-play → frk-sci-attention-danger#un-endroit-sur-pour-jouer; K:keep-away-from-harmful-things → frk-sci-attention-danger#produits-et-medicaments; K:sharp-and-dangerous-things → frk-sci-attention-danger#ca-pique-ca-coupe-ca-brule; K:bullying-say-stop-help-tell → frk-soc-je-me-protege-je-coopere#je-dis-stop |
| 1 | 1:five-senses → fr2-sci-regimes-relations-sens#et-moi-mes-organes-des-sens; 1:weather → fr1-sci-temperature#le-temps-qu-il-fait; 1:shadow-through-day → fr1-soc-saisons-et-temps-qui-passe#mon-ombre-dans-la-journee; 1:animal-classes-coverings → fr1-sci-animaux#je-range-les-animaux; 1:body-parts → fr1-sci-corps-sante#les-parties-du-corps; 1:habitats-needs → fr1-sci-nature-autour-de-l-ecole#qui-vit-ou; 1:terrarium-living-nonliving → fr1-sci-vivant-ou-non#dans-le-terrarium; 1:animal-parents → fr1-sci-animaux#les-parents-et-leurs-petits; 1:plant-parts → frk-sci-jardin-de-la-classe#racine-tige-feuille-fleur; 1:life-cycles → fr1-sci-printemps-semer#de-la-graine-a-la-plante; 1:seedlings-and-parent → fr1-sci-printemps-semer#jeune-plante-plante-adulte; 1:materials-recycling → fr1-sci-objets-techniques#de-quelle-matiere; 1:sink-float → fr1-sci-eau-et-masses#flotte-ou-coule; 1:road-signs → fr1-soc-quartier-et-chemin-de-l-ecole#les-panneaux-du-pieton; 1:say-no-go-tell → fr1-soc-mon-corps-est-a-moi#dire-non-partir-en-parler; 1:big-feelings-and-stress → fr1-soc-emotions-et-confiance#quand-l-emotion-est-trop-forte; 1:make-friends-solve-conflicts → fr1-soc-emotions-et-confiance#se-disputer-se-reconcilier; 1:healthy-habits → fr1-sci-corps-sante#des-mains-et-des-dents-propres; 1:common-food-allergies → fr1-sci-nos-aliments#allergique-et-alors |
| 2 | 2:materials → fr2-sci-agir-pour-la-nature#l-intrus-du-tri; 2:describe-materials → fr1-sci-objets-techniques#lisse-rugueux-mou-dur; 2:best-material → fr2-sci-objets-et-robot#le-bon-materiau; 2:landform-model → fr2-soc-reliefs-et-fleuves#la-maquette-du-paysage; 2:globe-toss → fr1-soc-le-monde#plus-de-mer-ou-plus-de-terre; 2:day-and-night → fr1-soc-jours-et-calendrier#pourquoi-fait-il-nuit; 2:ice-melt-fastest → fr2-sci-glace-et-eau#ou-le-glacon-fond-il; 2:melt-freeze-back → fr2-sci-glace-et-eau#fondre-puis-geler; 2:changes-cannot-undo → fr2-sci-glace-et-eau#revenir-en-arriere; 2:plant-parts → fr2-sci-les-plantes#le-role-de-chaque-partie; 2:plants-light-water → fr2-sci-les-plantes#avec-ou-sans-lumiere; 2:seeds-on-the-move → fr3-sci-naitre-grandir#le-voyage-des-graines; 2:be-a-pollinator → fr2-sci-regimes-relations-sens#l-abeille-et-la-fleur; 2:life-cycles → fr3-sci-naitre-grandir#la-metamorphose; 2:habitats-adaptations → fr2-sci-regimes-relations-sens#adapte-a-son-milieu; 2:body-parts-food-water-air → fr2-sci-regimes-relations-sens#un-corps-pour-se-nourrir; 2:food-chains → fr3-sci-milieux-et-chaines#la-chaine-alimentaire; 2:healthy-habits-why → fr2-sci-bien-manger-se-concentrer#pourquoi-ces-habitudes; 2:ad-detective → fr2-soc-reperer-le-danger#le-detective-de-la-publicite; 2:germs-and-vaccines → fr2-sci-bien-manger-se-concentrer#microbes-et-vaccins; 2:road-signs → fr2-soc-reperer-le-danger#quel-panneau-convient; 2:sun-heat-cold → fr2-sci-bien-manger-se-concentrer#soleil-canicule-grand-froid; 2:reading-feelings-clues → fr2-soc-respecter-les-autres#lire-les-emotions-des-autres; 2:good-friends-fix-a-friendship → fr2-soc-egaux-et-amis#une-belle-amitie; 2:strangers-and-unsafe-situations → fr2-soc-reperer-le-danger#une-situation-bizarre; 2:reporting-or-tattling → fr2-soc-egaux-et-amis#moquerie-ou-harcelement |
| 3 | 3:investigation → fr3-sci-mesurer-et-experimenter#mon-compte-rendu-d-experience; 3:water-cycle → fr3-sci-solides-liquides-eau#le-cycle-de-l-eau; 3:life-cycles-compare → fr3-sci-naitre-grandir#papillon-et-grenouille; 3:flower-parts → fr3-sci-naitre-grandir#les-parties-de-la-fleur; 3:camouflage → fr3-sci-milieux-et-chaines#se-cacher; 3:fossils → fr2-soc-traces-du-passe#les-fossiles; 3:read-the-label → fr3-sci-corps-cerveau-bien-etre#lire-une-etiquette; 3:sleep-screens-play → fr3-sci-corps-cerveau-bien-etre#sommeil-ecrans-sport; 3:fire-escape-plan → fr3-soc-en-securite#en-cas-d-incendie; 3:who-can-help → fr3-soc-mes-droits-mon-corps#a-qui-demander-de-l-aide; 3:respond-to-bullying → fr3-soc-mes-droits-mon-corps#cible-auteur-temoin; 3:support-and-acceptance → fr3-soc-mes-droits-mon-corps#chacun-a-sa-place; 3:media-safety → fr3-sci-numerique#ce-que-je-ne-donne-pas-en-ligne; 3:parts-of-wellness → fr3-soc-mes-droits-mon-corps#etre-en-bonne-sante; 3:strengths-and-supports → fr3-soc-mes-droits-mon-corps#mes-forces-mes-appuis; 3:your-growing-brain → fr3-sci-corps-cerveau-bien-etre#mon-cerveau-apprend |

### Dropped

| Reason | Taught in the French year by | English points |
|---|---|---|
| Symboles, serments, fêtes et figures des États-Unis ou du Texas | la République française : CP droits-et-republique, CE1 symboles-de-la-republique, CE2 president-maire-devise | 3:weather-in-texas-cities, 3:texas-fossils |
| Son, lumière, forces, frottement, électricité statique, chaleur : hors du programme de cycle 2 | aimants, ombres et pente en GS ; circuit électrique en CE1 | K:light-helps-us-see, K:push-pull, K:push-strength, K:change-direction, K:compare-ramps, 1:safe-sound-tests, 1:vibrations-make-sound, 1:sound-moves-things, 1:cup-telephone, 1:predict-test-pushes-pulls, 1:heat-in-everyday-life, 1:see-with-light, 1:light-through-materials, 1:mirrors-bounce-light, 1:shadows-near-far, 1:light-messages, 1:light-inventions, 2:pushes-change-shape-motion, 2:quiet-loud-sounds, 3:balanced-forces, 3:plan-push-pull-test, 3:predict-the-swing, 3:friction, 3:static-electricity, 3:what-magnets-pull, 3:magnet-distance, 3:magnet-problem, 3:compare-magnet-solutions, 3:energy-all-around, 3:ramps-speed-energy, 3:energy-in-food-chains |
| Lune, planètes, ciel : hors du programme de cycle 2 ; les pages françaises G1-378, G1-391, G2-367, G3-394, G3-395 restent des fiches | la Terre, le jour et la nuit en CP ; le système solaire est au cycle 3 | K:sun-warms, 1:sun-earth-moon, 1:models-of-the-sky, 1:moon-journal, 1:day-night-sky, 1:daylight-hours, 1:scientists-sky-and-life, 2:moon-phases, 2:sun-moon-telescopes, 3:planets, 3:models-sun-earth-moon |
| Roches, érosion, catastrophes, relevés météo détaillés : cycle 3 ou programme américain | météo et climats en CP et CE1 ; reliefs et fleuves en CE1 ; le sol vivant en CE2 | K:rain-gauge, K:weather-ready, K:observe-rocks, K:uses-of-rocks-soil-water, 1:soil-detectives, 1:rocks-soil-water-uses, 1:puddle-to-ocean, 2:land-water-map, 2:models-of-land-water, 2:water-on-earth, 2:fast-slow-changes, 2:water-shapes-land, 2:stop-the-sand, 2:best-solution, 3:weather-data, 3:seasons-weather, 3:climates-of-the-world, 3:weather-problem, 3:reduce-weather-damage, 3:slow-fast-earth-changes, 3:use-save-resources, 3:drought-and-flood, 2:reduce-reuse-recycle-replant |
| Même geste, autre page dans l'année française (matière, eau, vivant) | GS eau, matières et animaux ; CE1 glace-et-eau, regimes-relations-sens ; CE2 classer-le-vivant, bouger | K:body-needs, K:animal-home, K:what-a-model-shows, K:animals-change-land, K:boat-test, K:boat-problem, 1:food-chains, 1:life-cycles-bird-mammal-fish, 1:like-parents, 1:sort-by-property, 1:design-a-raft, 1:test-two-rafts, 1:evidence-about-materials, 2:safe-material-tests, 2:sink-float, 2:materials-solve-problems, 2:take-apart-build, 2:natural-or-human-made, 2:change-back-claim, 2:claims-evidence-heating-cooling, 2:schoolyard-survey, 2:compare-habitats, 2:plants-for-habitats, 3:states-of-matter-changes, 3:combine-materials, 3:migration-hibernation-dormancy, 3:mealworm-life-cycle |
| Hérédité, variation, évolution, démarche de l'ingénieur, scientifiques du programme américain : pas au cycle 2 | Pasteur et Marie Curie en CE1 ; les démarches dans chaque séquence de sciences | K:safe-scientists, K:good-science-listeners, K:inventions-and-scientists, 1:design-like-an-animal, 2:scientists-who-help, 3:safety-equipment, 3:discoveries-changed-world, 3:fair-test-a-model, 3:traits-from-parents, 3:traits-environment, 3:variation-in-a-group, 3:where-scientists-learn, 3:animals-in-groups, 3:survive-well-or-not, 3:habitat-change |
| Règles alimentaires américaines (MyPlate, portions, nutriments jugés bons ou mauvais) ; le programme demande une approche positive | les familles d'aliments et leur origine en CP, les apports et le menu en CE1, l'étiquette en CE2 ; K-203 (aliments sains et moins sains) n'est donc pas placée | K:healthy-food, K:water-and-just-right-portions, 1:myplate-groups, 1:myplate-lunch, 1:vitamins-and-minerals, 1:portion-size, 1:find-the-added-sugar, 2:nutrients-and-healthier-choices, 2:portions-of-each-food-group, 3:myplate-day, 3:nutrients-and-fats, 3:say-no-to-unhealthy-eating |
| Maladies, médicaments, drogues, armes, tiques, choix de soins : hors du programme de l'école en cycle 2, plusieurs sujets inquiètent sans rien demander à l'enfant | les microbes et les vaccins en CE1, les produits dangereux en GS et CE1, les secours en GS, CE1 et CE2 | K:germs-spread-vaccines-help, K:bug-bites-and-head-lice, K:food-allergies-keep-friends-safe, 1:poisoning-look-get-help, 1:medicine-safety, 1:where-biting-bugs-are, 1:health-helpers, 2:nurse-doctor-dentist, 2:asthma-diabetes-epilepsy, 2:food-allergy-reaction-signs, 2:signs-after-a-bite, 2:medicines-and-saying-no, 2:poisoning-what-to-do, 2:weapons-dont-touch-leave-tell, 3:how-germs-spread, 3:medicine-use-and-misuse, 3:body-systems-and-saying-no, 3:harm-to-mental-social-health, 3:health-conditions, 3:when-to-get-care, 3:signs-of-poisoning, 3:diseases-not-caused-by-germs, 3:tick-check, 3:four-body-systems |
| Objectifs, messages et influences de santé du programme texan | ma semaine de bonnes habitudes en CP, la publicité en CE1, sommeil et écrans en CE2 | 1:habit-to-grow, 1:help-a-friend, 1:health-messages-in-media, 2:three-ways-healthy, 2:who-helps-me-choose, 2:health-goal, 2:how-did-my-goal-go, 2:sway-health-choices, 2:steps-to-a-health-goal, 2:protect-five-senses, 2:health-poster, 3:what-sways-my-choices, 3:goal-plan-track, 3:surroundings-and-health, 3:handle-health-influences, 3:trust-a-health-claim, 3:where-to-get-health-information, 3:supports-and-barriers, 3:team-up-for-health, 3:health-message |
| Même compétence sociale, portée par une autre leçon de l'année française | GS je-me-protege-je-coopere, CP emotions-et-confiance et mon-corps-est-a-moi, CE1 egaux-et-amis et reperer-le-danger, CE2 mes-droits-mon-corps | K:what-makes-a-grown-up-trusted, K:screen-feels-bad-get-help, K:my-home-address, 1:whole-body-listening, 1:fire-safety-911, 1:grown-ups-phone-number, 1:ask-a-grown-up, 1:online-feels-wrong-get-help, 1:different-ways-to-learn, 1:teasing-or-bullying, 1:safe-or-unsafe-stay-away, 2:positive-and-negative-stressors, 2:stop-think-choose, 2:thoughts-feelings-i-message, 2:respectful-words-kindness, 2:learning-strategies, 2:my-two-trusted-adults, 2:online-safety-requests, 3:big-feelings, 3:solve-a-conflict, 3:say-no-walk-away, 3:active-listening, 3:ask-and-offer-help, 3:boundaries, 3:kind-words-online, 3:healthy-unhealthy-friendships, 3:my-personal-safety-plan, 3:safe-places-walk-away-tell, 3:every-child-deserves-care, 3:friends-pressure-say-no, 3:when-stress-helps, 3:quick-or-careful-decision, 3:decide-alone-or-ask, 3:options-and-outcomes, 3:look-back-on-a-decision, 3:when-to-speak-up |

## 5. Added for France: new teaching points

Points that are not in the graph yet (new ids, grade in front). Titles: the French title of the page in section 6.

| New point | Lines |
|---|---|
| K:joints-where-i-bend | C1.6.1.M5.5 |
| K:body-in-motion | C1.6.1.M5.6 |
| K:follow-a-build-sheet | C1.6.2.M5.4 |
| K:give-the-steps | C1.6.2.M5.5 |
| K:water-liquid-or-solid | C1.6.2.M5.7 |
| K:what-dissolves | C1.6.2.M5.9 |
| K:air-is-there | C1.6.2.M5.8 |
| K:see-through-or-not | C1.6.2.M5.2 |
| K:keeps-water-out | C1.6.2.M5.2 · C1.6.2.M5.1 |
| K:one-material-sinks-or-floats | C1.6.2.M5.3 |
| K:home-for-minibeasts | C1.6.1.M5.4 · C1.6.2.M5.4 |
| 1:joints-and-bones | QM.2.C11 |
| 1:bend-or-turn | QM.2.C11 |
| 1:daily-rhythm | QM.2.C20 · QM.2.C15 |
| 1:draw-what-you-observe | QM.2.A1 · QM.2.C2 |
| 1:living-things-on-a-plan | QM.2.C10 · HG.CP.G1.4 |
| 1:feel-nature | QM.2.C10 |
| 1:signs-of-life | QM.2.A1 · QM.2.C1 |
| 1:living-nonliving-or-made-by-living | QM.2.C1 |
| 1:temperature-log | QM.1.C1 |
| 1:water-in-nature | QM.1.A1 · QM.1.C2 · QM.1.C6 |
| 1:big-is-not-heavy | QM.1.C4 |
| 1:balance-heavier-lighter | QM.1.C4 |
| 1:technical-object-or-not | QM.3.C1 · QM.3.A1 |
| 1:raw-material-to-object | QM.3.A1 · QM.2.C1 |
| 1:a-need-an-object | QM.3.C2 · QM.3.A1 |
| 1:where-food-comes-from | QM.2.C16 · QM.2.C1 |
| 1:before-and-after-people | QM.2.C10 · QM.2.C6 |
| 2:measure-my-growth | QM.2.C12 · QM.2.C13 |
| 2:shoe-sizes-of-the-class | QM.2.C13 |
| 2:milk-teeth-and-adult-teeth | QM.2.C14 |
| 2:inside-a-tooth | QM.2.C14 |
| 2:who-lives-here-each-season | QM.2.C7 · QM.2.C10 |
| 2:woodlouse-choice | QM.2.C6 |
| 2:animal-senses | QM.2.A1 |
| 2:relations-between-living-things | QM.2.C6 · QM.2.C8 |
| 2:freeze-and-weigh | QM.1.C1 |
| 2:pour-and-squeeze-air | QM.1.C7 · QM.1.C3 |
| 2:wind-is-moving-air | QM.1.C7 · QM.3.C3 |
| 2:with-or-without-electricity | QM.3.C1 · QM.3.A1 |
| 2:battery-or-socket | QM.3.C5 · QM.3.C9 |
| 2:close-the-circuit | QM.3.A2 · QM.3.C6 · QM.3.C8 |
| 2:conductor-or-insulator | QM.3.C4 · QM.3.C7 |
| 2:light-up-a-model | QM.3.A2 · QM.3.C3 |
| 2:parts-of-an-object | QM.3.C1 · QM.3.A1 |
| 2:robot-step-by-step | QM.3.A3 |
| 2:what-food-gives-us | QM.2.C17 · QM.2.C16 |
| 2:balanced-menu | QM.2.C18 · QM.2.C15 |
| 2:my-attention | QM.2.A2 |
| 2:our-class-acts-for-nature | QM.2.C10 · QM.2.C6 |
| 3:solid-or-liquid | QM.1.C4 · QM.1.A1 |
| 3:level-water | QM.1.C4 · QM.1.C3 |
| 3:living-thing-id-card | QM.2.A1 · QM.2.C7 |
| 3:sort-by-what-they-have | QM.2.A1 · QM.2.C1 |
| 3:life-in-the-soil | QM.2.C7 · QM.2.C8 |
| 3:what-becomes-of-a-dead-leaf | QM.2.C8 · QM.2.C6 |
| 3:organs-that-move-animals | QM.2.A1 · QM.2.C6 |
| 3:shape-fits-the-place | QM.2.C6 |
| 3:model-of-an-arm | QM.2.C11 · QM.3.C3 |
| 3:breaths-per-minute | QM.2.C19 · QM.1.C7 |
| 3:ways-to-learn-well | QM.2.A2 |
| 3:same-volume-new-shape | QM.1.C4 · QM.1.C1 |
| 3:build-an-hourglass | QM.3.C3 |
| 3:from-seed-to-fruit | QM.2.C2 · QM.2.C3 |
| 3:graph-a-growing-plant | QM.2.C2 |
| 3:moult-or-steady-growth | QM.2.C2 · QM.2.C3 |
| 3:take-apart-put-together | QM.3.A1 · QM.3.C3 |
| 3:one-need-many-objects | QM.3.C1 · QM.3.A1 |
| 3:type-correct-save | QM.3.C11 · QM.3.A3 |
| 3:search-with-key-words | QM.3.A3 · EMC.CE2.1.3 |
| 3:effects-of-what-people-do | QM.2.C6 · EMC.CE2.1.3 |

### Crosswalk rows to add for points that exist

`teaches`, unless the lead judges `extends`. Only rows that are missing today (via `shared-put.js`).

| Point | Lines |
|---|---|
| P:forest-bingo | C1.6.1.M5.1 · C1.5.2.M5.15 |
| K:our-tree-through-the-year | C1.6.1.M5.1 |
| K:fruit-vegetable | C1.6.1.M5.1 |
| K:harvest-festival | C1.6.1.M5.1 |
| K:animals-prepare-for-winter | C1.6.1.M5.3 · C1.5.1.M5.6 |
| K:human-body | C1.6.1.M5.6 |
| K:build-instruments | C1.6.2.M5.2 |
| K:germ-busters | C1.6.2.M5.11 |
| K:foods-that-help-me-grow | C1.6.1.M4.8 · C1.6.1.M5.7 |
| K:sleep-play | C1.6.1.M4.8 |
| K:seasons | QM.2.C6 |
| K:flashlight-shadows | C1.6.2.M5.2 |
| K:magnets-push-and-pull | C1.6.2.M5.2 |
| K:kita-garden | C1.6.1.M5.3 |
| K:animal-groups-homes | C1.6.1.M5.1 · C1.6.1.M5.3 |
| K:animal-babies | C1.6.1.M5.2 |
| K:natural-made | QM.3.C1 |
| 1:my-timeline | C1.6.1.M5.7 |
| 1:plant-parts | C1.6.1.M5.1 |
| 1:animal-classes-coverings | C1.6.1.M5.1 |
| 1:healthy-habits | QM.2.C20 |
| 1:media-in-my-day | QM.2.A2 · QM.2.C20 |
| 1:tree-leaves-fruits | QM.2.A1 · QM.2.C7 |
| 1:tree-parts | QM.2.A1 |
| 1:mushrooms-look-never-taste | QM.2.C1 · EMC.CP.2.5 |
| 1:terrarium-living-nonliving | QM.2.C1 · QM.2.C10 |
| 1:animal-products | QM.2.C1 · QM.2.C16 |
| 1:weather-through-the-seasons | HG.CP.H1.3 · QM.1.C2 |
| 1:materials-recycling | QM.3.C1 · QM.1.C4 · QM.2.C10 |
| 1:spring-flowers | QM.2.A1 |
| 1:sow-and-plant | QM.2.C2 · QM.3.C2 |
| 1:seedlings-and-parent | QM.2.C2 |
| 1:healthy-lunchbox | QM.2.C15 · QM.2.C18 |
| 1:common-food-allergies | QM.2.A2 · EMC.CP.2.5 |
| 1:animal-parents | QM.2.C2 · QM.2.C6 |
| 1:pet-care | QM.2.C10 · EMC.CP.2.6 |
| 1:dog-cat-body-language | EMC.CP.2.5 · QM.2.A1 |
| 1:caring-for-places | EMC.CP.2.6 · QM.2.C10 |
| 1:animal-tracks | QM.2.C4 · QM.2.C7 |
| 1:migrating-birds | QM.2.C6 |
| 1:winter-birds | QM.2.C7 · QM.2.C10 |
| 1:five-senses | QM.2.A1 |
| 1:map-key | QM.3.A3 |
| 2:thermometer-celsius | QM.1.C1 |
| 2:describe-materials | QM.1.C4 |
| 2:save-water-energy | QM.3.C1 · EMC.CP.2.6 |
| 2:small-animals-in-the-grass | QM.2.C7 |
| 2:body-parts-food-water-air | QM.2.C4 · QM.2.A1 |
| 2:be-a-pollinator | QM.2.C6 |
| 2:ice-melt-fastest | QM.1.A1 · QM.1.C5 |
| 2:melt-freeze-back | QM.1.A1 · QM.1.C5 |
| 2:changes-cannot-undo | QM.1.C5 |
| 2:dissolving | QM.1.C3 · QM.1.C4 |
| 2:air-takes-space | QM.1.C7 · QM.1.C3 |
| 2:clean-air | QM.1.C7 · QM.2.A2 |
| 2:plants-light-water | QM.2.C5 · QM.2.C2 |
| 2:meadow-plants | QM.2.A1 · QM.2.C7 |
| 2:best-material | QM.3.A1 · QM.1.C4 |
| 2:tool-safety | QM.3.C2 · QM.3.C9 |
| 2:build-to-plan | QM.3.C3 |
| 2:healthy-habits-why | QM.2.C19 |
| 2:germs-and-vaccines | QM.2.A2 |
| 2:sun-heat-cold | QM.2.A2 · EMC.CE1.2.2 |
| 2:avoid-waste | QM.2.C10 |
| 2:materials | QM.1.C4 · QM.3.C1 |
| 2:evaporation-diary | QM.1.C5 · QM.1.A2 |
| 2:filter-water | QM.1.C3 |
| 2:food-chains | QM.2.C8 · QM.2.C9 |
| 2:seeds-on-the-move | QM.2.C2 · QM.2.C6 |
| 3:electricity-safety | QM.3.C9 · EMC.CE1.2.2 |
| 3:changes-of-state | QM.1.A1 · QM.1.C5 · QM.1.C6 |
| 3:water-cycle | QM.1.C6 |
| 3:save-water | EMC.CE2.2.2 · EMC.CE2.1.3 |
| 3:identify-meadow-plants | QM.2.A1 |
| 3:life-in-a-lake | QM.2.C7 · QM.2.C8 |
| 3:life-by-the-sea | QM.2.C7 |
| 3:forest-food-web | QM.2.C9 · QM.2.C6 |
| 3:camouflage | QM.2.C6 · QM.2.C9 |
| 3:skeleton-muscles | QM.2.C11 |
| 3:measure-pulse | QM.2.C19 |
| 3:your-growing-brain | QM.2.A2 |
| 3:sleep-screens-play | QM.2.C15 · QM.2.C19 · QM.2.C20 |
| 3:read-the-label | QM.2.C18 · QM.2.C17 |
| 3:flower-parts | QM.2.A1 |
| 3:how-a-device-works | QM.3.A1 · QM.3.C6 |
| 3:levers-spin-and-gears | QM.3.A1 |
| 3:paper-profiles | QM.3.C3 · QM.3.A1 |
| 3:program-a-sequence | QM.3.A3 |
| 3:controlled-by-a-program | QM.3.A3 · QM.3.C2 |
| 3:computer-in-out-store | QM.3.C10 · QM.3.A3 |
| 3:media-safety | QM.3.A3 · EMC.CE2.1.3 |
| 3:water-pollution | EMC.CE2.1.3 · QM.2.C6 |
| 3:weigh-food-waste | EMC.CE2.1.1 · QM.2.C16 |
| 3:class-environment-plan | EMC.CE2.1.1 · QM.2.C10 |

## 6. NEEDS: new pages

One row = one worksheet type with easy, core and hard. A row used by several lessons is ONE type with units (sheets): give each lesson its unit with `prefer`. `like` names the nearest engine to start from. The four bands are four batches: a type belongs to the band that uses it first, so four builders never touch the same type.

For every page: French texts written new, children of a French class (Inès, Malo, Léa, Karim, Jeanne, Noé, Awa), one right answer per row, picture and word agree, GS and early CP read by the adult.

### GS (grande section, band K): 11 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-science-1 | K | K:joints-where-i-bend | Où mon corps se plie | Montre l'articulation sur soi, puis relie chaque mot lu par l'adulte au bon point du corps de l'enfant dessiné et colore le point. | Trois articulations : coude, genou, cou ; les points sont déjà placés | Six articulations : cou, épaule, coude, poignet, genou, cheville | Sept articulations avec la hanche ; entourer sur quatre enfants en action l'articulation qui est pliée | Cou, épaule, coude, poignet, hanche, genou, cheville. Enfant debout, en short et en tee-shirt, de face ; aucune étiquette sur le ventre ou les fesses. Les doigts se plient aussi : l'adulte accepte la remarque | K-361 | ou-mon-corps-se-plie | C1.6.1.M5.5 |
| fr-science-2 | K | K:body-in-motion | Le pantin articulé | Découpe les bras, les avant-bras, les cuisses et les jambes, les place sur le corps et les attache avec des attaches parisiennes, puis donne au pantin la même pose que l'enfant de l'image. | Quatre morceaux (deux bras, deux jambes), poses debout et bras levés | Huit morceaux, poses : assis, il court, il salue | Dessiner soi-même deux poses en trois traits, puis les faire prendre au pantin d'un camarade | Mots : coude, genou, épaule, hanche, plié, tendu. Repères ronds de même couleur sur les deux pièces à assembler ; attaches posées avec l'adulte | K-362 | le-pantin-qui-bouge | C1.6.1.M5.6 |
| fr-science-3 | K | K:follow-a-build-sheet | Fiche technique : le moulin à vent | Lit la fiche en images (matériel, étapes), fabrique son moulin en papier et coche chaque étape faite. | Quatre étapes en grandes images, le carré de papier est prédécoupé | Six étapes, le carré et ses traits de coupe sont sur la page | Six étapes dont deux sont échangées : trouver l'erreur avant de fabriquer | Matériel : carré de papier, crayon à papier avec gomme ou baguette, attache parisienne, bouchon ou perle. Les coupes s'arrêtent avant le centre. L'adulte perce le trou. Test : il tourne quand on souffle ou quand on marche | K-749 | le-moulin-a-vent | C1.6.2.M5.4 |
| fr-science-4 | K | K:give-the-steps | Je donne les consignes | Choisit un modèle fait de formes de couleur, le décrit à un camarade derrière un écran, qui le refait ; les deux comparent. | Trois formes à poser l'une sur l'autre | Cinq formes, avec au-dessus, en dessous, à côté de | Inventer son modèle, le dessiner, puis dicter les consignes dans l'ordre à l'adulte | Mots : d'abord, ensuite, enfin ; au-dessus, en dessous, à côté. Formes à découper : carré, disque, triangle, rectangle en quatre couleurs. Le modèle ne doit pas être visible sur la page du constructeur | G1-846 | je-donne-les-consignes | C1.6.2.M5.5 |
| fr-science-5 | K | K:water-liquid-or-solid | L'eau : liquide ou solide ? | Regarde des images d'eau et les range dans deux colonnes : elle coule (liquide), elle est dure et garde sa forme (solide). | Quatre images : verre d'eau, robinet, glaçon, patinoire | Huit images : flaque, rivière, pluie, mer ; glaçon, stalactite de glace, neige, givre | Compléter : que devient le glaçon au soleil, la flaque dans la nuit très froide ? Dessiner la suite | Neige et glace sont de l'eau solide. Pas de nuage ni de vapeur : hors programme en GS. Couleur bleue interdite comme seul indice | K-747 | eau-liquide-ou-glace | C1.6.2.M5.7 |
| fr-science-6 | K | K:what-dissolves | Ce qui se dissout, ce qui ne se dissout pas | Prévoit, mélange une cuillère de chaque produit dans un verre d'eau, remue, puis colle l'image dans la colonne : je ne le vois plus, je le vois encore. | Deux produits : sucre, sable | Quatre produits : sucre, sel, sable, riz | Six produits avec la grenadine et la semoule ; le sucre en morceaux ou en poudre : lequel disparaît le plus vite ? | Se dissolvent : sucre, sel ; se mélange et colore toute l'eau : grenadine. Ne se dissolvent pas : sable, riz, semoule. Règle dite à voix haute : on ne goûte jamais une expérience. Pas de farine : le résultat trompe | K-384 | sucre-sel-sable | C1.6.2.M5.9 |
| fr-science-7 | K | K:air-is-there | L'air est là | Fait trois petites expériences (attraper l'air dans un sac, souffler dans l'eau avec une paille, gonfler et lâcher un ballon) et entoure l'image de ce qui s'est passé. | Le sac : plat ou gonflé ? | Les trois expériences, une image juste sur deux | Prévoir avant de faire, puis dessiner où est l'air dans chaque image | On ne voit pas l'air, on le sent, on voit ce qu'il fait : le sac gonflé résiste, des bulles montent, le ballon file. Paille : souffler, ne pas aspirer ; un sac en papier ou un sac congélation tenu par l'adulte, jamais sur la tête ; ballon gonflé par l'adulte | K-688 | l-air-est-la | C1.6.2.M5.8 |
| fr-science-8 | K | K:see-through-or-not | Transparent ou opaque ? | Place chaque objet devant l'image d'un chat, regarde si on voit encore le chat, et range l'objet : je vois à travers, je ne vois pas à travers. | Quatre objets : vitre, verre d'eau, livre, assiette | Huit objets, avec le film alimentaire, la bouteille en plastique, le carton, la cuillère en bois | Une troisième boîte, je vois mal à travers : papier calque, verre dépoli ; choisir la matière pour la fenêtre d'une cabane et dire pourquoi | Mots : transparent, opaque ; translucide seulement dit par l'adulte. Un objet, une réponse : pas de bouteille colorée, pas de tissu fin | K-898 | transparent-ou-opaque | C1.6.2.M5.2 |
| fr-science-9 | K | K:keeps-water-out | Imperméable ou non ? | Verse trois gouttes d'eau avec une pipette sur cinq matières et note : l'eau passe, l'eau reste dessus ; choisit le manteau de l'ours. | Deux matières : papier essuie-tout, sac plastique | Cinq matières : essuie-tout, coton, plastique, feuille d'aluminium, carton | Le même test pour trouver un toit de cabane, puis un torchon qui essuie bien : la bonne matière change avec le besoin | Imperméables : plastique, feuille d'aluminium, toile cirée. L'eau passe ou s'étale : essuie-tout, coton, carton. Trois gouttes pour chaque matière : on compare de la même façon | K-748 | un-manteau-pour-l-ours | C1.6.2.M5.2 · C1.6.2.M5.1 |
| fr-science-10 | K | K:one-material-sinks-or-floats | Même matière, même résultat | Teste dans l'eau trois objets pleins d'une même matière et colorie le résultat, puis prévoit pour un nouvel objet de cette matière. | Tout en bois : bâton, cube, planchette | Bois et métal, trois objets pleins de chaque | Bois, métal, liège : prévoir pour une clé, un bouchon, une perle de bois, puis vérifier | Flottent : bois ordinaire, liège. Coulent : clé, écrou, cuillère en métal pleine. Objets pleins seulement ; le bateau creux en métal est gardé pour la leçon du bateau. Pas de plastique : certains flottent, d'autres coulent | K-384 | tout-en-bois-tout-en-metal | C1.6.2.M5.3 |
| fr-science-11 | K | K:home-for-minibeasts | Un abri pour les petites bêtes | Choisit les matériaux naturels, suit la fiche en images pour remplir un pot ou une caissette, puis dessine qui s'y installe semaine après semaine. | Un pot de fleurs retourné garni de paille, trois étapes | Une caissette à trois étages : tiges creuses, pommes de pin, écorces | Relier chaque petite bête à l'étage qui lui convient, puis tenir le carnet sur quatre semaines | Perce-oreille : pot garni de paille ; abeille solitaire : tiges creuses, au soleil, à l'abri de la pluie ; coccinelle : pommes de pin et feuilles sèches ; cloporte : écorces et bois au sol, à l'ombre. On regarde sans toucher ; les abeilles solitaires sont très paisibles | K-973 | un-abri-pour-les-petites-betes | C1.6.1.M5.4 · C1.6.2.M5.4 |

### CP (grade 1): 17 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-science-12 | 1 | 1:joints-and-bones | Les articulations et quelques os | Cherche ses os et ses articulations avec les doigts, écrit les noms des articulations sur le schéma et relie quatre os à leur place. | Quatre articulations à relier : cou, coude, genou, cheville | Sept articulations et quatre os : crâne, côtes, colonne vertébrale, fémur | Écrire les mots sans banque ; dire pour chaque os s'il protège ou s'il soutient | Articulations : cou, épaule, coude, poignet, hanche, genou, cheville. Os : crâne (protège le cerveau), côtes (protègent le cœur et les poumons), colonne vertébrale (tient le dos), fémur (os de la cuisse, le plus long du corps). Squelette simple et clair, sans effet effrayant | K-361 | articulations-et-os | QM.2.C11 · ST.CP.S2 |
| fr-science-13 | 1 | 1:bend-or-turn | Plier ou tourner | Fait bouger chaque articulation, dit si elle plie, si elle tourne ou les deux, et vérifie sur une maquette en carton avec une attache parisienne. | Coude et genou : plié ou tendu ? | Cinq mouvements à classer : flexion, extension, rotation | Compléter un tableau de l'articulation et des mouvements possibles, puis expliquer pourquoi un bras dans le plâtre gêne | Coude et genou : flexion et extension. Cou, épaule, hanche : ils tournent et ils plient. Mots : plier (flexion), tendre (extension), tourner (rotation). Ne pas demander le poignet : il plie et la rotation vient de l'avant-bras | K-362 | plier-ou-tourner | QM.2.C11 · ST.CP.S3 |
| fr-science-14 | 1 | 1:daily-rhythm | Le rythme de ma journée | Colorie la bande des vingt-quatre heures selon ce que fait le corps : dormir, bouger, réfléchir, manger, se reposer, puis lit sa bande. | Bande de la journée en huit cases à images | Bande heure par heure, cinq couleurs | Compter les heures de sommeil, puis comparer un jour d'école et un dimanche | De six à douze ans, on dort en général neuf à douze heures par nuit. Repères : une heure d'activité physique par jour au moins. On observe, on ne note pas les familles ; le travail de l'enfant reste à lui | K-886 | le-rythme-de-ma-journee | QM.2.C20 · QM.2.C15 · ST.CP.S4 |
| fr-science-15 | 1 | 1:draw-what-you-observe | Mon dessin d'observation : une petite bête | Observe un cloporte ou un escargot à la loupe, choisit parmi trois dessins le plus fidèle, puis dessine ce qu'il voit et non ce qu'il imagine. | Compléter un dessin commencé | Dessiner l'animal entier, avec trois mots à relier | Dessiner, légender et corriger son dessin après une deuxième observation | Règles : crayon à papier, traits simples, grand dessin, un titre, la date. Escargot : coquille, pied, deux paires de tentacules, les yeux au bout des grands. Cloporte : quatorze pattes, corps en anneaux. L'animal est remis où on l'a trouvé | G2-697 | mon-dessin-d-observation | QM.2.A1 · ST.CP.V2 |
| fr-science-16 | 1 | 1:living-things-on-a-plan | La cour et ses habitants | Relève dans la cour ce qui vit où, puis dessine ou colle l'arbre, l'escargot, la fourmi, l'oiseau à leur place sur le plan ou la maquette. | Plan avec trois repères et quatre images | Plan avec légende à compléter, six êtres vivants | Tracer le plan de sa cour, choisir les symboles et écrire deux phrases : « L'escargot vit sous…, parce que… » | Mots : devant, derrière, sous, à côté de, à l'ombre, humide. Le plan modèle est celui d'une petite cour : école, arbre, mur, haie, bac à fleurs ; une version vide pour sa propre cour | G2-678 | la-cour-et-ses-habitants | QM.2.C10 · HG.CP.G1.4 · ST.CP.V3 |
| fr-science-17 | 1 | 1:feel-nature | Mon carnet de nature | S'assoit cinq minutes en silence dehors, puis dessine et écrit ce qu'il voit, entend, sent, touche et ressent. Trois fiches, une par niveau de classe. | Fiche CP : cinq cases à dessiner, un visage ou un mot pour l'émotion | Fiche CE1 : dessin, mots des sens et deux phrases « J'ai senti…, j'ai aimé… » | Fiche CE2 : un lieu, deux saisons ; croquis, textes courts, ce qui a changé et pourquoi ce lieu compte pour moi | Lieu calme choisi par l'adulte : cour, parc, bois, plage. Aucune réponse fausse ; on ne cueille rien. Mots : calme, frais, rugueux, parfumé, bruissement, chant | G2-697 | assis-dans-la-nature, mon-carnet-de-nature, un-lieu-que-j-aime | QM.2.C10 · ST.CP.V6 · ST.CE1.V9 · ST.CE2.V12 |
| fr-science-18 | 1 | 1:signs-of-life | Les signes de la vie | Cherche pour un chat, un arbre, un vélo et un caillou s'ils naissent, se nourrissent, grandissent, ont des petits, meurent, et conclut. | Deux exemples : chat, vélo ; quatre images oui ou non | Quatre exemples dans un tableau à cinq signes | Trois pièges : la graine sèche, le feu, la voiture télécommandée ; dire quel signe manque | Bouger ne suffit pas : la voiture bouge, elle n'est pas vivante ; l'arbre ne se déplace pas, il est vivant. La graine sèche est vivante au ralenti : elle germe avec de l'eau. Le feu ne naît pas d'un parent et ne grandit pas comme un être vivant. Un arbre se nourrit : eau, sels minéraux, lumière | K-201 | les-signes-de-la-vie | QM.2.A1 · QM.2.C1 · ST.CP.V1 |
| fr-science-19 | 1 | 1:living-nonliving-or-made-by-living | Vivant, non vivant, élaboré par un être vivant | Trie une collection dans trois boîtes et écrit sous chaque boîte la raison du tri. | Six images, deux par boîte | Dix images, trois boîtes, une justification à choisir | Deux objets à discuter : la branche tombée, le pull de laine ; écrire « parce que » | Vivant : escargot, mousse, chêne, champignon. Non vivant : caillou, eau, sable, métal. Élaboré par des êtres vivants : coquille vide, plume tombée, toile d'araignée, miel, feuille morte, nid. Le pull : matière d'origine animale, transformée par les humains | K-214 | trois-boites-pour-trier | QM.2.C1 · ST.CP.V1 |
| fr-science-20 | 1 | 1:temperature-log | Notre relevé de température | Lit le thermomètre à la même heure chaque jour, dans la classe et dehors, écrit le nombre avec °C et compare. | Deux relevés, colorier la colonne jusqu'au nombre | Une semaine de relevés dans un tableau, le plus chaud, le plus froid | Trois lieux le même jour, au soleil, à l'ombre, dans la classe ; expliquer la différence | Thermomètre à liquide gradué de 1 en 1, jamais tenu par le réservoir ; attendre que la colonne ne bouge plus, l'œil à la hauteur du liquide. Repères : classe autour de 19 °C, glace qui fond 0 °C. Nombres de 0 à 30, pas de nombres négatifs au CP | G3-240 | notre-releve-de-temperature | QM.1.C1 · ST.CP.M3 |
| fr-science-21 | 1 | 1:water-in-nature | Eau liquide, eau solide dans la nature | Range des images de la nature : eau liquide, eau solide, puis complète la légende d'un paysage de montagne. | Six images à deux étiquettes | Dix images, puis un paysage avec glacier, torrent, neige, lac | Trouver les deux états dans une même image et dire où il fait assez froid | Liquide : pluie, rosée, rivière, lac, mer, brouillard (petites gouttes). Solide : neige, grêle, givre, glacier, banquise. La banquise est de l'eau de mer gelée, le glacier vient de la neige tassée. Nuages non demandés | K-747 | pluie-neige-glace-riviere | QM.1.A1 · QM.1.C2 · QM.1.C6 · ST.CP.M4 |
| fr-science-22 | 1 | 1:big-is-not-heavy | Gros et léger, petit et lourd | Classe quatre paquets d'après leur taille, les soupèse, note son avis, puis vérifie avec la balance. | Deux objets : ballon de baudruche, boule de pétanque | Quatre objets, deux classements côte à côte | Trois boîtes identiques, contenus différents : prévoir est impossible sans soupeser ; dire pourquoi | Objets : ballon de baudruche, boule de pétanque, rouleau d'essuie-tout, paquet de sucre d'un kilogramme, éponge sèche. Mots : plus lourd que, plus léger que, aussi lourd que. Le volume ne dit pas la masse | G1-669 | gros-et-leger-petit-et-lourd | QM.1.C4 · ST.CP.M1 · ST.CP.M2 |
| fr-science-23 | 1 | 1:balance-heavier-lighter | La balance penche | Lit des dessins de balance de Roberval, écrit plus lourd, plus léger ou la même masse, puis range trois objets. | Une balance, deux objets | Quatre balances, puis trois objets à ranger grâce à deux pesées | Ranger quatre objets avec trois pesées ; dessiner la balance manquante | Le plateau du plus lourd descend ; les plateaux à la même hauteur : même masse. Objets de classe : trousse, gomme, ciseaux, colle, livre. Les pesées donnent un seul ordre possible | G1-669 | la-balance-penche | QM.1.C4 · ST.CP.M1 · ST.CP.M2 |
| fr-science-24 | 1 | 1:technical-object-or-not | Objet technique ou non ? | Trie des objets : fabriqué par les humains pour répondre à un besoin, ou trouvé tel quel dans la nature, et dit à quoi sert l'objet technique. | Six images : parapluie, stylo, vélo ; pomme de pin, caillou, plume | Dix images et le besoin de trois objets | Un bâton ramassé, le même bâton taillé en canne : à partir de quand est-ce un objet technique ? | Objet technique : inventé et fabriqué ou transformé par des êtres humains. Couteau, sac, lampe, brosse à dents, table, chaussure. Non techniques : coquillage, galet, feuille, œuf, branche | K-214 | objet-technique-ou-non | QM.3.C1 · QM.3.A1 · ST.CP.O1 |
| fr-science-25 | 1 | 1:raw-material-to-object | Du matériau brut à l'objet | Relie le matériau brut, l'étape de fabrication et l'objet fini, puis raconte la chaîne avec d'abord, puis, enfin. | Trois paires : bois et cuillère, argile et tuile, laine et pull | Trois chaînes de trois images à ordonner | Quatre chaînes avec le sable et le verre ; une image de trop à barrer | Bois : arbre, planche, cuillère. Argile : terre extraite, façonnée, cuite au four, tuile. Laine : mouton tondu, fil filé, pull tricoté. Sable : chauffé très fort avec d'autres matières, verre soufflé ou moulé. La tonte ne blesse pas le mouton | G1-751 | de-la-laine-au-pull | QM.3.A1 · QM.2.C1 · ST.CP.O1 |
| fr-science-26 | 1 | 1:a-need-an-object | Un besoin, un objet technique | Lit la situation, choisit l'objet technique qui répond au besoin et dit pourquoi les autres ne conviennent pas. | Quatre situations, un objet parmi deux | Six situations rangées par besoin : s'habiller, se déplacer, s'éclairer, communiquer | Une situation, deux objets possibles : comparer et choisir selon la météo ou la distance | Venir à l'école : à pied, à trottinette, à vélo, en car, en fauteuil roulant. S'habiller : bottes et ciré quand il pleut, bonnet quand il gèle, chapeau au soleil. S'éclairer : lampe de poche, lampe de chevet. Un seul choix juste en facile et en moyen | K-748 | un-besoin-un-objet | QM.3.C2 · QM.3.A1 · ST.CP.O2 |
| fr-science-27 | 1 | 1:where-food-comes-from | D'où vient cet aliment ? | Classe des aliments selon leur origine : animale, végétale, minérale, puis repère les aliments transformés. | Six aliments, deux origines | Dix aliments, trois origines | Aliment brut ou transformé : lait et fromage, blé et farine, pomme et compote ; origine des ingrédients d'une crêpe | Animale : lait, œuf, poisson, viande, miel, beurre. Végétale : pomme, carotte, farine, huile, sucre, lentilles. Minérale : sel, eau. Le pain est transformé : farine (végétale), eau, sel, levure. Aucun aliment n'est dit bon ou mauvais ; les régimes des familles sont respectés | K-202 | animal-vegetal-mineral | QM.2.C16 · QM.2.C1 · ST.CP.S1 |
| fr-science-28 | 1 | 1:before-and-after-people | Avant, après : ce que les humains ont changé | Compare deux dessins du même lieu, entoure les changements et dit pour qui le lieu a changé. | Trois changements à entourer | Cinq changements et une question : qui vivait là, qui y vit maintenant ? | Deux exemples de sens différent : une route neuve, une mare creusée ; écrire un effet pour les humains, un pour les animaux | Lieux : un pré devenu parking, une haie arrachée puis replantée, une cour goudronnée devenue cour avec arbres. Constater sans accuser | G1-658 | ce-que-les-humains-changent | QM.2.C10 · QM.2.C6 · ST.CP.V4 |

### CE1 (grade 2): 23 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-science-29 | 2 | 2:measure-my-growth | Je mesure, je compare | Mesure sa taille, son pied et sa main deux fois dans l'année, écrit les mesures et calcule de combien il a grandi. | Mesurer sa main et son pied avec une règle | Trois mesures en septembre, trois en mai, la différence | Lire la courbe de croissance d'un enfant inventé et répondre à quatre questions | Taille en mètre et centimètres, pied en centimètres. Un enfant de cet âge prend en général cinq à sept centimètres par an, mais chacun grandit à son rythme. Les mesures restent personnelles ; pas de masse, aucun classement des élèves | G2-228 | ma-taille-mon-pied-ma-main | QM.2.C12 · QM.2.C13 · ST.CE1.S3 |
| fr-science-30 | 2 | 2:shoe-sizes-of-the-class | Les pointures de la classe | Relève les pointures sans noms, complète le graphique et répond aux questions. | Graphique fait, trois lectures | Tableau de douze pointures à mettre en graphique | Comparer un CP et un CE1 : ce qui change, ce qui se ressemble ; écrire une phrase qui respecte chacun | Pointures françaises de 28 à 36, surtout 30 à 33 au CE1. Deux enfants du même âge peuvent avoir trois pointures d'écart. Données inventées pour la page, données réelles sans prénom | G1-143 | les-pointures-de-la-classe | QM.2.C13 · ST.CE1.S4 |
| fr-science-31 | 2 | 2:milk-teeth-and-adult-teeth | Dents de lait, dents définitives | Compte les dents sur deux schémas, colorie celles qui sont tombées et complète la suite : elle bouge, elle tombe, la nouvelle pousse. | Compter vingt dents de lait | Deux schémas : incisives, canines, molaires, avec le rôle de chacune | Lire un tableau d'âges et dire quelles dents changent à sept ans | Vingt dents de lait : 8 incisives, 4 canines, 8 molaires. Trente-deux dents définitives chez l'adulte avec les dents de sagesse. Vers six ans tombent les premières incisives et poussent les premières grosses molaires. Couper : incisives ; déchirer : canines ; écraser : molaires et prémolaires. Chacun à son rythme | G1-752 | dents-de-lait-dents-definitives | QM.2.C14 · ST.CE1.S5 |
| fr-science-32 | 2 | 2:inside-a-tooth | À l'intérieur d'une dent | Légende la coupe d'une dent et relie chaque partie à son rôle. | Couronne et racine | Couronne, racine, émail, pulpe | Avec ivoire et gencive ; suivre une carie en trois images et dire quand elle fait mal | Couronne : partie visible. Racine : dans l'os, sous la gencive. Émail : couche très dure qui protège. Pulpe : au centre, avec les nerfs et les vaisseaux, sensible. Ivoire ou dentine : sous l'émail. Le dentiste soigne ; aucune image qui fait peur | G3-215 | a-l-interieur-d-une-dent | QM.2.C14 · ST.CE1.S5 |
| fr-science-33 | 2 | 2:who-lives-here-each-season | Notre relevé des saisons | Note quatre fois dans l'année les espèces vues dans le même coin, avec une croix par espèce, puis compare les colonnes. | Deux saisons, six espèces en images | Quatre saisons, dix espèces et trois questions | Expliquer deux changements : l'arbre sans feuilles, l'hirondelle absente ; prévoir le relevé suivant | Toute l'année : moineau, merle, pie. D'avril à septembre : hirondelle, papillon, abeille. Hiver : bourgeons fermés, plus d'oiseaux à la mangeoire. Escargot : sort quand il fait doux et humide. Au printemps : primevère, pissenlit. Les espèces changent selon la région : lignes vides | G3-227 | notre-releve-des-saisons | QM.2.C7 · QM.2.C10 · ST.CE1.V5 |
| fr-science-34 | 2 | 2:woodlouse-choice | Sec ou humide ? Le choix du cloporte | Pose dix cloportes au milieu d'une boîte, un côté sec, un côté humide, compte après dix minutes et conclut. | Compter les cloportes sur le dessin du résultat | Prévoir, compter, compléter la phrase de conclusion | Refaire avec clair et sombre : un seul changement à la fois ; expliquer pourquoi on les trouve sous les pierres | Le cloporte est un petit crustacé terrestre, il a quatorze pattes et respire par des branchies : il lui faut de l'humidité, il évite la lumière. On ne change qu'une chose à la fois. Animaux manipulés doucement et relâchés | G2-682 | sec-ou-humide | QM.2.C6 · ST.CE1.V6 |
| fr-science-35 | 2 | 2:animal-senses | Les sens des animaux | Relie l'organe au sens et à ce que l'animal perçoit, puis choisit le sens qui sert dans chaque scène. | Cinq organes, cinq sens | Six animaux et leur sens très utile | Lire quatre petits textes et déduire l'organe ; comparer avec le mien | Chouette : ouïe et grands yeux. Chien : odorat bien plus fin que le nôtre. Chat : moustaches (vibrisses) pour le toucher. Papillon : antennes pour l'odorat. Serpent : la langue porte les odeurs. Escargot : tentacules, il voit mal. Une seule réponse par scène | G1-361 | les-sens-des-animaux | QM.2.A1 · ST.CE1.V4 |
| fr-science-36 | 2 | 2:relations-between-living-things | Manger, s'abriter, se protéger, voyager | Range des paires d'êtres vivants selon ce que l'un trouve chez l'autre : nourriture, abri, protection, transport. | Quatre paires, deux sortes de relations | Huit paires, quatre sortes | Un chêne : écrire autour de lui cinq relations avec une flèche légendée | Nourriture : chenille et feuille, chouette et mulot. Abri : écureuil et arbre creux, lierre et merle. Protection : fourmis et pucerons (les fourmis les défendent et boivent leur miellat). Transport : bardane accrochée au renard, gland caché par le geai | G2-601 | manger-s-abriter-se-proteger-voyager | QM.2.C6 · QM.2.C8 · ST.CE1.V7 |
| fr-science-37 | 2 | 2:freeze-and-weigh | L'eau qui gèle : même masse, plus de place | Prévoit, pèse un flacon d'eau fermé avant et après la nuit au congélateur, repère le niveau par un trait et conclut. | Lire deux balances : même nombre | Prévision, mesure, conclusion : masse et volume | Expliquer la bouteille pleine qui se fend et le glaçon qui dépasse du bac | La masse reste la même (essuyer le givre avant de peser). Le volume grandit d'environ un dixième. Flacon en plastique souple rempli aux trois quarts, jamais une bouteille en verre. Exemple de mesures : 150 g avant, 150 g après | G2-595 | meme-masse-plus-de-place | QM.1.C1 · ST.CE1.M4 · ST.CE1.M5 |
| fr-science-38 | 2 | 2:pour-and-squeeze-air | Transvaser l'air, le comprimer | Fait passer l'air d'un gobelet à l'autre sous l'eau, dessine les bulles, puis pousse le piston d'une seringue bouchée. | Où est l'air ? Colorier les bulles et le haut du gobelet | Ranger quatre images de l'expérience et compléter la conclusion | La seringue avec de l'air, avec de l'eau : lequel se laisse comprimer ? Expliquer | Les bulles montent, l'eau descend dans le gobelet du haut : l'air prend la place. L'air se comprime, l'eau presque pas. Seringue sans aiguille. L'air est de la matière, invisible et bien là | G2-682 | transvaser-l-air | QM.1.C7 · QM.1.C3 · ST.CE1.M6 |
| fr-science-39 | 2 | 2:wind-is-moving-air | Je fabrique une girouette | Suit le plan, monte la girouette, la teste dehors et note d'où vient le vent pendant quatre jours. | Montage en quatre images, la flèche tourne-t-elle ? | Montage et relevé avec les quatre points cardinaux | Comparer deux girouettes : pourquoi l'arrière doit être plus grand que la pointe | Le vent est un déplacement d'air. La flèche pointe vers l'endroit d'où vient le vent : vent du nord, il vient du nord. Matériel : paille, carton, épingle à tête posée par l'adulte, crayon à gomme, pot de pâte à modeler. Boussole pour placer le nord | G3-240 | la-girouette | QM.1.C7 · QM.3.C3 · ST.CE1.M6 |
| fr-science-40 | 2 | 2:with-or-without-electricity | Avec ou sans électricité | Compare deux objets pour le même besoin, l'un électrique, l'autre non, et dit ce que l'électricité apporte. | Trier huit objets | Quatre paires : fouet et batteur, balai et aspirateur, bougie et lampe, vélo et vélo à assistance électrique | Écrire un avantage et un inconvénient ; imaginer une matinée sans courant | Avantages : plus rapide, moins d'effort, lumière sans flamme. Limites : il faut du courant ou une pile, il faut recharger, cela consomme. Bougie : seulement avec un adulte | K-975 | avec-ou-sans-electricite | QM.3.C1 · QM.3.A1 · ST.CE1.O2 |
| fr-science-41 | 2 | 2:battery-or-socket | Pile, batterie ou prise ? | Classe les appareils selon ce qui leur donne le courant et colorie le signal de danger pour la prise. | Pile ou prise, six objets | Pile, batterie, prise, neuf objets | Expliquer pourquoi on fait les expériences avec des piles et jamais avec la prise ; où rapporter les piles usées | Prise du secteur : 230 volts, mortelle, jamais d'expérience. Piles rondes ou plates 4,5 volts en classe. Pile : télécommande, lampe de poche. Batterie : tablette, vélo électrique. Prise : réfrigérateur, lave-linge, four. Piles usées : bac de collecte des magasins ; les petites piles boutons sont dangereuses si on les avale | K-975 | pile-ou-prise | QM.3.C5 · QM.3.C9 · ST.CE1.O2 |
| fr-science-42 | 2 | 2:close-the-circuit | L'ampoule s'allume-t-elle ? | Prévoit pour chaque montage si l'ampoule s'allume, vérifie avec le matériel, puis colorie le circuit fermé. | Pile plate et ampoule : trois montages | Six montages avec fils et interrupteur : ouvert ou fermé | Trouver la panne dans quatre circuits et la réparer d'un trait | Une boucle fermée va d'une borne de la pile à l'autre en passant par l'ampoule : culot et plot. Pile plate 4,5 V, deux lames. Mots : générateur (pile), interrupteur, récepteur (ampoule), fermé, ouvert. Ne jamais relier directement les deux lames par un fil. Aucun montage dessiné ne montre une prise | G3-723 | l-ampoule-s-allume-t-elle | QM.3.A2 · QM.3.C6 · QM.3.C8 · ST.CE1.M7 |
| fr-science-43 | 2 | 2:conductor-or-insulator | Conducteur ou isolant ? | Glisse chaque objet dans le circuit test, note si l'ampoule s'allume, puis écrit la règle. | Quatre objets : clé, gomme, cuillère en métal, règle en bois | Huit objets, prévision et résultat | Un objet fait de deux matières : ciseaux, crayon à papier ; expliquer pourquoi le fil est entouré de plastique | Conducteurs : fer, acier, cuivre, aluminium, la mine de graphite. Isolants : bois sec, plastique, verre, caoutchouc, papier, laine. L'eau du robinet et le corps laissent passer le courant : mains sèches, jamais d'appareil branché près de l'eau | G3-723, K-897 | conducteur-ou-isolant | QM.3.C4 · QM.3.C7 · ST.CE1.M8 |
| fr-science-44 | 2 | 2:light-up-a-model | Le lampadaire de la maquette | Choisit les composants, suit le schéma, éclaire la rue de la maquette et vérifie le cahier des charges. | Relier chaque composant à son rôle | Schéma à compléter, puis montage en cinq étapes | Ajouter un interrupteur placé loin du lampadaire et dessiner le trajet des fils | Pile plate, ampoule et support, deux ou trois fils à pinces, interrupteur, paille ou tube de carton, socle. Vérifier : il s'allume, il s'éteint, il tient debout. Fonction de chacun : fournir, commander, éclairer, relier | G2-702 | le-lampadaire-de-la-maquette | QM.3.A2 · QM.3.C3 · ST.CE1.O3 |
| fr-science-45 | 2 | 1:draw-what-you-observe | Ma plantule, un dessin légendé | Observe une plantule de haricot à la loupe, la dessine au crayon et écrit les légendes avec des traits à la règle. | Légender un dessin fait : racine, tige, feuille | Dessiner et légender, titre et date | Dessiner à cinq jours d'intervalle et noter ce qui a changé | Racine, tige, feuilles, cotylédons (les deux moitiés du haricot). La racine sort la première et va vers le bas. Règles : traits de légende horizontaux, qui ne se croisent pas, sans flèche | G3-392 | ma-plantule-legendee | QM.2.A1 · QM.2.C2 · ST.CE1.V2 |
| fr-science-46 | 2 | 2:parts-of-an-object | Le casque, le manteau : chaque partie a son rôle | Repère les parties d'un objet, note leur forme, leur matière et leur rôle. | Le manteau : quatre parties à relier à leur rôle | Le casque de vélo : partie, matière, rôle dans un tableau | Changer une partie : que se passe-t-il ? Inventer une amélioration | Manteau : capuche, fermeture à glissière, doublure chaude, tissu imperméable, bande réfléchissante. Casque : coque en plastique, mousse qui absorbe le choc, sangle, aérations. Un casque qui a reçu un choc se remplace | G2-585 | le-casque-et-le-manteau | QM.3.C1 · QM.3.A1 · ST.CE1.O1 |
| fr-science-47 | 2 | 2:robot-step-by-step | Avance, pivote : je programme le robot | Lit un programme et trace le trajet, puis écrit le programme qui mène le robot à la case voulue. | Avancer seulement, puis un virage | Avancer, pivoter à droite, pivoter à gauche, six pas au plus | Éviter un obstacle avec le moins d'instructions ; corriger le programme d'un camarade | Pivoter : le robot tourne sur place d'un quart de tour, il ne change pas de case. Flèches : avancer d'une case, pivoter à droite, pivoter à gauche. Robot dessiné neutre, aucune marque ; page utilisable sans robot, avec un jeton | G2-505 | avance-pivote | QM.3.A3 · ST.CE1.O4 |
| fr-science-48 | 2 | 2:what-food-gives-us | Ce que les aliments apportent | Range les familles d'aliments selon ce qu'elles apportent surtout et explique pourquoi on varie. | Quatre aliments, quatre apports | Huit aliments, quatre apports : énergie, eau, minéraux, matière pour grandir | Trouver dans un repas ce qui manque ; expliquer pourquoi l'eau est la seule boisson indispensable | Surtout énergie : pain, pâtes, riz, huile. Eau : eau, fruits, légumes. Minéraux comme le calcium : lait, fromage, yaourt. Matière pour construire le corps : viande, poisson, œufs, lentilles. Un aliment apporte plusieurs choses : on dit surtout. Aucun aliment n'est interdit | G1-207 | ce-que-les-aliments-apportent | QM.2.C17 · QM.2.C16 · ST.CE1.S1 |
| fr-science-49 | 2 | 2:balanced-menu | Le menu de la cantine | Lit les menus d'une semaine, colorie les familles présentes et propose un changement. | Un repas : quelles familles vois-tu ? | Quatre repas dans un tableau de familles | Composer deux repas pour équilibrer la semaine, avec un repas végétarien | L'équilibre se fait sur la journée et sur la semaine, pas sur un seul plat. Des légumes ou des fruits à chaque repas, des féculents, une source de protéines, un produit laitier. À l'école, un menu végétarien au moins une fois par semaine. Aucune remarque sur le corps ou l'assiette d'un camarade | G3-866 | le-menu-de-la-cantine | QM.2.C18 · QM.2.C15 · ST.CE1.S2 |
| fr-science-50 | 2 | 2:my-attention | Mon attention | Fait un petit jeu d'attention au calme, puis avec du bruit, compare les résultats et choisit deux aides. | Barrer une forme parmi d'autres, au calme | Deux essais de deux minutes, comparer les nombres | Repérer pendant une matinée ce qui attire l'attention ; écrire son plan : je range, je regarde, je respire | L'attention choisit : on ne peut pas bien faire deux tâches difficiles à la fois. Distracteurs : bruit, écran, faim, fatigue. Aides : ranger la table, regarder celui qui parle, une pause, bien dormir. L'attention s'entraîne ; certains enfants ont besoin de plus d'aide | G2-744 | garder-mon-attention | QM.2.A2 · ST.CE1.S7 |
| fr-science-51 | 2 | 2:our-class-acts-for-nature | Notre action pour la nature | Choisit avec la classe une action, écrit qui fait quoi et quand, puis suit les effets sur deux mois. | Choisir entre trois actions en images et dire pour qui | Plan d'action en cinq cases : but, matériel, étapes, équipe, suivi | Tableau de suivi et lettre courte pour demander l'accord de la mairie | Nichoir à mésanges : posé avant mars, trou de 28 à 32 mm, à deux mètres au moins, hors du plein soleil, nettoyé en automne. Haie de noisetier, aubépine, sureau. Coin de fleurs : semer au printemps, faucher tard. L'école appartient à la commune : on demande l'accord | G3-228 | notre-action-pour-la-nature | QM.2.C10 · QM.2.C6 · ST.CE1.V8 · ST.CE1.V10 |

### CE2 (grade 3): 21 pages

| id | grade | point | title | what the child does | easy | core | hard | words and facts | like | lessons | line |
|---|---|---|---|---|---|---|---|---|---|---|---|
| fr-science-52 | 3 | 3:solid-or-liquid | Solide ou liquide ? | Verse, touche, incline chaque matière et décide avec deux critères : garde-t-elle sa forme, prend-elle la forme du récipient ? | Six matières faciles à classer | Huit matières et la règle à compléter | Les pièges : sable, farine, miel, dentifrice ; regarder un seul grain à la loupe et argumenter | Solides : bois, glaçon, pièce, pierre. Liquides : eau, lait, huile, miel (il coule lentement). Sable, sel, farine : beaucoup de petits solides, chaque grain garde sa forme ; un tas ne fait pas une surface plate tout seul. Dentifrice et gel : cas discutés à l'oral, hors du corrigé | G2-691 | solide-ou-liquide | QM.1.C4 · QM.1.A1 · ST.CE2.M5 |
| fr-science-53 | 3 | 3:level-water | La surface de l'eau au repos | Dessine le niveau de l'eau dans des bouteilles droites, penchées, couchées, puis vérifie avec une vraie bouteille. | Choisir le bon dessin parmi trois | Tracer le niveau dans six bouteilles | Trouver l'erreur dans quatre dessins et fabriquer un niveau pour vérifier une étagère | Au repos, la surface d'un liquide est plane et horizontale, quelle que soit la forme du récipient. Ligne d'horizon et table dessinées comme repère. Eau colorée, bouteille bien fermée | G2-691 | la-surface-de-l-eau | QM.1.C4 · QM.1.C3 · ST.CE2.M5 |
| fr-science-54 | 3 | 3:living-thing-id-card | La fiche d'identité d'un être vivant | Cherche dans un petit texte et une image, puis complète la fiche : nom, taille, milieu, nourriture, reproduction, signe particulier. | Fiche du hérisson, quatre rubriques | Fiche du chêne ou du hérisson, sept rubriques | Faire la fiche d'une espèce vue près de l'école et citer sa source | Hérisson : 20 à 30 cm, piquants, jardins et haies, insectes, vers et limaces, actif la nuit, hiberne ; ne jamais lui donner de lait. Chêne pédonculé : jusqu'à 30 ou 40 m, feuilles à lobes arrondis, glands portés par un long pédoncule. Le hérisson est un animal protégé | G2-318 | la-fiche-d-identite | QM.2.A1 · QM.2.C7 · ST.CE2.V1 |
| fr-science-55 | 3 | 3:sort-by-what-they-have | Qui a quoi ? | Coche ce que possède chaque animal, puis place les animaux dans des boîtes emboîtées : ceux qui ont des yeux et une bouche, un squelette intérieur, des poils ou des plumes. | Quatre animaux, trois attributs | Sept animaux, cinq attributs, trois boîtes | Placer deux animaux de plus et expliquer : la chauve-souris, l'araignée | Attributs : squelette intérieur avec os, plumes, poils et mamelles, six pattes, huit pattes, coquille. Mésange, chat, chauve-souris (poils : mammifère), truite, abeille (six pattes), araignée (huit pattes), escargot. On range d'après ce que les animaux ont, jamais d'après ce qu'ils n'ont pas ou ce qu'ils font | G1-201 | qui-a-quoi | QM.2.A1 · QM.2.C1 · ST.CE2.V1 |
| fr-science-56 | 3 | 3:life-in-the-soil | Le sol est vivant | Trie la petite faune d'une poignée de litière, compte les pattes, suit une clé simple et note le rôle du ver de terre. | Quatre animaux et le nombre de pattes | Clé à quatre questions, sept animaux | Lire l'expérience du bocal à vers de terre et expliquer le mélange des couches | Zéro patte : ver de terre, limace. Six pattes : fourmi, coléoptère, collembole. Huit : araignée. Quatorze : cloporte. Davantage : lithobie (une paire par anneau), iule (deux paires). Champignons : filaments blancs. Le ver de terre creuse des galeries, aère et mélange le sol | G2-743 | le-sol-est-vivant | QM.2.C7 · QM.2.C8 · ST.CE2.V9 |
| fr-science-57 | 3 | 3:what-becomes-of-a-dead-leaf | Que devient la feuille morte ? | Range les étapes d'une feuille tombée jusqu'à l'humus et relie chaque étape aux êtres vivants qui y travaillent. | Quatre images à ordonner | Cinq étapes et leurs acteurs | Le tableau de l'expérience : feuille, plastique, épluchure enterrés six mois ; conclure | Feuille entière, percée, dentelle, miettes, humus. Acteurs : cloportes, iules, vers de terre, champignons, microbes. L'humus nourrit la plante : elle y puise des sels minéraux. Le plastique ne se décompose pas ainsi. Feuilles de tilleul : quelques mois ; de chêne : plus longtemps | G2-366 | que-devient-la-feuille-morte | QM.2.C8 · QM.2.C6 · ST.CE2.V9 |
| fr-science-58 | 3 | 3:organs-that-move-animals | Aile, patte, nageoire | Relie l'organe au déplacement et au milieu, puis range des animaux dans un tableau à double entrée. | Marcher, voler, nager : six animaux | Sauter, ramper en plus : dix animaux | Deux façons de se déplacer pour un même animal : canard, grenouille ; décrire l'appui et la poussée | Patte : marche, course, saut (grenouille, lapin, sauterelle : longues pattes arrière). Aile : vol (hirondelle, chauve-souris, papillon). Nageoire : nage (truite) ; la queue pousse. Ramper sans patte : couleuvre, ver, escargot (pied). Palmes : canard, grenouille | G2-380 | aile-patte-nageoire | QM.2.A1 · QM.2.C6 · ST.CE2.V5 |
| fr-science-59 | 3 | 3:shape-fits-the-place | Des formes qui se ressemblent | Compare des paires d'animaux d'un même milieu, colorie la partie semblable et complète la phrase : dans l'eau, un corps… | Deux paires : truite et dauphin, mésange et chauve-souris | Quatre paires et la phrase de conclusion | Prévoir la forme d'un animal imaginaire d'après son milieu et la justifier | Eau : corps allongé, lisse, nageoires (truite, dauphin, requin). Air : grandes ailes, corps léger (oiseau, chauve-souris). Sous la terre : pattes avant larges (taupe, courtilière). Le dauphin est un mammifère : mêmes formes ne veut pas dire même famille | G2-380 | des-formes-qui-se-ressemblent | QM.2.C6 · ST.CE2.V6 |
| fr-science-60 | 3 | 3:model-of-an-arm | Le bras articulé : biceps et triceps | Construit le bras en carton avec deux ficelles ou élastiques, observe lequel se raccourcit et complète le schéma. | Montage guidé, colorier le muscle qui travaille | Deux schémas : flexion, extension, à légender | Expliquer pourquoi il faut deux muscles et ce que font les tendons | Flexion : le biceps se contracte, le triceps se relâche. Extension : l'inverse. Un muscle tire, il ne pousse jamais. Tendon : relie le muscle à l'os. Os : humérus ; radius et cubitus (ulna). Carton, attache parisienne, ficelle rouge et ficelle bleue | G3-215 | le-bras-articule | QM.2.C11 · QM.3.C3 · ST.CE2.S1 |
| fr-science-61 | 3 | 3:breaths-per-minute | Inspirer, expirer | Compte ses respirations pendant une minute au repos et après trente sautillements, complète le tableau et le graphique. | Schéma : l'air entre, l'air sort | Deux mesures, deux barres | Mettre en parallèle respiration et pouls sur trois moments : repos, effort, après deux minutes | Repos : environ 18 à 25 respirations par minute à huit ans, souvent plus après l'effort. Trajet : nez ou bouche, trachée, poumons. À l'inspiration, la poitrine se gonfle. Les muscles ont besoin de plus de dioxygène et de nourriture. Un élève asthmatique ou fatigué mesure pour l'équipe | G3-216 | inspirer-expirer | QM.2.C19 · QM.1.C7 · ST.CE2.S3 |
| fr-science-62 | 3 | 3:ways-to-learn-well | Mes méthodes pour apprendre | Essaie deux façons d'apprendre dix mots, compare les résultats le lendemain et prépare son plan de révision. | Relier quatre conseils à une image | L'expérience : relire ou se tester ; compter les mots retenus | Étaler les révisions sur une semaine et expliquer pourquoi à un camarade de CE1 | Ce qui aide : se tester sans regarder, revenir plusieurs jours de suite, dormir, expliquer à quelqu'un, faire une seule chose à la fois. Se tromper fait partie de l'apprentissage. Le cerveau change quand on s'entraîne. Idée fausse à éviter : « visuel ou auditif » | G3-873 | mes-methodes-pour-apprendre | QM.2.A2 · ST.CE2.S5 |
| fr-science-63 | 3 | 3:same-volume-new-shape | Même volume, autre forme | Prévoit, transvase la même eau dans trois récipients, lit le verre gradué et range des contenances. | Entourer : autant, plus, moins | Lire trois verres gradués en centilitres et conclure | Ranger cinq récipients avec un verre comme unité, puis en litres et demi-litres | Le liquide change de forme, pas de volume. 1 L = 100 cL ; demi-litre = 50 cL. Lire l'œil à la hauteur du liquide. Un verre haut et étroit trompe l'œil. Récipients : saladier, bouteille, carafe, pichet, gourde | G3-949 | meme-volume-autre-forme | QM.1.C4 · QM.1.C1 · ST.CE2.M2 · ST.CE2.M3 · ST.CE2.M5 |
| fr-science-64 | 3 | 3:build-an-hourglass | Fabriquer un sablier | Construit un sablier avec deux bouteilles, mesure sa durée trois fois, puis change une seule chose. | Montage en images et une mesure | Trois mesures et un essai avec plus de sable | Choisir le réglage pour obtenir une minute ; rédiger la règle | Plus de sable : plus long. Trou plus grand : plus court. Sable fin et sec, tamisé. Trou percé par l'adulte dans les bouchons vissés dos à dos. Exemple : trou de 4 mm ; mesurer avec un chronomètre, valeurs à relever en classe | G2-702 | fabriquer-un-sablier | QM.3.C3 · ST.CE2.M4 |
| fr-science-65 | 3 | 3:from-seed-to-fruit | De la graine au fruit | Ordonne les étapes de la vie d'une plante à fleurs sur la frise et relie la fleur, la pollinisation, le fruit et la graine. | Cinq images à ordonner | Huit étapes avec leur nom | Une seule fleur suivie jusqu'au fruit : dire ce que devient le pistil, ce que deviennent les pétales | Graine, germination, croissance, floraison, pollinisation, formation du fruit, graines, dispersion. Le pistil devient le fruit, les ovules deviennent les graines, les pétales tombent. Exemple : pois ou cerisier. Pollen porté par l'abeille ou par le vent | G3-392 | de-la-graine-au-fruit | QM.2.C2 · QM.2.C3 · ST.CE2.V2 |
| fr-science-66 | 3 | 3:graph-a-growing-plant | Mesurer la croissance d'un haricot | Mesure sa plante chaque semaine, note dans un tableau, place les points et les relie, puis lit le graphique. | Bandes de papier collées côte à côte | Tableau de six mesures et graphique | Comparer deux plantes, l'une à la lumière, l'autre près d'un mur ; dire quand elle a le plus grandi | Mesurer du sol au bourgeon du haut, le même jour. Exemple : 0, 3, 9, 16, 24, 30 cm. Une plante sans lumière est longue, pâle et faible : grande ne veut pas dire en bonne santé | G3-333 | mesurer-la-croissance | QM.2.C2 · ST.CE2.V3 |
| fr-science-67 | 3 | 3:moult-or-steady-growth | Grandir avec ou sans mue | Compare deux graphiques de croissance, l'un en pente, l'autre en escalier, et relie des animaux au bon graphique. | Deux animaux : chat, criquet | Six animaux, deux colonnes | Lire l'escalier : combien de mues ? Expliquer pourquoi l'animal grandit d'un coup | Continue : chat, enfant, escargot (sa coquille grandit avec lui). Par mues : criquet, chenille, cloporte, araignée, crabe. La carapace ne grandit pas : l'animal en sort, la nouvelle est souple puis durcit. Le serpent change de peau et grandit pourtant de façon continue : exemple tenu à l'écart | G3-393 | avec-ou-sans-mue | QM.2.C2 · QM.2.C3 · ST.CE2.V4 |
| fr-science-68 | 3 | 3:take-apart-put-together | Démonter, remonter | Démonte un stylo à bille ou une pince à linge, range les pièces dans l'ordre, les nomme avec leur rôle et remonte l'objet. | La pince à linge : trois pièces | Le stylo à quatre parties : pièce, matière, rôle | Dessiner la vue éclatée et écrire la notice de remontage | Pince à linge : deux branches et un ressort. Stylo : corps, capuchon ou bouton-poussoir, recharge, ressort, pointe avec bille. On démonte des objets sans prise ni pile. Compter les pièces avant de remonter | G3-428 | le-stylo-et-la-pince-a-linge | QM.3.A1 · QM.3.C3 · ST.CE2.O4 · ST.CE2.O5 |
| fr-science-69 | 3 | 3:one-need-many-objects | Un besoin, plusieurs objets | Compare les objets qui répondent au même besoin et choisit le plus adapté à chaque situation. | Trois lampes, trois situations | Tableau : objet, énergie, avantage, situation | Rédiger un petit cahier des charges pour une corde à sauter et choisir parmi trois | S'éclairer : lampe frontale, lampe de bureau, veilleuse, bougie. Corde à sauter : longueur réglable, poignées, matière. Mesurer le temps : sablier, montre, minuteur. Un seul choix juste par situation, prouvé par la phrase | G2-585 | un-besoin-plusieurs-objets | QM.3.C1 · QM.3.A1 · ST.CE2.O6 |
| fr-science-70 | 3 | 3:type-correct-save | Saisir, corriger, enregistrer | Repère les touches, saisit trois phrases, corrige, met le titre en gras et enregistre avec un nom clair. | Relier six touches à leur effet | Recopier un texte avec majuscules, accents et ponctuation, puis cocher la liste | Mettre en forme une affiche : titre, couleur, image, alignement ; expliquer les choix | Touches : majuscule, entrée, espace, retour arrière, flèches, accents é è à ç du clavier français AZERTY. Espace avant : ; ? ! et aucun avant la virgule ou le point. La page sert aussi sans ordinateur : clavier à relier | G2-377 | saisir-corriger-enregistrer | QM.3.C11 · QM.3.A3 · ST.CE2.O2 |
| fr-science-71 | 3 | 3:search-with-key-words | Chercher avec des mots-clés | Transforme une question en mots-clés, choisit le résultat utile et vérifie qui écrit et quand. | Entourer les deux mots utiles d'une question | Trois questions, puis une page de résultats inventée à lire | Comparer deux sources qui ne disent pas la même chose et dire laquelle croire, pourquoi | Exemple : « Que mange le hérisson la nuit ? » devient : hérisson nourriture. Repérer : annonce, auteur, date. Recherche avec un adulte et un moteur pour enfants. Page de résultats fictive : aucun nom de service réel. Un texte produit par une machine peut se tromper aussi | G3-711 | chercher-avec-des-mots-cles | QM.3.A3 · EMC.CE2.1.3 · ST.CE2.O3 |
| fr-science-72 | 3 | 3:effects-of-what-people-do | Effets positifs, effets négatifs | Lit ce que des humains ont fait, relève les effets pour les humains et pour les autres êtres vivants, puis donne un avis. | Deux actions en images, un effet pour chacune | Quatre actions dans un tableau : plus, moins | Une route neuve : proposer une solution qui réduit l'effet négatif | Planter une haie : abri, ombre, moins de vent, mais de la place prise au champ. Creuser une mare : grenouilles, libellules. Route : trajets plus rapides, mais animaux coupés de leur milieu ; passage à faune, crapauduc. Éclairage la nuit : sécurité, mais chauves-souris et insectes gênés | G2-685 | effets-positifs-effets-negatifs | QM.2.C6 · EMC.CE2.1.3 · ST.CE2.V10 |

### Units of the shared pages

| id | units |
|---|---|
| fr-science-17 | Fiche CP · Fiche CE1 · Fiche CE2 |

### Pictures and maps the pages share

Draw once, use often: a neutral child body (front, simple skeleton under it), a flat 4.5 V battery with bulb, switch and clip wires, a liquid thermometer in °C, a Roberval balance, a graduated jug in cL, a bean seedling in five stages, soil animals (cloporte, iule, lithobie, ver de terre, collembole), a tooth in section, bicycle helmet and coat with parts. Look in the live library first.

## 7. Sibling list: what must be native

For all of them: texts written new in French, never translated; French names, French punctuation (space before : ; ? !, « »), French audio script; grade words of the French school. Then, type by type:

| type | first lesson | what must be native |
|---|---|---|
| K-745 | frk-sci-automne-petites-betes#promenade-d-automne | feuille de chêne, gland, marron, faîne, pomme de pin ; consigne lue |
| K-962 | frk-sci-automne-petites-betes#l-arbre-de-la-cour | marronnier ou pommier aux quatre saisons ; saisons sans majuscule |
| K-964 | frk-sci-automne-petites-betes#ou-ca-pousse | pomme de terre, carotte (sous la terre), courge, tomate (sur la plante), pomme, noix (sur l'arbre) ; sans fête religieuse des récoltes |
| K-973 | frk-sci-automne-petites-betes#petites-betes-combien-de-pattes | coccinelle, fourmi, escargot, araignée, cloporte ; « petites bêtes », pas « insectes » pour toutes |
| K-963 | frk-sci-automne-petites-betes#se-preparer-pour-l-hiver | hérisson, écureuil, hirondelle, mésange ; verbes : dormir, faire des réserves, partir, rester |
| G1-756 | frk-sci-mon-corps-bouge#de-bebe-a-six-ans | bébé, il marche, il parle, petite section, grande section ; six ans ; formulation pour tous les parcours |
| K-748 | frk-sci-des-objets-pour-faire#a-quoi-sert-cet-objet | ouvre-boîte, ciseaux, lampe, fouet, clé, parapluie ; partie mobile |
| K-749 | frk-sci-des-objets-pour-faire#tours-et-ponts | mots : étage, pilier, équilibre ; photo de l'enfant remplacée par dessin |
| K-987 | frk-sci-des-objets-pour-faire#les-sables-dans-l-ordre | sablés : mélanger, étaler, découper, cuire, goûter ; four réservé à l'adulte |
| K-784 | frk-sci-des-objets-pour-faire#fabriquer-un-instrument | maracas, tambourin, guitare à élastiques ; audio français |
| K-975 | frk-sci-des-objets-pour-faire#les-detectives-de-l-electricite | lampe, réfrigérateur, bougie, vélo ; prise ou pile ; ne jamais toucher la prise |
| K-711 | frk-sci-prendre-soin-de-moi#stop-aux-microbes | avant de manger, après les toilettes, après s'être mouché ; éternuer dans son coude ; chanson française du domaine public, vingt secondes |
| K-968 | frk-sci-prendre-soin-de-moi#les-dents-matin-et-soir | brosse, dentifrice, deux minutes ; sept jours lundi à dimanche ; aide d'un adulte |
| K-853 | frk-sci-prendre-soin-de-moi#gouter-de-tout | aliments des quatre repas français ; « pour bien grandir » sans aliment interdit |
| K-969 | frk-sci-prendre-soin-de-moi#je-mets-la-table | assiette, verre, couteau à droite, fourchette à gauche, serviette ; pique dents vers la table n'est pas demandé |
| K-706 | frk-sci-prendre-soin-de-moi#dormir-jouer-se-reposer | rituel du coucher : pyjama, dents, histoire, lumière ; pas d'écran avant de dormir |
| K-747 | frk-sci-hiver-eau-et-glace#ou-la-glace-fond-elle | glace ou neige selon la région ; bac à glaçons si pas de neige |
| K-704 | frk-sci-hiver-eau-et-glace#proteger-le-glacon | abri pour glaçon : carton, tissu, parasol ; mesure par comparaison |
| K-688 | frk-sci-air-ombre-aimants#le-vent-c-est-de-l-air | ruban, drapeau, « pas de vent, un peu, beaucoup » |
| K-967 | frk-sci-air-ombre-aimants#jeux-d-ombres | lampe de poche, ombre, écran ; l'ombre est de l'autre côté de la lampe ; ne pas éclairer les yeux |
| K-897 | frk-sci-air-ombre-aimants#attire-par-l-aimant | trombone, clou, clé en fer ; bois, plastique, aluminium non ; une pièce de 5 centimes est attirée, une de 10 non : à éviter |
| K-699 | frk-sci-flotte-ou-coule#je-dessine-mon-bateau | bateau de l'ours ; bouchon, bois, caillou, pièce |
| K-974 | frk-sci-flotte-ou-coule#le-bateau-qui-porte-le-plus | billes à compter jusqu'à 10 ; « porte plus que » |
| K-697 | frk-sci-flotte-ou-coule#la-balle-et-la-pente | pente, balle, gobelet ; « plus haut, plus loin » |
| K-702 | frk-sci-jardin-de-la-classe#mon-carnet-de-la-graine | haricot blanc, coton puis terre ; dates en jours ; « plus grand, pareil » |
| K-972 | frk-sci-jardin-de-la-classe#semer-arroser-recolter | « école maternelle », pas « Kita » ; semer, arroser, récolter des radis |
| K-902 | frk-sci-attention-danger#ca-pique-ca-coupe-ca-brule | couteau, aiguille, four, ciseaux d'adulte ; « j'appelle un adulte » |
| K-806 | frk-sci-attention-danger#produits-et-medicaments | produits ménagers, médicaments, alcool non montré avec marque ; « je n'y touche pas, je le dis » ; pictogrammes de danger européens exacts si on les montre |
| K-804 | frk-sci-attention-danger#un-endroit-sur-pour-jouer | parc, cour, trottoir, parking, chantier, bord de l'eau ; barrière ; panneaux français |
| K-970 | frk-sci-attention-danger#j-appelle-les-secours | 15 Samu, 18 pompiers, 112 partout en Europe ; dire son nom, le lieu, ce qui se passe ; ne pas appeler pour jouer |
| K-996 | frk-sci-les-animaux#de-l-oeuf-au-papillon | œuf, chenille, chrysalide, papillon ; piéride ou machaon |
| K-691 | frk-sci-les-animaux#que-mangent-ils | vache, lapin, poule, renard, hérisson ; herbe, graines, vers |
| K-971 | frk-sci-les-animaux#l-elevage-de-la-classe | phasmes, escargots ou poissons de la classe ; « doucement » ; accord des familles et de l'école |
| K-998 | frk-sci-proteger-la-nature#le-bingo-de-la-nature | bingo de la forêt ou du parc : mousse, plume, écorce, fourmi ; on ne cueille pas, on ne touche pas les champignons |
| K-778 | frk-sci-proteger-la-nature#bon-pour-la-planete | fermer le robinet, éteindre, trier, marcher ; visage content ou triste sans accuser un enfant |
| K-976 | frk-sci-proteger-la-nature#reparer-au-lieu-de-jeter | colle, ruban adhésif, aiguille avec un adulte, bouton ; doudou, livre |
| G1-958 | fr1-sci-corps-sante#les-ecrans-dans-ma-journee | livre, histoire audio, tablette, télévision ; repères positifs, moments sans écran (repas, avant de dormir), pas de marque |
| G1-764 | fr1-sci-nature-autour-de-l-ecole#a-chaque-arbre-sa-feuille | chêne et gland, châtaignier et bogue, érable et samare, noisetier et noisette, marronnier et marron ; dire que le marron ne se mange pas, la châtaigne si |
| G1-754 | fr1-sci-nature-autour-de-l-ecole#feuillu-ou-conifere | feuillu, conifère, tronc, branches, houppier, racines, écorce ; exemples : chêne, sapin |
| G1-769 | fr1-sci-nature-autour-de-l-ecole#les-champignons | chapeau, lamelles, pied, anneau, mycélium ; le champignon n'est ni un animal ni une plante ; jamais de cueillette sans adulte, avis du pharmacien |
| G1-876 | fr1-sci-vivant-ou-non#dans-le-terrarium | terrarium avec escargots, terre, mousse, caillou, branche ; « vivant », « non vivant » |
| G1-751 | fr1-sci-vivant-ou-non#ce-que-donnent-les-animaux | vache, chèvre, brebis, poule, abeille, mouton ; « élaboré par un être vivant » ; aucun abattage montré |
| G2-902 | fr1-sci-temperature#je-lis-le-thermometre | thermomètre à liquide, °C, lecture en nombres de 0 à 30 au CP ; « degrés Celsius » |
| G1-162 | fr1-sci-temperature#le-temps-au-fil-de-l-annee | calendrier météo d'une ville de France, symboles à compter, valeurs plausibles par saison |
| G2-584 | fr1-sci-objets-techniques#lisse-rugueux-mou-dur | lisse, rugueux, mou, dur, souple, rigide ; bois, métal, plastique, verre, tissu, laine ; niveau de lecture CP |
| G1-765 | fr1-sci-printemps-semer#les-premieres-fleurs | primevère, jonquille, perce-neige, violette, crocus, tulipe ; perce-neige et jonquille sont toxiques : on n'y goûte pas |
| G1-955 | fr1-sci-printemps-semer#semer-au-jardin-de-l-ecole | plantoir, arrosoir, râteau, bêche, serfouette ; semer des radis ou des pois ; calendrier d'avril |
| G1-641 | fr1-sci-printemps-semer#jeune-plante-plante-adulte | plantule et plante adulte : haricot, tournesol ; « jeune plante », « feuilles » |
| G1-763 | fr1-sci-nos-aliments#le-calendrier-des-recoltes | saisons de récolte en France : cerise (été), fraise (printemps), courge et pomme (automne), poireau (hiver) |
| G1-954 | fr1-sci-nos-aliments#mon-gouter-varie | familles d'aliments françaises, sans cercle allemand ; goûter : pain, fruit, lait, eau ; pas de « sain, malsain », respect des habitudes des familles |
| G1-834 | fr1-sci-nos-aliments#allergique-et-alors | allergènes courants : arachide, lait, œuf, fruits à coque ; PAI à l'école dit à l'adulte ; ne pas partager son goûter sans demander |
| G1-638 | fr1-sci-animaux#les-parents-et-leurs-petits | poule et poussins, chatte et chatons, crapaud qui ne s'occupe pas de ses œufs ; verbes nourrir, protéger, réchauffer |
| G1-761 | fr1-sci-animaux#prendre-soin-d-un-animal | chat, lapin, poisson rouge en grand aquarium, cochon d'Inde ; tableau de la semaine lundi à dimanche ; un animal n'est pas un jouet |
| G1-768 | fr1-sci-animaux#comprendre-le-chien-et-le-chat | signes du chien et du chat ; règle : demander au maître et au chien avant de caresser ; ne pas déranger un chien qui mange |
| G2-694 | fr1-sci-proteger-l-environnement#eau-lumiere-piles | « j'éteins, je ferme le robinet » ; piles usées au bac de collecte ; niveau CP |
| G2-695 | fr1-sci-proteger-l-environnement#notre-cour-notre-affaire | plan d'une cour française : préau, arbre, composteur, bac à fleurs, poubelles de tri |
| G1-752 | fr2-sci-grandir-et-dents#bien-brosser-ses-dents | méthode : toutes les faces, du rouge vers le blanc, deux minutes, matin et soir ; dentifrice au fluor ; ne pas citer KAI |
| G2-743 | fr2-sci-nature-au-fil-des-saisons#les-petites-betes-de-l-herbe | fourmi, criquet, coccinelle, araignée, cloporte ; six pattes : insecte |
| G1-772 | fr2-sci-nature-au-fil-des-saisons#qui-est-passe-par-la | traces sur sol humide ou neige : renard, lièvre, chevreuil, merle, sanglier ; aussi restes de repas et plumes |
| G1-952 | fr2-sci-nature-au-fil-des-saisons#partir-ou-rester | partent : hirondelle, cigogne, coucou ; restent : moineau, mésange, merle ; dire que certaines cigognes restent en France |
| G1-753 | fr2-sci-nature-au-fil-des-saisons#les-animaux-en-hiver | hérisson et loir hibernent, écureuil actif avec réserves, grenouille engourdie, renard actif ; « hiberner » distinct de « se reposer » |
| G1-957 | fr2-sci-nature-au-fil-des-saisons#a-la-mangeoire | mésange charbonnière, mésange bleue, rouge-gorge, moineau, verdier, pinson ; de mi-novembre à fin mars ; graines sans sel, pas de pain |
| G2-857 | fr2-sci-regimes-relations-sens#un-corps-pour-se-nourrir | bec du colvert, trompe du papillon, dents du renard, branchies de la truite |
| G2-601 | fr2-sci-regimes-relations-sens#l-abeille-et-la-fleur | abeille, bourdon, pollen, nectar ; craie remplacée par poudre de couleur ; phrases CE1 |
| G2-595 | fr2-sci-glace-et-eau#ou-le-glacon-fond-il | lieux : soleil, radiateur, ombre, réfrigérateur ; relevé toutes les dix minutes ; « fondre » |
| G2-596 | fr2-sci-glace-et-eau#fondre-puis-geler | mots fusion et solidification, 0 °C ; eau, beurre, chocolat |
| G2-597 | fr2-sci-glace-et-eau#revenir-en-arriere | réversible ou non ; beurre fondu, œuf cuit, pain grillé, papier brûlé montré par l'adulte |
| G2-691 | fr2-sci-glace-et-eau#qui-se-dissout | sucre, sel, sable, riz, huile, grenadine ; « se dissout », « l'huile reste au-dessus » ; on ne goûte pas |
| G2-682 | fr2-sci-l-air-existe#le-verre-retourne | l'air prend de la place, l'air est de la matière ; le mouchoir reste sec |
| G2-900 | fr2-sci-l-air-existe#l-air-que-je-respire | trafic, fumée de feu, poussière ; aérer dix minutes ; indice de qualité de l'air cité sans marque |
| G3-724 | fr2-sci-circuit-electrique#les-dangers-de-l-electricite | prises et fiches françaises (type E, broche de terre), multiprise, sèche-cheveux près de l'eau, cerf-volant près des lignes ; ne jamais toucher une personne électrisée : couper le courant, appeler le 15 ou le 112 |
| G2-903 | fr2-sci-les-plantes#avec-ou-sans-lumiere | lentilles ou cresson, quatre pots, un seul changement ; tableau d'observation |
| G2-696 | fr2-sci-les-plantes#les-plantes-du-chemin | pissenlit, trèfle, coquelicot, pâquerette, bouton-d'or ; plante toxique : digitale ; on se lave les mains |
| G2-585 | fr2-sci-objets-et-robot#le-bon-materiau | goutte à goutte, imperméable ; compléter avec « le bon matériau » ; barres en nombres jusqu'à 20 |
| G2-699 | fr2-sci-objets-et-robot#bien-utiliser-les-outils | ciseaux, marteau, tournevis, scie de classe, règle ; gestes de sécurité, lunettes |
| G2-702 | fr2-sci-objets-et-robot#suivre-un-schema-de-montage | schéma de montage français : étapes, pièces, vocabulaire ; aucun jeu de marque |
| G2-800 | fr2-sci-bien-manger-se-concentrer#microbes-et-vaccins | virus, bactéries, coude, lavage des mains, vaccin expliqué simplement ; pas de calendrier vaccinal ni d'injonction aux familles |
| G2-612 | fr2-sci-bien-manger-se-concentrer#soleil-canicule-grand-froid | canicule, hydratation, casquette, crème solaire ; grand froid : couches, gants ; vigilance météo orange et rouge |
| G2-693 | fr2-sci-agir-pour-la-nature#un-gouter-sans-dechets | gourde, boîte à goûter, fruit ; bac jaune pour les briques et emballages, à vérifier selon la commune |
| G3-719 | fr3-sci-solides-liquides-eau#glace-eau-vapeur | fusion, solidification, vaporisation (évaporation), condensation ; la vapeur d'eau est invisible, le nuage de la casserole est fait de gouttelettes |
| G2-744 | fr3-sci-solides-liquides-eau#ou-va-l-eau-de-la-flaque | évaporation ; relevés du lundi au vendredi ; flaque de la cour |
| G2-745 | fr3-sci-solides-liquides-eau#filtrer-une-eau-trouble | filtre : gravier, sable, coton ; eau limpide mais non potable, écrit en toutes lettres |
| G3-721 | fr3-sci-solides-liquides-eau#l-eau-est-precieuse | litres plausibles : douche et bain, chasse d'eau à deux touches ; consommation moyenne par personne et par jour en France, environ 150 L, à dater |
| G3-213 | fr3-sci-classer-le-vivant#une-cle-pour-trouver-la-plante | clé de détermination avec trois plantes de prairie de France ; vocabulaire : limbe, dentelé, opposé |
| G3-712 | fr3-sci-milieux-et-chaines#les-etages-de-la-foret | strates : arborée, arbustive, herbacée, muscinale (mousses), sol ; animaux de forêt française |
| G3-224 | fr3-sci-milieux-et-chaines#la-vie-dans-la-mare | mare et étang : grenouille verte, libellule, gerris, roseau, nénuphar, héron ; chaîne : algue, têtard, larve de dytique, poisson |
| G3-225 | fr3-sci-milieux-et-chaines#l-estran | estran : moule, patelle, crabe vert, anémone, fucus, laitue de mer ; marées de la Manche et de l'Atlantique |
| G2-698 | fr3-sci-milieux-et-chaines#la-chaine-alimentaire | flèche « est mangé par » : herbe, criquet, mésange ; trois maillons, pas plus de quatre |
| G3-713 | fr3-sci-milieux-et-chaines#le-reseau-de-la-foret | chaînes de la forêt : chêne, chenille, mésange, épervier ; actions humaines sans accuser les chasseurs ni les forestiers |
| G3-598 | fr3-sci-milieux-et-chaines#se-cacher | phalène du bouleau ou caméléon laissé de côté : phasme, sole, lièvre ; « se camoufler » |
| G3-215 | fr3-sci-bouger#les-os-et-les-muscles | noms des os en français : crâne, côtes, colonne vertébrale, humérus, fémur ; un muscle tire |
| G3-216 | fr3-sci-bouger#mon-pouls-apres-l-effort | pouls au poignet ou au cou pendant 30 secondes, doubler ; repos environ 70 à 100 à huit ans ; dioxygène |
| G3-873 | fr3-sci-corps-cerveau-bien-etre#mon-cerveau-apprend | cerveau : dormir, bouger, s'entraîner, casque ; ton positif ; pas de « styles d'apprentissage » |
| G3-604 | fr3-sci-corps-cerveau-bien-etre#sommeil-ecrans-sport | frise du jour par demi-heures ; neuf à douze heures de sommeil ; au moins une heure d'activité ; privé, non ramassé |
| G3-419 | fr3-sci-corps-cerveau-bien-etre#lire-une-etiquette | étiquette fictive avec « Ingrédients », allergènes en gras, pour 100 g ; pas de Nutri-Score présenté comme un logo à copier |
| G2-600 | fr3-sci-naitre-grandir#le-voyage-des-graines | pissenlit (vent), bardane (pelage), cerise (oiseaux), noix de coco (eau), genêt (explose) |
| G3-428 | fr3-sci-objets-demonter-programmer#la-sonnette-et-la-lampe-torche | sonnette, lampe torche ; interrupteur, pile, ressort, levier |
| G3-203 | fr3-sci-objets-demonter-programmer#leviers-et-engrenages | essoreuse à salade, casse-noix, décapsuleur, batteur à main ; levier, engrenage ; « tourne dans l'autre sens » |
| G3-421 | fr3-sci-objets-demonter-programmer#un-pont-de-papier | pièces de 10 centimes en euros ; plié, en accordéon, roulé |
| G3-210 | fr3-sci-objets-demonter-programmer#quel-programme-pour-ce-trajet | langage de blocs français : avancer, pivoter à droite, pivoter à gauche, répéter ; pivoter sur place d'un quart de tour ; trajets non rectilignes ; blocs sans copier un logiciel |
| G3-222 | fr3-sci-objets-demonter-programmer#commande-par-un-programme | lave-linge, feu tricolore, portail, ascenseur ; capteur, programme |
| G3-221 | fr3-sci-numerique#les-elements-de-l-ordinateur | clavier, souris, microphone (saisie), processeur, mémoire (traitement, stockage), écran, imprimante, haut-parleur (restitution) |
| G3-711 | fr3-sci-numerique#ce-que-je-ne-donne-pas-en-ligne | nom, adresse, mot de passe, photo ; demander l'accord ; 3018 pour les problèmes en ligne ; aucune marque de réseau |
| G3-886 | fr3-sci-agir-environnement#dans-l-evier-ou-a-la-dechetterie | huile, peinture, médicaments (pharmacie), piles, lingettes ; déchèterie, déchetterie : une seule graphie sur la page |
| G3-227 | fr3-sci-agir-environnement#le-gaspillage-a-la-cantine | kilogrammes et grammes ; cantine, gaspillage ; aucun enfant montré du doigt |
| G3-228 | fr3-sci-agir-environnement#notre-projet-pour-l-environnement | éco-délégués, compost, tri, eau ; tableau de deux semaines |

106 types.

## 8. Line check

Each registered line with the number of lessons that serve it, both subjects counted.

- Maternelle, le vivant (5 ans): C1.6.1.M5.1 (9), C1.6.1.M5.2 (3), C1.6.1.M5.3 (7), C1.6.1.M5.4 (2), C1.6.1.M5.5 (2), C1.6.1.M5.6 (2), C1.6.1.M5.7 (2)
- Maternelle, la matière et les objets (5 ans): C1.6.2.M5.1 (3), C1.6.2.M5.2 (10), C1.6.2.M5.3 (2), C1.6.2.M5.4 (5), C1.6.2.M5.5 (1), C1.6.2.M5.6 (3), C1.6.2.M5.7 (2), C1.6.2.M5.8 (2), C1.6.2.M5.9 (1), C1.6.2.M5.10 (4), C1.6.2.M5.11 (7)
- La matière (QM.1): QM.1.A1 (5), QM.1.A2 (2), QM.1.C1 (4), QM.1.C2 (4), QM.1.C3 (7), QM.1.C4 (10), QM.1.C5 (5), QM.1.C6 (3), QM.1.C7 (5)
- Le vivant (QM.2): QM.2.A1 (18), QM.2.A2 (11), QM.2.C1 (10), QM.2.C2 (14), QM.2.C3 (6), QM.2.C4 (4), QM.2.C5 (2), QM.2.C6 (19), QM.2.C7 (13), QM.2.C8 (5), QM.2.C9 (3), QM.2.C10 (14), QM.2.C11 (5), QM.2.C12 (1), QM.2.C13 (2), QM.2.C14 (2), QM.2.C15 (8), QM.2.C16 (7), QM.2.C17 (2), QM.2.C18 (3), QM.2.C19 (4), QM.2.C20 (4)
- Les objets (QM.3): QM.3.A1 (11), QM.3.A2 (2), QM.3.A3 (8), QM.3.C1 (8), QM.3.C2 (4), QM.3.C3 (7), QM.3.C4 (1), QM.3.C5 (1), QM.3.C6 (2), QM.3.C7 (1), QM.3.C8 (1), QM.3.C9 (3), QM.3.C10 (1), QM.3.C11 (1)

## 9. Goals of Sciences et technologie (2026)

| id | goal | lessons |
|---|---|---|
| ST.CP.M1 | Comparer les masses de différents objets. | 1/gros-et-leger-petit-et-lourd, 1/la-balance-penche, 1/flotte-ou-coule |
| ST.CP.M2 | Utiliser le vocabulaire associé aux masses. | 1/gros-et-leger-petit-et-lourd, 1/la-balance-penche |
| ST.CP.M3 | Lire la valeur de la température avec un thermomètre à liquide. | 1/je-lis-le-thermometre, 1/notre-releve-de-temperature, 1/le-temps-qu-il-fait, 1/le-temps-au-fil-de-l-annee |
| ST.CP.M4 | Reconnaitre et identifier les états solides et liquides de l'eau. | 1/pluie-neige-glace-riviere |
| ST.CP.V1 | Caractériser et justifier à l'aide de critères simples ce qui est vivant, non vivant ou élaboré par des êtres vivants. | 1/vivant-ou-non-vivant, 1/les-signes-de-la-vie, 1/trois-boites-pour-trier, 1/dans-le-terrarium, 1/ce-que-donnent-les-animaux, 1/de-la-graine-a-la-plante, 1/jeune-plante-plante-adulte, 1/les-parents-et-leurs-petits, 1/que-se-passe-t-il-ensuite, 1/ce-dont-un-animal-a-besoin, 1/prendre-soin-d-un-animal, 1/comprendre-le-chien-et-le-chat |
| ST.CP.V2 | Observer son environnement proche : décrire les êtres vivants qui y vivent et les caractéristiques du milieu de vie. | 1/mon-dessin-d-observation, 1/a-chaque-arbre-sa-feuille, 1/feuillu-ou-conifere, 1/les-champignons, 1/qui-vit-ou, 1/les-premieres-fleurs, 1/je-range-les-animaux |
| ST.CP.V3 | Se repérer dans son environnement proche. | 1/la-cour-et-ses-habitants |
| ST.CP.V4 | Constater quelques modifications de l'environnement proche par des activités humaines. | 1/ce-que-les-humains-changent |
| ST.CP.V5 | Identifier et mettre en œuvre quelques gestes simples favorables à la protection de l'environnement proche de l'école. | 1/je-trie-a-la-maison, 1/eau-lumiere-piles |
| ST.CP.V6 | Développer un rapport sensible à la nature. | 1/assis-dans-la-nature |
| ST.CP.V7 | Prendre conscience des possibilités d'agir, tant individuellement que collectivement, pour protéger l'environnement. | 1/semer-au-jardin-de-l-ecole, 1/notre-cour-notre-affaire |
| ST.CP.S1 | Découvrir et nommer les catégories d'aliments et leur origine, en utilisant le vocabulaire associé. | 1/ce-que-donnent-les-animaux, 1/les-familles-d-aliments, 1/animal-vegetal-mineral, 1/le-calendrier-des-recoltes |
| ST.CP.S2 | Décrire le schéma corporel et nommer les principales articulations et quelques os associés du squelette. | 1/les-parties-du-corps, 1/articulations-et-os |
| ST.CP.S3 | Repérer sur soi et sur une maquette simple les éléments permettant la réalisation d'un mouvement corporel. | 1/plier-ou-tourner |
| ST.CP.S4 | Observer son rythme d'activité quotidien (sommeil, activité physique, activité intellectuelle, repos et relaxation). | 1/le-rythme-de-ma-journee |
| ST.CP.S5 | Identifier quelques règles d'hygiène de vie au quotidien et les relier à sa santé. | 1/des-mains-et-des-dents-propres, 1/les-ecrans-dans-ma-journee, 1/ma-semaine-de-bonnes-habitudes, 1/mon-gouter-varie, 1/allergique-et-alors |
| ST.CP.O1 | Identifier qu'un objet technique est obtenu par intervention des êtres humains. | 1/naturel-ou-fabrique, 1/objet-technique-ou-non, 1/de-quelle-matiere, 1/lisse-rugueux-mou-dur, 1/de-la-laine-au-pull |
| ST.CP.O2 | Identifier des activités de la vie quotidienne faisant appel à des objets techniques répondant à un besoin. | 1/un-besoin-un-objet |
| ST.CE1.M1 | Mesurer les masses des objets avec une balance, comparer et classer les masses grâce à la mesure. | live maths unit |
| ST.CE1.M2 | Observer le changement d'état physique de l'eau (solide et liquide) et sa réversibilité. | 2/ou-le-glacon-fond-il, 2/fondre-puis-geler, 2/revenir-en-arriere, 2/qui-se-dissout |
| ST.CE1.M3 | Nommer le changement d'état (solidification et fusion). | 2/fondre-puis-geler |
| ST.CE1.M4 | Constater la conservation de la masse lors d'un changement d'état. | 2/meme-masse-plus-de-place |
| ST.CE1.M5 | Constater que le volume de l'eau ne se conserve pas lors de sa solidification. | 2/meme-masse-plus-de-place |
| ST.CE1.M6 | Réaliser des expériences mettant en évidence la matérialité de l'air. | 2/le-verre-retourne, 2/transvaser-l-air, 2/la-girouette |
| ST.CE1.M7 | Réaliser un circuit électrique à une boucle associant un générateur, un interrupteur, un récepteur. | 2/l-ampoule-s-allume-t-elle |
| ST.CE1.M8 | Tester des matériaux pour déterminer leur caractère isolant ou conducteur. | 2/conducteur-ou-isolant |
| ST.CE1.V1 | Déterminer des besoins essentiels pour la croissance d'une plante (eau et lumière) par une démarche expérimentale. | 2/avec-ou-sans-lumiere |
| ST.CE1.V2 | Décrire les différents organes végétatifs d'une plante (racine, tige, feuille). | 2/ma-plantule-legendee, 2/le-role-de-chaque-partie, 2/les-parties-que-l-on-mange |
| ST.CE1.V3 | Identifier le régime alimentaire d'animaux. | 2/qui-est-passe-par-la, 2/herbivore-carnivore-omnivore, 2/un-corps-pour-se-nourrir |
| ST.CE1.V4 | Associer des organes sensoriels et la perception du milieu chez les animaux. | 2/les-sens-des-animaux, 2/et-moi-mes-organes-des-sens |
| ST.CE1.V5 | Observer le changement de peuplement de l'environnement proche au cours des saisons. | 2/notre-releve-des-saisons, 2/partir-ou-rester, 2/les-animaux-en-hiver |
| ST.CE1.V6 | Relier la présence d'espèces avec les caractéristiques de l'environnement. | 2/les-petites-betes-de-l-herbe, 2/sec-ou-humide, 2/adapte-a-son-milieu, 2/les-plantes-du-chemin |
| ST.CE1.V7 | Catégoriser différentes relations entre les êtres vivants. | 2/manger-s-abriter-se-proteger-voyager, 2/l-abeille-et-la-fleur |
| ST.CE1.V8 | S'impliquer dans une action de préservation de l'environnement proche de l'école. | 2/a-la-mangeoire, 2/notre-action-pour-la-nature |
| ST.CE1.V9 | Développer un rapport sensible à la nature. | 2/mon-carnet-de-nature |
| ST.CE1.V10 | Prendre conscience de la nécessité et des possibilités d'agir pour protéger l'environnement. | 2/l-air-que-je-respire, 2/un-gouter-sans-dechets, 2/l-intrus-du-tri, 2/notre-action-pour-la-nature |
| ST.CE1.S1 | Identifier les apports spécifiques des aliments : sources d'énergie, d'eau, de minéraux, de matière. | 2/ce-que-les-aliments-apportent |
| ST.CE1.S2 | Établir la notion d'équilibre alimentaire. | 2/le-menu-de-la-cantine |
| ST.CE1.S3 | Utiliser des instruments de mesure pour suivre la croissance du corps. | 2/ma-taille-mon-pied-ma-main |
| ST.CE1.S4 | Comparer la croissance de différentes personnes et respecter les différences. | 2/les-pointures-de-la-classe |
| ST.CE1.S5 | Observer les modifications de la dentition au cours de la croissance. | 2/dents-de-lait-dents-definitives, 2/a-l-interieur-d-une-dent |
| ST.CE1.S6 | Identifier quelques règles d'hygiène de vie au quotidien et les relier à sa santé. | 2/bien-brosser-ses-dents, 2/pourquoi-ces-habitudes, 2/microbes-et-vaccins, 2/soleil-canicule-grand-froid |
| ST.CE1.S7 | Prendre conscience du rôle que joue l'attention cognitive dans les apprentissages. | 2/garder-mon-attention |
| ST.CE1.O1 | Identifier les différentes parties d'un objet technique (forme, matériau, fonction). | 2/le-casque-et-le-manteau, 2/le-bon-materiau, 2/bien-utiliser-les-outils |
| ST.CE1.O2 | Différencier les objets selon qu'ils utilisent ou non une source d'énergie électrique ; intérêt de cette énergie. | 2/avec-ou-sans-electricite, 2/pile-ou-prise, 2/les-dangers-de-l-electricite |
| ST.CE1.O3 | Réaliser une maquette simple avec un circuit électrique ; composants et fonctions. | 2/le-lampadaire-de-la-maquette, 2/suivre-un-schema-de-montage |
| ST.CE1.O4 | Commander un robot avec des consignes simples en programmant un déplacement. | 2/avance-pivote, 2/le-programme-a-corriger |
| ST.CE2.M1 | Convertir des unités de masse. | to add: maths unit fr3-grandeurs-monnaie, `3:weights-benchmarks-weighing` |
| ST.CE2.M2 | Comparer les contenances de différents objets. | 3/meme-volume-autre-forme |
| ST.CE2.M3 | Comparer des volumes de liquide avec un verre gradué ou un récipient de contenance connue. | 3/meme-volume-autre-forme |
| ST.CE2.M4 | Comparer, estimer, mesurer des durées. | 3/fabriquer-un-sablier |
| ST.CE2.M5 | Différencier les états physiques solide et liquide. | 3/solide-ou-liquide, 3/la-surface-de-l-eau, 3/glace-eau-vapeur, 3/ou-va-l-eau-de-la-flaque, 3/meme-volume-autre-forme, 3/mon-compte-rendu-d-experience |
| ST.CE2.V1 | Décrire les caractéristiques des êtres vivants (biologie, écologie, classification). | 3/la-fiche-d-identite, 3/qui-a-quoi |
| ST.CE2.V2 | Ordonner les étapes de la vie d'une plante à fleurs : de la graine à la plante, de la fleur au fruit. | 3/les-parties-de-la-fleur, 3/de-la-graine-au-fruit, 3/le-voyage-des-graines |
| ST.CE2.V3 | Mesurer la croissance d'un être vivant (plante ou animal) au cours du temps. | 3/mesurer-la-croissance |
| ST.CE2.V4 | Distinguer les formes juvénile, larvaire et adulte ; croissance continue (sans mue) et discontinue (avec des mues). | 3/la-metamorphose, 3/papillon-et-grenouille, 3/avec-ou-sans-mue |
| ST.CE2.V5 | Décrire les organes locomoteurs et les associer à un mode de locomotion. | 3/aile-patte-nageoire |
| ST.CE2.V6 | Décrire les similitudes de forme entre les structures locomotrices et les relier au déplacement dans un milieu. | 3/des-formes-qui-se-ressemblent |
| ST.CE2.V7 | Observer des environnements variés pour élargir la connaissance des êtres vivants et de leurs milieux. | 3/une-cle-pour-trouver-la-plante, 3/les-etages-de-la-foret, 3/la-vie-dans-la-mare, 3/l-estran, 3/se-cacher |
| ST.CE2.V8 | Élaborer une courte chaine alimentaire. | 3/la-chaine-alimentaire, 3/le-reseau-de-la-foret |
| ST.CE2.V9 | Envisager le sol comme un milieu vivant et observer la diversité des êtres vivants qui le composent. | 3/le-sol-est-vivant, 3/que-devient-la-feuille-morte |
| ST.CE2.V10 | Identifier les conséquences positives et négatives de certaines activités humaines sur un environnement. | 3/le-cycle-de-l-eau, 3/filtrer-une-eau-trouble, 3/le-reseau-de-la-foret, 3/effets-positifs-effets-negatifs, 3/dans-l-evier-ou-a-la-dechetterie |
| ST.CE2.V11 | S'impliquer dans un projet collectif de préservation de l'environnement. | 3/le-gaspillage-a-la-cantine, 3/notre-projet-pour-l-environnement |
| ST.CE2.V12 | Développer un rapport sensible à la nature. | 3/un-lieu-que-j-aime |
| ST.CE2.V13 | Prendre conscience de la nécessité et des possibilités d'agir pour protéger l'environnement. | 3/l-eau-est-precieuse, 3/notre-projet-pour-l-environnement |
| ST.CE2.S1 | Modéliser un mouvement de flexion/extension pour identifier le rôle des muscles et des articulations. | 3/les-os-et-les-muscles, 3/le-bras-articule |
| ST.CE2.S2 | Observer les changements corporels pendant l'activité physique. | 3/mon-pouls-apres-l-effort |
| ST.CE2.S3 | Relier l'activité physique avec la variation du rythme respiratoire et du rythme cardiaque (pouls). | 3/mon-pouls-apres-l-effort, 3/inspirer-expirer |
| ST.CE2.S4 | Constater le lien entre la pratique physique régulière et le bien-être. | 3/sommeil-ecrans-sport, 3/lire-une-etiquette |
| ST.CE2.S5 | Se familiariser avec quelques notions sur le fonctionnement du cerveau pour mieux apprendre. | 3/mon-cerveau-apprend, 3/mes-methodes-pour-apprendre |
| ST.CE2.O1 | Identifier les dispositifs de saisie, de traitement et de restitution d'informations. | 3/les-elements-de-l-ordinateur |
| ST.CE2.O2 | Utiliser un ordinateur ou une tablette pour saisir un texte. | 3/saisir-corriger-enregistrer |
| ST.CE2.O3 | Utiliser un moteur de recherche. | 3/chercher-avec-des-mots-cles, 3/ce-que-je-ne-donne-pas-en-ligne |
| ST.CE2.O4 | Comprendre qu'un objet technique peut être un assemblage de pièces. | 3/le-stylo-et-la-pince-a-linge |
| ST.CE2.O5 | Identifier les différentes pièces d'un objet technique en réalisant des assemblages simples. | 3/le-stylo-et-la-pince-a-linge, 3/la-sonnette-et-la-lampe-torche, 3/leviers-et-engrenages |
| ST.CE2.O6 | Comprendre que, pour un besoin identifié, il existe une diversité d'objets y répondant. | 3/un-besoin-plusieurs-objets, 3/un-pont-de-papier |
| ST.CE2.O7 | Initier à la programmation d'objets techniques par des algorithmes simples. | 3/quel-programme-pour-ce-trajet, 3/commande-par-un-programme |

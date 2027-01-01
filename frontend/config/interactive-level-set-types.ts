/**
 * Worksheet-gen types whose LEVEL SET decks (do-not-index, no landing; Level Set programme
 * 2026-09-27) ship an interactive screen version (scripts/worksheet-gen emit/interactive-runtime.js).
 *
 * Deliberately NOT `INTERACTIVE_EXERCISE_TYPES`: that set is type-level and its gates
 * (verify-hub-type-rows, audit-worksheet-formats) forbid printable families — and the published,
 * indexed deck of each of these types stays printable-only (byte-identical). Only the Level Set
 * rows of a listed type are marked interactive (lib/worksheets-sheets.ts levelSetRows).
 */
export const INTERACTIVE_LEVEL_SET_TYPES: ReadonlySet<string> = new Set<string>([
  '2d-shapes',
  'alphabetical-order',
  'arrays-multiplication',
  'articles',
  'calendar',
  'capitals-punctuation',
  'compound-words',
  'days-and-months',     // Days and Months (2026-10-06): tap the names in order / the missing name / the full name of a short form
  'division-with-remainder', // Division with Remainders (2026-10-06): tap the answer with the right remainder
  'digraphs',
  'doubles-halves',      // Doubles and Halves (2026-10-07): tap the double / the half / the missing number
  'family',             // Family Members (2026-10-14): type the person's number / 1-2-3 for each generation / the name from a clue / the riddle's family word
  'fact-families',       // Fact Families (2026-10-07): tap the roof number that completes each fact
  'find-the-differences', // Find the Differences (2026-10-10): tap every difference / the count / the changed words (original scenes)
  'feelings',
  'fractions',           // Fractions (2026-10-08): tap the picture / fraction / bar, colour the parts, tap equal shapes
  'logic-puzzles',       // Logic Grid Puzzles (2026-10-15): tick / cross the printed grid (one tick per child is graded); read the grid: tap the tick or the cross
  'maze-puzzles',        // Maze Puzzles (2026-10-12): draw the way along the roads (original scenes, three levels per face)
  'mental-math',         // Mental Math (2026-10-09): tap the missing number of each problem
  'multiplication-tables', // Multiplication Tables (2026-10-13): tap the product or the missing factor of each fact
  'number-bonds',        // Number Bonds (2026-10-13): tap the missing part or whole of each bond
  'number-lines',        // Number Lines (2026-10-13): tap where the hops land, the number an arrow points to, the dot's letter, the nearer ten / hundred
  'number-words',        // Number Words (2026-10-13): tap the word for each number / its matching word; the write page — tap the box and TYPE the word (letter pad)
  'number-walls',        // Number Walls (2026-10-13): the printed page — tap an empty brick and TYPE its number (number pad)
  'odd-and-even',        // Odd and Even Numbers (2026-10-14): the printed page — TYPE each number into its house, the equal parts, the shares / pairs; tap odd or even
  'rounding',            // Rounding Numbers (2026-10-14): the printed page — TYPE each rounded number into its box / each number into its bin; tap every number that rounds to the target ten
  'word-problems',       // Word Problems (2026-10-14): the printed stories — tap the answer box and TYPE the answer (number pad)
  'telling-time',        // Telling Time (2026-10-14): tap the time each clock shows / its 12- or 24-hour form; TYPE the hours passed or the new time; DRAG the hands onto the empty clocks
  'ordinal-numbers',     // Ordinal Numbers (2026-10-14): tap the picture in that place (count from the flag); the write / which place / race pages — TYPE the place (1st, 2.º, 3:e …)
  'number-charts',       // Number Charts (2026-10-13): tap the missing number of each strip / chart / machine, or every odd number / every number on the path
  'measurement',         // Measurement (2026-10-09): tap a length, a temperature, cubes, ml or g; the rank 1-3; the heavier picture
  'hundreds-chart-puzzles', // Hundreds Chart Puzzles (2026-10-09): tap the number for the ? square, the wrong number, where the jumps land
  'graphing-data',       // Graphs and Data (2026-10-08): tap the number on each graph, the one with the most, build the graph cell by cell
  'geometry',            // Geometry (2026-10-08): tap the number of sides/faces/edges/corners/mirror lines, the shape, every right angle
  'cloze',
  'color-by-number',     // the illustrated scenes + pictures (K-393/K-394, 2026-10-05): tap-to-colour screen version
  'column-arithmetic',   // Column Addition and Subtraction (2026-10-05): tap the right answer under each column problem
  'money',               // Counting Money (2026-10-05): tap the total / the richer purse / the shop answer
  'opposites',
  'pronouns',
  'question-words',
  'read-and-do',
  'reading-comprehension',
  'rhyming-words',
  'sentence-building',
  'singular-plural',
  'sound-boxes',
  'spelling-rules',
  'story-sequencing',
  'syllable-reading',
  'syllable-split',
  'synonyms',
  'verb-forms',
  'word-classes',
  'word-parts',
]);

/**
 * Variations of an interactive Level Set type whose copies are PRINTABLE ONLY (open-ended pages with no
 * single right answer — operator rule 2026-09-27): their cards keep the "PDF only" mark. Keyed by the
 * variation code the slug ends with (`…-k332-3` → "k332").
 */
// Stage E-1 (2026-11-26): g1671, g2631, g2632, g2633, g3630, g3631, g3632 (German and Swedish Year pages; PDF only)
// Stage E-2 DE-A (2026-11-26): g1673, g1674, g1675, g2634, g2635, g2636 (German Year pages; PDF only)
// Stage E-2 DE-B (2026-11-26): g3633-g3646 (German Klasse 3 Year pages; PDF only)
// Stage E-2 SV (2026-11-26): k727, g1676, g1677, g2637, g3647-g3652 (Swedish Year pages; PDF only)
// Stage F-3 DE-1 (yfa, 2026-11-29): German Klasse 1 Deutsch Level Set, print only
// Stage F-3 SV-A (yfb, 2026-11-29): Swedish F and åk 1 svenska Level Set, print only
// Stage F-3 SV-B (yfc, 2026-11-30): Swedish F and åk 1 svenska Level Set, print only
// Stage F-3 DE-2a (yfd, 2026-11-30): German Klasse 2 Deutsch Level Set, print only
//   // Year pages literacy F-3 DE-2b (2026-12-07): G2-655 … G2-675, PDF only
// Stage F-3 batch DE-3a: German Klasse 3 Deutsch pages (yff), print only
// Stage F-3 batch DE-3b: German Klasse 3 Deutsch pages (yfg), print only
// Stage F-3 batch DE-3c: German Klasse 3 Deutsch pages (yfh), print only
// German Sachunterricht SU-1 (Klasse 1), PDF only
// German Sachunterricht SU-2 (Klasse 2), PDF only
// German Sachunterricht SU-1 (Klasse 1), PDF only
// German Sachunterricht SU-3 (Klasse 3), PDF only
// Swedish svenska åk 2 SV-2a (Level Set yfo), PDF only
// Swedish svenska åk 2 SV-2b (Level Set yfp) and åk 3 SV-3a (Level Set yfq), PDF only
// English Texas batch TX4 (2026-12-15, Level Set ych): ELAR pages, PDF only
// English Texas batch TX5 (2026-12-16): PDF-only Year pages
// English Texas batch TX6 pre-K (2026-12-16): PDF-only Year pages
// English Texas batch TX7 (2026-12-16): PDF-only Year pages
// German Vorschule Deutsch Year pages LIT-A + LIT-A2 (ydt, ydv), 2026-12-16: PDF only
// German Vorschule Sachthemen Year pages SU-A (ydu), 2026-12-16: PDF only
// German LIT-B (ydy) and K-985 (ydz) Level Sets 2026-12-16: PDF only
// German G5 C4 (2026-12-20): Mathematik ygg (34 types) and Deutsch/Kita ygh (50 types), PDF only
// 2026-12-22: Swedish förskoleklass year pages (yfw), PDF only
// Swedish åk 1-3 language pages (yfx, 2026-12-22): PDF only
// sv month calendar to colour (yhd)
// sv förskoleklass world pages (yfy)
// Year pages yia (Daily Teaching System, French CP), 2026-12-22
// sv-world-1 and sv-world-3 (Swedish NO/SO/idrott åk 1 and 3, 2026-12-22): printed pages
// fr-lit-2 (French CE1, yib, 2026-12-22): printed pages
// fr-lit-k (French grande section, yic, 2026-12-22): printed pages
// sv-world-2 (yha)
// nl-lit-1 (yja)
// sv-p-pages (yhe)
// no-lit-1 (yka)
// fr-lit-3 (yid)
// nl-lit-2 (yjc)
// no-lit-2 (ykc)
// French maths batch yie
// Dutch groep 2 maths batch yif
// Dutch groep 5 language batch yjd
// Dutch groep 2 language batch yjb
// French CP world batch yqb
// French grande section world batch yqa
// French CE1 world batch yqc
// Norwegian preschool language batch ykb
// Year pages batch yqd
// Year pages batch ykd
// Year pages batch yqj
// Year pages batch yqf
// Year pages batch yqg
// Year pages batch yqk
// Year pages batch yqh
// Year pages batch yqe
// Year pages batch yqs
// Year pages batch yqi
// Year pages batch yql
// Year pages batch yqt
export const LEVEL_SET_PRINT_ONLY_VARIATIONS: Readonly<Record<string, readonly string[]>> = {
  feelings: ['g2748', 'g2979', 'g2982', 'k786', 'k331', 'k332', 'k708', 'k709', 'k710', 'g1649', 'g3609', 'g3610', 'k712', 'k713', 'k720', 'k721', 'g1653', 'g1654', 'g1665', 'g1669', 'g3612', 'g3613', 'g3629', 'g1679', 'g1732', 'k735', 'k740', 'g2655', 'g2657', 'g2658', 'g2659', 'g3679', 'g3688', 'g3692', 'g3728', 'g2727', 'g2731', 'g3739', 'g3778', 'g3784', 'g3813', 'g3814', 'g3815', 'g3816', 'g3820', 'k761', 'k762', 'k765', 'k769', 'k774', 'g1893', 'k852', 'k870', 'k872', 'k873', 'k931', 'g1969', 'g3263', 'k081', 'k103', 'g1060', 'g1020', 'g1021', 'k113', 'g2026', 'k142', 'k193', 'k195', 'g1094', 'g1095', 'k074', 'g2082', 'g2100', 'g1978', 'g1979', 'k219', 'k220', 'k301', 'fi:g2125', 'fi:g1045', 'da:g2125', 'da:k176'],   // k331 how YOU would feel (an opinion: no face is the one right answer, 2026-11-30), g3612 civic virtues, g3613 our class constitution, g3629 deciding together (Grade 3 social studies, batch S3, 2026-11-25); k712, k713, k720, k721: Kindergarten social studies pages, g1653, g1654, g1665, g1669: Grade 1 (batch S1), print only (Stage D-5, 2026-11-24); k708-k710: Kindergarten health pages, print only (Stage D-5 batch K2, 2026-11-23); g3609-g3610: Grade 3 health pages, print only (batch 3, 2026-11-24); + English curriculum batch T1 (2026-12-14): PDF only; + English curriculum batch T4 (2026-12-15): PDF only
  opposites: ['g1336', 'k930', 'k936', 'fi:k551'],   // Pair Up: sorting words into written pairs (Level Set 2026-09-28)
  'question-words': ['g2357', 'k927', 'k929', 'k937', 'g2892', 'k083'],   // Ask About the Picture: open questions (Level Set 2026-09-29)
  'read-and-do': ['g2980', 'g1342', 'g1880', 'g2865', 'k830', 'k874', 'k894', 'k934', 'k947', 'g1970', 'g3268', 'g3200', 'g3207', 'g3211', 'k086', 'k100', 'g1015', 'g1016', 'g3030', 'g1803', 'k026', 'g3129', 'g1185', 'fi:g1004', 'da:g1004', 'it:g1004'],   // Read and Draw: open drawing (Level Set 2026-09-30)
  'rhyming-words': ['g1346', 'g1692', 'g1736', 'g2674', 'g2675', 'g3685', 'g3755', 'k834', 'g3958', 'k537', 'k910', 'k187', 'k538', 'k855', 'g3158', 'fi:k170', 'fi:g1002', 'da:k170', 'da:k539', 'da:g1002', 'it:g1002', 'it:k170'],   // Write Your Own Rhymes: open answers (Level Set 2026-09-30)
  'story-sequencing': ['g3416', 'g3426', 'g3427', 'g2981', 'g3455', 'g3464', 'g2378', 'g3565', 'g3568', 'g3569', 'g1616', 'g1735', 'g1750', 'k737', 'k743', 'g2667', 'g3697', 'g3702', 'g3706', 'g2728', 'g2733', 'g2735', 'g2736', 'g3744', 'g3748', 'g3753', 'g1776', 'k893', 'k900', 'k920', 'k940', 'k941', 'k942', 'k985', 'g2927', 'g3266', 'k791', 'g2750', 'k085', 'k102', 'g1025', 'g3028', 'g3034', 'g3035', 'k112', 'g2030', 'g2031', 'k151', 'k155', 'g1092', 'k093', 'k095', 'g2088', 'g2123', 'g2140', 'g2144', 'k304', 'k305', 'g3093', 'g3097', 'g3098', 'fi:g1007', 'fi:g2126', 'fi:g3189', 'da:g1007', 'da:k178', 'da:k200', 'da:g1178', 'da:g1179', 'da:g1180', 'da:g2126', 'da:g2191', 'da:g2192', 'da:g2193', 'da:g2195', 'da:g2196', 'da:g2197', 'da:g2198', 'da:g2042', 'da:g2044', 'it:g1007', 'it:k815', 'it:g1191', 'it:g1192', 'it:g1193', 'it:g1194', 'it:g1195', 'it:g2288', 'it:k797', 'it:k799'],   // Retell the Story with Starters: open writing (Level Set 2026-10-01)
  synonyms: ['g3463', 'g3570', 'g3571', 'k728', 'g3956', 'k935', 'g2061', 'g3063', 'g3113'],   // Year pages, literacy HH: Choose a More Exact Word, Revise for Words That Work (words and sentences to write; PDF only); E-0 2026-11-25: Walk, March, Tiptoe: Act It Out (circle the word that fits a picture; PDF only)
  '2d-shapes': ['k372', 'g1863', 'g2844'],   // Draw on Dot Paper: a drawing has more than one right answer (Level Set 2026-10-04); + English Texas batch TX3 (2026-12-15): PDF only
  family: ['g3860', 'g2910', 'g2911', 'g2912', 'k375', 'g1387', 'k714', 'k715', 'k716', 'g1656', 'g1657', 'g1658', 'g2620', 'g2625', 'g3625', 'g3626', 'g1774', 'g1802', 'g1845', 'g1846', 'g1847', 'g1848', 'g1849', 'g1850', 'g1851', 'g2820', 'g2821', 'g2822', 'g2823', 'g2824', 'g2825', 'g2826', 'g2827', 'g2828', 'g2829', 'g2830', 'g2831', 'g2832', 'g3890', 'g3891', 'g3892', 'g3893', 'g3897', 'g3898', 'g3899', 'k810', 'k811', 'k813', 'k978', 'k981', 'g1093', 'g3077', 'da:g2190'],   // g3625 a double timeline, g3626 life then and now (batch S3, 2026-11-25); g1774 an interview sheet to take home (Swedish NOSO-1, 2026-12-10); Trace and Write (handwriting) + the Tree Template (open drawing) (Level Set 2026-10-14); k714-k716: Kindergarten social studies pages, print only (Stage D-5 batch SK, 2026-11-24); g2620 Winter Traditions, g2625 an old photograph (batch S2, 2026-11-25); + English curriculum batch T4 (2026-12-15): PDF only; + English Texas batch TX2 (2026-12-15): PDF only
  // Year pages (Daily Teaching System, Part 12.2, 2026-11-13): types built for the worksheet makers and published as
  // lesson pages; they have no screen adapter yet, so their pages are PDF only. Take a code out of this list on the
  // day its type gets a screen version (scripts/units/year/after-publish.sh prints the families of a new batch).
  'doubles-halves': ['g1449', 'g1451', 'g2155', 'g3174', 'g3185'],
  'mental-math': ['g2960', 'g2973', 'g3852', 'g3853', 'g3987', 'g3990', 'g1443', 'g1445', 'g1446', 'g1447', 'g1448', 'g1558', 'g1559', 'g1561', 'g2504', 'g1673', 'g1674', 'g2634', 'g2635', 'g3633', 'g3637', 'g3649', 'g1860', 'g3292', 'g3297', 'g1906', 'g1907', 'g2157', 'g2168', 'g3173', 'da:g3245'],   // English Texas batch TX3 (2026-12-15): PDF only
  'number-lines': ['g1438', 'g1439', 'g2395', 'g3406', 'g1556', 'g1557', 'g2500', 'g2501', 'g3481', 'g3630', 'g3634', 'g1677', 'g2840', 'k160', 'k126', 'k127'],   // English Texas batch TX3 (2026-12-15): PDF only
  'multiplication-tables': ['g2972', 'g3407', 'g3410', 'g3482', 'g3483', 'g3491', 'g3635', 'g3909', 'g3910', 'g3293', 'g2156', 'g3184', 'g2145'],   // g3491 Year pages W: Multiply by Tens (boxes to write in; PDF only); + English Texas batch TX3 (2026-12-15): PDF only
  'telling-time': ['g3850', 'g1477', 'g2633', 'g1913', 'k136', 'k138', 'g1091', 'da:g3475', 'it:g3475'],
  measurement: ['g3863', 'g2968', 'g2969', 'g2970', 'g3999', 'k956', 'g2902', 'g2476', 'g2477', 'g2503', 'g1574', 'g2517', 'g3493', 'g2632', 'g1675', 'g2636', 'g3638', 'g3639', 'g1676', 'g2637', 'g3650', 'k727', 'g3714', 'g1862', 'g2846', 'g3949', 'k885', 'g2939', 'g3294', 'k180', 'k792', 'g1909', 'g1910', 'g1911', 'g2160', 'g2161', 'g3176', 'g3177', 'g3178', 'g3180', 'k164', 'k165', 'k134', 'k135', 'g1075', 'g2063', 'g3124', 'g2147', 'g3196', 'da:g1156', 'it:g2215', 'it:g3255', 'it:g3256'],   // g1574, g2517 Year pages X: rows of paper clips to judge, one ribbon in two units (marks and boxes; PDF only); + English Texas batch TX3 (2026-12-15): PDF only
  money: ['g1962', 'g2905', 'g2906', 'g2914', 'g2915', 'g2472', 'k717', 'g1668', 'g1670', 'g2628', 'g2629', 'g2630', 'g1671', 'g2631', 'g3640', 'g3641', 'g2676', 'g3792', 'g3793', 'g3794', 'k814', 'g1855', 'g2835', 'g2836', 'g2837', 'g3894', 'g3895', 'g3896', 'g1864', 'g2848', 'g2849', 'g3906', 'g3907', 'g3908', 'k824', 'k849', 'k888', 'g1901', 'g1986', 'g3280', 'g1912', 'g1921', 'g2162', 'g2163', 'g3181', 'k139', 'da:g2200', 'it:k817'],   // k717: Choosing One Thing, a record page (Stage D-5 batch SK, 2026-11-24); g1668 Saving for a Goal, g1670 Prices at the Market (batch S1); g2628-g2630 cost, banks and the class market (batch S2, 2026-11-25); + English curriculum batch T1 (2026-12-14): PDF only; + English Texas batch TX2 (2026-12-15): PDF only; + English Texas batch TX3 (2026-12-15): PDF only
  'number-bonds': ['k456', 'k457', 'k634', 'k635', 'k638', 'k167', 'fi:g1440', 'da:g1440', 'it:g1440'],
  'number-charts': ['k632', 'k633', 'g3642', 'g3651', 'g1866'],   // Year pages F: published as PDF only (their base types have screens; these faces wait for theirs); + English Texas batch TX3 (2026-12-15): PDF only
  'arrays-multiplication': ['k639', 'g2515', 'g3636', 'g2158'],   // g2515 Year pages W: Rows and Columns of Squares (lines drawn with a ruler; PDF only)
  fractions: ['g3492', 'g2841', 'g3912', 'k087', 'g2154', 'g3195'],   // Year pages W: Whole Numbers as Fractions (boxes to write in; PDF only); + English Texas batch TX3 (2026-12-15): PDF only
  'column-arithmetic': ['g3988', 'g3989', 'g2502', 'g2514', 'g3631', 'g3291', 'g1923', 'it:g3254'],   // g2514 Year pages V: three and four numbers in columns (boxes to write in; PDF only)
  'reading-comprehension': ['g3012', 'g3418', 'g3419', 'g3429', 'g3430', 'g3861', 'g3902', 'g2975', 'g2978', 'g3456', 'g3462', 'g3465', 'g3466', 'g3468', 'g3469', 'g2907', 'g1664', 'g2624', 'g2626', 'g3614', 'g3622', 'g3628', 'g1575', 'g1576', 'g1577', 'g1578', 'k645', 'k646', 'k647', 'k648', 'g2519', 'g2520', 'g2521', 'g2522', 'g2523', 'g2524', 'g2525', 'k649', 'g3494', 'g3495', 'g3496', 'g3497', 'g3498', 'g3499', 'g3500', 'g3501', 'g3502', 'g3503', 'g3504', 'g3505', 'g3506', 'g3507', 'g3508', 'g3509', 'g2526', 'g2527', 'g2528', 'g2529', 'g1579', 'g1580', 'g1581', 'g1582', 'g1583', 'k650', 'k651', 'k652', 'k653', 'g3510', 'g3511', 'g2543', 'g2544', 'g2545', 'g3540', 'g3541', 'g3543', 'k665', 'k666', 'k667', 'k668', 'g3548', 'g3552', 'g3564', 'g3556', 'g3558', 'g3560', 'g3562', 'g3572', 'g3573', 'g3574', 'g3575', 'g3576', 'g3577', 'g3578', 'g3579', 'g3580', 'g1618', 'g1620', 'g2565', 'g2567', 'g2569', 'g2571', 'g2576', 'g2578', 'g2579', 'g2580', 'g2582', 'k673', 'k675', 'k677', 'k679', 'k685', 'k686', 'g1678', 'g1687', 'g1696', 'g1700', 'g1722', 'g1733', 'g1734', 'g1739', 'g1745', 'g1746', 'g1747', 'g1749', 'k741', 'k742', 'g2653', 'g2654', 'g2656', 'g2660', 'g2663', 'g2664', 'g2665', 'g2666', 'g2668', 'g3670', 'g3671', 'g3672', 'g3673', 'g3674', 'g3676', 'g3678', 'g3680', 'g3684', 'g3686', 'g3687', 'g3689', 'g3693', 'g3695', 'g3700', 'g3705', 'g1757', 'g2710', 'g2711', 'g2712', 'g2713', 'g2714', 'g2715', 'g2716', 'g2734', 'g2737', 'g2738', 'g2740', 'g3737', 'g3738', 'g3740', 'g3741', 'g3751', 'g3752', 'g3754', 'g3757', 'g3758', 'g3760', 'g3761', 'g3762', 'g3763', 'g3764', 'g3765', 'g3774', 'g3797', 'g3798', 'g3799', 'g3800', 'g3801', 'g1786', 'g1787', 'g1788', 'g1789', 'g1790', 'g1791', 'g1792', 'g1793', 'g1794', 'g1795', 'g1796', 'g1801', 'k755', 'k756', 'k757', 'k758', 'k759', 'k760', 'k763', 'k767', 'g2763', 'g2764', 'g2765', 'g2766', 'g2767', 'g2768', 'g2769', 'g2774', 'g3826', 'g3827', 'g3828', 'g3829', 'g3830', 'g3833', 'g3837', 'g1881', 'g1884', 'g1885', 'g1886', 'g1887', 'g1888', 'g1889', 'g1890', 'g1892', 'g2866', 'g2867', 'g2874', 'g2875', 'g2876', 'g2877', 'g2878', 'g2880', 'g3938', 'g3939', 'g3940', 'g3941', 'g3942', 'g3943', 'g3944', 'g3945', 'g3946', 'g3947', 'g3948', 'k831', 'k832', 'k833', 'k839', 'k840', 'k841', 'k842', 'k843', 'k844', 'g2881', 'g2882', 'g3950', 'g3952', 'k851', 'g3957', 'g3959', 'g3960', 'g3966', 'g2887', 'g2888', 'g2889', 'g3970', 'g3973', 'g3976', 'g3978', 'g3979', 'g3980', 'g3981', 'g3982', 'g2922', 'g2923', 'g2924', 'g2925', 'g2928', 'g3264', 'g3438', 'g2412', 'g3241', 'g3003', 'g3032', 'g3033', 'g3036', 'g3040', 'g3041', 'g3043', 'g3044', 'g2024', 'g2027', 'g2032', 'g1804', 'g1805', 'g3053', 'g2181', 'g2182', 'g2183', 'k185', 'k197', 'g2085', 'g2086', 'g2089', 'g3130', 'g3132', 'g3136', 'g3140', 'g3146', 'g3149', 'g3157', 'g3161', 'g1976', 'g1980', 'g1981', 'g1982', 'g1983', 'g1984', 'g1933', 'g2122', 'g3065', 'g3066', 'g3068', 'g3069', 'g3070', 'g3075', 'g3078', 'g3079', 'g3095', 'g3099', 'g2149', 'g3168', 'g3169', 'fi:g1504', 'fi:g1505', 'fi:g2008', 'fi:g2011', 'fi:g2013', 'fi:g2014', 'fi:g1003', 'fi:g3018', 'fi:g3020', 'fi:g3045', 'fi:g3047', 'fi:g2124', 'fi:g2127', 'fi:g3190', 'fi:g3193', 'fi:g1047', 'da:g1003', 'da:g1504', 'da:g1505', 'da:g2008', 'da:g2013', 'da:g2014', 'da:g3020', 'da:g3047', 'da:g2041', 'da:g2043', 'da:g2049', 'da:g2050', 'da:g3046', 'da:g3194', 'da:g3198', 'da:g3199', 'da:g3242', 'da:g3243', 'it:g1003', 'it:g2008', 'it:g2011', 'it:g2013', 'it:g3252', 'it:g2301', 'it:g2418', 'it:g2419', 'it:g2420', 'it:g2421', 'it:g2423', 'it:g2424', 'it:g3273', 'it:g3257', 'it:g3258', 'it:g3270'],   // Year pages, literacy A (Part 12.3, 2026-11-15): one information text with questions to circle and to write, key details, text features (PDF only); E-0 2026-11-25: g1678 Book Talk: Listen, Then Add On (a talk card; PDF only) // + English curriculum batch T3 (2026-12-15): PDF only
  'spelling-rules': ['it:g2315-mpmb', 'it:g2315-scsch', 'it:g2326-mpmb', 'it:g2326-scsch', 'g2984', 'g2985', 'g3444', 'g3447', 'g3448', 'g1584', 'g1585', 'g1586', 'g1587', 'g2530', 'g2531', 'g2532', 'g2533', 'g2534', 'g3519', 'g2643', 'g2644', 'g2645', 'g2646', 'g2647', 'g2648', 'g2649', 'g2650', 'g3666', 'g3667', 'g3668', 'g2704', 'g2705', 'g2706', 'g2707', 'g2708', 'g2709', 'g2719', 'g2722', 'g3770', 'g3771', 'g2775', 'g3839', 'g1891', 'g2872', 'g3933', 'g3935', 'k846', 'g2891', 'g2920', 'g3436', 'g3440', 'g2001', 'g1056', 'g1058', 'g1059', 'g2051', 'g2052', 'g1164', 'g1166', 'g1167', 'g1168', 'g1169', 'g1171', 'g1172', 'g1173', 'g1174', 'g1806', 'g3059', 'g3062', 'g2101', 'g2102', 'g2103', 'g2104', 'g2105', 'g2106', 'g2107', 'g2108', 'g2109', 'g2110', 'g2111', 'g2112', 'g2113', 'g2114', 'g2176', 'g2177', 'g2179', 'g3101', 'g3102', 'g3109', 'g3110', 'g3114', 'g3115', 'g3116', 'g3117', 'g3153', 'g3154', 'fi:g2005', 'fi:g2006', 'fi:g3014', 'fi:g3016', 'fi:g3017', 'da:g3247', 'da:g3249', 'it:g2204'],   // Year pages, literacy M: long vowels for Grade 1 (words to write on rows, letters in gaps; PDF only) // + English curriculum batch T3 (2026-12-15): PDF only
  digraphs: ['g1588', 'g1589', 'g1590', 'g1591', 'g1493', 'g2720', 'g2721', 'g2723', 'g2178'],   // Year pages, literacy O: digraphs and blends for Grade 1 (words to write on rows, letters in gaps, lines to draw; PDF only)
  'word-classes': ['g2983', 'g3454', 'k654', 'k658', 'g3524', 'g3525', 'g3530', 'g3531', 'g2549', 'g2550', 'g2551', 'g1709', 'g3657', 'g3658', 'g2717', 'g2718', 'g3743', 'g2760', 'g2761', 'g3821', 'g3824', 'g3825', 'g1894', 'g2869', 'g3971', 'g3985', 'g3260', 'g3056', 'g3111', 'g3112', 'fi:g2486', 'fi:g3013', 'fi:g3015', 'da:g2202', 'da:g2486', 'it:g2486'],   // Year pages, literacy N: Kindergarten words and sentences (cards to cut and glue, words to circle, rows to write on; PDF only) // + English curriculum batch T3 (2026-12-15): PDF only
  'capitals-punctuation': ['g3451', 'k655', 'k656', 'k659', 'k660', 'g1592', 'g1593', 'g2537', 'g3526', 'g3527', 'g3528', 'g3529', 'g3554', 'g3566', 'g2561', 'g2563', 'g2564', 'g1622', 'g2574', 'g1718', 'g1730', 'g1742', 'g2638', 'g3662', 'g3663', 'g3664', 'g2725', 'g2726', 'g3747', 'g3767', 'g3768', 'g3769', 'g1783', 'g3822', 'g1883', 'g3936', 'g1903', 'g3443', 'g1055', 'g2062', 'g3156', 'it:g3251'],   // g1592, g1593 Year pages, literacy U: Grade 1 grammar (words to circle and write again, rows to write on; PDF only) // + English curriculum batch T3 (2026-12-15): PDF only
  'sentence-building': ['g3457', 'g3623', 'k657', 'g1594', 'g3520', 'g3521', 'g3522', 'g3523', 'k669', 'k670', 'k671', 'k672', 'g3549', 'g3550', 'g3551', 'g3553', 'g3555', 'g3567', 'g3557', 'g3559', 'g3561', 'g3563', 'g2557', 'g2558', 'g2559', 'g2560', 'g2562', 'g1617', 'g1619', 'g1621', 'g1623', 'g2566', 'g2568', 'g2570', 'g2572', 'g2573', 'g2575', 'g2577', 'g2581', 'g2583', 'k674', 'k676', 'k678', 'k680', 'g1685', 'k738', 'g3659', 'g3660', 'g3661', 'g3683', 'g3694', 'g3696', 'g3699', 'g3707', 'g2729', 'g2741', 'g3746', 'g3749', 'g3773', 'g3777', 'g3781', 'g1780', 'g1781', 'g1799', 'g2762', 'g2770', 'g2771', 'g2772', 'g2773', 'g3823', 'g3831', 'g3832', 'g3834', 'g3835', 'g3836', 'g3838', 'g2868', 'g2870', 'g2879', 'g2926', 'g2931', 'g3004', 'g3005', 'g1063', 'g2054', 'g3052', 'g3160', 'fi:g1501', 'fi:g1502', 'da:g1501', 'da:g1502', 'it:g1186', 'it:g1501', 'it:g3250'],   // g3520 to g3529 Year pages, literacy Y: Grade 3 sentences and conventions (words and sentences to write, boxes to check; PDF only) // + English curriculum batch T3 (2026-12-15): PDF only
  'verb-forms': ['g3452', 'g3453', 'g1595', 'g1611', 'g3534', 'g3535', 'g3536', 'g3537', 'g3654', 'g3655', 'g3656', 'g3742', 'g3261', 'g1061', 'g1062', 'g2055', 'g2056', 'g2059', 'g2060', 'k118', 'k119', 'g3054', 'g3060', 'g3061', 'g3104', 'g3105', 'g3106', 'g3107', 'g3108', 'g3152', 'g3163', 'fi:g2485', 'da:g2485', 'da:g3246', 'da:g3248', 'it:g2485'],   // g1611 Year pages, literacy BB: Which Ending Fits? (words to circle and to write; PDF only)
  'word-parts': ['g3446', 'g3450', 'g2535', 'g2536', 'g3516', 'g3517', 'g1610', 'g3653', 'g3669', 'g3984', 'fr:g3398'],   // Year pages, literacy V: Grade 2 prefixes and suffixes (letters to write in gaps, lines to draw; PDF only)
  'singular-plural': ['g3532', 'g3533', 'k875', 'g1057', 'g2057', 'g3057', 'g3151'],   // g3530 to g3537 Year pages, literacy AA: Grade 3 parts of speech (labels, plurals and past forms to write, arrows to draw; PDF only)
  'alphabetical-order': ['g3542', 'g3665', 'g3772', 'g3937', 'k838', 'k913', 'g2890', 'g3972', 'g3269'],   // g3540 to g3543 Year pages, literacy DD: Grade 3 context clues, a dictionary page, a glossary (clues to underline, meanings and entries to write; PDF only)
  cloze: ['g3759', 'g3977', 'g3064', 'g3155', 'da:g2349'],   // och or att in twelve sentences, the test box and the verb ringed (Swedish SV-3b, 2026-12-10, print only)
  'compound-words': ['g3449', 'g1602', 'g3931', 'k877', 'k915', 'g3441', 'it:g2487'],   // Year pages, literacy Z: Grade 1 two-syllable words (lines to draw, numbers and words to write; PDF only)
  'syllable-split': ['g3445', 'g2546', 'g1600', 'g1601', 'g3512', 'g3513', 'g3514', 'g2873', 'g3932', 'k836', 'k904', 'k912', 'k111', 'fi:k541', 'fi:g1496', 'fi:g2003', 'fi:g2004', 'fi:g1008', 'da:k541', 'it:k541', 'it:g2003', 'it:g2004'],   // g3512 to g3519 Year pages, literacy X: Grade 3 long words (boxes for a letter, words to sort and to build; PDF only)   // Year pages, literacy W: Grade 2 reading pages for the vowel patterns, two-syllable words (words to split, write and draw; PDF only)
  'syllable-reading': ['g2547', 'k664', 'g3515', 'g1683', 'g1713', 'g2930', 'g1052', 'g1170'],   // k664 Year pages, literacy T: two words one letter apart (a word to circle, a letter to underline; PDF only)
  'fact-families': ['g1566'],   // Year pages H: Think Addition to Subtract (three boxes per card, PDF only)
  'graphing-data': ['g2747', 'g3421', 'g3864', 'g3903', 'g2971', 'g3851', 'g1481', 'g2507', 'g2508', 'g3484', 'g2516', 'k726', 'g3632', 'g3645', 'g3652', 'g1773', 'g2847', 'k823', 'g2940', 'g2941', 'g3281', 'g3287', 'g3288', 'g3267', 'g3227', 'g3026', 'g3183', 'k110', 'g1073', 'g3127', 'fi:g3166', 'da:g3166', 'it:g1482', 'it:g3166'],   // Year pages P: the chance pages (marks in boxes, a record sheet; PDF only); g2516 Year pages X: a line plot the child makes (PDF only); k726: Our Class Vote, the class's own votes (Stage D-5 batch SK, 2026-11-24); g1773 the class council minutes (Swedish NOSO-1, 2026-12-10); + English Texas batch TX3 (2026-12-15): PDF only
  geometry: ['g2963', 'g2964', 'g2965', 'g2966', 'g2967', 'g3994', 'g3995', 'g3997', 'g3488', 'g3489', 'g3490', 'k644', 'g3644', 'g3785', 'g3786', 'g2845', 'g3911', 'k822', 'g2938', 'g3284', 'g3285', 'g3289', 'g3298', 'g3299', 'k153', 'g1914', 'g1915', 'g1916', 'g1917', 'g2164', 'g2165', 'g2166', 'g3179', 'g3182', 'k106', 'k107', 'k109', 'da:g2478', 'it:g1187'],   // Year pages U: area from side lengths, L-shapes, the missing side of a perimeter (boxes to write in; PDF only); k644 Year pages AA: lines to draw and solids to color by a code (PDF only); + English curriculum batch T1 (2026-12-14): PDF only; + English Texas batch TX3 (2026-12-15): PDF only
  'word-problems': ['g1960', 'g2961', 'g3992', 'g3993', 'g2489', 'k642', 'g2506', 'g1567', 'g1568', 'g2509', 'g1569', 'g1570', 'g1571', 'g2510', 'g1572', 'g2511', 'g2512', 'g3485', 'g3486', 'g3487', 'k643', 'g2518', 'g3643', 'g1861', 'g2842', 'g2843', 'k821', 'g3290', 'g3295', 'g2002', 'g3006', 'g3007', 'g3008', 'g1908', 'g1922', 'g2159', 'g3175', 'g2146'],   // (g1511 Compare Word Problems HAS a screen version: it is not listed); + English Texas batch TX3 (2026-12-15): PDF only
  'logic-puzzles': ['g2976', 'g3646', 'g2943', 'g2944', 'g3296', 'g3434', 'g3437', 'g3210', 'g3197'],   // Stage E-2 DE-B (2026-11-26): g3633-g3646 (German Klasse 3 Year pages; PDF only)
  rounding: ['g2974', 'g3648', 'g2942'],   // Stage E-2 SV (2026-11-26): k727, g1676, g1677, g2637, g3647-g3652 (Swedish Year pages; PDF only)
  'sound-boxes': ['g1723', 'k729', 'k732', 'k878', 'k892', 'k916', 'g1163'],   // Stage F-3 SV-A (yfb, 2026-11-29): Swedish F and åk 1 svenska Level Set, print only
  articles: ['g2639', 'da:g1522'],   // Stage F-3 DE-2a (yfd, 2026-11-30): German Klasse 2 Deutsch Level Set, print only
  calendar: ['g2908', 'g1755', 'g1766', 'g1775', 'g1956', 'k886', 'g2917', 'g3435', 'k613', 'k137', 'g1085', 'g1086', 'g1088', 'g1090', 'k072', 'k073', 'k092', 'g2121', 'g2135', 'k528', 'fi:k172', 'da:k172'],   // German Sachunterricht SU-1 (Klasse 1), PDF only; g1775 Advent, Lucia and Christmas (Swedish NOSO-1, 2026-12-10)
  'picture-writing': ['g3745', 'g3750', 'g3756'],   // Swedish svenska åk 3 SV-3a (Level Set yfq), PDF only
  pronouns: ['k847', 'g3962', 'g3001', 'g3002', 'k120'],   // English Texas batch TX4 (2026-12-15, Level Set ych): ELAR pages, PDF only
  'division-with-remainder': ['g3854'],   // German math C2 (batch DE-MATH-C2, Level Set ygd, 2026-12-17), PDF only
  'find-the-differences': ['k105'],   // sv förskoleklass world pages (yfy)
  'color-by-number': ['k104'],   // sv förskoleklass world pages (yfy)
  'days-and-months': ['g1023', 'g1024', 'g1026', 'k091'],   // sv-world-1 and sv-world-3 (Swedish NO/SO/idrott åk 1 and 3, 2026-12-22): printed pages
  'ordinal-numbers': ['g1905', 'g2153'],   // French maths batch yie
  'number-words': ['g3171', 'da:g1181', 'da:g1182'],   // French maths batch yie
};

/**
 * The print-only variation codes of a type in ONE language. An entry `fr:g3398` counts for French only: the same variation
 * ships a screen in other languages (2026-12-22, the first such page: French CE2 word parts).
 */
export function printOnlyCodesOf(type: string, locale: string): string[] {
  return (LEVEL_SET_PRINT_ONLY_VARIATIONS[type] || [])
    .filter((c) => !c.includes(':') || c.startsWith(`${locale}:`))
    .map((c) => c.slice(c.indexOf(':') + 1));
}

/**
 * Is this page print-only? As printOnlyCodesOf, and also for an entry that names a code AND its unit (`it:g2315-mpmb`): a
 * family whose other units ship a screen in the same language (Italian spelling rules, 2027-01-01).
 */
export function isPrintOnlyPage(type: string, slug: string, code: string, locale: string): boolean {
  return printOnlyCodesOf(type, locale).some((c) => {
    const [own, unit] = c.split('-');
    return own === code && (!unit || slug.endsWith(`-${unit}`));
  });
}

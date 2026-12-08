/**
 * Worksheet landings ↔ unit lessons (operator standing rule 2026-12-08): every worksheet landing links the lessons
 * that teach with its worksheets, and every lesson links back to those landings. Computed when a page is rendered, so
 * a new landing or a new unit is linked without anyone touching it.
 *
 * Pure logic, no file reading: the static landing renderer (scripts/seo-landing/render-landing-html.js) and the Next
 * routes (frontend/lib/landing-units.ts, the landing route and the unit page) each pass in the data they already load.
 *
 * A lesson is linked from a landing when, best first:
 *   1 page    a page the lesson hands out (core, easier, harder) IS one of the landing's worksheets
 *   2 type    the lesson hands out a page of the landing's own worksheet type (G1-101 …)
 *   3 family  the lesson hands out a page of the landing's family (the worksheet generator's family key = generator.app)
 *             at the landing's grade: the landing's level read as a grade band (K, G1, G2, G3) must be the band of the
 *             lesson's page type. A family at another grade is never linked.
 * Only live units; one lesson per unit; at most three units.
 *
 * The family map (type id → family) is frontend/content/teaching-graph/type-families.json, written from the worksheet
 * type registry by scripts/teaching-graph/build-assets.js (every catalogue refresh). No CLI and no dynamic require here:
 * the Next build bundles this file.
 */
'use strict';

const MAX_LESSONS = 3;

/** a landing's level as the grade band of the worksheet types (measured 2026-12-08: the typed landings' levels follow
 * their type band in every language; Norway counts school years from 1. trinn = kindergarten) */
const LEVEL_BAND = {
  en: { preschool: 'K', kindergarten: 'K', 'grade-1': 'G1', 'grade-2': 'G2', 'grade-3': 'G3' },
  de: { vorschule: 'K', '1-klasse': 'G1', '2-klasse': 'G2', '3-klasse': 'G3' },
  es: { preescolar: 'K', 'primer-grado': 'G1', 'segundo-grado': 'G2', 'tercer-grado': 'G3' },
  pt: { 'educacao-infantil': 'K', '1o-ano': 'G1', '2o-ano': 'G2', '3o-ano': 'G3' },
  fr: { maternelle: 'K', cp: 'G1', ce1: 'G2', ce2: 'G3' },
  it: { infanzia: 'K', 'scuola-infanzia': 'K', 'classe-prima': 'G1', 'classe-seconda': 'G2', 'classe-terza': 'G3' },
  nl: { kleuters: 'K', 'groep-3': 'G1', 'groep-4': 'G2', 'groep-5': 'G3' },
  sv: { forskola: 'K', forskoleklass: 'K', 'ak-1': 'G1', 'ak-2': 'G2', 'ak-3': 'G3' },
  da: { boernehaveklasse: 'K', '1-klasse': 'G1', '2-klasse': 'G2', '3-klasse': 'G3' },
  no: { '1-trinn': 'K', '2-trinn': 'G1', '3-trinn': 'G2', '4-trinn': 'G3' },
  fi: { esikoulu: 'K', '1-luokka': 'G1', '2-luokka': 'G2', '3-luokka': 'G3' },
};

/** the section on a landing: its heading and how a lesson is named (the unit pages' own word where they have one) */
const LABELS = {
  en: { title: 'Used in these lesson plans', lesson: 'Lesson {n}' },
  de: { title: 'In diesen Unterrichtseinheiten eingesetzt', lesson: 'Stunde {n}' },
  es: { title: 'Se usa en estos planes de clase', lesson: 'Clase {n}' },
  pt: { title: 'Aparece nestes planos de aula', lesson: 'Aula {n}' },
  fr: { title: 'À utiliser dans ces séquences', lesson: 'Leçon {n}' },
  it: { title: 'Si usa in queste unità didattiche', lesson: 'Lezione {n}' },
  nl: { title: 'Gebruikt in deze lessenseries', lesson: 'Les {n}' },
  sv: { title: 'Används i de här lektionsplaneringarna', lesson: 'Lektion {n}' },
  da: { title: 'Bruges i disse undervisningsforløb', lesson: 'Lektion {n}' },
  no: { title: 'Brukt i disse undervisningsoppleggene', lesson: 'Økt {n}' },
  fi: { title: 'Käytössä näissä tuntisuunnitelmissa', lesson: 'Tunti {n}' },
};

/** the grade page of the lesson plans (/<loc>/teach/<slug>, frontend/app/[locale]/teach/[grade]) for a grade band: the
 * taxonomy's educational-level slug in that language (topics-taxonomy.json axes['educational-level'], kindergarten…grade-3) */
const TEACH_SLUG = {
  en: { K: 'kindergarten', G1: 'grade-1', G2: 'grade-2', G3: 'grade-3' },
  de: { K: 'kindergarten', G1: '1-klasse', G2: '2-klasse', G3: '3-klasse' },
  es: { K: 'jardin-infantil', G1: 'grado-1', G2: 'grado-2', G3: 'grado-3' },
  pt: { K: 'educacao-infantil-pre-escola-5-7-anos', G1: '1-ano-fundamental', G2: '2-ano-fundamental', G3: '3-ano-fundamental' },
  fr: { K: 'ecole-maternelle-grande-section-5-7-ans', G1: 'cp-cours-preparatoire', G2: 'ce1-cours-elementaire-1', G3: 'ce2-cours-elementaire-2' },
  it: { K: 'scuola-dell-infanzia-5-7-anni', G1: 'scuola-primaria-classe-prima', G2: 'scuola-primaria-classe-seconda', G3: 'scuola-primaria-classe-terza' },
  nl: { K: 'kleuterklas', G1: 'groep-3', G2: 'groep-4', G3: 'groep-5' },
  sv: { K: 'forskoleklass', G1: 'arskurs-1', G2: 'arskurs-2', G3: 'arskurs-3' },
  da: { K: 'bornehaveklasse', G1: '1-klasse', G2: '2-klasse', G3: '3-klasse' },
  no: { K: 'barnehage-5-7-ar', G1: '1-trinn', G2: '2-trinn', G3: '3-trinn' },
  fi: { K: 'esiopetus', G1: '1-luokka', G2: '2-luokka', G3: '3-luokka' },
};
const GRADE_OF_BAND = { K: 'K', G1: '1', G2: '2', G3: '3' };
/** a landing no lesson teaches with still links the lesson plans of its grade: heading + link text per language */
const FALLBACK = {
  en: { title: 'Lesson plans', text: 'All lesson plans for this grade, unit by unit' },
  de: { title: 'Unterrichtseinheiten', text: 'Alle Unterrichtseinheiten dieser Klassenstufe, Stunde für Stunde' },
  es: { title: 'Planes de clase', text: 'Todos los planes de clase de este grado, unidad por unidad' },
  pt: { title: 'Planos de aula', text: 'Todos os planos de aula deste ano, unidade por unidade' },
  fr: { title: 'Séquences', text: 'Toutes les séquences de ce niveau, séance par séance' },
  it: { title: 'Unità didattiche', text: 'Tutte le unità didattiche di questa classe, lezione per lezione' },
  nl: { title: 'Lessenseries', text: 'Alle lessenseries voor deze groep, les voor les' },
  sv: { title: 'Lektionsplaneringar', text: 'Alla lektionsplaneringar för årskursen, lektion för lektion' },
  da: { title: 'Undervisningsforløb', text: 'Alle undervisningsforløb for klassetrinnet, lektion for lektion' },
  no: { title: 'Undervisningsopplegg', text: 'Alle undervisningsopplegg for trinnet, økt for økt' },
  fi: { title: 'Tuntisuunnitelmat', text: 'Kaikki luokka-asteen tuntisuunnitelmat jakso jaksolta' },
};

/** the type code a page address carries: the last code-shaped part (…-g1101, …-g1309-10-og) — as build-assets.js reads it */
function typeIdOfSlug(slug) {
  const all = String(slug || '').match(/-(?:k|g[0-9])[0-9]{3}(?=-|$)/g);
  if (!all) return null;
  const m = /^(k|g\d)(\d{3})$/.exec(all[all.length - 1].slice(1));
  return m ? m[1].toUpperCase() + '-' + m[2] : null;
}
const bandOfType = (typeId) => (/^(K|G\d+)-/.exec(typeId || '') || [])[1] || null;
/** G23 types serve Grade 2 and Grade 3 */
const bandsMeet = (typeBand, landingBand) => !!typeBand && !!landingBand && (typeBand === landingBand || (typeBand === 'G23' && (landingBand === 'G2' || landingBand === 'G3')));

/**
 * Families that are a FORMAT, not a skill: what the child practises is set by the type (a maze through letters or
 * through sums, a colour-by-number of shapes or of sums 11-20, dots joined by ones, by fives or by the alphabet), and
 * `measurement`, which holds length, mass, capacity and temperature under one key. Their landings link only by page
 * or type, never by family (measured 2026-12-08: a sums-11-20 colouring landing reached a lesson on flat shapes, a
 * jugs-and-scales landing a lesson on measuring with a ruler).
 */
const FORMAT_FAMILIES = new Set(['maze-puzzles', 'color-by-number', 'dot-to-dot', 'measurement']);

const fill = (s, n) => s.replace('{n}', String(n));

/**
 * The index of one language. `units` = units.<loc>.json (its `units` array or the whole file), `landings` = the
 * landing list of seo-landing/<loc>.json, `families` = type id → family.
 */
function buildIndex({ locale, units, landings, families }) {
  const unitList = Array.isArray(units) ? units : ((units && units.units) || []);
  const fam = (families && families.families) || families || {};
  const deckToLanding = new Map();
  for (const l of landings || []) {
    const decks = l.collapseSiblings && l.collapseSiblings.length ? l.collapseSiblings : [l.canonicalDeckSlug];
    for (const d of decks) if (d) deckToLanding.set(d, l.slug); // last wins, as landing-content.ts landingSlugForDeck
  }
  // every live lesson that hands out paper, with what it hands out
  const lessons = [];
  unitList.forEach((u, ui) => {
    if (!u || u.status !== 'live') return;
    for (const le of u.lessons || []) {
      const paper = le.paper || [];
      if (!paper.length) continue;
      const decks = new Set(), types = new Set(), fams = [];
      for (const p of paper) {
        for (const d of [p.core, p.easy, p.hard]) if (d) decks.add(d);
        if (p.type) {
          types.add(p.type);
          const f = fam[p.type];
          if (f) fams.push({ family: f, band: bandOfType(p.type) });
        }
      }
      lessons.push({
        unitOrder: ui, unitSlug: u.slug, unitTitle: u.title, n: le.n, lessonTitle: le.title,
        url: '/' + locale + '/units/' + u.slug + '#lesson-' + le.n, decks, types, fams,
      });
    }
  });

  /** up to three lessons (one per unit) that teach with this landing's worksheets, best first */
  function lessonsForLanding(l) {
    if (!l || (l.coordinate && l.coordinate.target)) return [];
    const decks = l.collapseSiblings && l.collapseSiblings.length ? l.collapseSiblings : [l.canonicalDeckSlug];
    const typeId = typeIdOfSlug(l.canonicalDeckSlug);
    const family = (typeId && fam[typeId]) || (l.coordinate && l.coordinate.type) || null;
    const band = ((LEVEL_BAND[locale] || {})[l.coordinate && l.coordinate.level]) || null;
    const scored = [];
    for (const le of lessons) {
      let tier = 0;
      if (decks.some((d) => le.decks.has(d))) tier = 1;
      else if (typeId && le.types.has(typeId)) tier = 2;
      else if (family && band && !FORMAT_FAMILIES.has(family) && le.fams.some((x) => x.family === family && bandsMeet(x.band, band))) tier = 3;
      if (tier) scored.push({ tier, le });
    }
    scored.sort((a, b) => a.tier - b.tier || a.le.unitOrder - b.le.unitOrder || a.le.n - b.le.n);
    const out = [], seen = new Set();
    for (const { tier, le } of scored) {
      if (seen.has(le.unitSlug)) continue;
      seen.add(le.unitSlug);
      out.push({ unitSlug: le.unitSlug, unitTitle: le.unitTitle, lesson: le.n, lessonTitle: le.lessonTitle, url: le.url, match: ['', 'page', 'type', 'family'][tier] });
      if (out.length === MAX_LESSONS) break;
    }
    return out;
  }

  /** up to three lessons (one per unit) that hand out one of these pages or a page of their types (a topic hub) */
  function lessonsForDecks(deckSlugs) {
    const decks = new Set(deckSlugs || []);
    const types = new Set([...decks].map(typeIdOfSlug).filter(Boolean));
    const scored = [];
    for (const le of lessons) {
      let tier = 0;
      if ([...le.decks].some((d) => decks.has(d))) tier = 1;
      else if ([...le.types].some((t) => types.has(t))) tier = 2;
      if (tier) scored.push({ tier, le });
    }
    scored.sort((a, b) => a.tier - b.tier || a.le.unitOrder - b.le.unitOrder || a.le.n - b.le.n);
    const out = [], seen = new Set();
    for (const { le } of scored) {
      if (seen.has(le.unitSlug)) continue;
      seen.add(le.unitSlug);
      out.push({ unitSlug: le.unitSlug, unitTitle: le.unitTitle, lesson: le.n, lessonTitle: le.lessonTitle, url: le.url });
      if (out.length === MAX_LESSONS) break;
    }
    return out;
  }

  /** a landing no lesson teaches with: the grade page of its band when that grade has live units, else null */
  const liveGrades = new Set(unitList.filter((u) => u && u.status === 'live').map((u) => String(u.grade)));
  function gradePageForLanding(l) {
    if (!l || (l.coordinate && l.coordinate.target)) return null;
    const band = ((LEVEL_BAND[locale] || {})[l.coordinate && l.coordinate.level]) || null;
    const slug = band && (TEACH_SLUG[locale] || {})[band];
    if (!slug || !liveGrades.has(GRADE_OF_BAND[band])) return null;
    return '/' + locale + '/teach/' + slug;
  }

  /** the landing a page of a unit opens: the landing whose worksheet it is, else null (then the page itself) */
  const landingForDeck = (deckSlug) => deckToLanding.get(deckSlug) || null;

  return { lessonsForLanding, landingForDeck, lessonsForDecks, gradePageForLanding };
}

/** the section's words in a language, with each lesson's link text ("Unit title — Lesson 3: Lesson title") */
function sectionText(locale, refs) {
  const L = LABELS[locale] || LABELS.en;
  return { title: L.title, items: refs.map((r) => ({ href: r.url, text: r.unitTitle + ' — ' + fill(L.lesson, r.lesson) + ': ' + r.lessonTitle })) };
}

/** the fallback section: the grade page of the lesson plans */
function fallbackText(locale, href) {
  const F = FALLBACK[locale] || FALLBACK.en;
  return { title: F.title, items: [{ href, text: F.text }] };
}

/** type id → family from the worksheet type registry (scripts/worksheet-gen/types) */
function familiesFromTypes(types) {
  const out = {};
  const list = Array.isArray(types) ? types : (types instanceof Map ? [...types.values()] : Object.values(types || {}));
  for (const t of list) if (t && t.id && t.exerciseType) out[t.id] = t.exerciseType;
  const sorted = {};
  for (const id of Object.keys(out).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) sorted[id] = out[id];
  return sorted;
}
const familiesFileText = (fams) => JSON.stringify({ $comment: 'GENERATED from the worksheet type registry (scripts/worksheet-gen/types, a type\'s family = its generator.app) by scripts/teaching-graph/build-assets.js (every catalogue refresh). Read by scripts/lib/landing-units.js. Do not edit by hand.', families: fams }, null, 1) + '\n';

module.exports = { buildIndex, sectionText, fallbackText, TEACH_SLUG, FORMAT_FAMILIES, familiesFromTypes, familiesFileText, typeIdOfSlug, LEVEL_BAND, LABELS, MAX_LESSONS };

